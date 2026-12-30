#!/usr/bin/env python3
"""Builds cloudflare/ask-index.js, the search index the "Ask a question" helper answers from (LRS-7798).
Wrangler runs this before every deploy (build.command in wrangler.jsonc), so the index always matches the pages
and is never committed. The tests run it too.

The helper may only answer from our own pages, so this reads exactly these and nothing else:
  manual/<chapter>/index.md   one passage per ## / ### section, plus each page's FAQ (generated pages; read only)
  guides/<slug>/index.md      one passage per ## section, plus each guide's FAQ
  faq.html                    one passage per question, linked to its group heading
  support.html                one passage per heading
  changes/index.html          one passage per version
Prices are cut out of the text (the helper links the plans page instead), and each passage links to the
heading it came from (kramdown GFM ids, the same ones the live pages carry). The keyword index (BM25)
is built here, so the Worker only adds up scores per question and stays well inside the free plan's CPU limit.
The tokenizer must stay the same as tokens() in cloudflare/ask-search.js; cloudflare/ask.test.mjs checks both agree.

  python3 tools/build-ask-index.py           write cloudflare/ask-index.js
  python3 tools/build-ask-index.py --check   exit 1 if the one on disk is out of date
"""
import glob, html, json, math, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "cloudflare", "ask-index.js")
MAX_TEXT = 1200  # characters of a passage sent to the model
WEIGHT = {"guide": 0.7, "changes": 0.7}  # the manual, FAQ and support pages win a tie with a guide or a release note
LATER = 0.85  # a long section's later passages: its opening says what it is about, the rest is often a list of asides
SKIP = {"Read more", "Other guides", "Sources"}  # guides' link lists: titles only, nothing to answer from

STOP = set("""a about above after again all also am an and any are as at be because been before being below
between both but by can could did do does doing down during each few for from further had has have having he her
here hers him his how i if in into is it its itself just me more most my no nor not now of off on once only or
other our ours out over own same she should so some such than that the their theirs them then there these they
this those through to too under until up very was we were what when where which while who whom why will with
would you your yours yourself mediaflowswift mediaflow app get use using want need please tell know still ok""".split())

PRICE = re.compile(r"(?:(?:US\s?)?\$|USD\s?|€|£)\s?\d[\d,]*(?:\.\d+)?(?:\s?(?:/|per|a)\s?(?:month|year|mo|yr))?"
                   r"|\b\d[\d,]*(?:\.\d+)?\s?(?:USD|dollars|euros)\b", re.I)


def stem(w):
    if w.endswith("ies") and len(w) > 4:
        w = w[:-3] + "y"
    elif w.endswith("s") and not w.endswith("ss") and len(w) > 3:
        w = w[:-1]
    if w.endswith("ing") and len(w) > 5:
        w = w[:-3]
    elif w.endswith("ed") and len(w) > 4:
        w = w[:-2]
    if w.endswith("e") and len(w) > 3:
        w = w[:-1]
    return w


# Contractions are filler, like the words they stand for (see CONTRACTION in cloudflare/ask-search.js).
CONTRACTION = re.compile(r"\b[a-z]+n['’]t\b|['’](?:ll|re|ve)\b")


def tokens(text):
    words = re.sub(r"[^a-z0-9]+", " ", CONTRACTION.sub(" ", text.lower())).split()
    return [stem(w) for w in words if len(w) > 1 and w not in STOP]


def slug(heading):
    """kramdown's GFM auto id: lower case, drop everything but letters, digits, spaces, - and _; spaces become -."""
    s = re.sub(r"[^\w\- ]", "", heading.lower().replace("’", "").replace("'", ""))
    return s.replace(" ", "-")


def clean_md(s):
    s = re.sub(r"<!--.*?-->", " ", s, flags=re.S)
    s = re.sub(r"```.*?```", " ", s, flags=re.S)
    s = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", s)
    s = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", s)
    s = re.sub(r"\{[:#][^}]*\}", " ", s)
    s = re.sub(r"<[^>]+>", " ", s)
    s = re.sub(r"[*_`>|#]+", " ", s)
    return html.unescape(s)


def clean_html(s):
    s = re.sub(r"<(script|style)\b.*?</\1>", " ", s, flags=re.S | re.I)
    s = re.sub(r"<[^>]+>", " ", s)
    return html.unescape(s)


def tidy(s):
    s = PRICE.sub("[price: see the plans page]", s)
    return re.sub(r"\s+", " ", s).strip()


def front(text):
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        return {}, text
    meta, faq, cur = {}, [], None
    for line in m.group(1).splitlines():
        t = re.match(r'^(\w+):\s*"?(.*?)"?\s*$', line)
        q = re.match(r'^\s+- q:\s*"(.*)"\s*$', line)
        a = re.match(r'^\s+a:\s*"(.*)"\s*$', line)
        if q:
            cur = {"q": q.group(1).replace('\\"', '"')}
        elif a and cur:
            cur["a"] = a.group(1).replace('\\"', '"')
            faq.append(cur)
            cur = None
        elif t:
            meta[t.group(1)] = t.group(2)
    meta["faq"] = faq
    return meta, text[m.end():]


def md_sections(body, levels):
    """(heading, anchor, text) per section; the text before the first such heading belongs to the page."""
    out, head, anchor, buf = [], None, "", []
    in_code = False
    for line in body.splitlines():
        if line.startswith("```"):
            in_code = not in_code
        m = None if in_code else re.match(r"^(#{1,6})\s+(.*?)\s*(\{#([\w-]+)\})?\s*$", line)
        if m and len(m.group(1)) in levels:
            out.append((head, anchor, "\n".join(buf)))
            head = clean_md(m.group(2)).strip()
            anchor = m.group(4) or slug(head)
            buf = []
        elif not (m and len(m.group(1)) == 1):
            buf.append(line)
    out.append((head, anchor, "\n".join(buf)))
    return out


def split_long(text):
    """Passages of at most MAX_TEXT characters, tidied. Whole paragraphs are packed together, so a numbered list
    (one paragraph in Markdown) stays in one passage with every step; only a paragraph longer than MAX_TEXT is cut
    between sentences (LRS-9324: a longer step 3 in 1.13 cut the card-import steps in two)."""
    units = []
    for para in re.split(r"\n\s*\n", text):
        para = tidy(para)
        units += [para] if len(para) <= MAX_TEXT else re.split(r"(?<=[.!?])\s+", para)
    parts, cur = [], ""
    for unit in filter(None, units):
        if cur and len(cur) + 1 + len(unit) > MAX_TEXT:  # + 1 for the joining space
            parts.append(cur)
            cur = ""
        cur = (cur + " " + unit).strip()
    if cur:
        parts.append(cur)
    return parts


def from_markdown(pattern, url_of, levels, kind):
    docs = []
    for path in sorted(glob.glob(os.path.join(ROOT, pattern))):
        rel = os.path.relpath(path, ROOT)
        if rel in ("manual/index.md", "guides/index.md"):
            continue
        meta, body = front(open(path, encoding="utf-8").read())
        page = re.sub(r"\s+[—|-]\s+MediaFlowSwift Manual$", "", meta.get("title", "")).strip()
        url = meta.get("permalink") or url_of(rel)
        for head, anchor, text in md_sections(body, levels):
            if head in SKIP:
                continue
            for part in split_long(clean_md(text)):
                if len(part) > 40:
                    docs.append({"t": f"{page}: {head}" if head else page, "u": f"{url}#{anchor}" if head else url,
                                 "k": kind, "x": part})
        for item in meta["faq"]:
            docs.append({"t": f"{page}: {item['q']}", "u": url, "k": kind, "x": tidy(item["q"] + " " + item["a"])})
    return docs


def from_html(name, url, kind):
    src = open(os.path.join(ROOT, name), encoding="utf-8").read()
    main = src[src.index("<main"):src.index("</main>")]
    docs = []
    if name == "faq.html":
        group = ""
        for m in re.finditer(r'<h2 id="([\w-]+)"|<details class="faq"[^>]*>(.*?)</details>', main, re.S):
            if m.group(1):
                group = m.group(1)
                continue
            q = re.search(r"<summary>(.*?)</summary>", m.group(2), re.S)
            question = tidy(clean_html(q.group(1)))
            answer = tidy(clean_html(m.group(2)[q.end():]))
            docs.append({"t": f"FAQ: {question}", "u": f"{url}#{group}" if group else url, "k": kind,
                         "x": f"{question} {answer}"})
        return docs
    if name.startswith("changes/"):
        for m in re.finditer(r'<details class="release" id="([\w-]+)"[^>]*>(.*?)</details>', main, re.S):
            text = tidy(clean_html(m.group(2)))
            ver = m.group(1)[1:].replace("-", ".")
            for part in split_long(f"MediaFlowSwift version {ver}: {text}"):
                docs.append({"t": f"What's new in {ver}", "u": f"{url}#{m.group(1)}", "k": kind, "x": part})
        return docs
    pieces = re.split(r"(<h[23][^>]*>.*?</h[23]>)", main, flags=re.S)
    head, anchor = "Support", ""
    for piece in pieces:
        h = re.match(r"<h[23]([^>]*)>(.*?)</h[23]>", piece, re.S)
        if h:
            head = tidy(clean_html(h.group(2)))
            idm = re.search(r'id="([\w-]+)"', h.group(1))
            anchor = idm.group(1) if idm else ""
            continue
        for part in split_long(tidy(clean_html(piece))):
            if len(part) > 40:
                docs.append({"t": f"Support: {head}", "u": f"{url}#{anchor}" if anchor else url, "k": kind, "x": part})
    return docs


def build():
    docs = []
    docs += from_markdown("manual/*/index.md", lambda r: "/" + os.path.dirname(r) + "/", {2, 3}, "manual")
    docs += from_markdown("guides/*/index.md", lambda r: "/" + os.path.dirname(r) + "/", {2}, "guide")
    docs += from_html("faq.html", "/faq.html", "faq")
    docs += from_html("support.html", "/support.html", "support")
    docs += from_html("changes/index.html", "/changes/", "changes")
    weights = [WEIGHT.get(d["k"], 1) * (LATER if i and (d["t"], d["u"]) == (docs[i - 1]["t"], docs[i - 1]["u"]) else 1)
               for i, d in enumerate(docs)]
    postings, lengths = {}, []
    for i, d in enumerate(docs):
        toks = tokens(d["t"] + " " + d["x"])
        lengths.append(len(toks))
        counts = {}
        for t in toks:
            counts[t] = counts.get(t, 0) + 1
        for t, c in counts.items():
            postings.setdefault(t, []).extend([i, c])
    n = len(docs)
    idf = {t: round(math.log(1 + (n - len(p) / 2 + 0.5) / (len(p) / 2 + 0.5)), 3) for t, p in postings.items()}
    # Postings are "doc:tf,doc:tf" strings, decoded only for the words in a question; the passages are one
    # string sliced by offset. Both keep the Worker's first parse of the index to a few milliseconds.
    texts = [d["x"][:MAX_TEXT] for d in docs]
    off, at = [], 0
    for t in texts:
        off.append(at)
        at += len(t.encode("utf-16-le")) // 2
    off.append(at)
    meta = {"v": 2, "avg": round(sum(lengths) / max(n, 1), 2), "len": lengths, "idf": idf,
            "post": {t: ",".join(f"{p[i]}:{p[i + 1]}" for i in range(0, len(p), 2)) for t, p in postings.items()},
            "w": [round(w, 3) for w in weights], "t": [d["t"] for d in docs], "u": [d["u"] for d in docs], "off": off}
    dump = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
    return ("// GENERATED by tools/build-ask-index.py from the manual, guides, FAQ, support and What's New pages.\n"
            "// Built on every deploy (wrangler.jsonc build.command); not in git. Change the pages, not this.\n"
            f"export const META = {json.dumps(dump(meta), ensure_ascii=False)};\n"
            f"export const TEXT = {json.dumps(''.join(texts), ensure_ascii=False)};\n"), n

if __name__ == "__main__":
    out, n = build()
    old = open(OUT, encoding="utf-8").read() if os.path.exists(OUT) else ""
    if "--check" in sys.argv:
        if old != out:
            print("cloudflare/ask-index.js is out of date: run python3 tools/build-ask-index.py")
            sys.exit(1)
        print(f"ask index ok ({n} passages)")
        sys.exit(0)
    # Write then rename, so a test file running in parallel never imports a half-written index.
    tmp = f"{OUT}.{os.getpid()}.tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        f.write(out)
    os.replace(tmp, OUT)
    print(f"wrote cloudflare/ask-index.js ({n} passages, {len(out.encode()) // 1024} KB)")

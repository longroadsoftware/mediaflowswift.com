#!/usr/bin/env python3
"""Check the structured data (JSON-LD) on the guide, comparison and manual pages.

    python3 tools/check-jsonld.py [site folder]

Search engines and AI answer tools read each page's <script type="application/ld+json"> blocks. Reads every page
under /guides/, /vs/ and /manual/ as GitHub Pages builds it: the page's own blocks plus the ones its layout adds, with
the layout's Liquid filled in from the page's front matter (title, dates, the faq list) and, for the manual, the dates
tools/import-guide.py keeps in _data/manual_dates.json. For every page:

- at least one block, and every block is valid JSON;
- every item (each object of a block, and each item of an @graph) has @context (https://schema.org) and @type;
- a FAQPage has at least one Question, each with a non-empty name and an Answer with non-empty text;
- no more than one FAQPage on a page (the page's own block and the layout's faq list would make two);
- a HowTo has a name and at least one HowToStep, and every step's text is on the page itself (a numbered list item
  word for word in the page's Markdown source, read without its ** bold markers as kramdown shows it; kramdown's
  curly quotes on the rendered page aside), so the structured data never says something a reader can't see;
- an Article (or TechArticle, BlogPosting) has datePublished and dateModified as YYYY-MM-DD, modified not before
  published;
- a manual page has such an Article (a noindex forward from a renamed chapter is skipped).

Exits 1 if anything is wrong.
"""
import datetime
import json
import os
import re
import sys

try:
    import yaml
except ImportError:  # PyYAML reads the front matter's faq list
    sys.exit("check-jsonld: needs PyYAML (pip3 install pyyaml)")

SITE = "https://mediaflowswift.com"
ROOT = os.path.realpath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), ".."))
SECTIONS = ("guides", "vs", "manual")
ARTICLES = ("Article", "TechArticle", "BlogPosting", "NewsArticle")
MANUAL_DATES = os.path.join(ROOT, "_data", "manual_dates.json")
manual_dates = json.load(open(MANUAL_DATES, encoding="utf-8")) if os.path.isfile(MANUAL_DATES) else {}
SCRIPT = re.compile(r'<script type="application/ld\+json">(.*?)</script>', re.S)
problems = []


def lookup(name, ctx):
    v = ctx
    for key in name.strip().split("."):
        v = v.get(key) if isinstance(v, dict) else None
    return v


def value(expr, ctx):
    """A Liquid output such as `page.title | jsonify` or `site.url`."""
    name, *filters = [p.strip() for p in expr.split("|")]
    v = lookup(name, ctx)
    for f in filters:
        if f == "jsonify":
            return json.dumps(v, ensure_ascii=False)
    return "" if v is None else str(v)


def truthy(cond, ctx):
    """Liquid treats only nil and false as false, so an empty faq list still prints an (empty) FAQPage."""
    left, _, right = cond.partition("==")
    if right:
        return value(left, ctx) == json.loads(right.strip())
    return lookup(left, ctx) not in (None, False)


def day(rel, key, v):
    """A front-matter date as the layout's `date: "%Y-%m-%d"` prints it; anything else is a problem."""
    if isinstance(v, datetime.date):
        return v.strftime("%Y-%m-%d")
    try:
        return datetime.date.fromisoformat(str(v)).strftime("%Y-%m-%d")
    except ValueError:
        problems.append(f"{rel}: front matter {key} {v!r} is not a YYYY-MM-DD date")
        return str(v)


def render(text, ctx):
    """The Liquid the layouts' JSON-LD uses: if/else, for with forloop.last, and {{ ... }} outputs."""
    def loop(m):
        items = lookup(m.group(2), ctx) or []
        out = []
        for i, item in enumerate(items):
            body = re.sub(r"{% unless forloop\.last %}(.*?){% endunless %}", "" if i == len(items) - 1 else r"\1", m.group(3), flags=re.S)
            out.append(render(body, {**ctx, m.group(1): item, "forloop": {"index": i + 1}}))
        return "".join(out)
    text = re.sub(r"{% for (\w+) in ([\w.]+) %}(.*?){% endfor %}", loop, text, flags=re.S)
    text = re.sub(r"{% if (.*?) %}(.*?)(?:{% else %}(.*?))?{% endif %}",
                  lambda m: m.group(2) if truthy(m.group(1), ctx) else (m.group(3) or ""), text, flags=re.S)
    text = re.sub(r"{{(.*?)}}", lambda m: value(m.group(1), ctx), text)
    return re.sub(r"{%.*?%}", "", text)


def items(block):
    """The schema.org items in one parsed block: the object itself, a list's objects, or an @graph's items."""
    for obj in block if isinstance(block, list) else [block]:
        if isinstance(obj, dict) and "@graph" in obj:
            for g in obj["@graph"]:
                yield g, obj.get("@context")
        else:
            yield obj, obj.get("@context") if isinstance(obj, dict) else None


def check_faq(rel, faq):
    questions = faq.get("mainEntity")
    if not isinstance(questions, list) or not questions:
        problems.append(f"{rel}: FAQPage has no questions")
        return
    for n, q in enumerate(questions, 1):
        answer = q.get("acceptedAnswer") if isinstance(q, dict) else None
        if not isinstance(q, dict) or q.get("@type") != "Question" or not str(q.get("name", "")).strip():
            problems.append(f"{rel}: FAQPage question {n} needs @type Question and a non-empty name")
        if not isinstance(answer, dict) or answer.get("@type") != "Answer" or not str(answer.get("text", "")).strip():
            problems.append(f"{rel}: FAQPage question {n} needs an Answer with non-empty text")


def check_howto(rel, howto, body):
    steps = howto.get("step")
    if not str(howto.get("name", "")).strip():
        problems.append(f"{rel}: HowTo needs a non-empty name")
    if not isinstance(steps, list) or not steps:
        problems.append(f"{rel}: HowTo has no steps")
        return
    seen = body.replace("**", "")  # the page as a reader sees it: kramdown shows **bold** without the asterisks
    for n, step in enumerate(steps, 1):
        text = str(step.get("text", "")).strip() if isinstance(step, dict) else ""
        if not isinstance(step, dict) or step.get("@type") != "HowToStep" or not text:
            problems.append(f"{rel}: HowTo step {n} needs @type HowToStep and non-empty text")
        elif not re.search(r"^\s*\d+\. " + re.escape(text) + r"\s*$", seen, re.M):
            problems.append(f"{rel}: HowTo step {n} is not a numbered list item on the page: {text!r}")


def check_article(rel, article):
    days = []
    for key in ("datePublished", "dateModified"):
        v = article.get(key)
        try:
            days.append(datetime.date.fromisoformat(v) if isinstance(v, str) and len(v) == 10 else None)
        except ValueError:
            days.append(None)
        if not days[-1]:
            problems.append(f"{rel}: {article['@type']} needs {key} as YYYY-MM-DD, has {v!r}")
    if all(days) and days[1] < days[0]:
        problems.append(f"{rel}: {article['@type']} dateModified is before datePublished")


checked = blocks_seen = 0
for section in SECTIONS:
    for dirpath, dirnames, filenames in os.walk(os.path.join(ROOT, section)):
        for name in sorted(filenames):
            if not name.endswith((".md", ".html")):
                continue
            rel = os.path.relpath(os.path.join(dirpath, name), ROOT)
            text = open(os.path.join(ROOT, rel), encoding="utf-8").read()
            if section == "manual" and re.search(r'<meta name="robots" content="noindex', text):
                continue
            if text.startswith("---\n"):
                end = text.find("\n---\n", 4)
                fields, body = yaml.safe_load(text[4:end]) or {}, text[end + 5:]
                url = fields.get("permalink") or "/" + rel[: -len("index.md")]
                fields["url"] = url
                published = day(rel, "published", fields.get("published") or "2026-10-13")
                updated = day(rel, "updated", fields["updated"]) if fields.get("updated") else published
                ctx = {"page": fields, "site": {"url": SITE}, "published_date": published, "updated_date": updated}
                if section == "manual":
                    dates = manual_dates.get(url) or {}
                    ctx["published_date"], ctx["updated_date"] = dates.get("published"), dates.get("updated")
                layout = open(os.path.join(ROOT, "_layouts", fields["layout"] + ".html"), encoding="utf-8").read()
                # The layouts put their JSON-LD in the head; only the head's Liquid is simple enough to fill in here.
                page = render(layout.split("</head>")[0], ctx) + body
            else:
                page = body = text
            checked += 1
            found = SCRIPT.findall(page)
            if not found:
                problems.append(f"{rel}: no JSON-LD block")
            faqs = articles = 0
            for n, raw in enumerate(found, 1):
                blocks_seen += 1
                try:
                    block = json.loads(raw)
                except ValueError as e:
                    problems.append(f"{rel}: JSON-LD block {n} is not valid JSON ({e})")
                    continue
                for item, context in items(block):
                    if not isinstance(item, dict):
                        problems.append(f"{rel}: JSON-LD block {n} has an item that is not an object")
                        continue
                    if str(context or "").rstrip("/") not in ("https://schema.org", "http://schema.org"):
                        problems.append(f"{rel}: JSON-LD block {n} needs @context https://schema.org")
                    if not item.get("@type"):
                        problems.append(f"{rel}: JSON-LD block {n} needs an @type")
                    if item.get("@type") in ARTICLES:
                        articles += 1
                        check_article(rel, item)
                    if item.get("@type") == "FAQPage":
                        faqs += 1
                        check_faq(rel, item)
                    if item.get("@type") == "HowTo":
                        check_howto(rel, item, body)
            if section == "manual" and not articles:
                problems.append(f"{rel}: no Article JSON-LD")
            if faqs > 1:
                problems.append(f"{rel}: {faqs} FAQPage blocks; a page may have only one")

print(f"{checked} guide, comparison and manual pages checked, {blocks_seen} JSON-LD blocks")
if problems:
    print("\n".join(problems), file=sys.stderr)
    sys.exit(1)
print("Structured data OK.")

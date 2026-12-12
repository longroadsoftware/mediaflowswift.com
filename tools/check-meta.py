#!/usr/bin/env python3
"""Check each page's search and sharing tags: title, description, canonical and Open Graph.

    python3 tools/check-meta.py [site folder]

Reads what GitHub Pages publishes, like tools/check-links.py: the plain .html pages, and the Markdown pages with
front matter inside their layouts (the layout's Liquid is filled in from the page's front matter). For every page:

- exactly one <title> and one meta description, neither empty;
- exactly one canonical link, and it is this page's own address on https://mediaflowswift.com;
- og:title, og:description and og:image present and not empty;
- no two pages a search engine may index share a title or a description.

A page marked noindex (a forward from a moved page, a blog archive) needs a title but may share it and may point
its canonical elsewhere. Exits 1 if anything is wrong.
"""
import html
import json
import os
import re
import sys
from html.parser import HTMLParser

SITE = "https://mediaflowswift.com"
ROOT = os.path.realpath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), ".."))
EXCLUDED = {"README.md", "tools", "images/LICENSES.md"}
# Not pages for people: the 404 page (served at any address) and the Google Search Console ownership file.
NOT_PAGES = re.compile(r"/404\.html|/google[0-9a-f]+\.html")
problems = []


class Head(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.titles, self.descriptions, self.canonicals, self.og = [], [], [], {}
        self.noindex, self.in_title = False, False

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        if tag == "title":
            self.in_title = True
            self.titles.append("")
        elif tag == "meta" and a.get("name") == "description":
            self.descriptions.append(a.get("content", "").strip())
        elif tag == "meta" and a.get("name") == "robots" and "noindex" in a.get("content", ""):
            self.noindex = True
        elif tag == "meta" and a.get("property", "").startswith("og:"):
            self.og.setdefault(a["property"], []).append(a.get("content", "").strip())
        elif tag == "link" and "canonical" in a.get("rel", "").split():
            self.canonicals.append(a.get("href", ""))

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False

    def handle_data(self, data):
        if self.in_title:
            self.titles[-1] += data


def front_matter(text):
    end = text.find("\n---\n", 4)
    fields = {}
    for line in text[4:end].split("\n"):
        k, _, v = line.partition(":")
        v = v.strip()
        try:
            fields[k.strip()] = json.loads(v) if v.startswith('"') else v
        except ValueError:
            fields[k.strip()] = v
    return fields, text[end + 5:]


def post_title(fields):
    """The title _layouts/post.html builds: the SEO title plus as much of the blog's name as fits in 60."""
    short = fields.get("seo_title") or fields.get("title", "")
    for full in (short + " | MediaFlowSwift Blog", short + " | MediaFlowSwift"):
        if len(full) <= 60:
            return full
    return short


def render(layout, fields, url):
    """The head of a Markdown page as GitHub Pages builds it, as far as the tags checked here go."""
    text = layout.split("</head>")[0]
    text = re.sub(r"{% if page\.(\w+) %}(.*?)(?:{% else %}(.*?))?{% endif %}",
                  lambda m: m.group(2) if fields.get(m.group(1)) not in (None, "", "false") else (m.group(3) or ""),
                  text)
    text = text.replace("{{ full_title | escape }}", html.escape(post_title(fields)))
    text = text.replace("{{ site.url }}{{ og_image }}", SITE + (fields.get("og_image") or "/images/og-image.png"))
    text = text.replace("{{ site.url }}{{ page.url }}", SITE + url)
    text = re.sub(r"{{ page\.(\w+) \| escape }}", lambda m: html.escape(str(fields.get(m.group(1), ""))), text)
    return re.sub(r"{{.*?}}|{%.*?%}", "", text)


pages = {}  # url path -> (file, Head)
for dirpath, dirnames, filenames in os.walk(ROOT):
    rel_dir = os.path.relpath(dirpath, ROOT)
    dirnames[:] = [d for d in dirnames if not d.startswith((".", "_")) and os.path.normpath(os.path.join(rel_dir, d)) not in EXCLUDED]
    for name in filenames:
        rel = os.path.normpath(os.path.join(rel_dir, name))
        if name.startswith((".", "_")) or rel in EXCLUDED or not name.endswith((".html", ".md")):
            continue
        text = open(os.path.join(ROOT, rel), encoding="utf-8").read()
        if name.endswith(".html") and not text.startswith("---\n"):
            url = "/" + (rel[: -len("index.html")] if name == "index.html" else rel)
            head_html = text.split("</head>")[0]
        elif name.endswith(".md") and text.startswith("---\n"):
            fields, _ = front_matter(text)
            url = fields.get("permalink") or ("/" + rel[: -len("index.md")] if name == "index.md" else "/" + rel[:-3] + ".html")
            layout = open(os.path.join(ROOT, "_layouts", fields["layout"] + ".html"), encoding="utf-8").read()
            head_html = render(layout, fields, url)
        else:
            continue
        if NOT_PAGES.fullmatch(url):
            continue
        head = Head()
        head.feed(head_html)
        head.close()
        pages[url] = (rel, head)

titles, descriptions = {}, {}
for url, (rel, head) in sorted(pages.items()):
    title = re.sub(r"\s+", " ", head.titles[0]).strip() if head.titles else ""
    if len(head.titles) != 1 or not title:
        problems.append(f"{rel}: {len(head.titles)} titles" if len(head.titles) != 1 else f"{rel}: empty title")
    if head.noindex:
        continue
    if len(head.descriptions) != 1 or not head.descriptions[0]:
        problems.append(f"{rel}: needs one meta description that is not empty")
    if head.canonicals != [SITE + url]:
        problems.append(f"{rel}: canonical is {head.canonicals or 'missing'}, should be {SITE + url}")
    for prop in ("og:title", "og:description", "og:image"):
        if len(head.og.get(prop, [])) != 1 or not head.og[prop][0]:
            problems.append(f"{rel}: needs one {prop} that is not empty")
    titles.setdefault(title.lower(), []).append(rel)
    if head.descriptions:
        descriptions.setdefault(head.descriptions[0].lower(), []).append(rel)

for kind, seen in (("title", titles), ("description", descriptions)):
    for value, files in sorted(seen.items()):
        if value and len(files) > 1:
            problems.append(f"same {kind} on {', '.join(files)}: {value[:70]}")

print(f"{len(pages)} pages checked, {len(titles)} distinct titles, {len(descriptions)} distinct descriptions")
if problems:
    print("\n".join(problems), file=sys.stderr)
    sys.exit(1)
print("Titles, descriptions, canonicals and Open Graph tags OK.")

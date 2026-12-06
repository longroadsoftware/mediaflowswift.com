#!/usr/bin/env python3
"""Check that every image on the site is sized, described and loaded lazily unless it is on the first screen.

    python3 tools/check-images.py [site folder]

Reads every .html and .md page (layouts included). Flags:
  - an <img> without a numeric width and height (the page jumps while the image loads),
  - an <img> without alt text (alt="" is accepted only with aria-hidden="true" or role="presentation"),
  - an <img> without loading="lazy", unless it is marked as a first-screen image with fetchpriority="high"
    or loading="eager",
  - a Markdown image ![...](...), which cannot carry a width and height; write it as an <img> tag instead.
Skips the files that only talk about the site (README.md, tools/, images/LICENSES.md), as check-links.py does,
and ignores code in Markdown (`...` and ``` blocks), so a tag written as an example is not read as a real one.
A decorative image must carry aria-hidden or role="presentation" on the <img> itself.
Exits 1 if anything is flagged.
"""
import os
import re
import sys
from html.parser import HTMLParser

ROOT = os.path.realpath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), ".."))
SKIP_DIRS = {".git", "_site", "node_modules", "vendor", ".jekyll-cache"}
EXCLUDED = {"README.md", "tools", "images/LICENSES.md"}  # same set as check-links.py: about the site, not on it
MD_CODE = re.compile(r"```.*?```|~~~.*?~~~|`[^`\n]*`", re.S)
problems = []


class ImgFinder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.imgs = []

    def handle_starttag(self, tag, attrs):
        if tag == "img":
            self.imgs.append((self.getpos()[0], dict(attrs)))

    handle_startendtag = handle_starttag


def check(path, text):
    rel = os.path.relpath(path, ROOT)
    if path.endswith(".md"):  # blank out code, keeping line numbers
        text = MD_CODE.sub(lambda m: re.sub(r"[^\n]", " ", m.group()), text)
    finder = ImgFinder()
    finder.feed(text)
    for line, a in finder.imgs:
        where = f"{rel}:{line} {a.get('src', '?')}"
        for dim in ("width", "height"):
            if not re.fullmatch(r"\d+", (a.get(dim) or "").strip()):
                problems.append(f"{where}: no numeric {dim}")
        alt = a.get("alt")
        decorative = ("aria-hidden" in a and a["aria-hidden"] in (None, "", "true")) or a.get("role") == "presentation"
        if alt is None or (not alt.strip() and not decorative):
            problems.append(f"{where}: no alt text")
        loading = (a.get("loading") or "").lower()
        if loading != "lazy" and loading != "eager" and a.get("fetchpriority") != "high":
            problems.append(f'{where}: add loading="lazy" (or fetchpriority="high" if it is on the first screen)')
    if path.endswith(".md"):
        for m in re.finditer(r"!\[[^\]]*\]\([^)]*\)", text):
            line = text.count("\n", 0, m.start()) + 1
            problems.append(f"{rel}:{line}: Markdown image cannot carry width/height; use an <img> tag")


for dirpath, dirnames, filenames in os.walk(ROOT):
    rel_dir = os.path.relpath(dirpath, ROOT)
    dirnames[:] = sorted(d for d in dirnames
                         if d not in SKIP_DIRS and os.path.normpath(os.path.join(rel_dir, d)) not in EXCLUDED)
    for name in sorted(filenames):
        if name.endswith((".html", ".md")) and os.path.normpath(os.path.join(rel_dir, name)) not in EXCLUDED:
            path = os.path.join(dirpath, name)
            with open(path, encoding="utf-8") as f:
                check(path, f.read())

for p in problems:
    print(p)
print(f"{len(problems)} image problem(s)" if problems else "Images OK")
sys.exit(1 if problems else 0)

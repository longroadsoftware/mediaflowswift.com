#!/usr/bin/env python3
"""Check that every guide, comparison and alternatives page is in both sitemap.xml and llms.txt.

    python3 tools/check-llms.py [site folder]

A page is a folder under guides/, vs/ or alternatives/ with an index.md or index.html, plus the guides/ index
itself. Each one must appear by its full address (its permalink, else https://mediaflowswift.com/<path>/) in sitemap.xml and in
llms.txt, so answer engines that read llms.txt can find every guide. A page marked noindex (a forward from a moved
page) is skipped. Thank-you pages such as creators/thanks are not under these folders and are left out on purpose.
Prints each missing page and exits 1 if anything is missing.
"""
import os
import re
import sys

SITE = "https://mediaflowswift.com"
ROOT = os.path.realpath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), ".."))
SECTIONS = ("guides", "vs", "alternatives")


def page_file(folder):
    for name in ("index.md", "index.html"):
        path = os.path.join(folder, name)
        if os.path.isfile(path):
            return path
    return None


def pages():
    found = []
    for section in SECTIONS:
        base = os.path.join(ROOT, section)
        if not os.path.isdir(base):
            continue
        if page_file(base):
            found.append((f"{section}/", page_file(base)))
        for name in sorted(os.listdir(base)):
            path = page_file(os.path.join(base, name))
            if path:
                found.append((f"{section}/{name}/", path))
    return found


def read(name):
    with open(os.path.join(ROOT, name), encoding="utf-8") as f:
        return f.read()


sitemap = set(re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", read("sitemap.xml")))
llms = set(re.findall(r"https://mediaflowswift\.com/[^\s#)]*", read("llms.txt")))
problems = []
checked = 0
for rel, path in pages():
    with open(path, encoding="utf-8") as f:
        text = f.read()
    if re.search(r'name="robots"[^>]*noindex|^(?:noindex:\s*true|robots:.*noindex)', text, re.M):
        continue
    checked += 1
    permalink = re.search(r"^permalink:\s*[\"']?(/[^\s\"']*)", text, re.M)
    url = SITE + (permalink.group(1) if permalink else f"/{rel}")
    if url not in sitemap:
        problems.append(f"{rel}: not in sitemap.xml")
    if url not in llms:
        problems.append(f"{rel}: not in llms.txt")

for line in problems:
    print(line)
if problems:
    print(f"{len(problems)} problem(s) in {checked} pages")
    sys.exit(1)
print(f"OK: {checked} guide, comparison and alternatives pages are in sitemap.xml and llms.txt")

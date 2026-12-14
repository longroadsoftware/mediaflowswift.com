#!/usr/bin/env python3
"""Checks the listing badges in the home page footer (LRS-7800): each badge image is served from
this site (a /images/ path that exists, never another domain), and the Formac badge links to
formac.app without nofollow, as Formac's weekly check requires. No install:
    python3 tools/listing-badges-test.py        (from the repo root)"""
import os
import re
import sys

html = open("index.html", encoding="utf-8").read()
footer = html[html.rindex("<footer"):]
badges = re.findall(r'<a class="listing-badge" ([^>]*)><img ([^>]*)></a>', footer)
fail = 0


def ok(name, cond):
    global fail
    if not cond:
        fail += 1
        print("FAIL:", name)


def attr(tag, name):
    m = re.search(r'\b%s="([^"]*)"' % name, tag)
    return m.group(1) if m else None


ok("footer has listing badges", badges)
for a, img in badges:
    src = attr(img, "src") or ""
    ok(f"{src}: served from our domain", src.startswith("/images/") and "//" not in src)
    ok(f"{src}: file exists", os.path.isfile(src.lstrip("/")))
    ok(f"{src}: has alt, width and height", all(attr(img, k) for k in ("alt", "width", "height")))
    ok(f"{src}: link opens safely", attr(a, "target") == "_blank" and "noopener" in (attr(a, "rel") or ""))

formac = [(a, img) for a, img in badges if attr(img, "src") == "/images/formac-badge.svg"]
ok("Formac badge is in the footer", len(formac) == 1)
for a, _ in formac:
    ok("Formac badge links to https://formac.app", attr(a, "href") == "https://formac.app")
    ok("Formac link is followed (no nofollow, ugc or sponsored)",
       not re.search(r"nofollow|ugc|sponsored", attr(a, "rel") or ""))
ok("formac-badge.svg has no script or outside reference",
   not re.search(r"<script|href=|url\(|@import", open("images/formac-badge.svg", encoding="utf-8").read()))

print(f"{len(badges)} badges checked, {fail} failed")
sys.exit(1 if fail else 0)

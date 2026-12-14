#!/usr/bin/env python3
"""Walks a visitor's path through the listing badges in the home page footer (LRS-7800).
Serves this folder over HTTP, loads /, and for each badge in the footer: fetches its image as the
browser would (200, an image content type, the same bytes as the file, served from this site and
never another domain), then follows its link to the final answer (no 4xx/5xx after redirects).
Also checks the Formac badge links to formac.app without nofollow, as Formac's weekly check
requires, and that its SVG has no script or outside reference. Needs the internet. No install:
    python3 tools/listing-badges-test.py        (from the repo root)"""
import functools
import http.server
import re
import sys
import threading
import urllib.error
import urllib.request
from html.parser import HTMLParser

IMAGE_TYPES = {".svg": "image/svg+xml", ".png": "image/png"}
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/605.1.15 (KHTML, like Gecko) Safari/605.1.15"
fail = 0


def ok(name, cond, detail=""):
    global fail
    if not cond:
        fail += 1
        print("FAIL:", name, detail)


class Badges(HTMLParser):
    """Collects (link attrs, image attrs) for every <a class="listing-badge"> inside <footer>."""

    def __init__(self):
        super().__init__()
        self.in_footer, self.link, self.found = False, None, []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "footer":
            self.in_footer = True
        elif self.in_footer and tag == "a" and "listing-badge" in (attrs.get("class") or "").split():
            self.link = attrs
        elif self.link is not None and tag == "img":
            self.found.append((self.link, attrs))

    def handle_endtag(self, tag):
        if tag == "a":
            self.link = None
        elif tag == "footer":
            self.in_footer = False


def get(url, tries=2):
    """GET url, following redirects; a network error (no answer at all) is tried once more.
    Returns (status, final url, content type, body); status is None if nothing answered."""
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, r.geturl(), r.headers.get_content_type(), r.read()
    except urllib.error.HTTPError as e:
        return e.code, e.geturl(), e.headers.get_content_type(), b""
    except (urllib.error.URLError, OSError) as e:
        return get(url, tries - 1) if tries > 1 else (None, url, None, str(e).encode())


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory="."))
threading.Thread(target=server.serve_forever, daemon=True).start()
site = f"http://127.0.0.1:{server.server_port}"

status, _, ctype, page = get(site + "/")
ok("home page loads", status == 200 and ctype == "text/html", f"({status} {ctype})")
parser = Badges()
parser.feed(page.decode("utf-8", "replace"))
badges = parser.found
ok("footer has listing badges", badges)

for a, img in badges:
    src, href = img.get("src") or "", a.get("href") or ""
    ok(f"{src}: served from our domain", src.startswith("/images/") and "//" not in src)
    ok(f"{src}: has alt, width and height", all(img.get(k) for k in ("alt", "width", "height")))
    ok(f"{href}: link opens safely", a.get("target") == "_blank" and "noopener" in (a.get("rel") or ""))
    status, _, ctype, body = get(site + src)
    want = IMAGE_TYPES.get(src[src.rfind("."):])
    ok(f"{src}: image loads", status == 200 and ctype == want, f"({status} {ctype}, want 200 {want})")
    if status == 200:
        with open(src.lstrip("/"), "rb") as f:
            ok(f"{src}: served bytes match the file", body == f.read())
    image_status = status
    status, final, _, err = get(href)
    ok(f"{href}: link reaches a working page", status is not None and status < 400,
       f"({status} at {final} {err.decode(errors='replace')[:80]})")
    print(f"badge {src}: image -> {image_status}; link {href} -> {status} {final}")

formac = [(a, img) for a, img in badges if img.get("src") == "/images/formac-badge.svg"]
ok("Formac badge is in the footer", len(formac) == 1)
for a, _ in formac:
    ok("Formac badge links to https://formac.app", a.get("href") == "https://formac.app")
    ok("Formac link is followed (no nofollow, ugc or sponsored)",
       not re.search(r"nofollow|ugc|sponsored", a.get("rel") or ""))
svg = get(site + "/images/formac-badge.svg")[3].decode("utf-8", "replace")
ok("formac-badge.svg has no script or outside reference",
   svg.startswith("<svg") and not re.search(r"<script|href=|url\(|@import", svg))

server.shutdown()
print(f"{len(badges)} badges checked, {fail} failed")
sys.exit(1 if fail else 0)

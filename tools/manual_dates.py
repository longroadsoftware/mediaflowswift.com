#!/usr/bin/env python3
"""The published and updated date of every manual page, kept in _data/manual_dates.json.

    python3 tools/manual_dates.py [site folder]

tools/import-guide.py calls dates() on every import: a page keeps its dates unless its text changed, when it is
updated today; a new page is published today. _layouts/manual.html reads the file for the page's visible date line
and its TechArticle datePublished/dateModified, and the manual's sitemap <lastmod> is the page's updated date.

A page's updated date is never older than the last git commit to its file, so a chapter edited by hand (not through
the import) still shows when it last changed; the tool warns when the sitemap <lastmod> it was given is older.

Run on its own, it (re)writes the file and the manual's sitemap <lastmod> dates for the manual pages already in the
site without importing anything: a page keeps the dates the file has, a page missing from it is published on the day
git first saw its file, and its updated date is the latest of the file's, the sitemap's and git's.
"""
import datetime
import json
import os
import re
import subprocess
import sys

DATES = "_data/manual_dates.json"
SITE = "https://mediaflowswift.com"
MARK = "generated: tools/import-guide.sh"


def git_days(root, path, *args):
    """The days (newest first) of the git commits to the file that match args, or [] (a new page, or no git)."""
    try:
        return subprocess.run(["git", "-C", root, "log", *args, "--format=%as", "--", path],
                              capture_output=True, text=True, check=True).stdout.split()
    except (OSError, subprocess.CalledProcessError):
        return []


def first_commit(root, path):
    """The day git first saw the file, or None."""
    return (git_days(root, path, "--follow", "--diff-filter=A") or [None])[-1]


def last_commit(root, path):
    """The day of the last git commit to the file, or None."""
    return (git_days(root, path, "-1") or [None])[0]


def is_day(value):
    try:
        return datetime.date.fromisoformat(value).isoformat() == value
    except (TypeError, ValueError):
        return False


def dates(root, paths, changed, lastmods, today):
    """URL -> {"published", "updated"} for the manual pages at paths (relative to root, ".../index.md").

    changed(path) says whether the page's text is new or different; lastmods maps a full URL to its sitemap date."""
    file = os.path.join(root, DATES)
    old = {}
    if os.path.isfile(file):
        try:
            old = json.load(open(file, encoding="utf-8"))
        except ValueError as e:
            raise SystemExit(f"{DATES} is not readable: {e}")
    out = {}
    for path in paths:
        url = "/" + path[: -len("index.md")]
        prev = old.get(url) if isinstance(old.get(url), dict) else {}
        published = prev.get("published") if is_day(prev.get("published")) else None
        published = published or first_commit(root, path) or today
        if changed(path):
            updated = today
        else:
            lastmod, edited = lastmods.get(SITE + url), last_commit(root, path)
            if is_day(lastmod) and is_day(edited) and lastmod < edited:
                print(f"warning: sitemap.xml lastmod {lastmod} for {url} is older than its last edit {edited}",
                      file=sys.stderr)
            updated = max((d for d in (prev.get("updated"), lastmod, edited) if is_day(d)), default=today)
        out[url] = {"published": published, "updated": max(published, updated)}
    return out


def write(root, data):
    os.makedirs(os.path.join(root, os.path.dirname(DATES)), exist_ok=True)
    with open(os.path.join(root, DATES), "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, sort_keys=True)
        f.write("\n")


def main():
    root = os.path.realpath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), ".."))
    paths = []
    for path in ["manual/index.md"] + sorted(f"manual/{d}/index.md" for d in os.listdir(os.path.join(root, "manual"))):
        full = os.path.join(root, path)
        if os.path.isfile(full) and MARK in open(full, encoding="utf-8").read().split("\n---\n", 1)[0]:
            paths.append(path)
    sitemap = open(os.path.join(root, "sitemap.xml"), encoding="utf-8").read()
    lastmods = dict(re.findall(r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", sitemap))
    data = dates(root, paths, lambda path: False, lastmods, datetime.date.today().isoformat())
    write(root, data)
    for url, day in data.items():
        sitemap = sitemap.replace(f"<loc>{SITE}{url}</loc><lastmod>{lastmods.get(SITE + url)}</lastmod>",
                                  f"<loc>{SITE}{url}</loc><lastmod>{day['updated']}</lastmod>")
    with open(os.path.join(root, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(sitemap)
    print(f"{DATES} and sitemap.xml: dates for {len(data)} manual pages")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Tests for tools/manual_dates.py. Run: python3 tools/manual-dates-tests.py"""
import json
import os
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import manual_dates  # noqa: E402

PAGE = "manual/intro/index.md"
URL = "/manual/intro/"
FULL = manual_dates.SITE + URL


def git(root, *args, day=None):
    env = dict(os.environ, GIT_AUTHOR_DATE=f"{day}T12:00:00", GIT_COMMITTER_DATE=f"{day}T12:00:00") if day else None
    subprocess.run(["git", "-C", root, *args], check=True, capture_output=True, env=env)


def commit(root, text, day):
    os.makedirs(os.path.join(root, "manual/intro"), exist_ok=True)
    with open(os.path.join(root, PAGE), "w", encoding="utf-8") as f:
        f.write(text)
    git(root, "add", PAGE)
    git(root, "-c", "user.name=t", "-c", "user.email=t@t", "commit", "-qm", text, day=day)


class Dates(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = self.tmp.name
        git(self.root, "init", "-q")
        commit(self.root, "one", "2026-09-29")
        commit(self.root, "two", "2026-12-05")

    def tearDown(self):
        self.tmp.cleanup()

    def run_dates(self, changed=False, lastmods=None, today="2026-12-20"):
        return manual_dates.dates(self.root, [PAGE], lambda path: changed, lastmods or {}, today)[URL]

    def test_published_is_the_first_commit(self):
        self.assertEqual(self.run_dates()["published"], "2026-09-29")

    def test_a_hand_edit_after_the_sitemap_date_wins(self):
        self.assertEqual(self.run_dates(lastmods={FULL: "2026-11-24"})["updated"], "2026-12-05")

    def test_a_newer_sitemap_date_is_kept(self):
        self.assertEqual(self.run_dates(lastmods={FULL: "2026-12-08"})["updated"], "2026-12-08")

    def test_a_changed_page_is_updated_today(self):
        self.assertEqual(self.run_dates(changed=True)["updated"], "2026-12-20")

    def test_kept_dates_are_never_moved_back(self):
        manual_dates.write(self.root, {URL: {"published": "2026-09-01", "updated": "2026-12-10"}})
        self.assertEqual(self.run_dates(), {"published": "2026-09-01", "updated": "2026-12-10"})

    def test_write_is_sorted_json(self):
        manual_dates.write(self.root, {"/b/": {}, "/a/": {}})
        text = open(os.path.join(self.root, manual_dates.DATES), encoding="utf-8").read()
        self.assertLess(text.index('"/a/"'), text.index('"/b/"'))
        self.assertEqual(json.loads(text), {"/a/": {}, "/b/": {}})


if __name__ == "__main__":
    unittest.main()

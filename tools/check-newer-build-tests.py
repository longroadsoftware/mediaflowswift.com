#!/usr/bin/env python3
"""Tests for tools/check-newer-build.py. Run: python3 tools/check-newer-build-tests.py"""
import importlib.util
import json
import os
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "check-newer-build.py")
spec = importlib.util.spec_from_file_location("check_newer_build", SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

LIVE = {"version": "1.12.3", "build": 417}


class Verdict(unittest.TestCase):
    def test_a_higher_build_passes(self):
        self.assertIsNone(module.verdict(LIVE, "1.13", "420"))

    def test_the_same_release_again_is_a_rerun(self):
        self.assertIsNone(module.verdict(LIVE, "1.12.3", "417"))

    def test_the_same_build_under_a_new_version_is_refused(self):
        self.assertIn("not above", module.verdict(LIVE, "1.13", "417"))

    def test_a_lower_build_is_refused(self):
        self.assertIn("not above", module.verdict(LIVE, "1.13", "416"))

    def test_a_build_that_is_not_a_number_is_refused(self):
        self.assertIn("whole number", module.verdict(LIVE, "1.13", "4.2"))

    def test_a_live_manifest_without_a_build_is_refused(self):
        self.assertIn("no whole-number build", module.verdict({"version": "1.12.3"}, "1.13", "420"))


class CommandLine(unittest.TestCase):
    def run_script(self, live_text, *args):
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as handle:
            handle.write(live_text)
        try:
            return subprocess.run([sys.executable, SCRIPT, handle.name, *args], capture_output=True, text=True)
        finally:
            os.unlink(handle.name)

    def test_exit_codes(self):
        self.assertEqual(self.run_script(json.dumps(LIVE), "1.13", "420").returncode, 0)
        self.assertEqual(self.run_script(json.dumps(LIVE), "1.13", "400").returncode, 1)
        self.assertEqual(self.run_script("not json", "1.13", "420").returncode, 1)


if __name__ == "__main__":
    unittest.main()

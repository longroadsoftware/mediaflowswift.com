#!/usr/bin/env python3
"""Tests for tools/check-trial-card.py. Run: python3 tools/check-trial-card-tests.py"""
import importlib.util
import os
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "check-trial-card.py")
spec = importlib.util.spec_from_file_location("check_trial_card", SCRIPT)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

CLAIMS = [
    "The 14-day trial needs no card.",
    "No card required.",
    "no credit card needed",
    "No card is asked for.",
    "Try it free, no card up front.",
    "Start the trial without a card.",
    "Start the trial without entering a credit card.",
    "The trial doesn't ask for a card.",
    "We never ask for your credit card.",
    "The trial never asks for a card.",
    "It does not need a payment card.",
    "A card-free trial.",
    "No&nbsp;card required.",
    "Fourteen days, no\ncredit card.",
]
ALLOWED = [
    "No card maker promises a fixed shelf life.",
    "Bring enough cards, so no card has to be erased before its footage is safe.",
    "It checks each copy, so no card gets erased while it holds the only copy.",
    "what to check when the Import sheet shows no card or no files",
    "the Import sheet's “No card selected” message",
    "| Your editing app | No card verification | Full review |",
    "Hailo asks for a card at sign-up.",
    "Without a laptop, stop reusing cards.",
    "Clear Card deletes only the clips it has proved.",
    "Keep the card free of old clips.",
    "so no card file or original is removed on its say-so.",
    "Plans are bought on the website; the app never asks for a card.",
]


class Claims(unittest.TestCase):
    def test_every_trial_phrasing_is_caught(self):
        for text in CLAIMS:
            with self.subTest(text=text):
                self.assertEqual(len(list(module.claims(text))), 1)

    def test_memory_card_uses_are_allowed(self):
        for text in ALLOWED:
            with self.subTest(text=text):
                self.assertEqual(list(module.claims(text)), [])

    def test_a_claim_reports_its_line(self):
        self.assertEqual(list(module.claims("one\ntwo\nno card required"))[0][0], 3)


class Run(unittest.TestCase):
    def run_on(self, files):
        with tempfile.TemporaryDirectory() as root:
            for name, text in files.items():
                path = os.path.join(root, name)
                os.makedirs(os.path.dirname(path), exist_ok=True)
                with open(path, "w", encoding="utf-8") as handle:
                    handle.write(text)
            return subprocess.run([sys.executable, SCRIPT, root], capture_output=True, text=True)

    def test_a_claim_fails_the_check(self):
        result = self.run_on({"guides/a/index.md": "ok\nNo credit card needed.\n"})
        self.assertEqual(result.returncode, 1)
        self.assertIn("guides/a/index.md:2", result.stdout)

    def test_a_clean_site_passes(self):
        result = self.run_on({"index.html": "<p>No card maker says so.</p>", "tools/x.py": "no card required"})
        self.assertEqual(result.returncode, 0, result.stdout)


if __name__ == "__main__":
    unittest.main()

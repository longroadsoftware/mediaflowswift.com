#!/usr/bin/env python3
"""Fail on any page that says the free trial needs no card.

    python3 tools/check-trial-card.py [site folder]

The trial wording no longer promises "no card", so a new or imported page must not bring it back in any phrasing:
no card, no credit card, no card required / needed / asked for / up front, needs no card, without a card, doesn't
ask for a card. Memory cards are a different thing, so the phrase that follows allows "no card maker", "so no card
gets erased", "the Import sheet shows no card", the "No card selected" message, "No card verification" and "no
card file". "The app never asks for a card" is about paying on the website, so the word before it allows that one.
Checks every .md, .html, .txt, .json, .js, .yml and .xml file outside tools/ and the build folders, matching across
line breaks; the generated cloudflare/ask-index.js and README.md are skipped.
Prints each hit as file:line and exits 1 if there is any.
"""
import os
import re
import sys

ROOT = os.path.realpath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), ".."))
EXTENSIONS = (".md", ".html", ".txt", ".json", ".js", ".yml", ".xml")
SKIP_DIRS = {"tools", "_site", "node_modules", "vendor", ".git", ".jekyll-cache"}
SKIP_FILES = {
    os.path.join("cloudflare", "ask-index.js"),  # built from the pages on deploy, not in git
    "README.md",  # describes this check, so it quotes the phrases
}

S = r"(?:\s|&nbsp;)+"
CARD = rf"(?:(?:credit|debit|payment|bank)(?:-|{S}))?cards?"
CLAIMS = re.compile(
    "|".join([
        rf"\bno{S}{CARD}\b",
        rf"\bwithout{S}(?:(?:a|any|your|entering{S}a|giving{S}a){S})?{CARD}\b",
        rf"\b(?:do(?:es)?n[’']t|do(?:es)?{S}not|never|won[’']t|will{S}not){S}(?:need|ask|require)s?{S}"
        rf"(?:for{S})?(?:(?:a|any|your){S})?{CARD}\b",
        rf"\b{CARD}-free\b",
    ]),
    re.IGNORECASE,
)
# Memory-card uses of "no card": the words that follow make them about the card in the camera, not about paying.
ALLOWED_AFTER = re.compile(
    rf"{S}(?:maker|makers|has{S}to|gets{S}erased|is{S}erased|selected|verification|files?|or{S}no{S}files)\b",
    re.IGNORECASE,
)
# "The app never asks for a card" is about paying on the website, not about the trial.
ALLOWED_BEFORE = re.compile(rf"\bapp{S}$", re.IGNORECASE)


def claims(text):
    """Yield (line, phrase) for every trial "no card" claim in text."""
    for match in CLAIMS.finditer(text):
        before = text[max(0, match.start() - 20):match.start()]
        if ALLOWED_AFTER.match(text, match.end()) or ALLOWED_BEFORE.search(before):
            continue
        yield text.count("\n", 0, match.start()) + 1, " ".join(match.group(0).replace("&nbsp;", " ").split())


def files(root):
    for folder, dirs, names in os.walk(root):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith("."))
        for name in sorted(names):
            path = os.path.join(folder, name)
            if name.endswith(EXTENSIONS) and os.path.relpath(path, root) not in SKIP_FILES:
                yield path


def main():
    hits = 0
    for path in files(ROOT):
        with open(path, encoding="utf-8", errors="replace") as handle:
            text = handle.read()
        for line, phrase in claims(text):
            print(f"{os.path.relpath(path, ROOT)}:{line}: \"{phrase}\"")
            hits += 1
    print(f"{hits} trial 'no card' claim(s) found." if hits else "No trial 'no card' claims found.")
    return 1 if hits else 0


if __name__ == "__main__":
    sys.exit(main())

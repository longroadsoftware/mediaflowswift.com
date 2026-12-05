#!/usr/bin/env python3
"""check-newer-build.py: refuse a release whose build is not above the one the website offers now (#954 F7).

The app's updater offers an update only when its build is greater than the running one, so a release with a lower
or equal build is published and then silently never offered. The same version and build as the live one is a re-run
of publish-release.sh, and passes.

Usage: tools/check-newer-build.py <live latest.json> <version> <build>
Exit 0: newer, or a re-run. Exit 1: refuse. Tests: tools/check-newer-build-tests.py.
"""
import json
import sys


def verdict(live, version, build):
    """None when the release may go out, else the reason it may not."""
    if not build.isdigit():
        return f"build '{build}' is not a whole number"
    if not isinstance(live, dict):
        return "the live latest.json is not an object"
    live_build, live_version = live.get("build"), live.get("version")
    if not isinstance(live_build, int):
        return f"the live latest.json has no whole-number build ({live_build!r})"
    if int(build) == live_build and version == live_version:
        return None
    if int(build) <= live_build:
        return (f"build {build} ({version}) is not above the live build {live_build} ({live_version}); "
                "the app would never offer it. Raise CFBundleVersion and rebuild")
    return None


def main(argv):
    if len(argv) != 4:
        print("usage: tools/check-newer-build.py <live latest.json> <version> <build>", file=sys.stderr)
        return 1
    try:
        with open(argv[1]) as handle:
            live = json.load(handle)
    except (OSError, ValueError) as error:
        print(f"could not read the live latest.json ({error})", file=sys.stderr)
        return 1
    problem = verdict(live, argv[2], argv[3])
    if problem:
        print(problem, file=sys.stderr)
        return 1
    print(f"build {argv[3]} is newer than the live {live['build']}" if int(argv[3]) > live["build"]
          else f"build {argv[3]} is the live one again (a re-run)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))

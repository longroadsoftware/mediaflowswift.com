#!/bin/bash
# Publish a MediaFlowSwift release for the app's web updater (VideoProductionManager #560).
#
#   bash tools/publish-release.sh <notarized-and-stapled MediaFlowswift.app> <CHANGELOG.md>
#
# The zip lives only on the GitHub Release v<version>, never in git (#141: each committed zip added ~49 MB to the
# repo's history and was never served). The app's updater downloads the manifest "url" on this site, which the
# Worker answers by streaming the Release asset back with status 200 (the updater refuses redirects, and GitHub
# Release assets always redirect). The website's Download button uses the Release address (manifest "download"),
# because GitHub counts those downloads:
#   gh api repos/longroadsoftware/mediaflowswift.com/releases --jq '.[].assets[] | "\(.name) \(.download_count)"'
# The Release is made first and is required: if it cannot be made, nothing is published. latest.json's size and
# sha256 come from the Release asset downloaded back, so a re-run (Release already there) still describes the bytes
# the Worker streams, and the site address must answer 200 with those same bytes first. A re-run is safe.
# The What's New page (changes/index.html, and its sitemap line) is written from the same change log by
# tools/import-changelog.py before anything is published: a change log it cannot read, or whose newest
# version is not this one, stops the release here. downloads/CHANGELOG.md itself is copied unchanged.
# Before that it also refuses an app not signed to the Developer ID requirement, one whose licence keys are not the
# live ones, one without this change log inside it, and one whose build is not above the live latest.json's
# (the same version and build again is a re-run, and is allowed).
# latest.json is signed with the update key after its last change (tools/update-signing.sh says when, and when not).
# Run it AFTER stapling.
set -u
APP="${1:?the stapled .app}"
LOG="${2:?CHANGELOG.md}"
SITE="$(cd "$(dirname "$0")/.." && pwd)"
REPO="longroadsoftware/mediaflowswift.com"
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

PLIST="$APP/Contents/Info.plist"
VERSION=$(/usr/libexec/PlistBuddy -c "Print :CFBundleShortVersionString" "$PLIST") || { echo "no version in $PLIST"; exit 1; }
BUILD=$(/usr/libexec/PlistBuddy -c "Print :CFBundleVersion" "$PLIST") || { echo "no build in $PLIST"; exit 1; }
[[ "$VERSION" =~ ^[0-9]+(\.[0-9]+){0,3}$ ]] || { echo "version '$VERSION' is not digits and dots"; exit 1; }
xcrun stapler validate "$APP" >/dev/null 2>&1 || { echo "$APP is not stapled; staple before publishing"; exit 1; }
# Four checks the app's updater would otherwise make silently, by never offering the update (VideoProductionManager
# #954 F7). Both scripts come from the release worktree whose CHANGELOG.md this is, so the rules stay in one place.
TREE="$(cd "$(dirname "$LOG")" && pwd)"
CHECKS="$TREE/MediaFlowSwift/scripts/release-checks.sh"
KEYS="$TREE/MediaFlowSwift/scripts/check_licence_keys.py"
[[ -f "$CHECKS" && -f "$KEYS" ]] || { echo "$TREE is not a MediaFlowSwift release worktree; pass its CHANGELOG.md"; exit 1; }
REQUIREMENT=$(bash "$CHECKS" requirement) || { echo "could not read the Developer ID requirement"; exit 1; }
codesign --verify --deep --strict -R="$REQUIREMENT" "$APP" 2>/dev/null \
  || { echo "$APP is not signed with the Developer ID the updater accepts"; exit 1; }
EXE=$(/usr/libexec/PlistBuddy -c "Print :CFBundleExecutable" "$PLIST") || { echo "no executable in $PLIST"; exit 1; }
python3 "$KEYS" "$APP/Contents/MacOS/$EXE" || { echo "the licence keys in $APP are not the live ones"; exit 1; }
source "$SITE/tools/update-signing.sh" || exit 1
update_signing_check "$SITE" "$TREE" || exit 1
cmp -s "$APP/Contents/Resources/CHANGELOG.md" "$LOG" \
  || { echo "the CHANGELOG.md inside $APP is missing or is not $LOG"; exit 1; }
curl -fsS --max-time 30 https://mediaflowswift.com/downloads/latest.json -o "$WORK/live.json" \
  || { echo "could not read the live latest.json, so the build could not be compared"; exit 1; }
python3 "$SITE/tools/check-newer-build.py" "$WORK/live.json" "$VERSION" "$BUILD" || exit 1
python3 "$SITE/tools/import-changelog.py" "$LOG" "$SITE" --newest "$VERSION" \
  || { echo "the What's New page could not be made from $LOG; nothing was published"; exit 1; }

NAME="MediaFlowswift-$VERSION.zip"
ZIP="$WORK/$NAME"
ditto -c -k --norsrc --noextattr --keepParent "$APP" "$ZIP" || { echo "zip failed"; exit 1; }
URL="https://mediaflowswift.com/downloads/$NAME"
TAG="v$VERSION"
ASSET="https://github.com/$REPO/releases/download/$TAG/$NAME"

# The only copy of the zip. A release that already exists is left alone; its asset is what latest.json describes.
if ! gh release view "$TAG" --repo "$REPO" >/dev/null 2>&1; then
  gh release create "$TAG" "$ZIP" --repo "$REPO" --title "MediaFlowSwift $VERSION" \
    --notes "Build $BUILD. Notarized. What is new: https://mediaflowswift.com/changes/#v${VERSION//./-}" \
    || { echo "the GitHub Release could not be made; nothing was published"; exit 1; }
fi
curl -fsSL --max-time 600 "$ASSET" -o "$WORK/served.zip" || { echo "could not download $ASSET back; nothing was published"; exit 1; }
SIZE=$(stat -f %z "$WORK/served.zip")
SHA=$(shasum -a 256 "$WORK/served.zip" | awk '{print $1}')

# Then the address the manifest names, the one the app's updater uses: it must answer 200 itself (no redirect) with
# these very bytes, or every Mac checking for updates would get a 404 or a failed hash.
CODE=$(curl -sS --max-time 600 --max-redirs 0 -o "$WORK/site.zip" -w '%{http_code}' "$URL") \
  || { echo "could not download $URL; nothing was published"; exit 1; }
[[ "$CODE" == 200 ]] || { echo "$URL answered $CODE, not 200 (is the Worker route deployed?); nothing was published"; exit 1; }
SITE_SHA=$(shasum -a 256 "$WORK/site.zip" | awk '{print $1}')
[[ "$SITE_SHA" == "$SHA" ]] || { echo "$URL serves a different file ($SITE_SHA, not $SHA); nothing was published"; exit 1; }

mkdir -p "$SITE/downloads" || exit 1
cp "$LOG" "$SITE/downloads/CHANGELOG.md" || { echo "change log copy failed"; exit 1; }
cat > "$SITE/downloads/latest.json" <<EOF
{"version":"$VERSION","build":$BUILD,"url":"$URL","size":$SIZE,"sha256":"$SHA","notesURL":"https://mediaflowswift.com/downloads/CHANGELOG.md","published":"$(date -u +%Y-%m-%d)","download":"$ASSET"}
EOF
python3 - "$SITE/downloads/latest.json" "$WORK/served.zip" <<'PY' || exit 1
import hashlib, json, os, sys
m = json.load(open(sys.argv[1]))
assert m["build"] > 0 and len(m["sha256"]) == 64 and m["url"].startswith("https://mediaflowswift.com/downloads/"), m
assert os.path.getsize(sys.argv[2]) == m["size"], "size"
assert hashlib.sha256(open(sys.argv[2], "rb").read()).hexdigest() == m["sha256"], "hash"
assert m["download"].startswith("https://github.com/longroadsoftware/mediaflowswift.com/releases/download/"), m
print("manifest ok:", m["version"], m["build"], m["size"], "bytes")
PY
update_signing_sign "$SITE" || exit 1

cd "$SITE" || exit 1
git add -A downloads changes sitemap.xml || exit 1
if git diff --cached --quiet; then
  echo "nothing changed under downloads/ or changes/ (already published?)"
else
  git commit -q -m "release: MediaFlowSwift $VERSION (build $BUILD)" || exit 1
fi
git push -q || { echo "push failed; the files are committed locally, run the script again when online"; exit 1; }

echo "published $VERSION ($BUILD): $URL"

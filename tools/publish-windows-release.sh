#!/bin/bash
# Publish a MediaFlowSwift for Windows release (LRS-8707), the Windows half of tools/publish-release.sh.
#
#   bash tools/publish-windows-release.sh <MediaFlowSwift-<version>.msi> <version> <build>
#
# Writes downloads/latest-windows.json, the file the Windows app's Check for Updates reads (UpdateSetup.WebsiteFeed in
# VideoProductionManager) and the download page's Windows card shows: link, size and the installer's SHA-256. Windows
# 1.0 is not code-signed yet (LRS-574), so that SHA-256 on mediaflowswift.com is the only way a person can tell our
# installer from a repacked one. It is worked out here from the very file that is published, and checked again
# against the copies GitHub and mediaflowswift.com serve, so the page can never show a hash for a different file.
#
# The installer is over Cloudflare's 25 MiB asset limit, so it goes only on the GitHub Release windows-v<version>
# (tag kept apart from the Mac's v<version>) and the Worker streams it at /downloads/windows/<name>, never in git
# (docs/release-zip-hosting.md, option B). The release is made first, so the manifest never names a file that is not
# there yet. A re-run is safe. Needs gh, curl and python3; runs on a Mac or in Git Bash on Windows.
# The app takes any https://mediaflowswift.com address ending in .msi and needs no notesURL (UpdateManifest.Decode,
# InstallerKind.Of in VideoProductionManager), so the manifest below names neither more nor less.
set -u
MSI="${1:?the .msi installer}"
VERSION="${2:?version, e.g. 1.16}"
BUILD="${3:?build number}"
SITE="$(cd "$(dirname "$0")/.." && pwd)"
REPO="longroadsoftware/mediaflowswift.com"
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
command -v python3 >/dev/null || { echo "python3 not found (in Git Bash on Windows, install Python and make python3 work)"; exit 1; }
# Prints a file's SHA-256, read in 1 MiB pieces so a big installer is not loaded whole.
sha256_of() {
  python3 -c 'import hashlib,sys
h = hashlib.sha256()
with open(sys.argv[1], "rb") as f:
    for b in iter(lambda: f.read(1 << 20), b""): h.update(b)
print(h.hexdigest())' "$1"
}

# At least one dot: the Worker only streams MediaFlowSwift-<n.n...>.msi (cloudflare/worker.js), so "2" would be a 404.
[[ "$VERSION" =~ ^[0-9]+(\.[0-9]+){1,3}$ ]] || { echo "version '$VERSION' must be digits with 1 to 3 dots, e.g. 1.16"; exit 1; }
[[ "$BUILD" =~ ^[1-9][0-9]*$ ]] || { echo "build '$BUILD' is not a whole number above 0"; exit 1; }
NAME="MediaFlowSwift-$VERSION.msi"
[[ -f "$MSI" ]] || { echo "no installer at $MSI"; exit 1; }
[[ "$(basename "$MSI")" == "$NAME" ]] || { echo "the installer must be named $NAME (the page and the app link to that name)"; exit 1; }

# The live manifest's build must be below this one, or the app never offers it. No live file yet is the first release.
CODE=$(curl -sS --max-time 30 -o "$WORK/live.json" -w '%{http_code}' https://mediaflowswift.com/downloads/latest-windows.json) \
  || { echo "could not read the live latest-windows.json, so the build could not be compared"; exit 1; }
if [[ "$CODE" == 200 ]]; then
  python3 "$SITE/tools/check-newer-build.py" "$WORK/live.json" "$VERSION" "$BUILD" || exit 1
elif [[ "$CODE" == 404 ]]; then
  echo "no live latest-windows.json: this is the first Windows release"
else
  echo "the live latest-windows.json answered $CODE, so the build could not be compared"; exit 1
fi

SIZE=$(python3 -c 'import os,sys; print(os.path.getsize(sys.argv[1]))' "$MSI") && SHA=$(sha256_of "$MSI") \
  || { echo "could not read $MSI"; exit 1; }
# The app refuses a download over 300 MiB (UpdateManifest.MaximumDownloadBytes); say so now, not on customers' PCs.
(( SIZE > 0 && SIZE <= 314572800 )) || { echo "$NAME is $SIZE bytes; the app takes 1 byte to 300 MiB"; exit 1; }
TAG="windows-v$VERSION"
URL="https://mediaflowswift.com/downloads/windows/$NAME"
ASSET="https://github.com/$REPO/releases/download/$TAG/$NAME"
NOTES="Build $BUILD. SHA-256 $SHA. Download it from $URL and check that its SHA-256 matches before you run it."

# The only copy anyone downloads. An existing release is not made again; it is finished below and must hold this file.
if ! gh release view "$TAG" --repo "$REPO" >/dev/null 2>&1; then
  gh release create "$TAG" "$MSI" --repo "$REPO" --title "MediaFlowSwift for Windows $VERSION" --notes "$NOTES" \
    || { echo "the GitHub Release could not be made; nothing was published"; exit 1; }
fi
# gh makes the Release as a draft, uploads, then publishes it, so a failed upload leaves a draft without the
# installer, or with a half-uploaded one (state not "uploaded"). A re-run finishes that: it uploads the installer
# (replacing a broken one, or a draft's different one) unless this one is there, rewrites the notes, and publishes a
# draft. Tested in publish-windows-release-tests.sh.
INFO=$(gh release view "$TAG" --repo "$REPO" --json isDraft,assets \
  --jq '(.isDraft | tostring), (.assets[] | select(.state == "uploaded") | .name)') \
  || { echo "could not read the GitHub Release $TAG; nothing was published"; exit 1; }
UPLOAD=yes
if tail -n +2 <<<"$INFO" | grep -qxF "$NAME"; then
  UPLOAD=no
  # A draft's complete installer may be from an earlier run with other bytes (LRS-9717). Publishing it first would put
  # the wrong installer live before the check below, so its hash is checked now, while nobody can download it, and a
  # different one is replaced. gh signs in, so it can fetch a draft's asset; curl cannot.
  if [[ "$(head -n 1 <<<"$INFO")" == true ]]; then
    gh release download "$TAG" --repo "$REPO" --pattern "$NAME" --dir "$WORK/draft" \
      || { echo "could not download $NAME from the draft Release $TAG to check it; nothing was published"; exit 1; }
    DRAFT_SHA=$(sha256_of "$WORK/draft/$NAME") || { echo "could not hash $NAME from the draft $TAG"; exit 1; }
    if [[ "$DRAFT_SHA" != "$SHA" ]]; then
      echo "the draft Release $TAG holds a different $NAME ($DRAFT_SHA, not $SHA); replacing it"
      UPLOAD=yes
    fi
  fi
fi
if [[ "$UPLOAD" == yes ]]; then
  gh release upload "$TAG" "$MSI" --repo "$REPO" --clobber \
    || { echo "could not upload $NAME to the GitHub Release $TAG; nothing was published"; exit 1; }
fi
# The notes tell people which SHA-256 to check, and an earlier run wrote them for its own installer. So they are
# rewritten for this one in the same call that publishes a draft, and also when a published Release just got its file.
if [[ "$(head -n 1 <<<"$INFO")" == true || "$UPLOAD" == yes ]]; then
  gh release edit "$TAG" --repo "$REPO" --notes "$NOTES" --draft=false \
    || { echo "could not update the notes of the GitHub Release $TAG and publish it; latest-windows.json was not written"; exit 1; }
fi
curl -fsSL --max-time 600 "$ASSET" -o "$WORK/served.msi" || { echo "could not download $ASSET back to check it"; exit 1; }
SERVED=$(sha256_of "$WORK/served.msi") || { echo "could not hash the downloaded $ASSET"; exit 1; }
[[ "$SERVED" == "$SHA" ]] || { echo "the Release $TAG holds a different $NAME ($SERVED, not $SHA); nothing was published"; exit 1; }

# Then the address the manifest names, the one customers and the app's updater use: it must answer 200 itself (the
# updater refuses redirects) with these very bytes, or the manifest would point every Windows customer at a 404.
CODE=$(curl -sS --max-time 600 --max-redirs 0 -o "$WORK/site.msi" -w '%{http_code}' "$URL") \
  || { echo "could not download $URL; nothing was published"; exit 1; }
[[ "$CODE" == 200 ]] || { echo "$URL answered $CODE, not 200 (is the Worker route deployed?); nothing was published"; exit 1; }
SITE_SHA=$(sha256_of "$WORK/site.msi") || { echo "could not hash the download from $URL"; exit 1; }
[[ "$SITE_SHA" == "$SHA" ]] || { echo "$URL serves a different file ($SITE_SHA, not $SHA); nothing was published"; exit 1; }

cat > "$SITE/downloads/latest-windows.json" <<EOF
{"version":"$VERSION","build":$BUILD,"url":"$URL","size":$SIZE,"sha256":"$SHA","published":"$(date -u +%Y-%m-%d)","download":"$ASSET"}
EOF
python3 - "$SITE/downloads/latest-windows.json" "$MSI" <<'PY' || exit 1
import hashlib, json, os, sys
m = json.load(open(sys.argv[1]))
assert m["build"] > 0 and len(m["sha256"]) == 64 and m["url"].startswith("https://mediaflowswift.com/downloads/windows/"), m
assert os.path.getsize(sys.argv[2]) == m["size"], "size"
assert hashlib.sha256(open(sys.argv[2], "rb").read()).hexdigest() == m["sha256"], "hash"
print("manifest ok:", m["version"], m["build"], m["size"], "bytes", m["sha256"])
PY

cd "$SITE" || exit 1
git add downloads/latest-windows.json || exit 1
if git diff --cached --quiet; then
  echo "downloads/latest-windows.json is unchanged (already published?)"
else
  git commit -q -m "release: MediaFlowSwift for Windows $VERSION (build $BUILD)" || exit 1
fi
git push -q || { echo "push failed; the manifest is committed locally, run the script again when online"; exit 1; }

echo "published Windows $VERSION ($BUILD): $URL"
echo "SHA-256 $SHA"

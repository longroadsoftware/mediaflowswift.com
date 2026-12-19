#!/bin/bash
# Publish a MediaFlowSwift for Windows release (LRS-8707), the Windows half of tools/publish-release.sh.
#
#   bash tools/publish-windows-release.sh <MediaFlowSwift-<version>.msi> <version> <build>
#
# Writes downloads/latest-windows.json, the file the Windows app's Check for Updates reads (UpdateSetup.WebsiteFeed in
# VideoProductionManager) and the download page's Windows card shows: link, size and the installer's SHA-256. Windows
# 1.0 is not code-signed yet (LRS-574), so that SHA-256 on mediaflowswift.com is the only way a person can tell our
# installer from a repacked one. It is worked out here from the very file that is published, and checked again
# against the copy GitHub serves, so the page can never show a hash for a different file.
#
# The installer is over Cloudflare's 25 MiB asset limit, so it goes only on the GitHub Release windows-v<version>
# (tag kept apart from the Mac's v<version>) and the Worker streams it at /downloads/windows/<name>, never in git
# (docs/release-zip-hosting.md, option B). The release is made first, so the manifest never names a file that is not
# there yet. A re-run is safe. Needs gh, curl and python3; runs on a Mac or in Git Bash on Windows.
set -u
MSI="${1:?the .msi installer}"
VERSION="${2:?version, e.g. 1.16}"
BUILD="${3:?build number}"
SITE="$(cd "$(dirname "$0")/.." && pwd)"
REPO="longroadsoftware/mediaflowswift.com"
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT

[[ "$VERSION" =~ ^[0-9]+(\.[0-9]+){0,3}$ ]] || { echo "version '$VERSION' is not digits and dots"; exit 1; }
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

read -r SIZE SHA < <(python3 -c 'import hashlib,os,sys; p=sys.argv[1]; print(os.path.getsize(p), hashlib.sha256(open(p,"rb").read()).hexdigest())' "$MSI") \
  || { echo "could not read $MSI"; exit 1; }
# The app refuses a download over 300 MiB (UpdateManifest.MaximumDownloadBytes); say so now, not on customers' PCs.
(( SIZE > 0 && SIZE <= 314572800 )) || { echo "$NAME is $SIZE bytes; the app takes 1 byte to 300 MiB"; exit 1; }
TAG="windows-v$VERSION"
URL="https://mediaflowswift.com/downloads/windows/$NAME"
ASSET="https://github.com/$REPO/releases/download/$TAG/$NAME"

# The only copy anyone downloads. A release that already exists is left alone, and then must hold this very file.
if ! gh release view "$TAG" --repo "$REPO" >/dev/null 2>&1; then
  gh release create "$TAG" "$MSI" --repo "$REPO" --title "MediaFlowSwift for Windows $VERSION" \
    --notes "Build $BUILD. SHA-256 $SHA. Download it only from https://mediaflowswift.com/download.html." \
    || { echo "the GitHub Release could not be made; nothing was published"; exit 1; }
fi
curl -fsSL --max-time 600 "$ASSET" -o "$WORK/served.msi" || { echo "could not download $ASSET back to check it"; exit 1; }
SERVED=$(python3 -c 'import hashlib,sys; print(hashlib.sha256(open(sys.argv[1],"rb").read()).hexdigest())' "$WORK/served.msi")
[[ "$SERVED" == "$SHA" ]] || { echo "the Release $TAG holds a different $NAME ($SERVED, not $SHA); nothing was published"; exit 1; }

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

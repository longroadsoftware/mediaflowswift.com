#!/bin/bash
# Tests for tools/release-zip.sh, the zip-publishing step of tools/publish-release.sh (#141, LRS-8850).
# Run: bash tools/release-zip-tests.sh   (any machine with bash, python3 and shasum; nothing goes to the network)
# Stub `gh` and `curl` on PATH stand in for the GitHub Release and the site's Worker. Every failure case must leave the
# live latest.json and CHANGELOG.md untouched: before this change, a failed Release fell back to a site copy of the zip
# that Cloudflare never serves, and latest.json was written anyway.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
source "$HERE/release-zip.sh" || exit 1
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
FAILS=0
PASSES=0
ok() { PASSES=$((PASSES + 1)); echo "ok    $1"; }
bad() { FAILS=$((FAILS + 1)); echo "FAIL  $1"; }
check() { if eval "$2"; then ok "$1"; else bad "$1"; fi; }

REPO="longroadsoftware/mediaflowswift.com"
ASSET_URL="https://github.com/$REPO/releases/download/v1.14/MediaFlowswift-1.14.zip"
SITE_URL="https://mediaflowswift.com/downloads/MediaFlowswift-1.14.zip"
mkdir -p "$WORK/bin"
# Stub gh: `release view` succeeds if the Release is there ($STUB/release exists); `release create TAG ZIP` uploads the
# zip as the Release asset, or fails if STUB_GH_FAIL is set. Every call is logged to $STUB/gh.log.
cat > "$WORK/bin/gh" <<'SH'
#!/bin/bash
echo "$*" >> "$STUB/gh.log"
[[ "$1 $2" == "release view" ]] && { [[ -f "$STUB/release" ]]; exit; }
[[ "$1 $2" == "release create" ]] || exit 2
[[ -n "${STUB_GH_FAIL:-}" ]] && exit 1
cp "$4" "$STUB/release"
SH
# Stub curl: the Release asset URL serves $STUB/release; the site URL answers STUB_SITE_CODE (default 200) with the
# Release bytes, or with $STUB/other if STUB_SITE_OTHER is set. Prints the code for -w, like curl.
cat > "$WORK/bin/curl" <<'SH'
#!/bin/bash
out="" fmt="" url=""
while [[ $# -gt 0 ]]; do case "$1" in -o) out="$2"; shift;; -w) fmt="$2"; shift;; https://*) url="$1";; esac; shift; done
case "$url" in
  https://github.com/*) [[ -f "$STUB/release" ]] || exit 22; cp "$STUB/release" "$out";;
  https://mediaflowswift.com/downloads/*.zip)
    code="${STUB_SITE_CODE:-200}"
    if [[ -n "${STUB_SITE_OTHER:-}" ]]; then cp "$STUB/other" "$out"; else cp "$STUB/release" "$out" 2>/dev/null; fi
    [[ -n "$fmt" ]] && printf '%s' "$code";;
  *) exit 6;;
esac
exit 0
SH
chmod +x "$WORK/bin/gh" "$WORK/bin/curl"
export PATH="$WORK/bin:$PATH"

# fresh NAME: a fake site with a live latest.json and change log, a new zip and change log, and a clean stub state.
fresh() {
  local d="$WORK/$1"
  SITE="$d/site" RUN="$d/run" STUB="$d/stub"
  mkdir -p "$SITE/downloads" "$RUN" "$STUB"
  echo '{"version":"1.13","build":400}' > "$SITE/downloads/latest.json"
  echo '# old' > "$SITE/downloads/CHANGELOG.md"
  ZIP="$d/MediaFlowswift-1.14.zip" LOG="$d/CHANGELOG.md"
  echo "new app bytes" > "$ZIP"
  echo "# 1.14" > "$LOG"
  echo "something else" > "$STUB/other"
  export STUB
  unset STUB_GH_FAIL STUB_SITE_CODE STUB_SITE_OTHER
}
run() { release_zip_publish "$SITE" "$REPO" 1.14 500 "$ZIP" "$LOG" "$RUN" 2>&1; }
untouched() { grep -q '"build":400' "$SITE/downloads/latest.json" && grep -q old "$SITE/downloads/CHANGELOG.md"; }
field() { python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))[sys.argv[2]])' "$SITE/downloads/latest.json" "$1"; }

fresh release-fails
export STUB_GH_FAIL=1
OUT=$(run)
check "a Release that cannot be made stops, and latest.json is not written" \
  '[[ $? -eq 1 && "$OUT" == *"GitHub Release could not be made"* ]] && untouched'

for code in 302 404; do
  fresh "site-$code"
  export STUB_SITE_CODE=$code
  OUT=$(run)
  check "a site address answering $code stops, and latest.json is not written" \
    '[[ $? -eq 1 && "$OUT" == *"answered $code, not 200"* ]] && untouched'
done

fresh site-other
export STUB_SITE_OTHER=1
OUT=$(run)
check "a site address serving different bytes stops, and latest.json is not written" \
  '[[ $? -eq 1 && "$OUT" == *"serves a different file"* ]] && untouched'

fresh good
OUT=$(run)
SHA=$(shasum -a 256 "$ZIP" | awk '{print $1}')
check "the good path makes the Release and writes latest.json for its asset" \
  '[[ $? -eq 0 && "$OUT" == *"manifest ok"* ]] && grep -q "release create v1.14" "$STUB/gh.log"'
check "latest.json: url is the site address, download is the Release asset" \
  '[[ "$(field url)" == "$SITE_URL" && "$(field download)" == "$ASSET_URL" ]]'
check "latest.json: size and sha256 are the asset's, and the change log is copied" \
  '[[ "$(field size)" == "$(wc -c < "$ZIP" | tr -d " ")" && "$(field sha256)" == "$SHA" ]] && cmp -s "$LOG" "$SITE/downloads/CHANGELOG.md"'
check "the zip is never copied into the site" '[[ -z "$(ls "$SITE/downloads"/*.zip 2>/dev/null)" ]]'

fresh rerun
echo "bytes already on the Release" > "$STUB/release"
OUT=$(run)
check "a re-run leaves an existing Release alone and describes its asset, not the new local zip" \
  '[[ $? -eq 0 ]] && ! grep -q "release create" "$STUB/gh.log" && [[ "$(field sha256)" == "$(shasum -a 256 "$STUB/release" | awk "{print \$1}")" ]]'

echo "$PASSES passed, $FAILS failed"
[[ $FAILS -eq 0 ]]

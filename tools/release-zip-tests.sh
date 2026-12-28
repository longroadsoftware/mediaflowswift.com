#!/bin/bash
# Tests for tools/release-zip.sh, the zip-publishing step of tools/publish-release.sh (#141, LRS-8850), and for
# tools/release-asset.sh, which finishes a Release that a failed upload left as a draft (LRS-9292).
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
# Stub gh, with the Release state in $STUB: made (the Release exists), draft (it is a draft), release (its zip asset)
# and state (that asset's upload state, "uploaded" if absent). `release create TAG ZIP` makes a published Release with
# the zip, or fails if STUB_GH_FAIL is set. `release view --json` prints the fields release-asset.sh reads. `release
# upload` fails if STUB_UPLOAD_FAIL is set, or if the name is taken and --clobber is missing, as gh does. `release
# edit --draft=false` publishes, or fails if STUB_EDIT_FAIL is set. `release view --json` fails with an HTTP error on stderr
# if STUB_VIEW_FAIL is set. Every call is logged to $STUB/gh.log.
cat > "$WORK/bin/gh" <<'SH'
#!/bin/bash
echo "$*" >> "$STUB/gh.log"
case "$1 $2" in
  "release view")
    [[ -f "$STUB/made" ]] || exit 1
    [[ "$*" == *--json* ]] || exit 0
    [[ -n "${STUB_VIEW_FAIL:-}" ]] && { echo "HTTP 502: Bad Gateway" >&2; exit 1; }
    draft=false; [[ -f "$STUB/draft" ]] && draft=true
    assets=""
    [[ -f "$STUB/release" ]] && assets="{\"name\":\"MediaFlowswift-1.14.zip\",\"state\":\"$(cat "$STUB/state" 2>/dev/null || echo uploaded)\"}"
    echo "{\"isDraft\":$draft,\"assets\":[$assets]}";;
  "release create")
    [[ -n "${STUB_GH_FAIL:-}" ]] && exit 1
    touch "$STUB/made"; cp "$4" "$STUB/release";;
  "release upload")
    [[ -n "${STUB_UPLOAD_FAIL:-}" ]] && exit 1
    [[ -f "$STUB/release" && "$*" != *--clobber* ]] && exit 1
    cp "$4" "$STUB/release"; rm -f "$STUB/state";;
  "release edit")
    [[ "$*" == *--draft=false* ]] || exit 2
    [[ -n "${STUB_EDIT_FAIL:-}" ]] && exit 1
    rm -f "$STUB/draft";;
  *) exit 2;;
esac
SH
# Stub curl: the Release asset URL serves $STUB/release, but 404s (exit 22) for a draft or an unfinished upload, as
# GitHub does. The site URL answers STUB_SITE_CODE (default 200) with the Release bytes, or with $STUB/other if
# STUB_SITE_OTHER is set. Prints the code for -w, like curl.
cat > "$WORK/bin/curl" <<'SH'
#!/bin/bash
out="" fmt="" url=""
while [[ $# -gt 0 ]]; do case "$1" in -o) out="$2"; shift;; -w) fmt="$2"; shift;; https://*) url="$1";; esac; shift; done
case "$url" in
  https://github.com/*)
    [[ -f "$STUB/release" && ! -f "$STUB/draft" && "$(cat "$STUB/state" 2>/dev/null || echo uploaded)" == uploaded ]] \
      || exit 22
    cp "$STUB/release" "$out";;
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
  unset STUB_GH_FAIL STUB_VIEW_FAIL STUB_UPLOAD_FAIL STUB_EDIT_FAIL STUB_SITE_CODE STUB_SITE_OTHER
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
  '[[ $? -eq 0 && "$OUT" == *"manifest ok"* ]] && grep -q "release create v1.14" "$STUB/gh.log" && ! grep -qE "release (upload|edit)" "$STUB/gh.log"'
check "latest.json: url is the site address, download is the Release asset" \
  '[[ "$(field url)" == "$SITE_URL" && "$(field download)" == "$ASSET_URL" ]]'
check "latest.json: size and sha256 are the asset's, and the change log is copied" \
  '[[ "$(field size)" == "$(wc -c < "$ZIP" | tr -d " ")" && "$(field sha256)" == "$SHA" ]] && cmp -s "$LOG" "$SITE/downloads/CHANGELOG.md"'
check "the zip is never copied into the site" '[[ -z "$(ls "$SITE/downloads"/*.zip 2>/dev/null)" ]]'

fresh rerun
touch "$STUB/made"
echo "bytes already on the Release" > "$STUB/release"
OUT=$(run)
check "a re-run leaves a published Release with its zip alone and describes that asset, not the new local zip" \
  '[[ $? -eq 0 ]] && ! grep -qE "release (create|upload|edit)" "$STUB/gh.log" && [[ "$(field sha256)" == "$(shasum -a 256 "$STUB/release" | awk "{print \$1}")" ]]'

# A failed `gh release create` upload leaves a draft: with no zip, or with a half-uploaded one under the same name.
# Before LRS-9292 a re-run saw the Release, skipped it, and stopped at the download check every time.
sha_of() { shasum -a 256 "$1" | awk '{print $1}'; }
for left in no half-uploaded; do
  fresh "draft-$left"
  desc="no zip"; [[ $left == half-uploaded ]] && desc="a half-uploaded zip"
  touch "$STUB/made" "$STUB/draft"
  [[ $left == half-uploaded ]] && { echo "half a zip" > "$STUB/release"; echo starter > "$STUB/state"; }
  OUT=$(run)
  check "a re-run on a draft with $desc uploads it (--clobber), publishes it and writes latest.json for it" \
    '[[ $? -eq 0 && "$OUT" == *"manifest ok"* && ! -f "$STUB/draft" ]] && grep -q "release upload v1.14 .*--clobber" "$STUB/gh.log" \
      && grep -q "release edit v1.14 .*--draft=false" "$STUB/gh.log" && ! grep -q "release create" "$STUB/gh.log" \
      && [[ "$(field sha256)" == "$(sha_of "$ZIP")" ]] && cmp -s "$LOG" "$SITE/downloads/CHANGELOG.md"'
done

fresh published-no-zip
touch "$STUB/made"
OUT=$(run)
check "a re-run on a published Release with no zip uploads it without editing the Release" \
  '[[ $? -eq 0 && "$(field sha256)" == "$(sha_of "$ZIP")" ]] && grep -q "release upload" "$STUB/gh.log" && ! grep -q "release edit" "$STUB/gh.log"'

fresh draft-with-zip
touch "$STUB/made" "$STUB/draft"
echo "bytes already on the Release" > "$STUB/release"
OUT=$(run)
check "a re-run on a draft whose zip is fully uploaded publishes it without uploading again" \
  '[[ $? -eq 0 && ! -f "$STUB/draft" ]] && ! grep -q "release upload" "$STUB/gh.log" && [[ "$(field sha256)" == "$(sha_of "$STUB/release")" ]]'

fresh upload-fails
touch "$STUB/made" "$STUB/draft"
export STUB_UPLOAD_FAIL=1
OUT=$(run)
check "an upload that fails on a re-run stops, leaves the draft, and latest.json is not written" \
  '[[ $? -eq 1 && "$OUT" == *"could not upload"*"nothing was published"* && -f "$STUB/draft" ]] && ! grep -q "release edit" "$STUB/gh.log" && untouched'

fresh edit-fails
touch "$STUB/made" "$STUB/draft"
export STUB_EDIT_FAIL=1
OUT=$(run)
check "a draft that cannot be published stops, and latest.json is not written" \
  '[[ $? -eq 1 && "$OUT" == *"still a draft"*"nothing was published"* ]] && untouched'

fresh view-fails
touch "$STUB/made"
export STUB_VIEW_FAIL=1
OUT=$(run)
check "a Release that cannot be read stops with gh's own error, not a python3 traceback (LRS-9717)" \
  '[[ $? -eq 1 && "$OUT" == *"HTTP 502"* && "$OUT" == *"could not read the GitHub Release v1.14"* && "$OUT" != *Traceback* ]] && untouched'

echo "$PASSES passed, $FAILS failed"
[[ $FAILS -eq 0 ]]

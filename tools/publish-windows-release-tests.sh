#!/bin/bash
# Tests for tools/publish-windows-release.sh, the Windows release step (LRS-8707, LRS-9283).
# Run: bash tools/publish-windows-release-tests.sh [script]   (bash, git and python3; nothing goes to the network)
# The optional argument tests another copy of the script, e.g. the one on main, to see a case fail without the fix.
# Stub `gh` and `curl` on PATH stand in for the GitHub Release and the site. Each case copies the script into a fake
# site that is its own git repo with a bare remote, so the manifest commit and push really happen, offline.
# Before LRS-9283, a failed upload left a draft Release without the installer and a re-run stopped at the download.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
SCRIPT="${1:-$HERE/publish-windows-release.sh}"
[[ -f "$SCRIPT" ]] || { echo "no script at $SCRIPT"; exit 1; }
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
FAILS=0
PASSES=0
ok() { PASSES=$((PASSES + 1)); echo "ok    $1"; }
bad() { FAILS=$((FAILS + 1)); echo "FAIL  $1"; }
check() { if eval "$2"; then ok "$1"; else bad "$1"; fi; }

mkdir -p "$WORK/bin"
# Stub gh. Release state in $STUB: `exists` (the Release is there), `draft` (it is a draft), `asset` (the installer's
# bytes), `partial` (the asset is half-uploaded, its state not "uploaded"), `notes` (the Release's notes, set by create
# and edit --notes). `release create` makes a draft, uploads, then publishes, the way gh does. `release upload` fails if
# STUB_UPLOAD_FAIL is set. `release download` copies a complete asset into --dir, draft or not, as a signed-in gh does.
# Every call is logged to $STUB/gh.log.
cat > "$WORK/bin/gh" <<'SH'
#!/bin/bash
echo "$*" >> "$STUB/gh.log"
upload() { [[ -n "${STUB_UPLOAD_FAIL:-}" ]] && exit 1; cp "$1" "$STUB/asset"; rm -f "$STUB/partial"; }
prev=""; for a in "$@"; do [[ "$prev" == --notes ]] && printf '%s' "$a" > "$STUB/notes"; prev="$a"; done
case "$1 $2" in
  "release view")
    [[ -f "$STUB/exists" ]] || exit 1
    [[ " $* " == *" --json "* ]] || exit 0
    [[ -f "$STUB/draft" ]] && echo true || echo false
    if [[ -f "$STUB/asset" && ! -f "$STUB/partial" ]]; then echo "MediaFlowSwift-1.16.msi"; fi;;
  "release create") touch "$STUB/exists" "$STUB/draft"; upload "$4"; rm -f "$STUB/draft";;
  "release upload") [[ -f "$STUB/asset" && ! -f "$STUB/partial" && " $* " != *" --clobber "* ]] && exit 1; upload "$4";;
  "release download")
    [[ -f "$STUB/asset" && ! -f "$STUB/partial" ]] || exit 1
    all="$*"; dir="${all##*--dir }"; mkdir -p "$dir" && cp "$STUB/asset" "$dir/MediaFlowSwift-1.16.msi";;
  "release edit") [[ " $* " == *" --draft=false "* ]] && rm -f "$STUB/draft";;
  *) exit 2;;
esac
exit 0
SH
# Stub curl. The live latest-windows.json answers 404 (first release). The Release asset and the site address serve
# $STUB/asset only once the Release is published (a draft's assets are not public), else 404 / exit 22.
cat > "$WORK/bin/curl" <<'SH'
#!/bin/bash
out="" fmt="" url=""
while [[ $# -gt 0 ]]; do case "$1" in -o) out="$2"; shift;; -w) fmt="$2"; shift;; https://*) url="$1";; esac; shift; done
served() { [[ -f "$STUB/asset" && ! -f "$STUB/draft" && ! -f "$STUB/partial" ]]; }
case "$url" in
  https://mediaflowswift.com/downloads/latest-windows.json) echo '{}' > "$out"; printf 404;;
  https://github.com/*) served || exit 22; cp "$STUB/asset" "$out";;
  https://mediaflowswift.com/downloads/windows/*.msi)
    if served; then cp "$STUB/asset" "$out"; printf 200; else : > "$out"; printf 404; fi;;
  *) exit 6;;
esac
exit 0
SH
chmod +x "$WORK/bin/gh" "$WORK/bin/curl"
export PATH="$WORK/bin:$PATH"

# fresh NAME: a fake site (a git repo with a bare remote) holding the script, a new installer and a clean stub state.
fresh() {
  local d="$WORK/$1"
  SITE="$d/site" STUB="$d/stub" MSI="$d/MediaFlowSwift-1.16.msi"
  mkdir -p "$SITE/tools" "$SITE/downloads" "$STUB"
  cp "$SCRIPT" "$SITE/tools/publish-windows-release.sh"
  echo "windows installer bytes" > "$MSI"
  git init -q --bare "$d/remote.git"
  git -C "$SITE" init -q
  git -C "$SITE" config user.name test && git -C "$SITE" config user.email test@example.com
  echo site > "$SITE/README" && git -C "$SITE" add README && git -C "$SITE" commit -q -m start
  git -C "$SITE" remote add origin "$d/remote.git" && git -C "$SITE" push -q -u origin HEAD 2>/dev/null
  export STUB
  unset STUB_UPLOAD_FAIL
}
run() { bash "$SITE/tools/publish-windows-release.sh" "$MSI" 1.16 700 2>&1; }
manifest() { [[ -f "$SITE/downloads/latest-windows.json" ]]; }
field() { python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))[sys.argv[2]])' "$SITE/downloads/latest-windows.json" "$1" 2>/dev/null; }
SHA() { python3 -c 'import hashlib,sys; print(hashlib.sha256(open(sys.argv[1],"rb").read()).hexdigest())' "$MSI"; }
# The Release's notes give this run's build and SHA-256, and nothing of an earlier run's.
notes_ok() { grep -q "^Build 700\. SHA-256 $(SHA)\. " "$STUB/notes" && ! grep -q "OLDSHA" "$STUB/notes"; }
OLD_NOTES="Build 699. SHA-256 OLDSHA. Download it."
commits() { git -C "$SITE" rev-list --count HEAD; }

fresh first
OUT=$(run)
check "a first release makes the Release and publishes latest-windows.json for its installer" \
  '[[ $? -eq 0 && "$OUT" == *"manifest ok"* ]] && grep -q "release create windows-v1.16" "$STUB/gh.log" && notes_ok && [[ "$(field sha256)" == "$(SHA)" ]]'

fresh resume-draft
touch "$STUB/exists" "$STUB/draft"
OUT=$(run)
check "a re-run after a failed upload uploads the installer to the draft and publishes it" \
  '[[ $? -eq 0 && "$OUT" == *"manifest ok"* && ! -f "$STUB/draft" ]] && grep -q "release upload windows-v1.16" "$STUB/gh.log" && grep -q -- "--draft=false" "$STUB/gh.log"'
check "after that re-run, the hash was checked and latest-windows.json names the installer and is pushed" \
  '[[ "$(field sha256)" == "$(SHA)" && "$(commits)" == 2 && "$(git -C "$SITE" rev-parse HEAD)" == "$(git -C "$SITE" rev-parse @{u})" ]]'

fresh resume-partial
touch "$STUB/exists" "$STUB/draft" "$STUB/partial"
echo "half an installer" > "$STUB/asset" && echo "$OLD_NOTES" > "$STUB/notes"
OUT=$(run)
check "a re-run replaces a half-uploaded installer and publishes the Release" \
  '[[ $? -eq 0 && "$OUT" == *"manifest ok"* && "$(field sha256)" == "$(SHA)" ]] && grep -q -- "--clobber" "$STUB/gh.log"'
check "after replacing a half-uploaded installer, the notes give the new build and SHA-256" notes_ok

fresh stale-draft
touch "$STUB/exists" "$STUB/draft" && echo "an installer from an earlier run" > "$STUB/asset" && echo "$OLD_NOTES" > "$STUB/notes"
OUT=$(run)
check "a draft holding a different complete installer has it replaced before the Release is published (LRS-9717)" \
  '[[ $? -eq 0 && "$OUT" == *"replacing it"* && "$(field sha256)" == "$(SHA)" ]] && cmp -s "$STUB/asset" "$MSI" && grep -n "" "$STUB/gh.log" | grep -E "release (upload|edit)" | head -n 1 | grep -q "release upload"'
check "that draft's notes give the new build and SHA-256, set no later than the call that publishes it" \
  'notes_ok && [[ "$(grep -c "release edit" "$STUB/gh.log")" == 1 ]] && grep -q "release edit .*--notes Build 700.*--draft=false" "$STUB/gh.log"'

fresh same-draft
touch "$STUB/exists" "$STUB/draft" && cp "$MSI" "$STUB/asset" && echo "$OLD_NOTES" > "$STUB/notes"
OUT=$(run)
check "a draft already holding this installer is checked and published without a new upload" \
  '[[ $? -eq 0 && "$OUT" == *"manifest ok"* ]] && grep -q "release download" "$STUB/gh.log" && ! grep -q "release upload" "$STUB/gh.log" && notes_ok'

fresh published
touch "$STUB/exists" && cp "$MSI" "$STUB/asset"
OUT=$(run)
check "a published Release that has the installer is left alone: no create, upload or edit" \
  '[[ $? -eq 0 && "$OUT" == *"manifest ok"* ]] && ! grep -qE "release (create|upload|edit)" "$STUB/gh.log"'

fresh published-empty
touch "$STUB/exists" && echo "$OLD_NOTES" > "$STUB/notes"
OUT=$(run)
check "a published Release without its installer gets it, and notes with the new build and SHA-256" \
  '[[ $? -eq 0 && "$OUT" == *"manifest ok"* ]] && cmp -s "$STUB/asset" "$MSI" && notes_ok'

fresh upload-fails
touch "$STUB/exists" "$STUB/draft"
export STUB_UPLOAD_FAIL=1
OUT=$(run)
check "a re-run whose upload fails stops, writes no latest-windows.json and commits nothing" \
  '[[ $? -eq 1 && "$OUT" == *"could not upload"* ]] && ! manifest && [[ "$(commits)" == 1 ]]'

fresh other-bytes
touch "$STUB/exists" && echo "a different installer" > "$STUB/asset"
OUT=$(run)
check "a Release holding a different installer stops, and latest-windows.json is not written" \
  '[[ $? -eq 1 && "$OUT" == *"holds a different"* ]] && ! manifest && [[ "$(commits)" == 1 ]]'

echo "$PASSES passed, $FAILS failed"
[[ $FAILS -eq 0 ]]

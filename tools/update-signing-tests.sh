#!/bin/bash
# Tests for tools/update-signing.sh, the latest.json signing in tools/publish-release.sh (LRS-8733).
# Run: bash tools/update-signing-tests.sh
# Each case uses a fake site and release worktree and a stub `swift` that writes a signature the way the real tool
# does. With REAL_SIGNER=<a worktree's MediaFlowSwift/scripts/update_manifest_key.swift> and swift installed, the last
# case also signs with the real tool and a throwaway key.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
source "$HERE/update-signing.sh" || exit 1
WORK=$(mktemp -d)
trap 'rm -rf "$WORK"' EXIT
FAILS=0
PASSES=0
ok() { PASSES=$((PASSES + 1)); echo "ok    $1"; }
bad() { FAILS=$((FAILS + 1)); echo "FAIL  $1"; }
check() { if eval "$2"; then ok "$1"; else bad "$1"; fi; }

# A stub swift: `swift <signer> sign <key> <latest.json>` writes <latest.json>.sig, or fails if STUB_FAIL is set.
mkdir -p "$WORK/bin"
cat > "$WORK/bin/swift" <<'SH'
#!/bin/bash
[[ "$2" == sign && -f "$1" && -f "$3" && -f "$4" ]] || exit 2
[[ -n "${STUB_FAIL:-}" ]] && { printf 'half' > "$4.sig"; exit 1; }
printf '{"kid":"update-test","sig":"c2ln"}' > "$4.sig"
SH
chmod +x "$WORK/bin/swift"
REAL_PATH="$PATH"
export PATH="$WORK/bin:$PATH"

# fresh NAME [signer] [key] [livesig]: a new fake site, worktree and key under $WORK/NAME, and a clean environment.
fresh() {
  local d="$WORK/$1"
  SITE="$d/site" TREE="$d/tree"
  mkdir -p "$SITE/downloads" "$TREE/MediaFlowSwift/scripts"
  printf '{"version":"1.14","build":500}\n' > "$SITE/downloads/latest.json"
  [[ "${2:-}" == signer ]] && echo '// signer' > "$TREE/MediaFlowSwift/scripts/update_manifest_key.swift"
  [[ "${3:-}" == key ]] && echo '{}' > "$d/key.json"
  [[ "${4:-}" == livesig ]] && echo 'old' > "$SITE/downloads/latest.json.sig"
  unset UPDATE_SIGNER STUB_FAIL
  export UPDATE_SIGNING_KEY="$d/key.json"
  SIGNER="" SIGNING_KEY=""
}
SIG() { echo "$SITE/downloads/latest.json.sig"; }

fresh signs signer key livesig
update_signing_check "$SITE" "$TREE" >/dev/null
check "a worktree with the signer and a key passes the check" '[[ $? -eq 0 && "$SIGNER" == "$TREE"/* ]]'
update_signing_sign "$SITE"
check "signing replaces the live signature with a new one" '[[ $? -eq 0 && "$(cat "$(SIG)")" == *update-test* ]]'

fresh nokey signer
OUT=$(update_signing_check "$SITE" "$TREE")
check "a signer without a key stops before anything is published" '[[ $? -eq 1 && "$OUT" == *"no update signing key"*"Nothing was published"* ]]'

fresh live-no-signer "" key livesig
OUT=$(update_signing_check "$SITE" "$TREE")
check "an old worktree stops once a signature is live" '[[ $? -eq 1 && "$OUT" == *"already signed"*UPDATE_SIGNER* ]]'

fresh unsigned "" key
update_signing_check "$SITE" "$TREE" > "$WORK/out"
check "an old worktree publishes unsigned while no signature is live" '[[ $? -eq 0 && -z "$SIGNER" ]] && grep -q "published unsigned" "$WORK/out"'
update_signing_sign "$SITE"
check "unsigned: signing does nothing and writes no .sig" '[[ $? -eq 0 && ! -e "$(SIG)" ]]'

fresh override "" key livesig
mkdir -p "$WORK/newer" && echo '// signer' > "$WORK/newer/update_manifest_key.swift"
export UPDATE_SIGNER="$WORK/newer/update_manifest_key.swift"
update_signing_check "$SITE" "$TREE" >/dev/null && update_signing_sign "$SITE"
check "UPDATE_SIGNER lets an old worktree sign" '[[ $? -eq 0 && "$SIGNER" == "$UPDATE_SIGNER" && -s "$(SIG)" ]]'

fresh typo "" key
export UPDATE_SIGNER="$WORK/nowhere/update_manifest_key.swift"
OUT=$(update_signing_check "$SITE" "$TREE")
check "an UPDATE_SIGNER that is not there stops, even before any signature is live" '[[ $? -eq 1 && "$OUT" == *"which is not there"* ]]'

fresh fails signer key livesig
update_signing_check "$SITE" "$TREE" >/dev/null
export STUB_FAIL=1
OUT=$(update_signing_sign "$SITE")
check "a failed signing stops and puts the old signature back, not a half-written one" '[[ $? -eq 1 && "$OUT" == *"signing latest.json failed"* && "$(cat "$(SIG)")" == old ]]'
check "a failed signing warns that the old signature does not match the new latest.json" '[[ "$OUT" == *"does not match the new latest.json"* ]]'

fresh fails-first signer key
update_signing_check "$SITE" "$TREE" >/dev/null
export STUB_FAIL=1
OUT=$(update_signing_sign "$SITE")
check "a failed first signing stops and leaves no signature" '[[ $? -eq 1 && "$OUT" == *"signing latest.json failed"* && ! -e "$(SIG)" ]]'

if [[ -n "${REAL_SIGNER:-}" ]]; then
  fresh real "" ""
  export PATH="$REAL_PATH" UPDATE_SIGNER="$REAL_SIGNER"
  if swift "$REAL_SIGNER" make-key "$UPDATE_SIGNING_KEY" >/dev/null && update_signing_check "$SITE" "$TREE" >/dev/null \
      && update_signing_sign "$SITE"; then
    check "the real tool signs, and its signature names an update- key" 'python3 -c "import base64,json,sys; s=json.load(open(sys.argv[1])); assert s[\"kid\"].startswith(\"update-\") and len(base64.b64decode(s[\"sig\"]))==64" "$(SIG)"'
  else
    bad "the real tool signs"
  fi
else
  echo "skip  the real tool (set REAL_SIGNER to run it)"
fi

echo "$PASSES passed, $FAILS failed"
[[ $FAILS -eq 0 ]]

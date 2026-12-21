# Signs downloads/latest.json with the update key (VideoProductionManager #1124, LRS-8733). Sourced by
# tools/publish-release.sh; tools/update-signing-tests.sh runs both steps against a fake site and a stub signer.
#
# The signer is the release worktree's MediaFlowSwift/scripts/update_manifest_key.swift (release/1.13 and later), or
# UPDATE_SIGNER. The key is UPDATE_SIGNING_KEY, or ~/.config/lrs-update-signing/update-main.json, which exists on Mike's
# Mac only: on any other machine a worktree with the signer stops at the key check, never publishing unsigned.
# A worktree without the signer (1.12 and before) publishes unsigned, unless latest.json.sig is already live: a Mac
# that has seen a signed latest.json refuses an unsigned one, so then it stops and asks for UPDATE_SIGNER.

# update_signing_check SITE TREE: sets SIGNER (empty = publish unsigned) and SIGNING_KEY, or prints why not and
# returns 1. Call it before anything is published.
update_signing_check() {
  local site="$1" tree="$2"
  SIGNING_KEY="${UPDATE_SIGNING_KEY:-$HOME/.config/lrs-update-signing/update-main.json}"
  SIGNER="${UPDATE_SIGNER:-$tree/MediaFlowSwift/scripts/update_manifest_key.swift}"
  if [[ -n "${UPDATE_SIGNER:-}" && ! -f "$UPDATE_SIGNER" ]]; then
    echo "UPDATE_SIGNER is $UPDATE_SIGNER, which is not there. Nothing was published"
    return 1
  fi
  if [[ -f "$SIGNER" ]]; then
    [[ -f "$SIGNING_KEY" ]] || { echo "no update signing key at $SIGNING_KEY; set UPDATE_SIGNING_KEY. Nothing was published"; return 1; }
  elif [[ -f "$site/downloads/latest.json.sig" ]]; then
    echo "$tree has no update_manifest_key.swift, but latest.json is already signed; set UPDATE_SIGNER to a newer worktree's copy. Nothing was published"
    return 1
  else
    SIGNER=""
    echo "note: $tree predates update signing (LRS-8733); latest.json is published unsigned"
  fi
}

# update_signing_sign SITE: writes SITE/downloads/latest.json.sig, or returns 1 with the old signature put back (or
# none, if there was none), so a later `git add` cannot ship latest.json with its signature deleted.
# Call it after the last write to latest.json, so no later edit can leave the signature describing other bytes.
update_signing_sign() {
  local site="$1" sig="$1/downloads/latest.json.sig" old
  [[ -n "$SIGNER" ]] || return 0
  old=$(mktemp) || { echo "could not make a temporary file; nothing was pushed to the website"; return 1; }
  if [[ -f "$sig" ]]; then mv -f "$sig" "$old"; else rm -f "$old"; fi
  if swift "$SIGNER" sign "$SIGNING_KEY" "$site/downloads/latest.json" && [[ -s "$sig" ]]; then
    rm -f "$old"
    return 0
  fi
  rm -f "$sig"
  echo "signing latest.json failed; nothing was pushed to the website"
  # The old signature describes the old latest.json, not the one just written: say so, so nobody commits the pair.
  [[ -f "$old" ]] && mv -f "$old" "$sig" \
    && echo "the old latest.json.sig is back but does not match the new latest.json; do not commit downloads/ by hand"
  return 1
}

# release_asset_finish REPO TAG FILE: makes sure the GitHub Release TAG is published and holds FILE in full (LRS-9292).
# Sourced by tools/release-zip.sh (Mac); tools/release-zip-tests.sh tests it with a stub `gh`.
#
# `gh release create` makes the Release as a draft, uploads, then publishes it. If the upload fails, a draft is left
# with no asset, or with a half-uploaded one that GitHub lists under the same name but not in state "uploaded". A
# draft's asset cannot be downloaded, so without this a re-run saw "the Release exists", skipped it and stopped at the
# download check every time. This uploads FILE (with --clobber, replacing a partial copy) unless an asset of that name
# is already fully uploaded, then publishes the Release if it is still a draft. An uploaded asset is never replaced.
# Prints why and returns 1 if any step fails.
release_asset_finish() {
  local repo="$1" tag="$2" file="$3" name info state
  name=$(basename "$file")
  # gh's answer is kept first and its exit checked, so a gh failure is reported as one (its own message is on stderr)
  # rather than as python3 failing to parse empty input (LRS-9717).
  info=$(gh release view "$tag" --repo "$repo" --json isDraft,assets) \
    || { echo "could not read the GitHub Release $tag (gh failed, see its message above)"; return 1; }
  state=$(python3 -c '
import json, sys
r = json.load(sys.stdin)
done = any(a.get("name") == sys.argv[1] and a.get("state") == "uploaded" for a in r.get("assets") or [])
print("draft" if r["isDraft"] else "published", "uploaded" if done else "missing")' "$name" <<<"$info") \
    || { echo "could not read the GitHub Release $tag: gh answered ${info:0:500}"; return 1; }
  if [[ "$state" == *missing ]]; then
    echo "the GitHub Release $tag has no finished $name; uploading it"
    gh release upload "$tag" "$file" --repo "$repo" --clobber \
      || { echo "could not upload $name to the GitHub Release $tag"; return 1; }
  fi
  if [[ "$state" == draft* ]]; then
    echo "the GitHub Release $tag is a draft; publishing it"
    gh release edit "$tag" --repo "$repo" --draft=false \
      || { echo "the GitHub Release $tag is still a draft"; return 1; }
  fi
  return 0
}

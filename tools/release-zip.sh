# Puts the app zip on its GitHub Release and writes downloads/latest.json for it (#141, LRS-8850). Sourced by
# tools/publish-release.sh; tools/release-zip-tests.sh runs it against a fake site with stub `gh` and `curl`.
#
# The GitHub Release v<version> is the only copy of the zip; the Worker (cloudflare/worker.js) streams it back from
# https://mediaflowswift.com/downloads/<zip> with status 200, because the app's updater refuses redirects.
# Nothing under downloads/ is written unless all of this holds, so a failed run publishes nothing and is safe to re-run:
#   1. the Release exists, or is made now with the zip; a draft or a missing or half-uploaded zip left by a failed
#      upload is finished (tools/release-asset.sh), but a zip already uploaded is never replaced;
#   2. its asset downloads back; latest.json's size and sha256 are taken from those bytes, not the local zip;
#   3. the site address answers 200 itself (no redirect) with the same sha256.
# The Worker caches the GitHub fetch for a day (cacheTtl in worker.js). If a Release asset is ever replaced, check 3
# fails until that cache expires: that is the old bytes still cached, not a Worker fault.

source "$(dirname "${BASH_SOURCE[0]}")/release-asset.sh" || return 1

# release_zip_publish SITE REPO VERSION BUILD ZIP LOG WORK: publishes ZIP as above, copies LOG to
# downloads/CHANGELOG.md and writes downloads/latest.json. Prints why and returns 1 if any step fails.
release_zip_publish() {
  local site="$1" repo="$2" version="$3" build="$4" zip="$5" log="$6" work="$7"
  local name tag url asset size sha code site_sha
  name=$(basename "$zip")
  tag="v$version"
  url="https://mediaflowswift.com/downloads/$name"
  asset="https://github.com/$repo/releases/download/$tag/$name"

  if ! gh release view "$tag" --repo "$repo" >/dev/null 2>&1; then
    gh release create "$tag" "$zip" --repo "$repo" --title "MediaFlowSwift $version" \
      --notes "Build $build. Notarized. What is new: https://mediaflowswift.com/changes/#v${version//./-}" \
      || { echo "the GitHub Release could not be made; nothing was published"; return 1; }
  fi
  release_asset_finish "$repo" "$tag" "$zip" || { echo "nothing was published"; return 1; }
  curl -fsSL --max-time 600 "$asset" -o "$work/served.zip" \
    || { echo "could not download $asset back; nothing was published"; return 1; }
  size=$(wc -c < "$work/served.zip" | tr -d ' ')
  sha=$(shasum -a 256 "$work/served.zip" | awk '{print $1}')

  code=$(curl -sS --max-time 600 --max-redirs 0 -o "$work/site.zip" -w '%{http_code}' "$url") \
    || { echo "could not download $url; nothing was published"; return 1; }
  [[ "$code" == 200 ]] \
    || { echo "$url answered $code, not 200 (is the Worker route deployed?); nothing was published"; return 1; }
  site_sha=$(shasum -a 256 "$work/site.zip" | awk '{print $1}')
  [[ "$site_sha" == "$sha" ]] || {
    echo "$url serves a different file ($site_sha, not $sha); nothing was published."
    echo "If the Release asset was just replaced, the Worker may still have the old one cached (up to a day)."
    return 1
  }

  cat > "$work/latest.json" <<EOF
{"version":"$version","build":$build,"url":"$url","size":$size,"sha256":"$sha","notesURL":"https://mediaflowswift.com/downloads/CHANGELOG.md","published":"$(date -u +%Y-%m-%d)","download":"$asset"}
EOF
  python3 - "$work/latest.json" "$work/served.zip" <<'PY' || return 1
import hashlib, json, os, sys
m = json.load(open(sys.argv[1]))
assert m["build"] > 0 and len(m["sha256"]) == 64 and m["url"].startswith("https://mediaflowswift.com/downloads/"), m
assert os.path.getsize(sys.argv[2]) == m["size"], "size"
assert hashlib.sha256(open(sys.argv[2], "rb").read()).hexdigest() == m["sha256"], "hash"
assert m["download"].startswith("https://github.com/longroadsoftware/mediaflowswift.com/releases/download/"), m
print("manifest ok:", m["version"], m["build"], m["size"], "bytes")
PY
  mkdir -p "$site/downloads" || return 1
  cp "$log" "$site/downloads/CHANGELOG.md" || { echo "change log copy failed"; return 1; }
  cp "$work/latest.json" "$site/downloads/latest.json" || { echo "latest.json copy failed"; return 1; }
}

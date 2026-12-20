# Release zips out of git history (proposal, #141)

Status: option B is done in `tools/publish-release.sh` (LRS-8850, merged in #314 on 2026-12-19), steps 1 to 5 below. Step 2's one-time delete of the zip still in `downloads/` waits for Mike's OK.

## Measured (2026-12-20, LRS-8877)

From a full mirror clone (`git count-objects -vH`, then blob sizes by path from `git rev-list --objects --all | git cat-file --batch-check`):

- Pack size 667 MiB. History reachable from `main` alone is 663 MiB; the other 90 branches, 32 tags and PR refs add only 4 MiB.
- `downloads/*.zip` is 631 MiB of that (95%), in 102 zip blobs from 33 commits since 2026-09-23. Each 1.12.x zip is 46 MiB compressed; 1.10.x ones were 15 to 18 MiB. Nothing else comes close: the Windows FFmpeg source archive is 11 MiB, all images and videos together about 18 MiB.
- So the growth is the committed zips and nothing else. Since #314 no new zip is committed, so this number should stay flat; check it again after 1.13.

## Where we are (2026-12-05)

- The site has been on Cloudflare (Worker `mediaflowswift-site`) since 2026-11-11, not GitHub Pages. #141 was written with Pages in mind.
- Since 1.12 the zip (48.8 MB) is over Cloudflare's 25 MiB asset limit, so `_config.yml` excludes `downloads/*.zip` from the build. The Worker answers `/downloads/MediaFlowswift-<v>.zip` by fetching the GitHub Release asset of the same version and **streaming it back with status 200, no redirect** (`cloudflare/worker.js`). That is what the app's updater downloads today.
- So the zip that `publish-release.sh` still commits to `downloads/` is never served. It only adds to history: about 49 MB per release now (not 16), and 1.12 had three hotfixes. `.git` is 644 MiB today. At this rate GitHub's 1 GB soft limit is about 7 more releases away, so after 1.13 is the right time.

## The options

| | A. Git LFS for `downloads/*.zip` | B. Zip only on the GitHub Release, Worker streams it (already live) | C. Deploy the zip as a build artifact, not from git |
|---|---|---|---|
| Updater (refuses redirects) | Doesn't help: the build would still skip the zip (25 MiB limit), and Cloudflare's build would have to fetch LFS objects. The Worker stream would still do the serving. | Works today: 1.12 to 1.12.3 were all delivered this way. | GitHub Pages artifacts no longer apply (we left Pages). On Cloudflare the same idea is blocked by the 25 MiB asset limit. |
| Release day for Hermes | Install `git lfs`, and the script commits the zip as LFS. | One step fewer: the script stops copying and committing the zip. The GitHub Release becomes required, not optional. | n/a |
| Cost | GitHub LFS storage and bandwidth count against a quota. At about 49 MB a release it may need a paid data pack; check the current quota before choosing this. | Zero: GitHub Releases on a public repo, and the Worker plan we already use. | n/a |
| Rollback | Untrack LFS and commit zips normally again. | Revert the script change. A zip in `downloads/` is ignored by the build anyway, so nothing visible changes either way. | n/a |
| Stops history growth | Moves it to LFS storage, which also never forgets. | Yes. | — |
| `latest.json` and its signature (#306) | No change to the fields. The signature still has to be made after the last write to `latest.json`. | `url` stays the site address, `download` is the Release address, and `size`/`sha256` come from the asset downloaded back. `release_zip_publish` writes `latest.json` first, then `update_signing_sign` signs it, so `latest.json.sig` covers the final bytes. Shipped this way in #314 and #306. | n/a |

**D. A separate downloads repo** (the other option #141 named): the script would commit each zip to, say, `longroadsoftware/mediaflowswift-downloads` and the Worker would fetch it from there. That only moves the same growth to another repo that hits the same 1 GB limit, adds a second clone and push to release day, and GitHub refuses any single file over 100 MB, which a future zip could reach. `latest.json` and its signature would stay in this repo, with only the source of `size`/`sha256` changing. It has no advantage over B, so it isn't recommended.

## Checked live (2026-12-12, LON-7441)

The updater path for B was tested against the live site, not just read from the code:

- `curl --max-redirs 0 https://mediaflowswift.com/downloads/MediaFlowswift-1.12.3.zip`: status 200, 0 redirects, `application/zip`, 48,833,882 bytes.
- sha256 of the downloaded bytes is `94d7cd3c…85b2fdcc`, exactly the `size` and `sha256` in the live `downloads/latest.json`.
- The same file straight from the GitHub Release answers 302, so the updater can't use that URL directly. The Worker stream is what makes B work.
- `_config.yml` excludes `downloads/*.zip`, so the zip committed by the script is not in the deployed site at all.

Re-run the first two checks after the first release made by the changed script (step 4 below).

## Recommendation: B

Option B is already how the zip reaches users; the copy in git does nothing. The change to `tools/publish-release.sh` (made in LRS-8850):

1. Make the GitHub Release required: if `gh release create` fails or the asset isn't there, stop before writing `latest.json`. (Today the script falls back to "the site copy", which on Cloudflare does not exist, so a failed Release would break both the updater and the Download button.)
2. Stop copying the zip into `downloads/`, and stop deleting old ones there. Delete the current `downloads/MediaFlowswift-1.12.3.zip` from the tree once, with Mike's OK (deleting files needs it).
3. Check the size and sha256 against the uploaded asset (downloaded back from its Release address) instead of the local copy, so `latest.json` still describes exactly the bytes the Worker will stream.
4. Before `latest.json` is written, fetch `https://mediaflowswift.com/downloads/MediaFlowswift-<v>.zip` once and confirm status 200, no redirect, and the same sha256. Steps 1, 3 and 4 are `tools/release-zip.sh`, tested by `bash tools/release-zip-tests.sh`.
5. Update the README's `downloads/` line and the script's header comment.

If depending on GitHub Releases ever becomes a problem, the same Worker route could read from Cloudflare R2 instead. That needs a billing account on Cloudflare, so it isn't zero-cost to set up and would need Mike's approval.

## Not part of this work

- **Rewriting history** to reclaim the ~600 MiB already in `.git` (for example `git filter-repo --path-glob 'downloads/*.zip' --invert-paths`, then a force-push to `main`) is a separate step. It needs Hermes/Mike: it rewrites every commit id, breaks existing clones and open branches, and must be timed away from a release. Before it, confirm that every version still offered (1.12.2 and later) has its zip on a GitHub Release.
- **Deleting files** (the zip in `downloads/`, old Releases) needs Mike's OK. This proposal does neither.

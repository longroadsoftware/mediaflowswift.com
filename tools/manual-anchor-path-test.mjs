/* Customer-path check for old links into the manual whose heading the guide has renamed or dropped (LRS-8812,
   LRS-8865, review of #316): tools/import-guide.py's RETIRED. In a real browser (headless Chrome), every request
   answered by the site Worker (tools/site-worker.mjs), so the redirect script on /manual/ really runs.

   First the manual as committed: every old address lands on the heading in its place (or on its own heading, where
   that was not renamed), and the test lists the ones that forward. Then into a scratch copy of this repo (this
   checkout is not touched) it imports a small sample guide that uses the new names (US spelling, the YouTube
   upload headings), then opens each old address a customer may have saved or followed, and checks where the
   browser ends up: the right chapter page, scrolled to the heading in the old one's place. Both kinds of old
   address: /manual/#id from the one-page manual, and /manual/<chapter>/#id from the chapter pages, including the
   FAQ's link to the license key, clicked on /faq.html. Then the same guide in its old names: the old addresses
   land on those headings themselves and nothing is added. Then a guide where a heading in RETIRED's place is
   missing too: the import stops and writes nothing.

     node tools/manual-anchor-path-test.mjs

   The sample guide has no screenshots or FAQs (their lists are left out of the scratch copy). Needs Miniflare, as
   tools/site-worker.mjs says. CHROME=/path/to/chrome overrides the browser. Exit 0 = all passed. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { chrome, sleep } from "./chrome-cdp.mjs";

const SITE = "https://mediaflowswift.com";
let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };

// --- A scratch copy of this checkout (as it is now, uncommitted changes too), without pictures and downloads ------
const repo = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "manual-anchors-"));
const files = execFileSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"], { cwd: repo, encoding: "utf8" })
  .split("\0").filter((f) => f && !/\.(png|jpe?g|webp|gif|ico|mp4|mov|zip|dmg|pdf|woff2?)$/i.test(f));
for (const f of files) {
  if (!fs.existsSync(path.join(repo, f))) continue;  // deleted in the working tree
  fs.mkdirSync(path.dirname(path.join(scratch, f)), { recursive: true });
  fs.copyFileSync(path.join(repo, f), path.join(scratch, f));
}
for (const f of ["tools/manual-screenshots.json", "tools/manual-faqs.json"]) fs.rmSync(path.join(scratch, f), { force: true });
process.chdir(scratch);
const { startSiteWorker } = await import(path.join(scratch, "tools/site-worker.mjs"));

// --- The sample guide: chapters in the manual's order, each heading with enough text around it to scroll to -----
const NEW = { licence: "Your license key", cancel: "Canceling", longOp: "Canceling a long operation",
  cleanup: "Canceling a cleanup run", failing: "Canceling or failing part-way", review: null,
  sending: "Sending the Video", private: "If an Upload Comes Out Private", upload: "Uploading to YouTube" };
const OLD = { ...NEW, licence: "Your licence key", cancel: "Cancelling", longOp: "Cancelling a long operation",
  cleanup: "Cancelling a cleanup run", failing: "Cancelling or failing part-way", review: "A Private Copy for Review",
  sending: "Sending the Private Copy", private: "If Your Uploads Come Out Private" };
const words = "Some words about this, long enough to take up a line or two of the page.\n\n".repeat(25);
const section = (level, title) => (title ? `${"#".repeat(level)} ${title}\n\n${words}` : "");
const guide = (n) => [
  "# MediaFlowSwift User Guide\n\nA sample guide for tools/manual-anchor-path-test.mjs.\n",
  `# Importing Media\n\nPick a card, drive or folder and copy it into your project.\n\n${section(2, "From a card")}${section(3, n.cancel)}`,
  `# Organizing Media\n\nFile your clips into folders.\n\n${section(3, n.longOp)}${section(3, n.cleanup)}`,
  `# Shared Database\n\nOne database for several Macs.\n\n${section(3, n.failing)}`,
  `# Publishing\n\nSend a video to YouTube.\n\n${section(2, n.upload)}${section(3, n.review)}${section(3, n.sending)}${section(3, n.private)}`,
  `# Project Management\n\nSave, move and archive projects.\n\n${section(3, n.cancel)}`,
  `# Settings & Preferences\n\nPlans and your key.\n\n${section(3, n.licence)}`,
].join("\n---\n\n");
const importGuide = (n) => {
  fs.writeFileSync("sample-guide.md", guide(n));
  return spawnSync("python3", ["tools/import-guide.py", "sample-guide.md", "."], { encoding: "utf8" });
};

// --- Chrome, every request to the site answered by the Worker, anything else by nothing ---------------------------
const { page, on, js, until, close } = await chrome({ name: "manual-anchors" });
let mf = null;
on(async (m) => {
  if (m.method !== "Fetch.requestPaused") return;
  const { requestId, request } = m.params;
  let status = 404, headers = [{ name: "Content-Type", value: "text/plain" }], body = Buffer.from("");
  if (new URL(request.url).origin === SITE) {
    try {
      const r = await mf.dispatchFetch(request.url, { method: request.method, headers: request.headers, redirect: "manual" });
      status = r.status;
      headers = [...r.headers].map(([name, value]) => ({ name, value }));
      body = Buffer.from(await r.arrayBuffer());
    } catch (e) {
      status = 503; body = Buffer.from(String(e));  // a page still loading while the Worker restarts; a check says so
    }
  }
  // A request Chrome dropped meanwhile (the page moved on) can no longer be answered; that is fine.
  await page("Fetch.fulfillRequest", { requestId, responseCode: status, responseHeaders: headers, body: body.toString("base64") })
    .catch(() => {});
});
await page("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
await page("Page.enable");
await page("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
async function serve() {  // the Worker reads the pages when it starts, so start it again after each import
  if (mf) await mf.dispose();
  ({ mf } = await startSiteWorker({ markdown: true }));
}

/** Opens `address` as a new page (so /manual/'s script runs each time) and clicks each selector in `clicks` on it
    with the mouse, then checks the browser ends up on `chapter` with the heading `id` near the top of the window
    (an old id on a chapter page sits just above its heading, so the heading's top margin shows above it). */
async function lands(address, chapter, id, clicks = []) {
  const label = [address, ...clicks].join(", clicking ");
  await page("Page.navigate", { url: "about:blank" });
  await page("Page.navigate", { url: SITE + address });
  await until(`document.readyState === "complete"`);
  for (const click of clicks) {
    const box = await js(`(() => { const e = document.querySelector(${JSON.stringify(click)}); if (!e) return null;
      e.scrollIntoView({ block: "center", behavior: "instant" }); const r = e.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
    ok(`${label}: the link is there`, box);
    if (!box) return;
    for (const type of ["mousePressed", "mouseReleased"]) await page("Input.dispatchMouseEvent", { type, x: box.x, y: box.y, button: "left", clickCount: 1 });
    await sleep(100);
  }
  const where = `/manual/${chapter}/`;
  ok(`${label}: goes to ${where}`, await until(`location.pathname === ${JSON.stringify(where)} && document.readyState === "complete"`, 5000),
    await js("location.href"));
  const shown = `(() => { const e = document.getElementById(${JSON.stringify(id)}); if (!e || !/^H[1-6]$/.test(e.tagName)) return false;
    const top = e.getBoundingClientRect().top; return scrollY > 0 && top > -2 && top < 200; })()`;
  ok(`${label}: shows the heading #${id}`, await until(shown, 3000), await js(`JSON.stringify({ at: location.href, scrollY,
    top: document.getElementById(${JSON.stringify(id)})?.getBoundingClientRect().top ?? "no such heading" })`));
}
const planted = () => fs.readdirSync("manual").filter((d) => fs.existsSync(`manual/${d}/index.md`)
  && /<div id="/.test(fs.readFileSync(`manual/${d}/index.md`, "utf8")));

// Old address -> where it should land now: [chapter, heading id].
const OLD_LINKS = [
  ["your-licence-key", "settings-preferences", "your-license-key"],
  ["cancelling", "importing-media", "canceling"],
  ["cancelling-a-long-operation", "organizing-media", "canceling-a-long-operation"],
  ["cancelling-a-cleanup-run", "organizing-media", "canceling-a-cleanup-run"],
  ["cancelling-or-failing-part-way", "shared-database", "canceling-or-failing-part-way"],
  ["a-private-copy-for-review", "publishing", "uploading-to-youtube"],
  ["sending-the-private-copy", "publishing", "sending-the-video"],
  ["if-your-uploads-come-out-private", "publishing", "if-an-upload-comes-out-private"],
];
const LICENCE = `a[href="/manual/settings-preferences/#your-licence-key"]`;
const FAQ_LINK = [`details:has(${LICENCE}) > summary`, LICENCE];  // open the question, then follow its link

try {
  // 0 The manual as committed (no sample import): each old address lands on the heading in its place where the
  //   chapter page carries the old id (a renamed heading), and on the heading of that name otherwise.
  await serve();
  const forwarded = [];
  for (const [old, chapter, id] of OLD_LINKS) {
    const renamed = fs.readFileSync(`manual/${chapter}/index.md`, "utf8").includes(`<div id="${old}"`);
    if (renamed) forwarded.push(`#${old} -> #${id}`);
    await lands(`/manual/#${old}`, chapter, renamed ? id : old);
    await lands(`/manual/${chapter}/#${old}`, chapter, renamed ? id : old);
  }
  console.log(`committed manual: ${forwarded.length} old addresses forward to renamed headings`
    + (forwarded.length ? ": " + forwarded.join(", ") : ""));

  // 1 The guide in its new names: every old address lands on the heading in the old one's place.
  let run = importGuide(NEW);
  ok("new names: the import succeeds", run.status === 0, run.stderr);
  await serve();
  for (const [old, chapter, id] of OLD_LINKS) {
    await lands(`/manual/#${old}`, chapter, id);  // one-page manual
    await lands(`/manual/${chapter}/#${old}`, chapter, id);  // chapter page
  }
  // The second "Cancelling" was #cancelling-1 on the one-page manual, and #cancelling on its own chapter page.
  await lands("/manual/#cancelling-1", "project-management", "canceling");
  await lands("/manual/project-management/#cancelling", "project-management", "canceling");
  await lands("/faq.html", "settings-preferences", "your-license-key", FAQ_LINK);

  // 2 The guide in its old names: the old addresses are the headings' own, and nothing is added.
  run = importGuide(OLD);
  ok("old names: the import succeeds", run.status === 0, run.stderr);
  ok("old names: no chapter page gets an old id added", !planted().length, planted().join(", "));
  await serve();
  await lands("/manual/#your-licence-key", "settings-preferences", "your-licence-key");
  await lands("/manual/#cancelling-1", "project-management", "cancelling");
  await lands("/manual/#a-private-copy-for-review", "publishing", "a-private-copy-for-review");
  await lands("/faq.html", "settings-preferences", "your-licence-key", FAQ_LINK);

  // 3 A heading in RETIRED's place missing as well as the old one: the import stops and writes nothing.
  const before = fs.readFileSync("manual/publishing/index.md", "utf8");
  run = importGuide({ ...NEW, upload: "Sending to YouTube" });
  ok("missing heading: the import stops", run.status !== 0 && /#a-private-copy-for-review leads to no heading/.test(run.stderr), run.stderr);
  ok("missing heading: nothing is written", fs.readFileSync("manual/publishing/index.md", "utf8") === before);
} finally {
  close();
  if (mf) await mf.dispose();
  await sleep(100);
  fs.rmSync(scratch, { recursive: true, force: true });
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

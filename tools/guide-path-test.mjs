/* Customer-path check for the guides (LRS-8620, review of #300), through the site Worker in Cloudflare's own
   runtime (tools/site-worker.mjs). For each guide: open /guides/ the way a browser does, click through to the
   guide, then follow every link on it to its final answer (redirects followed, a 200, and the heading a #link
   names), the Download the free trial button to the download page, its manifest and the app zip, and any link to
   /#plans to the plans section on the home page. Also checks the sitemap lists the guide.

     node tools/guide-path-test.mjs                                  every guide linked from /guides/
     node tools/guide-path-test.mjs organize-blackmagic-camera-footage-on-mac [...]   just these

   Links off mediaflowswift.com are not fetched (the test runs offline). Where /get lands (the lrs-downloads
   Worker) is not in this repo; tools/download-goal-path-test.mjs clicks that button and Hermes's live check
   follows it. Without a Jekyll build (_site) the guide pages are stand-ins, see tools/site-worker.mjs.
   Exit 0 = all passed. */
import fs from "node:fs";
import { ROOT, SITE, startSiteWorker } from "./site-worker.mjs";
import { followLinks, lander, linksOf, pathOf } from "./path-walk.mjs";

let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };
const { mf } = await startSiteWorker({ markdown: true });
const land = lander(mf, "guide-path-test");

const index = await land("/guides/");
ok("/guides/ loads", index.status === 200, String(index.status));
const listed = [...new Set(linksOf(index.html).map((l) => pathOf(l.href)).filter((p) => /^\/guides\/[^/]+\/$/.test(p)))];
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : listed.map((p) => p.split("/")[2]);
const sitemap = fs.readFileSync("sitemap.xml", "utf8");
const { version } = JSON.parse(fs.readFileSync("downloads/latest.json", "utf8"));

try {
  for (const slug of slugs) {
    const where = `/guides/${slug}/`;
    const before = fail;
    // 1. From the guides list to the guide.
    const entry = linksOf(index.html).find((l) => pathOf(l.href) === where);
    ok(`${where}: linked from /guides/`, !!entry);
    ok(`${where}: in the sitemap`, sitemap.includes(`<loc>${SITE}${where}</loc>`));
    const guide = await land(entry ? entry.href : where);
    ok(`${where}: loads`, guide.status === 200 && guide.url.pathname === where, `${guide.status} ${guide.url.pathname}`);
    // 2. Every link on the page to its final answer, and to the heading it names.
    const links = await followLinks(where, guide.html, land, ok);
    // 3. The download button (Download the free trial), one before the first section heading: the download page,
    //    its manifest, the app zip.
    const top = guide.html.slice(guide.html.indexOf("<h1")).split(/<h2[\s>]/)[0];  // after the menu, before the first section
    const downloads = links.filter((l) => pathOf(l.href) === "/download.html");  // "Download the free trial" and kin
    ok(`${where}: a download button`, downloads.length > 0);
    ok(`${where}: one before the first section`, /<a [^>]*href="\/download\.html["?#]/.test(top));
    for (const { href } of downloads) {
      const page = await land(href);
      ok(`${where} -> ${href}: the download page with its button`, page.url.pathname === "/download.html" && /<a [^>]*id="get"/.test(page.html));
    }
    if (downloads.length) {
      const manifest = await land("/downloads/latest.json");
      const zip = await land(`/downloads/MediaFlowswift-${version}.zip`);
      ok(`${where}: download manifest and app ${version} zip answer 200`, manifest.status === 200 && zip.status === 200, `${manifest.status} ${zip.status}`);
    }
    // 4. Any link to the plans (See the plans, however it is worded): the home page's plans section.
    for (const { href } of links.filter((l) => pathOf(l.href) === "/" && new URL(l.href, SITE).hash === "#plans")) {
      const home = await land(href);
      ok(`${where} -> ${href}: the plans section`, home.status === 200 && home.url.pathname === "/" && home.html.includes('id="plans"'));
    }
    console.log(`${fail === before ? "ok  " : "FAIL"} ${where} (${links.length} links)`);
  }
} finally {
  await mf.dispose();
}
console.log(`${pass} passed, ${fail} failed (${slugs.length} guides, pages from ${ROOT === "." ? "the repo root, guides as stand-ins" : "_site"})`);
process.exit(fail ? 1 : 0);

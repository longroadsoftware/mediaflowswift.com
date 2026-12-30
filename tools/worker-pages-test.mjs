/* The site Worker (cloudflare/worker.js) run in Cloudflare's own runtime (workerd, through Miniflare), so its
   HTMLRewriter is the real one, serving this repo's real pages (LRS-7798, review of #279). Checks the footer
   "Ask a question" link the Worker adds: it lands right after Support in every page's footer, once, and it is
   not added on the checkout pages (thanks, key). Pages come from _site when Jekyll has built it, otherwise from
   the repo root (the hand-made pages; the Jekyll layout pages need _site).

     node tools/worker-pages-test.mjs       (from the repo root)

   Needs Miniflare (free, from npm); tools/site-worker.mjs says where it is found. Exit 0 = all passed. */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { ROOT, startSiteWorker } from "./site-worker.mjs";

let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };

const { mf, zipFetches } = await startSiteWorker();

/** Every footer link, in order, as "href|text" (the ?src= tag the Worker adds to internal links is left out). */
const floats = (html) => (html.match(/<\/footer><a class="ask-float" href="\/contact\.html[^"]*" data-ask-open>Ask a question<\/a>/g) || []).length;
const footerLinks = (html) => {
  const footer = (html.match(/<footer[\s\S]*?<\/footer>/) || [""])[0];
  return [...footer.matchAll(/<a\s([^>]*)>([^<]*)<\/a>/g)].map((m) => `${(m[1].match(/href="([^"?#]*)/) || [])[1]}|${m[2].trim()}`);
};

/** The guessable addresses (LRS-8338): each one 301s, keeps ?src=test, and its Location is a real 200 HTML page. */
async function aliasChecks() {
  const site = "https://mediaflowswift.com";
  const aliases = [
    ...["/pricing", "/pricing/", "/prices", "/plans"].map((p) => [p, "/#plans"]),
    ...["/downloads", "/downloads/", "/download", "/download/"].map((p) => [p, "/download.html"]),
    ["/faq/", "/faq.html"], ["/privacy/", "/privacy.html"], ["/terms/", "/terms.html"], ["/support/", "/support.html"],
  ];
  for (const [from, to] of aliases) {
    // terms.html is a Jekyll page; without _site there is no target, so the Worker must not redirect at all.
    if (!fs.existsSync(path.join(ROOT, to.replace(/#.*/, "").replace(/^\/$/, "/index.html")))) {
      const r = await mf.dispatchFetch(site + from + "?src=test", { redirect: "manual" });
      ok(`${from}: no redirect while ${to} isn't built`, r.status !== 301, String(r.status));
      continue;
    }
    const r = await mf.dispatchFetch(site + from + "?src=test", { redirect: "manual" });
    const loc = new URL(r.headers.get("Location") || "/none", site);
    ok(`${from}: 301`, r.status === 301, String(r.status));
    ok(`${from}: Location ${to}`, loc.pathname + loc.hash === to, loc.href);
    ok(`${from}: ?src=test kept`, loc.search === "?src=test", loc.href);
    const land = await mf.dispatchFetch(loc.href, { redirect: "manual", headers: { "User-Agent": "Mozilla/5.0 worker-pages-test" } });
    const html = await land.text();
    ok(`${from} -> ${loc.pathname}: 200 HTML`, land.status === 200 && (land.headers.get("Content-Type") || "").startsWith("text/html"), String(land.status));
    if (loc.hash === "#plans") ok(`${from} -> /: has the plans section`, html.includes('<section id="plans">'));
  }
  // The real files under /downloads/ are exact files, not aliases: 200, no redirect.
  const { version } = JSON.parse(fs.readFileSync("downloads/latest.json", "utf8"));
  for (const p of ["/downloads/latest.json", "/downloads/CHANGELOG.md", `/downloads/MediaFlowswift-${version}.zip`]) {
    const r = await mf.dispatchFetch(site + p, { method: p.endsWith(".zip") ? "HEAD" : "GET", redirect: "manual" });
    ok(`${p}: 200, no redirect`, r.status === 200 && !r.headers.get("Location"), String(r.status));
  }
  // The Download button's own address (via=get) goes through the finished-download pipe: same file, no redirect.
  const { mf: counted } = await startSiteWorker({ traffic: true });
  try {
    const r = await counted.dispatchFetch(site + `/downloads/MediaFlowswift-${version}.zip?via=get&src=test`, { redirect: "manual",
      headers: { "User-Agent": "Mozilla/5.0 worker-pages-test", "Accept-Language": "en-US" } });
    ok("button download: 200, the whole file", r.status === 200 && (await r.text()) === "zip" && r.headers.get("Content-Length") === "3", String(r.status));
    const db = await counted.getD1Database("TRAFFIC");
    let row = null;
    for (let i = 0; i < 40 && !row; i++) {
      row = await db.prepare("SELECT who, version, source, n FROM downloads_finished").first();
      if (!row) await new Promise((done) => setTimeout(done, 50));
    }
    ok("button download: counted once it was sent", JSON.stringify(row) === JSON.stringify({ who: "human", version, source: "test", n: 1 }), JSON.stringify(row));
  } finally {
    await counted.dispose();
  }
  ok("zip streamed from its GitHub Release", zipFetches.some((u) => u.endsWith(`/v${version}/MediaFlowswift-${version}.zip`)), JSON.stringify(zipFetches));
}

try {
  // Every page with the shared footer (the rule keys on its Support link), plus the two checkout pages.
  const pages = execFileSync("git", ["grep", "-l", '<nav aria-label="Legal">', "--", "*.html"]).toString().trim().split("\n")
    .filter((f) => ROOT === "." ? !fs.readFileSync(f, "utf8").startsWith("---") : true)
    .filter((f) => fs.existsSync(path.join(ROOT, f)));
  ok("found pages to check", pages.length >= 5, String(pages.length));
  for (const f of pages) {
    const urlPath = "/" + f.replace(/(^|\/)index\.html$/, "$1");
    const r = await mf.dispatchFetch("https://mediaflowswift.com" + urlPath, { headers: { "User-Agent": "Mozilla/5.0 worker-pages-test" } });
    const html = await r.text();
    const links = footerLinks(html);
    const checkout = /^(thanks|key)\.html$/.test(f);
    const asks = links.filter((l) => l === "/contact.html|Ask a question");
    ok(`${urlPath} loads`, r.status === 200, String(r.status));
    if (checkout) {
      ok(`${urlPath}: no Ask a question on a checkout page`, asks.length === 0 && !html.includes("data-ask-open"));
    } else {
      ok(`${urlPath}: Ask a question once in the footer`, asks.length === 1, JSON.stringify(asks));
      ok(`${urlPath}: right after Support`, links[links.indexOf("/support.html|Support") + 1] === "/contact.html|Ask a question");
      ok(`${urlPath}: one corner button, outside the footer`, floats(html) === 1 && html.split('class="ask-float"').length === 2);
      ok(`${urlPath}: loads the button's style and script`, /href="\/?site\.css"/.test(html) && html.includes('src="/site.js"'));
      ok(`${urlPath}: link opens the helper`, /<footer[\s\S]*<a href="\/contact\.html[^"]*" data-ask-open>Ask a question<\/a>[\s\S]*<\/footer>/.test(html));
    }
  }
  // A missing page gets the 404 page, which has the shared footer too.
  const nf = await mf.dispatchFetch("https://mediaflowswift.com/no-such-page");
  const nfHtml = await nf.text();
  ok("/no-such-page: 404 page with Ask a question", nf.status === 404 && footerLinks(nfHtml).includes("/contact.html|Ask a question"), String(nf.status));
  ok("/no-such-page: corner button too", floats(nfHtml) === 1);
  // The checkout pages, by file name and by their short addresses (the Worker maps /thanks to thanks.html).
  for (const p of ["/thanks.html", "/thanks", "/key.html", "/key"]) {
    const html = await (await mf.dispatchFetch("https://mediaflowswift.com" + p)).text();
    ok(`${p}: no Ask a question`, !html.includes("data-ask-open"));
  }
  await aliasChecks();
} finally {
  await mf.dispose();
}
console.log(`${pass} passed, ${fail} failed (pages from ${ROOT === "." ? "the repo root" : "_site"})`);
process.exit(fail ? 1 : 0);

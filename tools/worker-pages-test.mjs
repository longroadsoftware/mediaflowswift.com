/* The site Worker (cloudflare/worker.js) run in Cloudflare's own runtime (workerd, through Miniflare), so its
   HTMLRewriter is the real one, serving this repo's real pages (LRS-7798, review of #279). Checks the footer
   "Ask a question" link the Worker adds: it lands right after Support in every page's footer, once, and it is
   not added on the checkout pages (thanks, key). Pages come from _site when Jekyll has built it, otherwise from
   the repo root (the hand-made pages; the Jekyll layout pages need _site).

     node tools/worker-pages-test.mjs       (from the repo root)

   Needs Miniflare (free, from npm). Found in this order: MINIFLARE=/path/to/node_modules/miniflare, an installed
   "miniflare" package, or a one-time `npm install` into the system temp folder. Exit 0 = all passed. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };

async function loadMiniflare() {
  if (process.env.MINIFLARE) return import(pathToFileURL(path.join(process.env.MINIFLARE, "dist/src/index.js")).href);
  try { return await import("miniflare"); } catch { /* not installed here */ }
  const dir = path.join(os.tmpdir(), "lrs-miniflare");
  const main = path.join(dir, "node_modules/miniflare/dist/src/index.js");
  if (!fs.existsSync(main)) {
    console.log(`Installing Miniflare into ${dir} (once)...`);
    execFileSync("npm", ["install", "--prefix", dir, "--no-audit", "--no-fund", "miniflare@4"], { stdio: "inherit" });
  }
  return import(pathToFileURL(main).href);
}

// The Worker imports the search index, which Wrangler builds before each deploy.
execFileSync("python3", ["tools/build-ask-index.py"], { stdio: "pipe" });
const ROOT = fs.existsSync("_site/index.html") ? "_site" : ".";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript" };

/** Stand-in for the static-assets binding: this repo's files, 404 for anything else (as Cloudflare does). */
function assets(request) {
  const rel = decodeURIComponent(new URL(request.url).pathname).replace(/^\/+/, "");
  const file = path.resolve(ROOT, rel);
  if (!file.startsWith(path.resolve(ROOT)) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return new Response("", { status: 404 });
  return new Response(fs.readFileSync(file), { headers: { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" } });
}

const { Miniflare } = await loadMiniflare();
const zipFetches = [];
const mf = new Miniflare({
  modules: true,
  scriptPath: "cloudflare/worker.js",
  modulesRoot: ".",
  modulesRules: [{ type: "ESModule", include: ["**/*.js"] }],
  // The newest date the last Miniflare 4 runtime supports; wrangler.jsonc has 2026-11-01. HTMLRewriter is the same.
  compatibilityDate: "2026-08-01",
  serviceBindings: { ASSETS: assets },
  bindings: { TURNSTILE_SITE_KEY: "", EXCLUDE_IPS: "" },
  // The Worker streams the app zip from the GitHub Release; answer that here so the test runs offline.
  outboundService: (request) => {
    zipFetches.push(request.url);
    return new Response("zip", { status: 200, headers: { "Content-Length": "3" } });
  },
});

/** Every footer link, in order, as "href|text" (the ?src= tag the Worker adds to internal links is left out). */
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
      ok(`${urlPath}: link opens the helper`, /<footer[\s\S]*<a href="\/contact\.html[^"]*" data-ask-open>Ask a question<\/a>[\s\S]*<\/footer>/.test(html));
    }
  }
  // A missing page gets the 404 page, which has the shared footer too.
  const nf = await mf.dispatchFetch("https://mediaflowswift.com/no-such-page");
  ok("/no-such-page: 404 page with Ask a question", nf.status === 404 && footerLinks(await nf.text()).includes("/contact.html|Ask a question"), String(nf.status));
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

/* Customer-path checks for what the FAQ and support pages say about privacy (LRS-7900). No install:
     node tools/privacy-path-test.mjs            (from the repo root)
   Serves this folder on a local port, loads each page the way a browser asks for it, follows its
   links into the privacy page to their final answer (a 200 and the named section), checks the places
   the pages say we ask first in match mustAsk() in cloudflare/traffic.js, and checks the
   Send to Support wording matches the privacy page. Section 4 (LRS-8236) loads the other pages that
   promise "no usage data", follows their privacy, download, contact and support links to a 200, and
   checks each such promise points to the privacy page instead of describing the 1.14 count itself.
   Jekyll pages come from _site when it is built, otherwise from their source. */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { mustAsk } from "../cloudflare/traffic.js";

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }

const root = process.cwd();
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(root) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(fs.readFileSync(file));
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

async function load(page) {
  const res = await fetch(base + page, { redirect: "follow" });
  return { status: res.status, html: res.status === 200 ? await res.text() : "" };
}
// Text a reader sees: tags out, entities a page uses here turned into characters.
const visible = (html) => html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ")
  .replace(/&rsaquo;/g, "›").replace(/&rsquo;/g, "’").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const jsonLd = (html) => (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || [])
  .map(s => s.replace(/<\/?script[^>]*>/g, "")).join(" ");

// 1. Every link from the FAQ and support pages into the privacy page reaches a 200 and its section.
const pages = {};
for (const page of ["/faq.html", "/support.html", "/privacy.html"]) {
  pages[page] = await load(page);
  ok(`${page} loads`, pages[page].status === 200);
}
for (const from of ["/faq.html", "/support.html"]) {
  const links = [...pages[from].html.matchAll(/href="(\/privacy\.html[^"]*)"/g)].map(m => m[1]);
  ok(`${from} links to the privacy page`, links.length > 0);
  for (const href of links) {
    const [pathPart, anchor] = href.split("#");
    const target = await load(pathPart);
    ok(`${from} -> ${href} answers 200`, target.status === 200);
    if (anchor) ok(`${from} -> ${href} lands on its section`, target.html.includes(`id="${anchor}"`));
  }
}
ok("FAQ's Send to Support answer links to that section",
  /href="\/privacy\.html#sending-to-support"[^>]*>Sending to support on the privacy page</.test(pages["/faq.html"].html));

// 2. The places named as ask-first are the ones the site asks first, and none of those is left out.
const PLACES = { "United Kingdom": "GB", "UK": "GB", "Jersey": "JE", "Guernsey": "GG", "Isle of Man": "IM",
  "Gibraltar": "GI", "Switzerland": "CH" };
const OUTSIDE_EEA = ["GB", "JE", "GG", "IM", "GI", "CH"];
for (const [code, name] of [["IS", "Iceland"], ["LI", "Liechtenstein"], ["NO", "Norway"], ["FR", "France"], ["DE", "Germany"]])
  ok(`EEA: ${name} is asked first`, mustAsk(code));
for (const code of ["US", "CA", "AU"]) ok(`${code} is not asked first`, !mustAsk(code));
ok("an unknown country is asked first", mustAsk("") && mustAsk("XX") && mustAsk("T1"));
const texts = {
  "privacy.html": visible(pages["/privacy.html"].html),
  "faq.html": visible(pages["/faq.html"].html),
  "faq.html JSON-LD": jsonLd(pages["/faq.html"].html),
};
for (const [where, text] of Object.entries(texts)) {
  const named = new Set(Object.entries(PLACES).filter(([n]) => new RegExp(`\\b${n}\\b`).test(text)).map(([, c]) => c));
  for (const code of OUTSIDE_EEA) ok(`${where} names ${code} as asked first`, named.has(code));
  for (const code of named) ok(`${where}: ${code} is really asked first`, mustAsk(code));
}

// 3. Send to Support: every page says what the privacy page says, never "the first time".
const RULE = "Unless you have turned on Sending to support in Settings › Privacy";
const SEND = { "privacy.html": texts["privacy.html"], "faq.html": texts["faq.html"],
  "faq.html JSON-LD": texts["faq.html JSON-LD"], "support.html": visible(pages["/support.html"].html) };
for (const [where, text] of Object.entries(SEND)) {
  ok(`${where} gives the Sending to support rule`, text.toLowerCase().includes(RULE.toLowerCase()));
  ok(`${where} does not say it asks only the first time`, !/first time, the app asks before it sends/i.test(text));
}

// 4. "No usage data" promises point to the privacy page, which alone describes the 1.14 count (LRS-8236).
const SITE = fs.existsSync("_site/index.html") ? "/_site" : "";
const md = (text) => text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 <a href="$2">');
const PROMISE_PAGES = { "/index.html": "/index.html", "/about/": "/about/index.html", "/faq.html": "/faq.html",
  "/press/": "/press/index.html", "/llms.txt": "/llms.txt",
  "/vs/card-offload/": SITE ? `${SITE}/vs/card-offload/index.html` : "/vs/card-offload/index.md",
  "/blog/2026/11/video-creator-workflow-mac/": SITE ? `${SITE}/blog/2026/11/video-creator-workflow-mac/index.html`
    : "/blog/2026/11/video-creator-workflow-mac/index.md" };
const FOLLOW = /^\/(privacy|download|contact|support)\.html/;
for (const [page, file] of Object.entries(PROMISE_PAGES)) {
  const got = await load(file);
  ok(`${page} loads`, got.status === 200);
  const html = file.endsWith(".md") ? md(got.html) : got.html.replace(/https:\/\/mediaflowswift\.com\/privacy\.html/g, '<a href="/privacy.html">');
  const text = visible(html) + " " + jsonLd(html);
  const promises = text.split(/(?<=[.?!])\s+/).filter(s => /no usage data/i.test(s));
  ok(`${page} makes the no-usage-data promise`, promises.length > 0);
  for (const s of promises) {
    ok(`${page}: "${s.slice(0, 60)}…" points to the privacy page`, /privacy page/i.test(s));
    ok(`${page}: "${s.slice(0, 60)}…" does not say "without asking"`, !/without asking/i.test(s));
  }
  ok(`${page} leaves the count's details to the privacy page`, !/version number,? once|doesn.t ask first/i.test(text));
  ok(`${page} does not list the unasked connections and call the rest opt-in`, !/every other outside service/i.test(text));
  const links = [...new Set([...html.matchAll(/href="([^"]+)"/g)].map(m => m[1]).filter(h => FOLLOW.test(h)))];
  ok(`${page} links to the privacy page`, links.some(h => h.startsWith("/privacy.html")));
  for (const href of links) {
    const [pathPart, anchor] = href.split("#");
    const target = await load(pathPart);
    ok(`${page} -> ${href} answers 200`, target.status === 200);
    if (anchor) ok(`${page} -> ${href} lands on its section`, target.html.includes(`id="${anchor}"`));
  }
}

// Any other page that makes the promise has to qualify it too, so a page missing from the list above
// can't slip through. Skipped: privacy.html (it holds the details), README.md (not a page), and
// manual/ (generated from the app's user guide, so it is fixed there: LRS-8242).
const SKIP = new Set(["_site", "manual", "node_modules", "privacy.html", "README.md"]);
for (const file of fs.readdirSync(root, { recursive: true })) {
  const parts = file.split(path.sep);
  if (parts.some(p => p.startsWith(".") || SKIP.has(p)) || !/\.(html|md|txt)$/.test(file)) continue;
  const raw = fs.readFileSync(path.join(root, file), "utf8");
  for (const s of (visible(raw) + " " + jsonLd(raw)).split(/(?<=[.?!])\s+/).filter(s => /no usage data/i.test(s)))
    ok(`${file}: "${s.trim().slice(0, 60)}…" is qualified by the privacy page`, /privacy page/i.test(s));
}

server.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

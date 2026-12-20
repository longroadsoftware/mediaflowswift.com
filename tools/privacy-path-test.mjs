/* Customer-path checks for what the FAQ and support pages say about privacy (LRS-7900):
     node tools/privacy-path-test.mjs            (from the repo root; Miniflare from npm, see tools/site-worker.mjs)
   Serves this folder on a local port, loads each page the way a browser asks for it, follows its
   links into the privacy page to their final answer (a 200 and the named section), checks the places
   the pages say we ask first in match mustAsk() in cloudflare/traffic.js, and checks the
   Send to Support wording matches the privacy page, and that the first-launch count reads the same everywhere.
   The comparison page is Jekyll's, so it is opened at /vs/card-offload/ through the site Worker (tools/site-worker.mjs). */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { mustAsk } from "../cloudflare/traffic.js";
import { startSiteWorker } from "./site-worker.mjs";
import { lander } from "./path-walk.mjs";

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

// 4. Downloads (LRS-8983): the privacy page says the counter notes the browser kind and system, one word
//    each, never the version; no page still says downloads keep no browser details.
const privacyText = texts["privacy.html"];
const downloadsPara = (privacyText.match(/For a download it also notes[^.]*\.[^.]*\./) || [""])[0];
ok("privacy.html says a download notes the browser kind and system", /kind of browser and system/.test(downloadsPara));
ok("privacy.html names one-word examples (Safari, macOS)", /Safari/.test(downloadsPara) && /macOS/.test(downloadsPara));
ok("privacy.html says the browser version is never kept", /never the browser.s version/.test(downloadsPara));
for (const [where, text] of Object.entries(SEND))
  ok(`${where} does not say downloads keep no browser details`, !/no browser details/i.test(text));

// 5. First-launch count (LRS-7936; Mike, LRS-7639: no switch): from 1.14 it goes without asking. The privacy page
// row says so, the FAQ (page and JSON-LD) and the comparison page agree, and none still says it waits for a yes.
const row = (pages["/privacy.html"].html.match(/<tr id="counting-new-copies">[\s\S]*?<\/tr>/) || [""])[0];
ok("privacy page has the Counting new copies row", row !== "");
ok("Counting new copies row says without asking", /without asking/.test(visible(row)));
ok("FAQ links to Counting new copies on the privacy page", pages["/faq.html"].html.includes('href="/privacy.html#counting-new-copies"'));
const { mf } = await startSiteWorker({ markdown: true });
const vs = await lander(mf, "privacy-path-test")("/vs/card-offload/").finally(() => mf.dispose());
ok("/vs/card-offload/ answers 200 at its own address", vs.status === 200 && vs.url.pathname === "/vs/card-offload/");
const vsText = { "vs/card-offload": visible(vs.html), "vs/card-offload JSON-LD": jsonLd(vs.html) };
ok("vs/card-offload says the count is the one exception", /collects no usage data, apart from one count of new copies from version 1\.14/.test(vsText["vs/card-offload"]));
ok("vs/card-offload table row excepts the count", /No usage data collected \(one count of new copies aside\)/.test(vsText["vs/card-offload"]));
ok("vs/card-offload JSON-LD says the same as the page",
  /collects no usage data, apart from one count of new copies from version 1\.14 \(once per Mac, with only the version number\), so there is nothing to sign up for or switch off/.test(vsText["vs/card-offload JSON-LD"]));
const COUNT = { ...texts, ...vsText };
const ASKS = /asks whether it may send us its version number|sends it only if you say yes|only if you say yes when the app asks|no usage data unless you say yes|no usage data collected without asking/i;
for (const [where, text] of Object.entries(COUNT)) {
  ok(`${where} does not say the count waits for a yes`, !ASKS.test(text));
  if (where.startsWith("faq")) ok(`${where} says the count goes without asking first`, (text.match(/doesn[’']t ask first/g) || []).length === 2);
}

server.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

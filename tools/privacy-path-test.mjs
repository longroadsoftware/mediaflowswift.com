/* Customer-path checks for what the FAQ and support pages say about privacy (LRS-7900). No install:
     node tools/privacy-path-test.mjs            (from the repo root)
   Serves this folder on a local port, loads each page the way a browser asks for it, follows its
   links into the privacy page to their final answer (a 200 and the named section), checks the places
   the pages say we ask first in match mustAsk() in cloudflare/traffic.js, and checks the
   Send to Support wording matches the privacy page. Also walks the download page's links to the
   Trial check row and checks every page says how the 1.13 trial starts (LRS-9361). */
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

// 5. Downloads (LRS-8983): the privacy page says the counter notes the browser kind and system, one word
//    each, never the version; no page still says downloads keep no browser details.
const privacyText = texts["privacy.html"];
const downloadsPara = (privacyText.match(/For a download it also notes[^.]*\.[^.]*\./) || [""])[0];
ok("privacy.html says a download notes the browser kind and system", /kind of browser and system/.test(downloadsPara));
ok("privacy.html names one-word examples (Safari, macOS)", /Safari/.test(downloadsPara) && /macOS/.test(downloadsPara));
ok("privacy.html says the browser version is never kept", /never the browser.s version/.test(downloadsPara));
for (const [where, text] of Object.entries(SEND))
  ok(`${where} does not say downloads keep no browser details`, !/no browser details/i.test(text));

// 5. Checking for a new version: from 1.13 the request names the app's version (User-Agent
//    MediaFlowSwift/<version>, app develop WebUpdateSource.userAgent), and nothing else about you.
const row = (pages["/privacy.html"].html.match(/<tr><td>Checking for a new version<\/td>[\s\S]*?<\/tr>/) || [""])[0];
ok("privacy.html has the Checking for a new version row", row !== "");
const UPDATE = { "privacy.html row": visible(row), "faq.html": texts["faq.html"], "faq.html JSON-LD": texts["faq.html JSON-LD"] };
for (const [where, text] of Object.entries(UPDATE)) {
  ok(`${where} says the update check names your version from 1.13`,
    /from version 1\.13,? (the|that) request also names the version of MediaFlowSwift you have/i.test(text));
  ok(`${where} still says nothing else about you or your Mac goes with it`, /nothing else about you or your Mac|Apart from that, only your internet address/i.test(text));
}

// 6. The free trial (LRS-9361): from 1.13 it starts at Start Free Trial and is registered with us. The
//    download page's links reach the privacy page and its Trial check row, no page goes back to the old
//    start except as the note about versions before 1.13, and the "N things" counts agree.
const download = await load("/download.html");
ok("/download.html loads", download.status === 200);
const downLinks = [...download.html.matchAll(/href="(\/privacy\.html[^"]*)"/g)].map(m => m[1]);
ok("/download.html links to the Trial check row", downLinks.includes("/privacy.html#trial-check"));
for (const href of downLinks) {
  const [pathPart, anchor] = href.split("#");
  const target = await load(pathPart);
  ok(`/download.html -> ${href} answers 200`, target.status === 200);
  if (anchor) ok(`/download.html -> ${href} lands on its section`, target.html.includes(`id="${anchor}"`));
}
const downloadText = visible(download.html);
ok("download.html keeps no second list of when the app contacts us", !/never contacts a server of ours except/i.test(downloadText));
const TRIAL = { "privacy.html": privacyText, "faq.html": texts["faq.html"],
  "faq.html JSON-LD": texts["faq.html JSON-LD"], "download.html": downloadText };
for (const [where, text] of Object.entries(TRIAL)) {
  ok(`${where} says the trial starts at Start Free Trial`, /Start Free Trial/.test(text));
  // Take out the notes about versions before 1.13; what is left must not give the old start.
  const now = text.replace(/\(before version 1\.13[^)]*\)/gi, "").replace(/Before version 1\.13, it started[^.]*\./g, "");
  ok(`${where} does not say the trial starts on agreeing or first opening`,
    !/trial[^.]*\bstarts?\b[^.]*(when you agree|first time (it opens|you open))/i.test(now)
    && !/\bIt starts when you agree/i.test(now));
}
const trialRow = visible((pages["/privacy.html"].html.match(/<tr id="trial-check">[\s\S]*?<\/tr>/) || [""])[0]);
ok("Trial check row: nothing until Start Free Trial", /nothing until you click Start Free Trial/.test(trialRow));
ok("Trial check row: says what is sent and what is kept", /one-way code/.test(trialRow) && /The license service keeps the code/.test(trialRow));
const count = (text) => (text.match(/\b(\w+) things only/) || [])[1]?.toLowerCase();
const said = count(privacyText);
ok("privacy.html says how many things the app contacts us for", !!said);
ok("privacy.html: the closing count matches", new RegExp(`All ${said} are described below`).test(privacyText));
ok("faq.html gives the same count", count(texts["faq.html"]) === said);
ok("faq.html JSON-LD gives the same count", count(texts["faq.html JSON-LD"]) === said);

server.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

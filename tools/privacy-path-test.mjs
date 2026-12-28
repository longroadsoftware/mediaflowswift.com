/* Customer-path checks for what the FAQ and support pages say about privacy (LRS-7900):
     node tools/privacy-path-test.mjs            (from the repo root; Miniflare from npm, see tools/site-worker.mjs)
   Serves this folder on a local port, loads each page the way a browser asks for it, follows its
   links into the privacy page to their final answer (a 200 and the named section), checks the places
   the pages say we ask first in match mustAsk() in cloudflare/traffic.js, and checks the
   Send to Support wording matches the privacy page, and that the first-launch count reads the same everywhere.
   The comparison page is Jekyll's, so it is opened at /vs/card-offload/ through the site Worker (tools/site-worker.mjs). Also walks the download page's links to the
   Trial check row and checks every page says how the 1.13 trial starts (LRS-9361), and
   follows the privacy page's own links and checks what it says 1.13 Support & Feedback and the
   email-list box send (LRS-9375).
   Section 4 (LRS-8236) loads the other pages that promise "no usage data", follows their privacy,
   download, contact and support links to a 200, and checks each such promise points to the privacy page.
   The FAQ and /vs/card-offload/ describe the count themselves and are checked in section 9 instead.
   Jekyll pages come from _site when it is built, otherwise from their source. */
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

// 4. "No usage data" promises point to the privacy page, which describes the 1.14 count (LRS-8236); the FAQ
//    and /vs/card-offload/ describe it themselves and are checked in section 9.
const SITE = fs.existsSync("_site/index.html") ? "/_site" : "";
const md = (text) => text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1 <a href="$2">');
const PROMISE_PAGES = { "/index.html": "/index.html", "/about/": "/about/index.html", "/press/": "/press/index.html", "/llms.txt": "/llms.txt",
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
// can't slip through. Skipped: privacy.html (it holds the details), faq.html and vs/card-offload (they
// describe the count, section 9), README.md (not a page), and manual/ (generated from the app's user guide, so it is fixed there: LRS-8242).
const SKIP = new Set(["_site", "manual", "node_modules", "privacy.html", "faq.html", "card-offload", "README.md"]);
for (const file of fs.readdirSync(root, { recursive: true })) {
  const parts = file.split(path.sep);
  if (parts.some(p => p.startsWith(".") || SKIP.has(p)) || !/\.(html|md|txt)$/.test(file)) continue;
  const raw = fs.readFileSync(path.join(root, file), "utf8");
  for (const s of (visible(raw) + " " + jsonLd(raw)).split(/(?<=[.?!])\s+/).filter(s => /no usage data/i.test(s)))
    ok(`${file}: "${s.trim().slice(0, 60)}…" is qualified by the privacy page`, /privacy page/i.test(s));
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

// 7. Support & Feedback and the email-list box (LRS-9375): the privacy page's own links land on their
//    sections, and its rows name what the 1.13 manual names.
const privacyHtml = pages["/privacy.html"].html;
const inPage = [...privacyHtml.matchAll(/href="(?:\/privacy\.html)?#([^"]+)"/g)].map(m => m[1]);
for (const id of ["email-list-app", "sending-to-support"])
  ok(`privacy.html links to #${id}`, inPage.includes(id));
for (const id of new Set(inPage)) {
  const target = await load(`/privacy.html#${id}`);
  ok(`/privacy.html#${id} answers 200`, target.status === 200);
  ok(`/privacy.html#${id} lands on one section`, target.html.split(`id="${id}"`).length === 2);
}
ok("faq.html links to Signing up from the app", pages["/faq.html"].html.includes('href="/privacy.html#email-list-app"'));

const rows = [...privacyHtml.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/g)].map(m => visible(m[0]).replace(/&hellip;/g, "…").trim());
const rowsFor = (name) => rows.filter(r => r.startsWith(name));
const supportRows = rowsFor("Sending to support"), listRows = rowsFor("Joining the email list for new versions");
const manual = await load("/manual/troubleshooting/index.md"); // its source: Jekyll builds the page
ok("the manual's troubleshooting page loads", manual.status === 200);
const manualText = visible(manual.html);
ok("privacy.html has both Sending to support rows", supportRows.length === 2);
ok("privacy.html has both email-list rows", listRows.length === 2);
for (const [i, r] of supportRows.entries()) {
  ok(`Sending to support row ${i + 1} names Help › Support & Feedback…`, r.includes("Help › Support & Feedback…"));
  for (const kind of ["question", "feature idea", "comment", "problem"])
    ok(`Sending to support row ${i + 1} names the kind: ${kind}`, new RegExp(`\\ba ${kind}\\b`).test(r));
}
for (const kind of ["Question", "Feature idea", "Comment", "Problem"])
  ok(`the manual names the kind: ${kind}`, manualText.includes(kind));
const BOX = "Email me when a new version is out";
ok("the manual names the email-list box", manualText.includes(BOX));
for (const [i, r] of listRows.entries()) {
  ok(`email-list row ${i + 1} names the box and Kit`, r.includes(BOX) && /\bKit\b/.test(r));
  ok(`email-list row ${i + 1} says only when you tick and click`, /only when you tick .* and click the button that sends it/.test(r));
}
for (const where of ["privacy.html", "faq.html", "faq.html JSON-LD"]) {
  ok(`${where} names the email-list box and Kit`, texts[where].includes(BOX) && /\bKit\b/.test(texts[where]));
  ok(`${where} gives the four kinds`, /a question, a feature idea, a comment or a problem/.test(texts[where]));
}

// 8. The support page names the 1.13 Help menu item, keeps the old name for older versions, and its
//    manual links land on headings that are there (LRS-4897).
{
  const s = visible(pages["/support.html"].html);
  ok("support.html sends questions to Help › Support & Feedback…",
    /For a question, a feature idea or a comment, choose\s+Help › Support & Feedback(…|&hellip;)/.test(s));
  ok("support.html gives Contact Support only for versions before 1.13",
    (s.match(/› Contact Support/g) || []).length === 1 && /In a version before 1\.13, choose\s+Help › Contact Support/.test(s));
  const manual = fs.readFileSync(path.join(root, "manual/troubleshooting/index.md"), "utf8");
  const ids = [...manual.matchAll(/^#+ (.+)$/gm)].map(m => m[1].trim().toLowerCase().replace(/[^\w\- ]/g, "").replace(/ /g, "-"));
  const links = [...pages["/support.html"].html.matchAll(/href="\/manual\/troubleshooting\/#([^"]+)"/g)].map(m => m[1]);
  ok("support.html links into the manual", links.length >= 2);
  for (const id of links) ok(`support.html -> manual #${id} is a heading`, ids.includes(id));
}

// 9. First-launch count (LRS-7936; Mike, LRS-7639: no switch): from 1.14 it goes without asking. The privacy page
// row says so, the FAQ (page and JSON-LD) and the comparison page agree, and none still says it waits for a yes.
const countRow = (pages["/privacy.html"].html.match(/<tr id="counting-new-copies">[\s\S]*?<\/tr>/) || [""])[0];
ok("privacy page has the Counting new copies row", countRow !== "");
ok("Counting new copies row says without asking", /without asking/.test(visible(countRow)));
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

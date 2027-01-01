/* Customer-path checks for what the FAQ and support pages say about privacy (LRS-7900). No install:
     node tools/privacy-path-test.mjs            (from the repo root)
   Serves this folder on a local port, loads each page the way a browser asks for it, follows its
   links into the privacy page to their final answer (a 200 and the named section), checks the places
   the pages say we ask first in match mustAsk() in cloudflare/traffic.js, and checks the
   Send to Support wording matches the privacy page. Also walks the download page's links to the
   Trial check row and checks every page says how the 1.13 trial starts (LRS-9361), and
   follows the privacy page's own links and checks what it says 1.13 Support & Feedback and the
   email-list box send (LRS-9375). Also walks the Download button's file from the download page through
   the site Worker, to check it comes from this site and never sends the browser to GitHub (LRS-11546). */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execFileSync } from "node:child_process";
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
// The Download button hands out our own copy of the app, and finished downloads have their own daily total.
ok("privacy.html says the button's file comes from this site", /sends you on to the file, which also comes from this site/.test(privacyText));
ok("privacy.html says finished downloads are counted, and nothing about you is kept", /When the whole file has been sent, we add one to a second daily total[^]*?no IP address, no visitor id/.test(privacyText));
ok("privacy.html says the finished count looks at the IP address in memory, per minute, to limit abuse", /finished downloads from each IP address over one minute, in memory; that count is not stored/.test(privacyText));
ok("privacy.html says the app's own updates are in neither count", /Updates the app installs itself are in neither count/.test(privacyText));
ok("privacy.html no longer sends the Download button to GitHub", !/on to the file on GitHub/.test(privacyText) && /pressing Download doesn.t connect your browser to GitHub/.test(privacyText));
// The same promise, walked: download page -> the manifest its script reads -> the zip, asked of the real site
// Worker. Only GitHub is a stand-in, and it redirects as GitHub does, so handing that on to the browser would show.
// That finished downloads are counted, and updates are not, is walked in cloudflare/release-file.test.mjs.
{
  const page = await load("/download.html");
  const manifestPath = (page.html.match(/fetch\("(\/downloads\/latest\.json)"/) || [])[1];
  ok("download.html reads the manifest", page.status === 200 && !!manifestPath);
  ok("the Download button goes to our own /get", /\bget\.href = "\/get"/.test(page.html));
  const manifest = JSON.parse((await load(manifestPath)).html);
  const zip = new URL(manifest.url);
  ok("the manifest's zip address is on this site", zip.origin === "https://mediaflowswift.com");

  execFileSync("python3", ["tools/build-ask-index.py"], { stdio: "pipe" }); // the Worker imports the search index
  const { default: worker } = await import("../cloudflare/worker.js");
  const realFetch = globalThis.fetch, FILE = "the whole zip", asked = [];
  globalThis.fetch = async (url, init = {}) => {
    asked.push(String(url));
    return init.redirect === "follow"
      ? new Response(FILE, { headers: { "Content-Type": "application/octet-stream", "Content-Length": String(FILE.length) } })
      : new Response(null, { status: 302, headers: { Location: "https://release-assets.githubusercontent.com/x" } });
  };
  try {
    for (const [who, query] of [["button download", "?via=get&src=test"], ["app update", ""]]) {
      const res = await worker.fetch(new Request(zip.href + query), {}, { waitUntil() {} });
      ok(`${who}: 200, not a redirect`, res.status === 200 && res.headers.get("Location") === null);
      ok(`${who}: a zip`, res.headers.get("Content-Type") === "application/zip");
      ok(`${who}: the whole file`, (await res.text()) === FILE);
    }
  } finally { globalThis.fetch = realFetch; }
  ok("the Worker, not the browser, fetched the release from GitHub",
    asked.length === 2 && asked.every((u) => u === manifest.download));
}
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
// Once the row describes the 1.14 checkout (mediaflowswift.com#450, release day), it must say all of it: the
// charge in the words Mike approved, the one-time code, where the code goes and what the service keeps.
if (/version 1\.14/.test(trialRow)) {
  ok("Trial check row: 1.14 says when the card is charged",
    trialRow.includes("Unless you cancel first, Paddle charges that card for the plan shown at checkout when the 14 days end."));
  ok("Trial check row: 1.14 names the one-time code and where it goes", /random one-time code/.test(trialRow) && /passes it to Paddle/.test(trialRow));
  ok("Trial check row: 1.14 says what the service keeps", /hands the key over once/.test(trialRow)
    && /keeps the code and which subscription it came with/.test(trialRow) && /can never hand out a second key/.test(trialRow));
}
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

// The short version says what the license service keeps, and the sections it points to say the same (LRS-9361).
{
  const p = visible(pages["/privacy.html"].html);
  ok("privacy: the short version limits the license-service sentence to the app",
    p.includes("From the app, our license service keeps only what is listed below: what it needs to check a trial or a license key, and a daily and a monthly total of how many Macs check a paid key, one total across all keys. Nothing about what you do in the app is kept."));
  ok("privacy: the License check row lists those totals",
    /count how many Macs check a paid key each day and each month: one total across all keys/.test(p));
  ok("privacy: the school-email copy, which comes from the website, is still described", /keeps a scrambled copy of the address/.test(p));
}

server.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

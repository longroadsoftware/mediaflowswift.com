/* Customer-path check for the download goal (LRS-8417): load download.html in headless Chrome as
   mediaflowswift.com, wait for the button to get its /get link from the manifest, click the real button
   with the mouse (the page is kept from leaving), and check Google Analytics is sent download_clicked and
   Reddit's pixel a Lead. With and without a visitor source on the address, and with the visitor's no.
   No install:
     node tools/download-goal-path-test.mjs            (from the repo root)
   Every request is answered from this folder; Google's and Reddit's scripts are empty stand-ins, so
   nothing leaves the machine and what would be sent stays readable in dataLayer and rdt's queue.
   Where /get lands (the lrs-downloads Worker, then the GitHub Release zip) is not in this repo; Hermes's
   live customer-path check follows it after every change. CHROME=/path/to/chrome overrides the browser. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SITE = "https://mediaflowswift.com";
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };

/* ---- a small Chrome DevTools Protocol client (as in ask-path-test.mjs) ---- */
async function chrome() {
  const bin = process.env.CHROME || "google-chrome";
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "goal-chrome-"));
  const proc = spawn(bin, ["--headless=new", "--no-sandbox", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    "--remote-debugging-port=0", `--user-data-dir=${dir}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((resolve, reject) => {
    let err = "";
    proc.stderr.on("data", (d) => { err += d; const m = err.match(/DevTools listening on (ws:\S+)/); if (m) resolve(m[1]); });
    proc.on("exit", () => reject(new Error("Chrome did not start: " + err.slice(0, 300))));
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let id = 0;
  const waiting = new Map(), handlers = [];
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && waiting.has(m.id)) { const [res, rej] = waiting.get(m.id); waiting.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
    else handlers.forEach((h) => h(m));
  });
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    waiting.set(++id, [res, rej]);
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);
  const close = () => { try { proc.kill(); } catch (e) { /* gone */ } setTimeout(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }), 500); };
  return { page, on: (h) => handlers.push(h), close };
}

const { page, on, close } = await chrome();
const js = async (expr) => {
  const r = await page("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || expr);
  return r.result.value;
};
const until = async (expr, ms = 15000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr)) return true;
  return false;
};
async function click(selector) {
  const box = await js(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({block: "center", behavior: "instant"});
    const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
  for (const type of ["mousePressed", "mouseReleased"]) await page("Input.dispatchMouseEvent", { type, x: box.x, y: box.y, button: "left", clickCount: 1 });
}

// The site from this folder, as https://mediaflowswift.com; Google's and Reddit's scripts as empty files.
const asked = [];
on(async (m) => {
  if (m.method !== "Fetch.requestPaused") return;
  const url = new URL(m.params.request.url);
  asked.push(url.href);
  let status = 404, type = "text/plain", body = Buffer.from("no");
  if (url.hostname === "www.googletagmanager.com" || url.hostname === "www.redditstatic.com") {
    status = 200; type = "text/javascript"; body = Buffer.from("");
  } else if (url.origin === SITE) {
    const file = "." + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "");
    if (fs.existsSync(file) && fs.statSync(file).isFile()) { status = 200; type = types[path.extname(file)] || "application/octet-stream"; body = fs.readFileSync(file); }
  }
  await page("Fetch.fulfillRequest", { requestId: m.params.requestId, responseCode: status,
    responseHeaders: [{ name: "Content-Type", value: type }], body: body.toString("base64") });
});
await page("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
await page("Page.enable");
await page("Runtime.enable");
await page("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });

// Before any page script: the visitor's answer, and keep the page from leaving when the button is pressed
// (a listener on window runs after analytics.js's own on document, the way a real click goes).
let script = null;
async function visit(address, said) {
  if (script) await page("Page.removeScriptToEvaluateOnNewDocument", { identifier: script });
  ({ identifier: script } = await page("Page.addScriptToEvaluateOnNewDocument", { source: `
    try { localStorage.setItem("analytics-consent", ${JSON.stringify(said)}); } catch (e) {}
    window.__went = null;
    window.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("#get");
      if (a) { window.__went = a.getAttribute("href"); e.preventDefault(); }
    });` }));
  await page("Page.navigate", { url: SITE + address });
  await until(`document.readyState === "complete"`);
  return until(`(document.getElementById("get").getAttribute("href") || "").indexOf("/get") === 0`);
}
const gaEvents = `(window.dataLayer || []).filter(a => a[0] === "event").map(a => a[1]).join(",")`;
const redditTracks = `(window.rdt && window.rdt.callQueue ? Array.from(window.rdt.callQueue) : []).filter(a => a[0] === "track").map(a => a[1]).join(",")`;

try {
  // 1 A visitor from a Reddit ad (the source is on the address); analytics on.
  ok("with a source: button gets the /get link", await visit("/download.html?src=reddit&med=ad&cmp=launch", "yes"));
  ok("with a source: link is on our site, not written out in full", await js(`document.getElementById("get").getAttribute("href")`) === "/get?src=reddit&med=ad&cmp=launch");
  ok("with a source: Reddit has the page visit before the click", await js(redditTracks) === "PageVisit");
  await click("#get");
  ok("with a source: the click reached the button", await until(`window.__went !== null`));
  ok("with a source: Google Analytics is sent download_clicked", await until(`${gaEvents}.split(",").includes("download_clicked")`, 3000));
  ok("with a source: download_clicked says which page", await js(`JSON.stringify(((window.dataLayer || []).find(a => a[0] === "event" && a[1] === "download_clicked") || [])[2])`) === JSON.stringify({ page: "/download.html" }));
  ok("with a source: Reddit's pixel is sent a Lead", await js(redditTracks) === "PageVisit,Lead");

  // 2 A visitor with no source; analytics on.
  ok("no source: button gets the /get link", await visit("/download.html", "yes"));
  await click("#get");
  ok("no source: the click went to /get", await until(`window.__went === "/get"`));
  ok("no source: Google Analytics is sent download_clicked", await until(`${gaEvents} === "download_clicked"`, 3000));
  ok("no source: Reddit's pixel is sent a Lead", await js(redditTracks) === "PageVisit,Lead");

  // 3 A visitor who said no: the download still works, nothing is sent and nothing is loaded.
  asked.length = 0;
  ok("said no: button gets the /get link", await visit("/download.html?src=reddit", "no"));
  await click("#get");
  ok("said no: the click still goes to /get", await until(`window.__went === "/get?src=reddit"`));
  await sleep(300);
  ok("said no: nothing for Google Analytics", await js(gaEvents) === "");
  ok("said no: no Reddit pixel", await js(`typeof window.rdt`) === "undefined");
  ok("said no: neither script was fetched", !asked.some((u) => /googletagmanager|redditstatic/.test(u)));
} finally {
  close();
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

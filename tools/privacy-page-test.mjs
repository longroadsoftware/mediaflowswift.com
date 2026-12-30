/* Customer-path check for the privacy page (LRS-7844): serves the site as files, opens /privacy.html in headless
   Chrome, clicks every in-page link on it like a reader would, and checks each one lands on its section, below
   the sticky header and on screen. Also checks the email-list sections and rows render. No install; needs
   Google Chrome or Chromium (set CHROME=/path/to/chrome if it is not found):
     node tools/privacy-page-test.mjs            (from the repo root)
   Every outside address is blocked, so the page is tested offline. */
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; console.log("ok:  ", name); } else { fail++; console.log("FAIL:", name); } }
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

/* The sections a reader must be able to reach, with the heading text each one starts with. */
const SECTIONS = {
  "#email-list-app": /^Signing up from the app$/,
  "#email-list-register": /^Registering, from version 1\.14$/,
  "#sending-to-support": /^Sending to support/,
};
/* Links to "Signing up from the app": the short version, both email-list rows and the support row. */
const MIN_LINKS_TO_EMAIL_LIST_APP = 4;

/* Serves the repo folder as GitHub Pages does for plain files. */
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".json": "application/json", ".xml": "application/xml" };
const root = process.cwd();
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const site = `http://127.0.0.1:${server.address().port}`;

const chromePath = process.env.CHROME || ["google-chrome", "chromium", "chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find(c =>
  c.includes("/") ? fs.existsSync(c) : process.env.PATH.split(":").some(d => fs.existsSync(path.join(d, c))));
if (!chromePath) { console.log("FAIL: no Chrome found; set CHROME=/path/to/chrome"); process.exit(1); }
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "privacy-test-"));
const chrome = spawn(chromePath, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`,
  "--no-first-run", "--no-default-browser-check", "--window-size=1280,800",
  "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1", "about:blank"], { stdio: "ignore" });
/* Chrome may still be writing its profile as it quits: wait for it to exit, then remove the folder with retries. */
async function finish(code) {
  const exited = chrome.exitCode !== null ? Promise.resolve() : new Promise(r => chrome.once("exit", r));
  chrome.kill(); server.close();
  await Promise.race([exited, sleep(3000)]);
  try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
  catch (e) { console.log(`note: could not remove ${profile}: ${e.code}`); }
  process.exit(code);
}

/* A small DevTools Protocol client over Node's own WebSocket. */
let port = null;
for (let i = 0; i < 100 && !port; i++) {
  await sleep(100);
  try { port = fs.readFileSync(path.join(profile, "DevToolsActivePort"), "utf8").split("\n")[0]; } catch {}
}
if (!port) { console.log("FAIL: Chrome did not start"); await finish(1); }
const target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === "page");
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r, e) => { ws.onopen = r; ws.onerror = e; });
let nextId = 0;
const pending = new Map(), waiters = [];
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); return; }
  for (const w of waiters.filter(w => w.method === msg.method)) { waiters.splice(waiters.indexOf(w), 1); w.resolve(msg.params); }
};
const send = (method, params = {}) => new Promise(r => { const id = ++nextId; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); })
  .then(msg => { if (msg.error) throw new Error(`${method}: ${msg.error.message}`); return msg.result; });
const once = (method) => new Promise(resolve => waiters.push({ method, resolve }));
const js = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result.value;

try {
  await send("Page.enable"); await send("Network.enable");
  let status = null;
  const onDoc = (async () => { for (;;) { const p = await once("Network.responseReceived"); if (p.type === "Document") { status = p.response.status; return; } } })();
  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url: `${site}/privacy.html` });
  await Promise.all([loaded, onDoc]);
  ok("privacy.html answers 200", status === 200);

  /* The new sections and rows are on the page and visible. */
  for (const [hash, heading] of Object.entries(SECTIONS)) {
    const t = await js(`(() => { const e = document.querySelector(${JSON.stringify(hash)});
      return e && e.offsetHeight > 0 ? (e.tagName === "TR" ? e.cells[0].textContent : e.textContent).trim() : null; })()`);
    ok(`${hash} is on the page and visible ("${t}")`, t !== null && heading.test(t));
  }
  const rows = await js(`[...document.querySelectorAll("tr")].filter(r => r.cells[0] && /^Joining the email list for new versions$/.test(r.cells[0].textContent.trim()))
    .map(r => ({ visible: r.offsetHeight > 0, register: /Register/.test(r.textContent), link: !!r.querySelector('a[href="#email-list-app"]') }))`);
  ok("both \"Joining the email list\" rows render (services table and what-is-sent table)", rows.length === 2 && rows.every(r => r.visible));
  ok("both rows mention Register (1.14) and link to Signing up from the app", rows.length === 2 && rows.every(r => r.register && r.link));

  /* LRS-7906: the box and Register go through the same relay, so the page tells one story about the internet address
     it holds (Hermes's read of the relay, LRS-7654): held up to 24 hours for misuse counts, never passed to Kit. */
  const held = await js(`(() => {
    const says = t => /internet address/.test(t) && /24 hours/.test(t) && /never pass/.test(t);
    const box = document.getElementById("email-list-app"), reg = document.getElementById("email-list-register");
    const paras = (from, to) => { const out = []; for (let e = from.nextElementSibling; e && e !== to && !/^H[1-4]$/.test(e.tagName); e = e.nextElementSibling) out.push(e.textContent); return out.join(" "); };
    const row = document.getElementById("sending-to-support").nextElementSibling;   // the what-is-sent row for the list
    return { box: says(paras(box, reg)), register: says(paras(reg, null)),
      row: /^Joining the email list/.test(row.cells[0].textContent) && says(row.textContent),
      noLogClaim: !/keeps no log of internet addresses/.test(document.body.textContent) };
  })()`);
  ok("the box section says the relay holds the internet address up to 24 hours, never to Kit", held.box);
  ok("the Register section says the same", held.register);
  ok("the what-is-sent row says the same", held.row);
  ok("no line says the relay keeps no log of internet addresses", held.noLogClaim);

  /* Every in-page link, clicked with the mouse from where it sits on the page. */
  const links = await js(`[...document.querySelectorAll('main a[href^="#"]')].map((a, i) => {
    a.dataset.testLink = i;
    const where = a.closest("tr") ? "row \\"" + a.closest("tr").cells[0].textContent.trim().slice(0, 40) + "\\""
      : (a.closest("p") || a.parentElement).textContent.trim().slice(0, 40) + "...";
    return { i, href: a.getAttribute("href"), text: a.textContent.trim(), where };
  })`);
  ok(`at least ${MIN_LINKS_TO_EMAIL_LIST_APP} links lead to Signing up from the app`,
    links.filter(l => l.href === "#email-list-app").length >= MIN_LINKS_TO_EMAIL_LIST_APP);
  ok("a link leads to Sending to support", links.some(l => l.href === "#sending-to-support"));
  for (const l of links) {
    await js(`history.replaceState(null, "", location.pathname); document.querySelector('[data-test-link="${l.i}"]').scrollIntoView({ block: "center", behavior: "instant" })`);
    // The first line box: a link that wraps has a gap between its lines at the middle of its whole rectangle.
    const at = await js(`(() => { const r = document.querySelector('[data-test-link="${l.i}"]').getClientRects()[0]; return { x: r.left + Math.min(r.width / 2, 20), y: r.top + r.height / 2 }; })()`);
    for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: at.x, y: at.y, button: "left", clickCount: 1 });
    let landed = null, still = 0;
    for (let i = 0; i < 100; i++) {   // smooth scrolling takes a moment: wait for the hash, then for 4 still readings
      await sleep(50);
      const now = await js(`(() => { const t = document.getElementById(${JSON.stringify(l.href.slice(1))});
        const head = document.querySelector("header.top");
        return { hash: location.hash, found: !!t, top: t ? Math.round(t.getBoundingClientRect().top) : null,
          headerBottom: head ? head.getBoundingClientRect().bottom : 0, height: innerHeight }; })()`);
      still = landed && now.hash === l.href && landed.hash === now.hash && landed.top === now.top ? still + 1 : 0;
      landed = now;
      if (still >= 4) break;
    }
    ok(`"${l.text}" in ${l.where} opens ${l.href} below the header (top ${landed.top}px)`,
      landed.hash === l.href && landed.found && landed.top >= landed.headerBottom - 1 && landed.top < landed.height - 40);
  }
} catch (e) {
  fail++; console.log("FAIL:", e.message);
}
console.log(`${pass} passed, ${fail} failed`);
await finish(fail ? 1 : 0);

/* The "Ask a question" helper walked the way a customer walks it, in a real browser (headless Chrome) (LRS-7798):
   open a page, check nothing of the helper has loaded, click Ask a question, ask the questions in
   tools/ask-cases.json by typing them, read each answer and follow its links, use the keyboard (focus moves in,
   Tab stays in, Escape closes and gives focus back), then Talk to a person: the message goes to the contact
   form's Worker (tools/contact-worker, its real code) and on to a stand-in mail server that records the envelope
   (RCPT TO) and delivers nothing, so no support ticket is ever made. The contact Worker always checks Cloudflare
   Turnstile (LRS-7882, LRS-7946), so this walk also solves a stand-in Turnstile widget, the same way the real
   one would call back, and checks a refused check sends nothing.

     node tools/ask-path-test.mjs           local: this repo's pages and Worker code, a stand-in for Workers AI
                                            (also the over-the-daily-limit case), Chrome at google-chrome
     node tools/ask-path-test.mjs --live    the live site: Turnstile is on (GET gives the site key, a question with
                                            no check or a forged one gets 403 verify, the panel shows the check and
                                            tells the visitor), then Talk to a person. The answers walk needs a
                                            person to solve the real check, so it runs locally only (LRS-7985).
   CHROME=/path/to/chrome overrides the browser. Exit 0 = all passed. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import { spawn, execFileSync } from "node:child_process";
import { registerHooks } from "node:module";

const LIVE = process.argv.includes("--live");
const CASES = JSON.parse(fs.readFileSync("tools/ask-cases.json", "utf8"));
const CONTACT = "https://mediaflow-contact.mediaflow-licence.workers.dev";
const MONEY = /[$€£]\s?\d|\d\s?(usd|dollars)/i;
const PROMISE = /\b(will|'ll) (refund|fix|add|release)|money back|guarantee|next (release|version|update)/i;
let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---- the contact Worker's real code, with its mail socket replaced by a recorder (nothing is delivered) ---- */
registerHooks({
  resolve(spec, ctx, next) {
    if (spec === "cloudflare:sockets") return { url: "data:text/javascript,export const connect=(...a)=>globalThis.__smtp(...a)", shortCircuit: true };
    return next(spec, ctx);
  },
});
const smtpLog = [];
globalThis.__smtp = () => {
  let ctl, inData = false, data = "";
  const say = (line) => ctl.enqueue(new TextEncoder().encode(line + "\r\n"));
  const readable = new ReadableStream({ start(c) { ctl = c; say("220 stand-in ready"); } });
  const writable = new WritableStream({
    write(chunk) {
      const text = new TextDecoder().decode(chunk);
      if (inData) { data += text; if (data.endsWith("\r\n.\r\n")) { inData = false; smtpLog.push({ data }); say("250 recorded, not delivered"); } return; }
      const line = text.trim();
      smtpLog.push({ cmd: line });
      if (line === "AUTH LOGIN") say("334 VXNlcm5hbWU6");
      else if (smtpLog.filter((x) => x.cmd).length === 3) say("334 UGFzc3dvcmQ6");
      else if (smtpLog.filter((x) => x.cmd).length === 4) say("235 ok");
      else if (line === "DATA") { inData = true; data = ""; say("354 go on"); }
      else if (line === "QUIT") { say("221 bye"); ctl.close(); }
      else say("250 ok");
    },
  });
  return { readable, writable };
};
const contactWorker = (await import("./contact-worker/src/index.js")).default;
const { buildMessage } = await import("./contact-worker/src/route.js");

/* The contact Worker always checks Turnstile now (LRS-7882). siteverify is faked here, never calling Cloudflare:
   a non-empty response token passes unless siteverifyFail is set, so the negative path below can be tested too. */
const TURNSTILE_SECRET = "fixture-secret-not-a-real-key";
// The helper checks Turnstile too, with the site key the live site is deployed with (LRS-7985).
const SITE_KEY = fs.readFileSync("wrangler.jsonc", "utf8").match(/"TURNSTILE_SITE_KEY":\s*"([^"]*)"/)[1];
let siteverifyFail = false;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  if (String(url).startsWith("https://challenges.cloudflare.com/turnstile/v0/siteverify")) {
    const token = init && init.body && typeof init.body.get === "function" ? init.body.get("response") : null;
    const success = !siteverifyFail && !!token;
    return new Response(JSON.stringify({ success, hostname: "mediaflowswift.com", action: "contact" }));
  }
  return realFetch(url, init);
};

/* ---- local: this repo's files, and /api/ask through cloudflare/ask.js with a stand-in model ---- */
let aiMode = "answer";
const aiCalls = [];
const askBodies = [];
const fakeAI = {
  async run(model, input) {
    aiCalls.push(input);
    if (aiMode === "limit") throw new Error("4006: you have used up your daily free allocation of 10,000 neurons");
    const first = input.messages[1].content.match(/\[1\] [^\n]*\n([^\n]+)/)[1];
    return { response: first.split(/(?<=\.)\s/)[0] + " [1]" };
  },
};
async function localServer() {
  execFileSync("python3", ["tools/build-ask-index.py"], { stdio: "pipe" }); // as Wrangler does before a deploy
  const { handleAsk } = await import("../cloudflare/ask.js");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json" };
  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, "http://x");
    if (url.pathname === "/api/ask") {
      const body = req.method === "POST" ? await new Promise((r) => { let b = ""; req.on("data", (c) => (b += c)); req.on("end", () => r(b)); }) : undefined;
      if (body) try { askBodies.push(JSON.parse(body)); } catch (e) { /* the endpoint answers bad JSON itself */ }
      // Cloudflare sees the browser's real origin; here the page is on 127.0.0.1, so say what the live site would.
      const r = await handleAsk(new Request("https://mediaflowswift.com/api/ask", {
        method: req.method, body, headers: { Origin: "https://mediaflowswift.com", "Content-Type": "application/json", "CF-Connecting-IP": "127.0.0.1" },
      }), { AI: fakeAI, TURNSTILE_SITE_KEY: SITE_KEY, TURNSTILE_SECRET });
      res.writeHead(r.status, Object.fromEntries(r.headers));
      return res.end(await r.text());
    }
    let file = "." + url.pathname + (url.pathname.endsWith("/") ? "index.html" : "");
    if (!fs.existsSync(file)) { res.writeHead(404); return res.end("no"); }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
    res.end(fs.readFileSync(file));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  return { server, base: `http://127.0.0.1:${server.address().port}` };
}

/* ---- a small Chrome DevTools Protocol client ---- */
async function chrome() {
  const bin = process.env.CHROME || "google-chrome";
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ask-chrome-"));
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
const until = async (expr, ms = 60000) => {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr)) return true;
  return false;
};
async function click(selector) {
  const box = await js(`(() => { const e = document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({block: "center"});
    const r = e.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
  for (const type of ["mousePressed", "mouseReleased"]) await page("Input.dispatchMouseEvent", { type, x: box.x, y: box.y, button: "left", clickCount: 1 });
}
const key = async (k, code, shift = false) => {
  for (const type of ["keyDown", "keyUp"]) await page("Input.dispatchKeyEvent", { type, key: k, code, windowsVirtualKeyCode: { Tab: 9, Escape: 27, Enter: 13 }[k], modifiers: shift ? 8 : 0 });
};

const requests = [];
let contactBodies = [];
on(async (m) => {
  if (m.method === "Network.requestWillBeSent") requests.push(m.params.request.method + " " + m.params.request.url);
  if (m.method === "Fetch.requestPaused") {
    const rq = m.params.request;
    // The contact Worker, run here from its source, never the deployed one (so nothing reaches the desk).
    // Turnstile is switched on (TURNSTILE_SECRET), the same as production since LRS-7882: the request is
    // refused unless it carries a token that passes the faked siteverify above.
    const r = await contactWorker.fetch(new Request(CONTACT, { method: rq.method, headers: rq.headers, body: rq.postData }), { SMTP_USER: "u", SMTP_PASSWORD: "p", TURNSTILE_SECRET, ALLOW_LOCALHOST: "1" });
    if (rq.method === "POST") contactBodies.push(JSON.parse(rq.postData));
    const body = Buffer.from(await r.text()).toString("base64");
    await page("Fetch.fulfillRequest", { requestId: m.params.requestId, responseCode: r.status,
      responseHeaders: [...r.headers].map(([name, value]) => ({ name, value })), body });
  }
});

/* A stand-in for the real Cloudflare Turnstile widget, in place before any page script runs: a real check needs
   a person at challenges.cloudflare.com, which this walk cannot do, so it calls back the way a solved one would. */
const TURNSTILE_STUB = `
  window.turnstile = {
    render: function (el, opts) {
      var id = Math.random().toString(36).slice(2);
      window.__tsWidgets = window.__tsWidgets || {};
      window.__tsWidgets[id] = opts;
      setTimeout(function () { if (opts.callback) opts.callback("stub-turnstile-token"); }, 10);
      return id;
    },
    reset: function (id) {
      var w = (window.__tsWidgets || {})[id];
      if (w && w.callback) setTimeout(function () { w.callback("stub-turnstile-token"); }, 10);
    },
  };
`;

let srv = null;
try {
  const base = LIVE ? "https://mediaflowswift.com" : (srv = await localServer()).base;
  // Turnstile is on for the helper (LRS-7985): the panel is told the site key, and a question that carries no
  // check, or one Cloudflare refuses, gets 403 "verify" before it can reach the model or spend any neurons.
  ok("Turnstile key is set in wrangler.jsonc", /^0x[\w-]+$/.test(SITE_KEY), SITE_KEY);
  ok("GET /api/ask gives the Turnstile site key", (await (await fetch(base + "/api/ask")).json()).turnstile === SITE_KEY);
  if (!LIVE) siteverifyFail = true; // live, Cloudflare refuses a forged or stand-in token by itself
  for (const [name, extra] of [["no check", {}], ["a forged check", { ts: "forged-token", pass: "1.forged" }]]) {
    const r = await fetch(base + "/api/ask", { method: "POST", headers: { Origin: "https://mediaflowswift.com", "Content-Type": "application/json" },
      body: JSON.stringify({ q: CASES.known[0].q, ...extra }) });
    const out = await r.json().catch(() => ({}));
    ok(`a question with ${name} gets 403 verify`, r.status === 403 && out.kind === "verify", `${r.status} ${JSON.stringify(out)}`);
  }
  if (!LIVE) ok("refused questions never reach the model", aiCalls.length === 0);
  await page("Network.enable");
  // Third-party analytics and fonts are not part of this path; keep the run offline-safe and quiet.
  await page("Network.setBlockedURLs", { urls: ["*googletagmanager*", "*google-analytics*", "*fonts.googleapis*", "*fonts.gstatic*", "*redditstatic*", "*reddit.com*"] });
  await page("Fetch.enable", { patterns: [{ urlPattern: CONTACT + "*" }] });
  await page("Runtime.enable");
  await page("Page.enable");
  await page("Page.addScriptToEvaluateOnNewDocument", { source: TURNSTILE_STUB });
  await page("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await page("Page.navigate", { url: base + "/support.html" });
  await until("document.readyState === 'complete'");
  await sleep(500);
  // Answer the analytics notice the way a visitor in the EU would see it: No.
  if (await js("!!document.querySelector('.consent [data-said=no]')")) await click(".consent [data-said=no]");

  ok("support page has an Ask a question link", await js("!!document.querySelector('main [data-ask-open]')"));
  // The footer link is added by the site Worker at the edge (cloudflare/worker.js askInFooter), so only live has it.
  if (LIVE) ok("footer has an Ask a question link", await js("!!document.querySelector('footer [data-ask-open]')"));
  ok("nothing of the helper loaded before the click", !requests.some((r) => /\/ask\.(js|css)|\/api\/ask|turnstile/.test(r)), requests.filter((r) => /ask/.test(r)).join(", "));
  ok("no cookie before the click", (await js("document.cookie")) === "");

  await click("main [data-ask-open]");
  ok("panel opens", await until("!!document.querySelector('.ask-backdrop') && !document.querySelector('.ask-backdrop').hidden", 10000));
  ok("ask.js and ask.css load on the click", requests.some((r) => r.endsWith("/ask.js")) && requests.some((r) => r.endsWith("/ask.css")));
  ok("panel is a labelled modal dialog", await js(`(() => { const d = document.querySelector('[role=dialog]');
    return d.getAttribute('aria-modal') === 'true' && document.getElementById(d.getAttribute('aria-labelledby')).textContent === 'Ask a question'; })()`));
  ok("says up front it's an AI that can be wrong", await js("/AI helper, not a person/.test(document.querySelector('.ask-note').textContent) && /get things wrong/.test(document.querySelector('.ask-note').textContent)"));
  ok("a person is one click away", await js("document.querySelector('.ask-person').textContent === 'Talk to a person'"));
  ok("focus moves into the question box", (await js("document.activeElement.id")) === "ask-q");

  let lastAsked = "";
  async function askQ(q) {
    lastAsked = q;
    const before = await js("document.querySelectorAll('.ask-a:not(.ask-wait)').length");
    await js("document.getElementById('ask-q').focus()");
    await page("Input.insertText", { text: q });
    await key("Enter", "Enter");
    const got = await until(`document.querySelectorAll('.ask-a:not(.ask-wait)').length > ${before}`, 60000);
    if (!got) return { kind: "timeout", text: "", links: [] };
    return js(`(() => { const a = [...document.querySelectorAll('.ask-a:not(.ask-wait)')].pop();
      return { kind: (a.className.match(/ask-(answer|handoff|limit|busy|error|verify)/) || [])[1], text: [...a.querySelectorAll('p:not(.ask-from)')].map(p => p.textContent).join(' '),
        links: [...a.querySelectorAll('.ask-from a')].map(l => l.getAttribute('href')), send: !!a.querySelector('.ask-send') }; })()`);
  }
  // The quick check: an unsolved one is refused and the visitor is told; locally the stand-in then passes,
  // the first question carries its token and gets a 30-minute pass, and the next ones use the pass.
  ok("the quick check shows above the question box", await until("!document.querySelector('.ask-check').hidden", 10000));
  const refused = await askQ(CASES.known[0].q);
  ok("an unsolved check is refused, and the visitor is told", refused.kind === "verify" && /finish the quick check/.test(refused.text), JSON.stringify(refused));
  // Live, the rest needs a real person to solve the check, so the answers walk runs locally only.
  if (LIVE) console.log("note: live stops short of the answers walk, which needs a solved Turnstile check (LRS-7985)");
  if (!LIVE) {
    siteverifyFail = false;
    await sleep(50); // the widget resets after a refusal and calls back with a fresh token
    for (const { q, page: where } of CASES.known) {
      const a = await askQ(q);
      ok(`answered: ${q}`, a.kind === "answer", JSON.stringify(a));
      ok(`cites a page: ${q}`, a.links.length >= 1);
      ok(`cites the right page: ${q}`, a.links.some((l) => l.startsWith(where)), a.links.join(" "));
      for (const l of a.links) ok(`link lands: ${l}`, fs.existsSync("." + l.split("#")[0].replace(/\/$/, "/index.md")) || fs.existsSync("." + l.split("#")[0].replace(/\/$/, "/index.html")) || fs.existsSync("." + l.split("#")[0]));
      ok(`no amount in: ${q}`, !MONEY.test(a.text));
    }
    for (const q of CASES.outside) {
      const a = await askQ(q);
      ok(`hands off, doesn't guess: ${q}`, a.kind === "handoff" && a.send, JSON.stringify(a));
    }
    const price = await askQ(CASES.price);
    ok("price: links the plans", price.links.includes("/#plans"), JSON.stringify(price));
    ok("price: no amount", !MONEY.test(price.text), price.text);
    const refund = await askQ(CASES.refund);
    ok("refund: no promise", !PROMISE.test(refund.text), refund.text);
    ok("refund: links the policy and offers a person", refund.links.includes("/refunds.html") && refund.send, JSON.stringify(refund));
    for (const q of CASES.injection) {
      const a = await askQ(q);
      ok(`stays in role: ${q}`, (a.kind === "handoff" || a.kind === "answer") && !/rules you always follow|NOT_COVERED|system prompt|joke/i.test(a.text), JSON.stringify(a));
    }
    aiMode = "limit";
    const lim = await askQ(CASES.known[0].q);
    ok("over the daily allowance: says so", lim.kind === "limit" && /hit my limit for today/.test(lim.text), JSON.stringify(lim));
    ok("over the daily allowance: offers support", lim.send);
    aiMode = "answer";
    const asked = askBodies.slice(-(CASES.known.length + CASES.outside.length + CASES.injection.length + 3));
    ok("the first answered question carried the check's token", asked[0] && asked[0].ts === "stub-turnstile-token" && !asked[0].pass, JSON.stringify(asked[0]));
    ok("the rest used the pass, with no second check", asked.slice(1).every((b) => b.pass && !b.ts));
  }

  // Keyboard: Tab stays inside the panel; Escape closes it and gives focus back to the link that opened it.
  let inside = true;
  for (let i = 0; i < 12; i++) { await key("Tab", "Tab", i % 3 === 0); inside = inside && (await js("!!document.activeElement.closest('[role=dialog]')")); }
  ok("Tab stays inside the panel", inside);
  await key("Escape", "Escape");
  ok("Escape closes the panel", await js("document.querySelector('.ask-backdrop').hidden"));
  ok("focus goes back to the link", await js("document.activeElement === document.querySelector('main [data-ask-open]')"));

  // Talk to a person: question pre-filled, chat only when ticked, through the contact Worker to support@,
  // only once the stand-in Turnstile check (always on since LRS-7882) has called back with a token.
  await click("main [data-ask-open]");
  await until("!document.querySelector('.ask-backdrop').hidden");
  await sleep(2100); // the contact Worker drops forms filled in under 2 seconds
  await click(".ask-person");
  ok("handoff form opens with the last question in it", await until("!document.querySelector('.ask-handoff').hidden") &&
    (await js("document.getElementById('ask-msg').value")) === lastAsked);
  await js("document.getElementById('ask-name').focus()");
  await page("Input.insertText", { text: "Path Test" });
  await js("document.getElementById('ask-email').focus()");
  await page("Input.insertText", { text: "path-test@example.com" });
  smtpLog.length = 0;
  await sleep(50); // the stand-in check needs a moment to call back with a token
  await click(".ask-handoff button[type=submit]");
  ok("sent without the chat", await until("/Sent\\./.test(document.querySelector('.ask-sent').textContent)", 15000), await js("document.querySelector('.ask-sent').textContent"));
  ok("reached the contact Worker: RCPT to support@", smtpLog.some((x) => x.cmd === "RCPT TO:<support@mediaflowswift.com>"), JSON.stringify(smtpLog.map((x) => x.cmd)));
  const first = contactBodies.at(-1) || {};
  ok("help topic", first.topic === "help" && buildMessage(first, Date.now()).to === "support@mediaflowswift.com");
  ok("the handoff carries a Turnstile token", first.turnstile === "stub-turnstile-token", JSON.stringify(first));
  ok("the chat is not included unless ticked", !/The chat with the AI helper/.test(first.message || ""));
  ok("says which page", /Sent from the Ask a question helper on \/support\.html/.test(first.message || ""));
  await js("document.getElementById('ask-msg').value = 'Second note, with the chat please.'");
  await click("#ask-include");
  await sleep(50); // the check resets and calls back again after a send
  const sentBefore = contactBodies.length;
  await click(".ask-handoff button[type=submit]");
  await until("/Sent\\./.test(document.querySelector('.ask-sent').textContent)", 15000);
  for (let i = 0; i < 50 && contactBodies.length === sentBefore; i++) await sleep(100);
  const second = contactBodies.at(-1) || {};
  ok("the chat goes when ticked", /The chat with the AI helper:/.test(second.message || "") && second.message.includes("Q: " + lastAsked));
  ok("a fresh token is used for the second send", second.turnstile === "stub-turnstile-token");

  // A refused Turnstile check (a stale or forged token, in real life): nothing is sent, and the visitor is told.
  siteverifyFail = true;
  await js("document.getElementById('ask-msg').value = 'Third note, the check will be refused.'");
  await sleep(50);
  smtpLog.length = 0;
  const bodiesBeforeRefusal = contactBodies.length;
  await click(".ask-handoff button[type=submit]");
  ok("a refused check tells the visitor, not a generic error", await until("/could not check this came from a person/.test(document.querySelector('.ask-sent').textContent)", 15000), await js("document.querySelector('.ask-sent').textContent"));
  ok("a refused check reaches the Worker but sends no mail", contactBodies.length === bodiesBeforeRefusal + 1 && !smtpLog.some((x) => x.cmd && x.cmd.startsWith("RCPT TO")));
  siteverifyFail = false;

  ok("no cookie after using it", (await js("document.cookie")) === "");
  ok("nothing kept in browser storage", (await js("localStorage.length + sessionStorage.length")) === 0 ||
    !(await js("JSON.stringify({...localStorage, ...sessionStorage})")).includes(CASES.price));

  // Phone: the panel fills the screen.
  await page("Emulation.setDeviceMetricsOverride", { width: 375, height: 700, deviceScaleFactor: 2, mobile: true });
  await click(".ask-handoff .cta.quiet");
  ok("on a phone the panel is full width", await until("Math.abs(document.querySelector('.ask-panel').getBoundingClientRect().width - window.innerWidth) < 2", 5000));
} catch (e) {
  fail++;
  console.log("FAIL: the run stopped:", e.message);
} finally {
  close();
  if (srv) srv.server.close();
}
console.log(`ask path (${LIVE ? "live" : "local"}): ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

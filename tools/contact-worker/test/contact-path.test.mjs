// The customer's path end to end (LRS-7877): contact.html's own script fills in
// and sends the form, the request goes through the Worker's fetch handler, and
// we check the final answer and whether mail went out. Siteverify and SMTP are
// faked (fakes.mjs). No install:
//   node tools/contact-worker/test/contact-path.test.mjs   (from the repo root)
import assert from "node:assert/strict";
import fs from "node:fs";
import { GOOD_ANSWER, fakeSiteverify, smtp, testEnv } from "./fakes.mjs";

const worker = (await import("../src/index.js")).default;
const SITE = "https://mediaflowswift.com";
const html = fs.readFileSync(new URL("../../../contact.html", import.meta.url), "utf8");
const pageScript = html.slice(html.lastIndexOf("<script>") + 8, html.lastIndexOf("</script>"));
const action = html.match(/id="contact-form" action="([^"]+)"/)[1];
const env = testEnv();

// What contact.html posts once a person has filled it in.
function filledIn(extra = {}) {
  return {
    topic: "help", name: "Ada Lovelace", email: "ada@example.com", usage: "trial",
    message: "The import window stays empty.", version: "macOS 15", company_url: "",
    started: Date.now() - 10_000, ...extra,
  };
}

// Posts straight to the Worker, the way the browser does from our page.
async function post(fields, verify) {
  globalThis.fetch = verify;
  smtp.reset();
  const res = await worker.fetch(new Request(action, {
    method: "POST",
    headers: { "content-type": "application/json", origin: SITE, "cf-connecting-ip": "203.0.113.9" },
    body: JSON.stringify(fields),
  }), env);
  return { status: res.status, body: await res.json() };
}

// 1. No token: refused before siteverify or SMTP is touched.
let verify = fakeSiteverify(GOOD_ANSWER);
let r = await post(filledIn(), verify);
assert.equal(r.status, 403, "no token is refused");
assert.equal(verify.calls.length, 0);
assert.equal(smtp.connections, 0, "no token sends no mail");

// 2. Cloudflare says the token is bad: refused, no mail.
verify = fakeSiteverify({ success: false });
r = await post(filledIn({ turnstile: "bad-token" }), verify);
assert.equal(r.status, 403, "a bad token is refused");
assert.equal(verify.calls[0].init.body.get("response"), "bad-token");
assert.equal(smtp.connections, 0, "a bad token sends no mail");

// 3. A good token: the note is sent to the topic's address.
verify = fakeSiteverify(GOOD_ANSWER);
r = await post(filledIn({ turnstile: "good-token" }), verify);
assert.equal(r.status, 200, "a good token is sent");
assert.deepEqual(r.body, { ok: true });
assert.equal(verify.calls[0].init.body.get("remoteip"), "203.0.113.9");
assert.equal(smtp.connections, 1);
assert.ok(smtp.lines.includes("RCPT TO:<support@mediaflowswift.com>\r\n"));
assert.ok(smtp.lines.some((l) => l.includes("The import window stays empty.")));

// 4. A good token from another site is still refused.
const other = await worker.fetch(new Request(action, {
  method: "POST", headers: { origin: "https://evil.example" }, body: JSON.stringify(filledIn({ turnstile: "good-token" })),
}), env);
assert.equal(other.status, 403);

// The page itself, in a small fake browser. siteKey is what Hermes puts in data-sitekey.
function openPage(siteKey) {
  const el = (props = {}) => ({ value: "", textContent: "", hidden: false, disabled: false, attrs: {}, ...props });
  const head = { added: [], appendChild(c) { this.added.push(c); } };
  const widget = el({ getAttribute: (k) => (k === "data-sitekey" ? siteKey : null) });
  const button = el();
  const status = el();
  const listeners = {};
  const fields = filledIn();
  const form = {
    action, hidden: false,
    started: el(), company_url: el(),
    querySelector: () => button,
    addEventListener(t, f) { listeners[t] = f; },
  };
  for (const k of ["topic", "name", "email", "usage", "message", "version"]) form[k] = el({ value: fields[k] });
  const doc = {
    head,
    createElement: (tag) => ({ tag }),
    getElementById: (id) => ({ "contact-form": form, "contact-status": status, "route-note": el(), turnstile: widget })[id],
  };
  const win = { resets: 0 };
  const posts = [];
  // The browser's fetch: our page can only reach the Worker, and the browser adds Origin.
  const pageFetch = (url, init) => {
    posts.push(JSON.parse(init.body));
    const p = worker.fetch(new Request(url, { ...init, headers: { ...init.headers, origin: SITE } }), env);
    posts.pending = p;
    return p;
  };
  // Opened 10 seconds ago, so the Worker's too-fast check is not what we test.
  const clock = { now: () => Date.now() - 10_000 };
  new Function("document", "window", "fetch", "Date", pageScript)(doc, win, pageFetch, clock);
  return {
    form, button, status, head, posts, win,
    // What the Turnstile widget does when the check passes: a hidden field.
    passCheck(token) {
      form["cf-turnstile-response"] = el({ value: token });
      win.turnstile = { reset: () => { win.resets++; } };
    },
    async send() {
      posts.pending = null;
      listeners.submit({ preventDefault() {} });
      if (posts.pending) await posts.pending;
      for (let i = 0; i < 5; i++) await new Promise((done) => setImmediate(done));
    },
  };
}
const turnstileScripts = (page) => page.head.added.filter((s) => s.src === "https://challenges.cloudflare.com/turnstile/v0/api.js");

// 5. With no site key the Turnstile script is not loaded (the shipped state until Hermes adds it).
assert.equal(turnstileScripts(openPage("")).length, 0);

// 6. With a site key: the script loads, Send waits for the check, then the note goes through.
globalThis.fetch = fakeSiteverify(GOOD_ANSWER);
smtp.reset();
let page = openPage("test-site-key");
assert.equal(turnstileScripts(page).length, 1, "the Turnstile script is requested");
await page.send();
assert.equal(page.posts.length, 0, "nothing is posted before the check finishes");
assert.match(page.status.textContent, /hasn’t finished yet/);
page.passCheck("token-from-widget");
await page.send();
assert.equal(page.posts.length, 1);
assert.equal(page.posts[0].turnstile, "token-from-widget", "the request carries the token");
assert.equal(page.form.hidden, true);
assert.match(page.status.textContent, /^Sent\./);
assert.equal(smtp.connections, 1, "the note was mailed");

// 7. Cloudflare refuses the token: the page shows why, resets the check and lets them try again.
globalThis.fetch = fakeSiteverify({ success: false });
smtp.reset();
page = openPage("test-site-key");
page.passCheck("stale-token");
await page.send();
assert.match(page.status.textContent, /could not check this came from a person/);
assert.equal(page.win.resets, 1);
assert.equal(page.button.disabled, false);
assert.equal(page.form.hidden, false);
assert.equal(smtp.connections, 0);

console.log("contact path tests ok");

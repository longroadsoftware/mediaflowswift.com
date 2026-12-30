/* Behaviour checks for the thank-you and lost-key pages (thanks.html, key.html): the transaction
   number leaves the address bar at once, sandbox=1 stays, and the key is fetched from the licence
   service of the right environment, only with the buyer's email (LON-7267). Runs each page's inline
   script in a small fake browser. No install:
     node tools/key-pages-test.mjs            (from the repo root) */
import fs from "node:fs";

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
const tick = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setTimeout(r, 0)); };

const cfgSrc = ["url-params.js", "key-lookup.js", "paddle-config.js"].map(f => fs.readFileSync(f, "utf8")).join("\n");
const inline = (page) => {
  const html = fs.readFileSync(page, "utf8");
  const at = html.indexOf('<script src="paddle-config.js"></script>');
  return html.slice(at).match(/<script>([\s\S]*?)<\/script>/)[1];
};
const TXN = "txn_01k9ppwf885xk7azx0xgnp6kp1";
const EMAIL = "robin@example.com";
const SANDBOX = "https://mediaflow-licence.mediaflow-licence.workers.dev";
const PRODUCTION = "https://mediaflow-licence-production.mediaflow-licence.workers.dev";

/* A licence service that gives the key only to EMAIL. With old, it has no POST /key yet, as before LON-7266:
   "404" answers not_found; "preflight" fails the browser's CORS preflight, so fetch rejects with a TypeError;
   "unknown" fails the preflight and its lookup by number answers not_found too. */
function service(fetched, old) {
  return (url, opts = {}) => {
    fetched.push([url, opts]);
    const reply = (status, body) => Promise.resolve({ status, json: () => Promise.resolve(body) });
    if (opts.method === "POST") {
      if (old === "preflight" || old === "unknown") return Promise.reject(new TypeError("Failed to fetch"));
      if (old) return reply(404, { ok: false, error: "not_found" });
      const body = JSON.parse(opts.body);
      return body.email === EMAIL ? reply(200, { ok: true, key: "MFS-KEY" }) : reply(404, { ok: false, error: "unknown_transaction" });
    }
    return old === "unknown" ? reply(404, { ok: false, error: "not_found" }) : reply(200, { ok: true, key: "MFS-KEY" });
  };
}

/* Loads the scripts and the page's own. state and storage carry over, as a reload of the same tab does. */
function load(page, search, { state = null, storage = new Map(), old = false } = {}) {
  const fetched = [];
  const els = {};
  const el = (id) => (els[id] = els[id] || { id, textContent: "", value: "", hidden: true, disabled: false, listeners: {},
    addEventListener(t, f) { this.listeners[t] = f; } });
  const loc = { search, pathname: "/" + page, hash: "" };
  const history = { state, replaceState(st, t, u) {
    this.state = st;
    const q = u.indexOf("?");
    loc.search = q < 0 ? "" : u.slice(q);
  } };
  const sessionStorage = { getItem: k => (storage.has(k) ? storage.get(k) : null), setItem: (k, v) => storage.set(k, String(v)) };
  const fetch = service(fetched, old);
  const win = { location: loc, history, fetch, sessionStorage };
  new Function("window", cfgSrc)(win);
  new Function("window", "document", "history", "fetch", "navigator", "setTimeout", inline(page))(
    win, { getElementById: el }, history, fetch, {}, () => {});
  const submit = (form) => els[form].listeners.submit({ preventDefault() {} });
  return { win, loc, history, storage, fetched, els, submit };
}
const posted = (f) => f && f[1].method === "POST" ? JSON.parse(f[1].body) : null;

/* The checkout keeps the buyer's email for this tab; the thank-you page sends it. */
function afterCheckout() {
  const storage = new Map();
  const win = { sessionStorage: { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) } };
  new Function("window", fs.readFileSync("key-lookup.js", "utf8"))(win);
  win.MediaFlowKey.remember(TXN, EMAIL);
  return storage;
}

for (const [label, search, base] of [["sandbox", `?sandbox=1&_ptxn=${TXN}`, SANDBOX], ["live", `?_ptxn=${TXN}`, PRODUCTION]]) {
  const p = load("thanks.html", search, { storage: afterCheckout() });
  await tick();
  ok(`thanks (${label}): the transaction number leaves the address at once`, !/txn_|_ptxn/.test(p.loc.search));
  ok(`thanks (${label}): the number and the checkout's email go to the ${label} licence service`,
    p.fetched.length === 1 && p.fetched[0][0] === `${base}/key` && posted(p.fetched[0]).transaction_id === TXN && posted(p.fetched[0]).email === EMAIL);
  ok(`thanks (${label}): nothing private is in the request address`, !/txn_|@/.test(p.fetched[0][0]));
  ok(`thanks (${label}): the key is shown`, p.els.key.textContent === "MFS-KEY" && !p.els.keybox.hidden && p.els.ask.hidden);
  const again = load("thanks.html", p.loc.search, { state: p.history.state, storage: p.storage });
  await tick();
  ok(`thanks (${label}): a reload still finds the key`, again.fetched.length === 1 && again.els.key.textContent === "MFS-KEY");
}
ok("thanks: sandbox=1 stays in the address", load("thanks.html", `?sandbox=1&_ptxn=${TXN}`).loc.search === "?sandbox=1");
const bare = load("thanks.html", "");
ok("thanks: with no number, nothing is fetched and the address is left alone",
  bare.fetched.length === 0 && bare.loc.search === "" && !bare.els.status.hidden);

const noEmail = load("thanks.html", `?_ptxn=${TXN}`);
await tick();
ok("thanks: without the checkout's email it asks for it and fetches nothing", noEmail.fetched.length === 0 && !noEmail.els.ask.hidden && noEmail.els.keybox.hidden);
noEmail.els.email.value = "nobody@example.com";
noEmail.submit("ask");
await tick();
ok("thanks: a wrong email shows no key and asks again", noEmail.fetched.length === 1 && noEmail.els.keybox.hidden && !noEmail.els.ask.hidden && /No purchase matches/.test(noEmail.els.status.textContent));
noEmail.els.email.value = ` ${EMAIL} `;
noEmail.submit("ask");
await tick();
ok("thanks: the right email shows the key", noEmail.fetched.length === 2 && posted(noEmail.fetched[1]).email === EMAIL && noEmail.els.key.textContent === "MFS-KEY" && noEmail.els.ask.hidden);

for (const how of ["404", "preflight"]) {
  const old = load("thanks.html", `?_ptxn=${TXN}`, { storage: afterCheckout(), old: how });
  await tick();
  ok(`thanks: a licence service without POST /key yet (${how}) is asked the old way`,
    old.fetched.length === 2 && old.fetched[1][0] === `${PRODUCTION}/key?transaction_id=${TXN}` && old.els.key.textContent === "MFS-KEY");
}
const oldKey = load("key.html", "", { old: "preflight" });
oldKey.els.txn.value = TXN;
oldKey.els.email.value = EMAIL;
oldKey.submit("lookup");
await tick();
ok("key: a failed preflight falls back to the old lookup", oldKey.fetched.length === 2 && oldKey.els.key.textContent === "MFS-KEY");
const unknown = load("key.html", "", { old: "unknown" });
unknown.els.txn.value = TXN;
unknown.els.email.value = EMAIL;
unknown.submit("lookup");
await tick();
ok("key: when the old lookup also finds nothing, it is asked only once", unknown.fetched.length === 2 && unknown.els.keybox.hidden);
const domainless = load("key.html", "");
domainless.els.txn.value = TXN;
domainless.els.email.value = "robin@example";
domainless.submit("lookup");
await tick();
ok("key: an email without a dot in its domain is refused before any fetch", domainless.fetched.length === 0);

for (const [label, search, base] of [["sandbox", `?sandbox=1&transaction_id=${TXN}`, SANDBOX], ["live", `?transaction_id=${TXN}`, PRODUCTION]]) {
  const p = load("key.html", search);
  ok(`key (${label}): the number fills the box and leaves the address`, p.els.txn.value === TXN && !/txn_/.test(p.loc.search));
  p.submit("lookup");
  await tick();
  ok(`key (${label}): without an email nothing is fetched`, p.fetched.length === 0 && /email address/.test(p.els.status.textContent));
  p.els.email.value = EMAIL;
  p.submit("lookup");
  await tick();
  ok(`key (${label}): the number and email go to the ${label} licence service`,
    p.fetched.length === 1 && p.fetched[0][0] === `${base}/key` && posted(p.fetched[0]).email === EMAIL && p.els.key.textContent === "MFS-KEY");
}
const wrong = load("key.html", "");
wrong.els.txn.value = TXN;
wrong.els.email.value = "nobody@example.com";
wrong.submit("lookup");
await tick();
ok("key: a wrong email shows no key", wrong.fetched.length === 1 && wrong.els.keybox.hidden && /No purchase matches/.test(wrong.els.status.textContent));
ok("key: sandbox=1 stays in the address", load("key.html", `?sandbox=1&transaction_id=${TXN}`).loc.search === "?sandbox=1");

// A plan change made from the app keeps the buyer's key: say so, and never ask for an email or look a key up.
const moved = load("thanks.html", `?sandbox=1&_ptxn=${TXN}&changed=1`);
await tick();
ok("thanks: a plan change says the key stays the same", /key stays the same/.test(moved.els.lead.textContent));
ok("thanks: a plan change looks up no key and asks no email", moved.fetched.length === 0 && (!moved.els.ask || moved.els.ask.hidden));
ok("thanks: a plan change hides the steps for entering a key", moved.els.enter.hidden);
ok("thanks: a plan change tidies the address, sandbox stays", moved.loc.search === "?sandbox=1");
const again = load("thanks.html", moved.loc.search, { state: moved.history.state });
ok("thanks: a reload after a plan change says the same", /key stays the same/.test(again.els.lead.textContent));

const unpaid = load("thanks.html", "?changed=1");
await tick();
ok("thanks: changed=1 with no transaction number claims no payment", !/payment went through/.test(unpaid.els.lead.textContent) && /needs the transaction number/.test(unpaid.els.status.textContent));

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

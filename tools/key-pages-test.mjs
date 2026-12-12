/* Behaviour checks for the thank-you and lost-key pages (thanks.html, key.html): the transaction
   number leaves the address bar at once, sandbox=1 stays, and the key is fetched from the licence
   service of the right environment. Runs each page's inline script in a small fake browser. No install:
     node tools/key-pages-test.mjs            (from the repo root) */
import fs from "node:fs";

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
const tick = () => new Promise(r => setTimeout(r, 0));

const cfgSrc = fs.readFileSync("url-params.js", "utf8") + "\n" + fs.readFileSync("paddle-config.js", "utf8");
const inline = (page) => {
  const html = fs.readFileSync(page, "utf8");
  const at = html.indexOf('<script src="paddle-config.js"></script>');
  return html.slice(at).match(/<script>([\s\S]*?)<\/script>/)[1];
};
const TXN = "txn_01k9ppwf885xk7azx0xgnp6kp1";
const SANDBOX = "https://mediaflow-licence.mediaflow-licence.workers.dev";
const PRODUCTION = "https://mediaflow-licence-production.mediaflow-licence.workers.dev";

/* Loads paddle-config.js and the page's script. state carries a history entry over, as a reload does. */
function load(page, search, state = null) {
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
  const win = { location: loc, history };
  new Function("window", cfgSrc)(win);
  const fakeFetch = (url, opts) => {
    fetched.push([url, opts]);
    return Promise.resolve({ status: 200, json: () => Promise.resolve({ ok: true, key: "MFS-KEY" }) });
  };
  new Function("window", "document", "history", "fetch", "navigator", "setTimeout", inline(page))(
    win, { getElementById: el }, history, fakeFetch, {}, () => {});
  return { loc, history, fetched, els, submit: () => els.lookup.listeners.submit({ preventDefault() {} }) };
}

for (const [label, search, base] of [["sandbox", `?sandbox=1&_ptxn=${TXN}`, SANDBOX], ["live", `?_ptxn=${TXN}`, PRODUCTION]]) {
  const p = load("thanks.html", search);
  await tick();
  ok(`thanks (${label}): the transaction number leaves the address at once`, !/txn_|_ptxn/.test(p.loc.search));
  ok(`thanks (${label}): the key comes from the ${label} licence service`,
    p.fetched.length === 1 && p.fetched[0][0] === `${base}/key?transaction_id=${TXN}`);
  ok(`thanks (${label}): the key is shown`, p.els.key.textContent === "MFS-KEY" && !p.els.keybox.hidden);
  const again = load("thanks.html", p.loc.search, p.history.state);
  await tick();
  ok(`thanks (${label}): a reload still finds the key`, again.fetched.length === 1 && again.els.key.textContent === "MFS-KEY");
}
ok("thanks: sandbox=1 stays in the address", load("thanks.html", `?sandbox=1&_ptxn=${TXN}`).loc.search === "?sandbox=1");
const bare = load("thanks.html", "");
ok("thanks: with no number, nothing is fetched and the address is left alone",
  bare.fetched.length === 0 && bare.loc.search === "" && !bare.els.status.hidden);

for (const [label, search, base] of [["sandbox", `?sandbox=1&transaction_id=${TXN}`, SANDBOX], ["live", `?transaction_id=${TXN}`, PRODUCTION]]) {
  const p = load("key.html", search);
  ok(`key (${label}): the number fills the box and leaves the address`, p.els.txn.value === TXN && !/txn_/.test(p.loc.search));
  p.submit();
  await tick();
  ok(`key (${label}): the lookup goes to the ${label} licence service`,
    p.fetched.length === 1 && p.fetched[0][0] === `${base}/key?transaction_id=${TXN}`);
}
ok("key: sandbox=1 stays in the address", load("key.html", `?sandbox=1&transaction_id=${TXN}`).loc.search === "?sandbox=1");

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

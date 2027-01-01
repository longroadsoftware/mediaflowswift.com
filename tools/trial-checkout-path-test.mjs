/* Walks the app's trial checkout (MediaFlowSwift 1.14, LON-6795, LRS-9470) in a small fake browser: the plans
   on the home page opened with ?claim=<32 hex>, Paddle's checkout, and the thank-you page it sends the buyer to.
   With a token only the trial price is sold, with the token in its custom data; with no token nothing changes;
   a malformed token or a missing trial price stops with a plain message and opens no checkout; and ?trial=1
   claims nothing without a transaction number, and says "trial" only once the key is back. No install:
     node tools/trial-checkout-path-test.mjs            (from the repo root) */
import fs from "node:fs";

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
const tick = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setTimeout(r, 0)); };

const CLAIM = "a".repeat(32); // made up: 32 hex characters, the shape the app sends
const TXN = "txn_01k9ppwf885xk7azx0xgnp6kp1";
const EMAIL = "robin@example.com";
const configSrc = ["url-params.js", "key-lookup.js", "paddle-config.js"].map(f => fs.readFileSync(f, "utf8")).join("\n");
const pricingSrc = fs.readFileSync("pricing.js", "utf8");
const cfg = {}; new Function("window", fs.readFileSync("paddle-config.js", "utf8"))(Object.assign(cfg, { location: { search: "" } }));
const live = cfg.MediaFlowPaddle.environment();

/* The plans with this address. without: "tier.period" trial prices taken out of the config first.
   state: this tab's history entry as the page finds it (coming back to the plans with Back). */
function plans(search, { without = [], state = null } = {}) {
  const opened = [], timers = [];
  let callback = null;
  const notice = { textContent: "", hidden: true };
  const buttons = ["studio", "pro"].map(t => ({ listeners: [], getAttribute: () => t, disabled: true, addEventListener(e, f) { this.listeners.push(f); } }));
  const choices = ["month", "year", "forever"].map(pd => ({ listeners: [], attrs: { "data-period": pd }, getAttribute(k) { return this.attrs[k]; },
    setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(e, f) { this.listeners.push(f); } }));
  const loc = { search, pathname: "/", hash: "#plans", origin: "https://mediaflowswift.com", href: "" };
  const history = { state, replaceState(st, t, u) { this.state = st; if (u === undefined) return; const q = u.indexOf("?"), h = u.indexOf("#");
    loc.search = q < 0 ? "" : u.slice(q, h < 0 ? undefined : h); } };
  const storage = new Map();
  const win = { location: loc, history, matchMedia: () => ({ matches: false }),
    sessionStorage: { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) } };
  const Paddle = { Environment: { set() {} }, Initialize(o) { callback = o.eventCallback; }, PricePreview: () => new Promise(() => {}),
    Checkout: { open(o) { opened.push(o); } } };
  win.Paddle = Paddle;
  const doc = { getElementById: () => notice, querySelectorAll: (s) => (s === "[data-buy]" ? buttons : s === ".billing-choice" ? choices : []) };
  new Function("window", configSrc)(win);
  without.forEach(w => { const [t, p] = w.split("."); delete win.MediaFlowPaddle.environment().trialPrices[t][p]; });
  new Function("window", "document", "Paddle", "setTimeout", "console", "URL", "CustomEvent", pricingSrc)(
    win, doc, Paddle, (f) => timers.push(f), { error() {}, warn() {} }, URL, class {});
  return {
    loc, opened, notice, history,
    buy: (t) => buttons.find(b => b.getAttribute() === t).listeners.forEach(f => f()),
    pick: (pd) => choices.find(c => c.attrs["data-period"] === pd).listeners.forEach(f => f()),
    offers: (pd) => !choices.find(c => c.attrs["data-period"] === pd).hidden,
    completed: (more = {}) => callback({ name: "checkout.completed", data: { ...more, transaction_id: TXN, customer: { email: EMAIL }, totals: { total: 0 }, currency_code: "USD" } }),
    redirect: () => timers.splice(0).forEach(f => f()),
    complete() { this.completed(); this.redirect(); }
  };
}

/* The thank-you page with this address, after a checkout in this tab; the license service gives the key to EMAIL. */
function thanks(search) {
  const fetched = [];
  const els = {};
  const el = (id) => (els[id] = els[id] || { id, textContent: id === "lead" ? "Your payment went through. Your license key is on its way." : "",
    value: "", hidden: true, disabled: false, listeners: {}, addEventListener(t, f) { this.listeners[t] = f; } });
  const loc = { search, pathname: "/thanks.html", hash: "" };
  const history = { state: null, replaceState(st, t, u) { this.state = st; const q = u.indexOf("?"); loc.search = q < 0 ? "" : u.slice(q); } };
  const storage = new Map();
  const fetch = (url, opts = {}) => {
    fetched.push([url, opts]);
    return Promise.resolve({ status: 200, json: () => Promise.resolve({ ok: true, key: "MFS-KEY", tier: "pro", status: "active" }) });
  };
  const win = { location: loc, history, fetch, sessionStorage: { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) } };
  new Function("window", configSrc)(win);
  win.MediaFlowKey.remember(TXN, EMAIL);
  const html = fs.readFileSync("thanks.html", "utf8");
  const inline = html.slice(html.indexOf('<script src="paddle-config.js"></script>')).match(/<script>([\s\S]*?)<\/script>/)[1];
  new Function("window", "document", "history", "fetch", "navigator", "setTimeout", inline)(win, { getElementById: el }, history, fetch, {}, () => {});
  return { loc, fetched, els };
}

// A valid token: the trial price of the plan and period chosen, the token in the custom data, and it leaves the address.
const valid = plans(`?claim=${CLAIM}&discount=SCHOOL1`);
ok("valid token: the token leaves the address at once", !/claim|[0-9a-f]{32}/.test(valid.loc.search));
valid.buy("pro");
ok("valid token: Studio Pro monthly opens at its trial price with the token",
  valid.opened.length === 1 && valid.opened[0].items[0].priceId === live.trialPrices.pro.month && valid.opened[0].customData.claim_token === CLAIM);
valid.complete();
ok("valid token: the finished checkout says it is complete, not that a payment went through",
  /^Checkout complete\./.test(valid.notice.textContent) && !/Payment complete/.test(valid.notice.textContent));
ok("valid token: the thank-you page is told it was the trial", /[?&]trial=1/.test(valid.loc.href) && valid.loc.href.includes(TXN));

// A used token (LRS-9716): once the trial checkout completes, the token is gone from this tab's history entry
// and from the page, so buying again (Back to the plans, or the same page kept by the browser) can't reuse it.
ok("used token: it leaves this tab's history entry, the rest of what was kept stays",
  valid.history.state && valid.history.state.taken && !("claim" in valid.history.state.taken) && valid.history.state.taken.discount === "SCHOOL1");
valid.buy("studio");
ok("used token: buying again on the same page sends no token and no trial price",
  valid.opened.length === 2 && !("customData" in valid.opened[1]) && valid.opened[1].items[0].priceId === live.prices.studio.month);
const back = plans("", { state: valid.history.state });
back.buy("pro");
ok("used token: Back to the plans in the same tab sends no token and no trial price",
  back.opened.length === 1 && !("customData" in back.opened[0]) && back.opened[0].items[0].priceId === live.prices.pro.month);
const reload = plans("", { state: plans(`?claim=${CLAIM}`).history.state });
reload.buy("pro");
ok("unused token: a reload of the plans still finds it (only a completed checkout forgets it)",
  reload.opened.length === 1 && reload.opened[0].customData && reload.opened[0].customData.claim_token === CLAIM);

// Another plan opened in the 1.5 s before the redirect (LRS-10223): the thank-you page still gets the finished
// checkout's trial flag, not the one of the checkout opened since.
const quick = plans(`?claim=${CLAIM}`);
quick.buy("pro");
quick.completed();
quick.buy("studio");
quick.redirect();
ok("another plan opened before the redirect: the finished trial still goes to the thank-you page as a trial",
  quick.opened.length === 2 && /[?&]trial=1/.test(quick.loc.href) && quick.loc.href.includes(TXN));
const quickPaid = plans("");
quickPaid.buy("pro");
quickPaid.completed();
quickPaid.buy("studio");
quickPaid.redirect();
ok("another plan opened before the redirect: a finished purchase still goes to the thank-you page as a purchase",
  quickPaid.opened.length === 2 && !/trial=1/.test(quickPaid.loc.href) && quickPaid.loc.href.includes(TXN));

// No token: the ordinary price, no custom data, the ordinary wording.
const none = plans("");
none.buy("studio");
ok("no token: Studio monthly opens at its ordinary price with no custom data",
  none.opened.length === 1 && none.opened[0].items[0].priceId === live.prices.studio.month && !("customData" in none.opened[0]));
none.complete();
ok("no token: the finished checkout says the payment is complete and no trial", /Payment complete/.test(none.notice.textContent) && !/trial=1/.test(none.loc.href));

// Forever (one-time) is on sale on an ordinary visit only: the trial has no Forever price (LRS-11574).
const once = plans("");
once.pick("forever");
once.buy("pro");
ok("no token: Forever is offered and opens at its live one-time price",
  once.offers("forever") && once.opened.length === 1 && /^pri_01/.test(live.prices.pro.forever) && once.opened[0].items[0].priceId === live.prices.pro.forever);
const noForever = plans(`?claim=${CLAIM}`);
ok("valid token: Forever is not offered, monthly and yearly are", !noForever.offers("forever") && noForever.offers("month") && noForever.offers("year"));

// A plan change the app started (?_ptxn=): its own checkout opens, it ends on the "changed" page, and neither a
// reload after paying nor Back opens it again. The token and the transaction are kept side by side.
const change = plans(`?_ptxn=${TXN}`);
ok("plan change: the link's own checkout opens, and its number leaves the address",
  change.opened.length === 1 && change.opened[0].transactionId === TXN && !/txn_/.test(change.loc.search));
ok("plan change: a reload before paying opens it again", plans("", { state: change.history.state }).opened.length === 1);
change.completed({ custom_data: { plan_change: true } });
change.redirect();
ok("plan change: lands on the changed page, not the trial one", /[?&]changed=1/.test(change.loc.href) && !/trial=1/.test(change.loc.href) && change.loc.href.includes(TXN));
ok("plan change: Back after paying opens nothing", plans("", { state: change.history.state }).opened.length === 0);
const both = plans(`?_ptxn=${TXN}&claim=${CLAIM}&discount=SCHOOL1`);
ok("discount, transaction and token are all kept for a reload, and none stays in the address",
  both.history.state.taken.discount === "SCHOOL1" && both.history.state.taken._ptxn === TXN && both.history.state.taken.claim === CLAIM && both.loc.search === "");
both.completed({ custom_data: { plan_change: true } });
ok("a finished plan change forgets only its own number, not an unused token",
  !("_ptxn" in both.history.state.taken) && both.history.state.taken.claim === CLAIM);
const afterTrial = plans(`?claim=${CLAIM}`);
afterTrial.buy("pro"); afterTrial.complete();
ok("trial: Back after it opens nothing by itself", plans("", { state: afterTrial.history.state }).opened.length === 0);

// A malformed token: no checkout at all, a plain message, and it still leaves the address.
for (const bad of ["0123456789ABCDEF0123456789ABCDEF", "0123", "", "<script>"]) {
  const p = plans(`?claim=${encodeURIComponent(bad)}`);
  p.buy("pro");
  ok(`malformed token "${bad}": no checkout opens, not even at the ordinary price`, p.opened.length === 0);
  ok(`malformed token "${bad}": a plain message says why`, !p.notice.hidden && /free trial link is incomplete/.test(p.notice.textContent));
  ok(`malformed token "${bad}": it leaves the address`, !/claim/.test(p.loc.search));
}

// A missing trial price for the plan and period chosen: no checkout, a plain message, no throw; the others still open.
let threw = false, missing;
try { missing = plans(`?claim=${CLAIM}`, { without: ["pro.month"] }); missing.buy("pro"); } catch (e) { threw = true; }
ok("missing trial price: nothing throws", !threw);
ok("missing trial price: no checkout opens, not even at the ordinary price", missing && missing.opened.length === 0);
ok("missing trial price: a plain message says why", missing && !missing.notice.hidden && /free trial checkout is not available/.test(missing.notice.textContent));
missing.buy("studio");
ok("missing trial price: another plan that has one still opens at its trial price", missing.opened.length === 1 && missing.opened[0].items[0].priceId === live.trialPrices.studio.month);

// ?trial=1 without a transaction: no trial claimed, nothing fetched.
const bare = thanks("?trial=1");
await tick();
ok("trial=1 without a transaction: nothing is fetched", bare.fetched.length === 0);
ok("trial=1 without a transaction: neither a trial nor a payment is claimed", !/trial|payment went through/i.test(bare.els.lead.textContent + bare.els.status.textContent));
const madeUp = thanks("?trial=1&_ptxn=txn_nope");
await tick();
ok("trial=1 with a malformed transaction: nothing is fetched and neither a trial nor a payment is claimed",
  madeUp.fetched.length === 0 && !/trial|payment went through/i.test(madeUp.els.lead.textContent));
const noTxn = thanks("");
await tick();
ok("no transaction number, trial or not: the page doesn't say a key is on its way",
  [bare, madeUp, noTxn].every(p => p.els.lead.textContent === "" && /needs the transaction number/.test(p.els.status.textContent)));

// ?trial=1 with the transaction: the trial is said only once the license service has given the key.
const trial = thanks(`?trial=1&_ptxn=${TXN}`);
ok("trial=1 with a transaction: before the key, the lead claims neither a payment nor a trial",
  trial.els.lead.textContent === "Your license key is on its way.");
await tick();
ok("trial=1 with a transaction: the key is shown with the trial wording",
  trial.els.key.textContent === "MFS-KEY" && /when the 14 days end/.test(trial.els.lead.textContent) && !/payment went through/.test(trial.els.lead.textContent));
ok("trial wording: the charge and cancel sentence is the one Mike approved, word for word, and the only one about the trial (LRS-11581)",
  trial.els.lead.textContent === "Here is your license key; keep it somewhere safe. Unless you cancel first, Paddle charges that card for the plan shown at checkout when the 14 days end; the link to cancel is on every receipt, and Settings › Plan in the app says where to find it.");
ok("trial=1 leaves the address with the transaction number", !/trial|txn_/.test(trial.loc.search));
const paid = thanks(`?_ptxn=${TXN}`);
await tick();
ok("no trial=1: the key is shown with the payment wording", paid.els.key.textContent === "MFS-KEY" && /payment went through/.test(paid.els.lead.textContent));

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

/* Behaviour checks for the goal events in analytics.js (download_clicked,
   download_page_clicked, checkout_opened) and the Reddit Purchase that
   pricing.js reports when a Paddle checkout completes, with a small fake
   browser. No install:
     node tools/goal-test.mjs            (from the repo root) */
import fs from "node:fs";
const src = fs.readFileSync(process.argv[2] || "analytics.js", "utf8");

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
const tick = () => new Promise(r => setTimeout(r, 0));

function makeEl(tag) {
  return {
    tagName: tag, children: [], attrs: {}, style: {}, className: "", src: "", offsetHeight: 0,
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    hasAttribute(k) { return k in this.attrs; },
    appendChild(c) { this.children.push(c); return c; },
    removeChild(c) { return c; },
    addEventListener() {},
    closest() { return this; },
  };
}
function link(href, extra = {}) {
  const a = makeEl("a"); a.setAttribute("href", href); a.href = "https://mediaflowswift.com" + href;
  Object.entries(extra).forEach(([k, v]) => { if (k === "id") a.id = v; else a.setAttribute(k, v); });
  return a;
}

/* stored: the visitor's earlier answer. */
function run({ stored = "yes", listeners = {} } = {}) {
  const tag = makeEl("script"); tag.setAttribute("data-ga", "G-TEST123");
  const sent = [], clicks = [], made = [];
  /* analytics.js must not build code from strings (that is how a module import was done). */
  const fakeFunction = function (...a) { made.push(a); return () => Promise.resolve(); };
  const win = {
    localStorage: { getItem: () => stored, setItem() {} },
    location: { hostname: "mediaflowswift.com", pathname: "/download.html", origin: "https://mediaflowswift.com", href: "https://mediaflowswift.com/download.html" },
    addEventListener() {}, removeEventListener() {}, setTimeout: (f, ms) => setTimeout(f, ms),
  };
  const doc = {
    currentScript: tag, head: makeEl("head"), body: makeEl("body"), createElement: makeEl,
    querySelector: () => tag, getElementById: () => null, createTextNode: (t) => ({ textContent: t }),
    addEventListener(t, f) { if (t === "click") clicks.push(f); else (listeners[t] ||= []).push(f); },
  };
  new Function("window", "document", "localStorage", "location", "Function", "navigator", src)(
    win, doc, win.localStorage, win.location, fakeFunction, {});
  const realGtag = win.gtag;
  if (realGtag) win.gtag = function (kind, name, props) { if (kind === "event") sent.push(["ga", name, props]); };
  return {
    win, doc, sent, made,
    click(el, more = {}) {
      const ev = Object.assign({ target: el, button: 0, cancelable: true, prevented: false,
        preventDefault() { this.prevented = true; } }, more);
      clicks.forEach(f => f(ev));
      return ev;
    },
  };
}
const names = (t, via) => t.sent.filter(s => s[0] === via).map(s => s[1]).join(",");

// 1 a download: the event leaves inside the click, the link is never held
let t = run(); await tick();
let ev = t.click(link("/get"));
ok("download: Google Analytics gets download_clicked in the click", names(t, "ga") === "download_clicked");
ok("download: the link is not held", ev.prevented === false);
ok("download: the page is on the event", t.sent[0][2].page === "/download.html");
ok("download: the old name is gone", !src.includes("trial_download_clicked"));

// 2 HeyCatch is gone: no module import, no HeyCatch code or key left in the file
ok("no HeyCatch: nothing is imported", t.made.length === 0);
ok("no HeyCatch: no HeyCatch code, address or key in analytics.js",
  !/heycatch|esm\.sh|hck_pk|optInCapturing/i.test(src));
ok("no HeyCatch: only Google's and Reddit's scripts are added",
  t.doc.head.children.map(c => c.src).every(u => /googletagmanager\.com|redditstatic\.com/.test(u)));

// 3 a click that opens a new tab is not held either, and still counts
t = run(); await tick();
ev = t.click(link("/get"), { metaKey: true });
ok("new tab: not held", ev.prevented === false);
ok("new tab: still sent", names(t, "ga") === "download_clicked");

// 4 before the version loads the button points at the plans: not a download
t = run(); await tick();
t.click(link("/#plans", { id: "get" }));
ok("button not ready: nothing sent", t.sent.length === 0);

// 5 the older counter address still counts; the download page and checkout keep their names
t = run(); await tick();
t.click(link("https://lrs-downloads.example.workers.dev/mac"));
t.click(link("/download.html"));
t.click(link("/#plans", { "data-buy": "pro" }));
ok("other links: names", names(t, "ga") === "download_clicked,download_page_clicked,checkout_opened");
ok("checkout: plan is on the event", t.sent.filter(s => s[1] === "checkout_opened")[0][2].plan === "pro");

// 6 the download page adds the visitor's source to the link: still the download, not held
t = run(); await tick();
ev = t.click(link("/get?src=youtube&med=video&cmp=launch"));
ok("with a source: sent", names(t, "ga") === "download_clicked");
ok("with a source: not held", ev.prevented === false);
t = run(); await tick();
t.click(link("/getting-started.html"));
ok("a page whose name starts with get: nothing sent", t.sent.length === 0);
// A link set from a script can carry the full address (LRS-8417: download.html wrote it out that way).
const full = (href) => { const a = link(""); a.setAttribute("href", href); a.href = href; return a; };
t = run(); await tick();
t.click(full("https://mediaflowswift.com/get?src=reddit&med=ad"));
ok("full address of /get: sent", names(t, "ga") === "download_clicked");
t = run(); await tick();
t.click(full("https://example.com/get"));
ok("another site's /get: nothing sent", t.sent.length === 0);

// 7 two presses are two downloads, each counted, neither held
t = run(); await tick();
const once = link("/get");
const first = t.click(once), again = t.click(once);
ok("pressed twice: neither press is held", first.prevented === false && again.prevented === false);
ok("pressed twice: counted twice", names(t, "ga") === "download_clicked,download_clicked");

// 8 a no: nothing is sent and nothing is held
t = run({ stored: "no" }); await tick();
ev = t.click(link("/get"));
ok("no: nothing sent", t.sent.length === 0);
ok("no: not held", ev.prevented === false);

// Reddit pixel: a download is a Lead, opening checkout is AddToCart, nothing else goes to Reddit
const rdt = (t) => ((t.win.rdt && t.win.rdt.callQueue) || []).map(a => a[0] + ":" + a[1]).join(",");
t = run(); await tick();
t.click(link("/get"));
t.click(link("/download.html"));
t.click(link("/#plans", { "data-buy": "pro" }));
ok("reddit: PageVisit, then Lead for the download, AddToCart for checkout, nothing for the download page",
  rdt(t) === "init:a2_k5t64qq8523y,track:PageVisit,track:Lead,track:AddToCart");
t = run(); await tick();
t.click(link("/get?src=youtube"));
ok("reddit: a download with a source is a Lead too", rdt(t).endsWith("track:Lead"));
t = run({ stored: "no" }); await tick();
t.click(link("/get"));
ok("reddit: nothing at all after a no", !t.win.rdt);

// Reddit Purchase: pricing.js reports a finished Paddle checkout, analytics.js sends it
const pricingSrc = fs.readFileSync("pricing.js", "utf8");
const cfgSrc = ["url-params.js", "key-lookup.js", "paddle-config.js"].map(f => fs.readFileSync(f, "utf8")).join("\n");
/* Runs paddle-config.js + pricing.js with a fake Paddle and hands back its eventCallback.
   listeners is shared with an analytics.js run, so a dispatched mfs:purchase reaches it. */
function checkoutPage({ search = "", listeners = {}, log = [] } = {}) {
  const buyButton = { listeners: [], getAttribute: () => "pro", set disabled(v) {}, addEventListener(t, f) { this.listeners.push(f); } };
  const el = () => ({ textContent: "", hidden: true, disabled: false, getAttribute: () => "pro", setAttribute() {}, addEventListener() {} });
  const loc = { search, pathname: "/", hash: "#plans", origin: "https://mediaflowswift.com", set href(v) { log.push(["redirect", v]); }, get href() { return ""; } };
  const history = { state: null, replaceState(st, t, u) { this.state = st; if (u === undefined) return; log.push(["address", u]); const q = u.indexOf("?"); loc.search = q < 0 ? "" : u.slice(q, u.indexOf("#") < 0 ? undefined : u.indexOf("#")); } };
  const stored = new Map();
  const win = { location: loc, history, matchMedia: () => ({ matches: false }),
    sessionStorage: { getItem: k => stored.get(k) ?? null, setItem: (k, v) => stored.set(k, v) } };
  new Function("window", cfgSrc)(win);
  let callback = null;
  const Paddle = {
    Environment: { set() {} },
    Initialize(o) { callback = o.eventCallback; },
    PricePreview: () => new Promise(() => {}),
    Checkout: { open(o) { log.push(["checkout", JSON.parse(JSON.stringify(o))]); } },
  };
  win.Paddle = Paddle;
  const notice = el();
  const doc = {
    getElementById: () => notice,
    querySelectorAll: (sel) => (sel === "[data-buy]" ? [buyButton] : []),
    dispatchEvent(e) { log.push(["dispatch", e.type, JSON.parse(JSON.stringify(e.detail))]); (listeners[e.type] || []).forEach(f => f(e)); return true; },
  };
  class FakeCustomEvent { constructor(type, init) { this.type = type; this.detail = init && init.detail; } }
  const laters = [];
  new Function("window", "document", "Paddle", "CustomEvent", "setTimeout", "console", pricingSrc)(
    win, doc, Paddle, FakeCustomEvent, (f) => laters.push(f), { error() {}, warn() {} });
  return { fire: (name, data) => callback({ name, data }), log, loc, win, history, stored, notice, buy: () => buyButton.listeners.forEach(f => f()), runLaters: () => laters.splice(0).forEach(f => f()) };
}
/* checkout.completed as Paddle.js v2 sends it (shape from developer.paddle.com, checkout-completed). */
const completed = (total = 32.66) => ({
  id: "che_01k9ppwfg7nkr1s47pntfe7x3s", transaction_id: "txn_01k9ppwf885xk7azx0xgnp6kp1", status: "completed",
  currency_code: "USD", customer: { id: "ctm_01k9pq1gzbza1n86n4jef18sbp", email: "sam@example.com", address: { country_code: "US", postal_code: "90210" } },
  items: [{ price_id: "pri_x", quantity: 1, totals: { subtotal: 30, tax: 2.66, total: total, discount: 0 } }],
  totals: { subtotal: 30, tax: 2.66, total: total, discount: 0, credit: 0, balance: 0 },
  payment: { method_details: { type: "card", card: { type: "visa", last4: "4242" } } },
});
const purchasesOf = (t) => ((t.win.rdt && t.win.rdt.callQueue) || []).map(a => Array.from(a)).filter(a => a[1] === "Purchase");

let listeners = {}; t = run({ listeners }); await tick();
let page = checkoutPage({ listeners });
page.fire("checkout.loaded", {}); page.fire("checkout.customer.created", completed());
page.fire("checkout.payment.selected", completed()); page.fire("checkout.closed", completed());
ok("purchase: no other Paddle event sends a Purchase", purchasesOf(t).length === 0 && !page.log.some(l => l[0] === "dispatch"));
page.fire("checkout.completed", completed());
ok("purchase: the buyer's email is kept for this tab's thank-you page (LON-7267), never in the address",
  page.win.MediaFlowKey.recall("txn_01k9ppwf885xk7azx0xgnp6kp1") === "sam@example.com" && !page.log.some(l => l[0] === "address" && /@/.test(l[1])));
let pq = purchasesOf(t);
ok("purchase: checkout.completed with a yes sends one Purchase", pq.length === 1);
ok("purchase: Reddit gets exactly Paddle's total paid and its currency, nothing else",
  pq[0] && JSON.stringify(pq[0][2]) === JSON.stringify({ value: 32.66, currency: "USD" }));
ok("purchase: pricing.js hands over only total and currency",
  JSON.stringify((page.log.find(l => l[0] === "dispatch") || [])[2]) === JSON.stringify({ total: 32.66, currency: "USD" }));
ok("purchase: no transaction or checkout id, email, address, customer id or card goes to Reddit or analytics.js",
  !/txn_|che_|sam@example|90210|ctm_|4242|visa/.test(JSON.stringify(page.log.filter(l => l[0] === "dispatch")) + JSON.stringify(t.win.rdt.callQueue.map(a => Array.from(a)))));
page.fire("checkout.completed", completed());
ok("purchase: Paddle repeating checkout.completed for the same checkout is not counted twice", purchasesOf(t).length === 1);
ok("purchase: sent before the move to the thank-you page", !page.log.some(l => l[0] === "redirect"));
page.runLaters();
ok("purchase: then the thank-you page, with the transaction number as before",
  page.log.findIndex(l => l[0] === "dispatch") < page.log.findIndex(l => l[0] === "redirect") &&
  /\/thanks\.html\?_ptxn=txn_01k9ppwf885xk7azx0xgnp6kp1$/.test(page.log.find(l => l[0] === "redirect")[1]));
ok("purchase: Google Analytics gets no new purchase event", !t.sent.some(s => /purchase/i.test(s[1])));

listeners = {}; t = run({ listeners }); await tick();
page = checkoutPage({ listeners });
page.fire("checkout.completed", completed(0));
ok("purchase: a $0 checkout (trial, full discount) is not sent", purchasesOf(t).length === 0);
page.runLaters();
ok("purchase: a $0 checkout still goes to the thank-you page", page.log.some(l => l[0] === "redirect"));

listeners = {}; t = run({ stored: "no", listeners }); await tick();
page = checkoutPage({ listeners });
page.fire("checkout.completed", completed());
ok("purchase: after a no, nothing goes to Reddit", !t.win.rdt);
page.runLaters();
ok("purchase: after a no, the buyer still reaches the thank-you page", page.log.some(l => l[0] === "redirect"));

listeners = {}; t = run({ listeners }); await tick();
page = checkoutPage({ listeners, search: "?sandbox=1" });
page.fire("checkout.completed", completed());
ok("purchase: a sandbox (test) checkout is not reported", purchasesOf(t).length === 0 && !page.log.some(l => l[0] === "dispatch"));


listeners = {}; t = run({ listeners }); await tick();
page = checkoutPage({ listeners });
page.fire("checkout.completed", Object.assign(completed(), { transaction_id: undefined, id: undefined }));
ok("purchase: a completed event with no transaction or checkout id is not reported (can't promise once)", purchasesOf(t).length === 0);

/* A checkout link with ?email= and ?discount=: both leave the address before analytics.js runs, and still fill Paddle. */
page = checkoutPage({ search: "?sandbox=1&email=sam%40example.com&discount=SPRING26" });
const addresses = page.log.filter(l => l[0] === "address");
ok("email link: the email and the discount code are taken out of the page address at once, other parameters kept",
  addresses.length === 2 && addresses[0][1] === "/?sandbox=1&discount=SPRING26#plans" && addresses[1][1] === "/?sandbox=1#plans" &&
  !/email|sam|SPRING/.test(page.loc.search));
page.buy();
const opened = (page.log.find(l => l[0] === "checkout") || [])[1] || {};
ok("email link: Paddle's checkout is still filled in with it, and the discount still applies",
  opened.customer && opened.customer.email === "sam@example.com" && opened.discountCode === "SPRING26");
page = checkoutPage({ search: "?sandbox=1" });
ok("no email in the link: the address is left alone", !page.log.some(l => l[0] === "address"));
/* Switching plans from the app: its checkout link, the payment, then the thank-you page. */
const APP_TXN = "txn_01k9ppwf885xk7azx0xgnp6kp1";
for (const [what, search, left] of [["live", `?_ptxn=${APP_TXN}`, ""], ["sandbox", `?sandbox=1&_ptxn=${APP_TXN}`, "?sandbox=1"]]) {
  for (const planChange of [true, false]) {
    const name = `app checkout (${what}, ${planChange ? "plan change" : "no plan change"})`;
    listeners = {}; page = checkoutPage({ listeners, search });
    ok(`${name}: the transaction id is out of the address before Paddle starts and before analytics.js runs`,
      page.loc.search === left && page.log[0] && page.log[0][0] === "address" && !/txn_/.test(page.log[0][1]));
    const checkouts = page.log.filter(l => l[0] === "checkout");
    ok(`${name}: that one checkout opens`, checkouts.length === 1 && checkouts[0][1].transactionId === APP_TXN && !checkouts[0][1].items);
    t = run({ listeners }); await tick();
    ok(`${name}: kept for a reload until it is paid`, page.history.state.taken._ptxn === APP_TXN);
    const data = Object.assign(completed(158.05), planChange ? { custom_data: { plan_change: "pro_forever" } } : {});
    page.fire("checkout.completed", data); page.fire("checkout.completed", data);
    ok(`${name}: the sale is counted ${what === "live" ? "once" : "never"}`, purchasesOf(t).length === (what === "live" ? 1 : 0));
    ok(`${name}: no transaction id in what we hand Google or Reddit`, !/txn_/.test(JSON.stringify([t.sent, t.win.rdt.callQueue.map(a => Array.from(a)), (t.win.dataLayer || []).map(a => Array.from(a))])));
    ok(`${name}: says the ${planChange ? "payment is complete" : "key is being fetched"}`,
      page.notice.textContent === (planChange ? "Payment complete." : "Payment complete. Fetching your license key…"));
    ok(`${name}: once paid it is forgotten, so Back does not open it again`, !/txn_/.test(JSON.stringify(page.history.state)));
    page.runLaters();
    const to = new URL(page.log.find(l => l[0] === "redirect")[1]).searchParams;
    ok(`${name}: the thank-you page is told ${planChange ? "the key stays the same" : "to fetch the key"}`,
      to.get("_ptxn") === APP_TXN && to.get("changed") === (planChange ? "1" : null) && to.get("sandbox") === (what === "sandbox" ? "1" : null));
  }
}
ok("a link with something else in _ptxn opens nothing", !checkoutPage({ search: "?_ptxn=%3Cscript%3E" }).log.some(l => l[0] === "checkout"));
ok("no checkout link: nothing opens by itself", !checkoutPage().log.some(l => l[0] === "checkout"));
/* The thank-you and key pages: no analytics, no pixel, no purchase report (the redirect target). */
for (const p of ["thanks.html", "key.html", "site.js"]) {
  const text = fs.readFileSync(p, "utf8");
  ok(`purchase: ${p} loads no analytics, no Reddit pixel and sends no purchase`,
    !/analytics\.js|redditstatic|rdt\(|pricing\.js|mfs:purchase/.test(text));
}

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

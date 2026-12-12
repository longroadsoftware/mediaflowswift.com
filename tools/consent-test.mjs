/* Behaviour checks for analytics.js, with a small fake browser. No install:
     node tools/consent-test.mjs            (from the repo root)
     node tools/consent-test.mjs ../longroadsoftware.com/analytics.js
   The same file is on longroadsoftware.com; it is checked from here.
   The Reddit pixel loads only on mediaflowswift.com: run() takes a host. */
import fs from "node:fs";
const src = fs.readFileSync(process.argv[2] || "analytics.js", "utf8");

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }

function makeEl(tag) {
  const el = {
    tagName: tag, children: [], parentNode: null, attrs: {}, style: {},
    className: "", type: "", textContent: "", innerHTML: "", async: false, src: "",
    offsetHeight: 180, listeners: {},
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    removeChild(c) { this.children = this.children.filter(x => x !== c); c.parentNode = null; return c; },
    addEventListener(t, f) { (this.listeners[t] ||= []).push(f); },
    click(target) { (this.listeners.click || []).forEach(f => f({ target: target || this })); },
  };
  return el;
}

function run({ stored = null, blocked = false, privacyPage = false, host = "mediaflowswift.com", ask = null, nav = {} } = {}) {
  const head = makeEl("head"), body = makeEl("body");
  const tag = makeEl("script");
  tag.setAttribute("data-ga", "G-TEST123");
  if (ask !== null) tag.setAttribute("data-ask", ask);
  const choice = privacyPage ? makeEl("p") : null;
  const store = { v: stored };
  const win = {
    localStorage: {
      getItem() { if (blocked) throw new Error("blocked"); return store.v; },
      setItem(k, v) { if (blocked) throw new Error("blocked"); store.v = v; },
    },
    addEventListener(t, f) { (this._l ||= {}); (this._l[t] ||= []).push(f); },
    removeEventListener(t, f) { if (this._l && this._l[t]) this._l[t] = this._l[t].filter(x => x !== f); },
  };
  const doc = {
    currentScript: tag, head, body,
    createElement: makeEl,
    querySelector: () => tag,
    getElementById: (id) => (id === "analytics-choice" ? choice : null),
    createTextNode: (t) => ({ textContent: t }),
    _on: {},
    addEventListener(t, f) { (this._on[t] ||= []).push(f); },
    dispatchEvent(e) { (this._on[e.type] || []).forEach(f => f(e)); return true; },
    set cookie(v) { (this._cookies ||= []).push(v); },
    get cookie() { return ""; },
  };
  new Function("window", "document", "localStorage", "location", "navigator", src)(win, doc, win.localStorage, { hostname: host }, nav);
  const notice = body.children.find(c => c.className === "consent") || null;
  return {
    body, head, win, doc, notice, choice, store,
    ga: () => head.children.filter(c => String(c.src).includes("googletagmanager")).length,
    rdt: () => head.children.filter(c => String(c.src).includes("redditstatic.com/ads/pixel.js")).length,
    rdtCalls: () => ((win.rdt && win.rdt.callQueue) || []).map(a => a[0] + ":" + (a[1] || "")),
    rdtQueue: () => ((win.rdt && win.rdt.callQueue) || []).map(a => Array.from(a)),
    /* What pricing.js sends when Paddle says checkout.completed. */
    buy: (detail) => doc.dispatchEvent({ type: "mfs:purchase", detail }),
    press: (said) => {
      const btn = makeEl("button"); btn.setAttribute("data-said", said);
      notice.click(btn);
    },
  };
}

// 1 first visit
let t = run();
ok("first visit: no GA", t.ga() === 0);
ok("first visit: notice shown", !!t.notice);
ok("first visit: footer held clear", t.body.style.paddingBottom === "180px");
ok("first visit: nothing stored", t.store.v === null);
ok("first visit: resize watched", !!t.win._l && t.win._l.resize.length === 1);

// 2 press yes
t = run(); t.press("yes");
ok("yes: GA loaded once", t.ga() === 1);
ok("yes: notice gone", t.notice.parentNode === null);
ok("yes: padding released", t.body.style.paddingBottom === "");
ok("yes: remembered", t.store.v === "yes");
ok("yes: resize listener dropped", t.win._l.resize.length === 0);

// 3 press no
t = run(); t.press("no");
ok("no: no GA", t.ga() === 0);
ok("no: padding released", t.body.style.paddingBottom === "");
ok("no: remembered", t.store.v === "no");

// 4/5 return visits
t = run({ stored: "yes" });
ok("return yes: GA loaded", t.ga() === 1);
ok("return yes: no notice", !t.notice);
ok("return yes: no padding", !t.body.style.paddingBottom);
t = run({ stored: "no" });
ok("return no: no GA", t.ga() === 0);
ok("return no: no notice", !t.notice);

// 6 storage blocked
t = run({ blocked: true });
ok("blocked: notice shown", !!t.notice);
ok("blocked: no GA before an answer", t.ga() === 0);
t.press("no");
ok("blocked + no: still no GA", t.ga() === 0);
t = run({ blocked: true }); t.press("yes");
ok("blocked + yes: GA on this page", t.ga() === 1);
ok("blocked + yes: padding released", t.body.style.paddingBottom === "");

// 7 privacy page, first visit, notice on screen
t = run({ privacyPage: true });
ok("privacy first visit: line says not answered yet",
  /You have not answered yet/.test(t.choice.textContent) && /notice at the bottom/.test(t.choice.textContent));
ok("privacy first visit: no Change button yet", t.choice.children.length === 0);

// 8 privacy page with an answer, and changing it
t = run({ stored: "no", privacyPage: true });
ok("privacy no: line says no", /You said no/.test(t.choice.textContent));
const change = t.choice.children.find(c => c.className === "consent-change");
ok("privacy no: Change that button", !!change);
change.click();
ok("privacy: change to yes loads GA", t.ga() === 1);
ok("privacy: change to yes is remembered", t.store.v === "yes");
ok("privacy: line now says yes", /You said yes/.test(t.choice.textContent));

t = run({ stored: "yes", privacyPage: true });
ok("privacy yes: GA loaded", t.ga() === 1);
t.choice.children.find(c => c.className === "consent-change").click();
ok("privacy: change to no sets Google's off switch", t.win["ga-disable-G-TEST123"] === true);
ok("privacy: change to no clears cookies", (t.doc._cookies || []).length > 0);
ok("privacy: change to no clears the cookie on the registrable domain, not just the host",
  (t.doc._cookies || []).some(c => /^_ga=;.*domain=\./.test(c)));
ok("privacy: change to no is remembered", t.store.v === "no");

// 9 privacy page: yes, then no, then yes again, with no reload between
t = run({ stored: "yes", privacyPage: true });
const buttons = () => t.choice.children.filter(c => c.className === "consent-change");
const toggle = () => buttons()[buttons().length - 1].click();
const configs = () => (t.win.dataLayer || []).filter(a => a[0] === "config").length;
ok("re-enable: counted once to start", configs() === 1);
toggle();
ok("re-enable: off switch set by the no", t.win["ga-disable-G-TEST123"] === true);
ok("re-enable: nothing sent while off", configs() === 1);
toggle();
ok("re-enable: off switch cleared by the yes", t.win["ga-disable-G-TEST123"] === false);
ok("re-enable: Google's script not loaded a second time", t.ga() === 1);
ok("re-enable: this visit is counted again, no reload", configs() === 2);
ok("re-enable: remembered as yes", t.store.v === "yes");

// HeyCatch is gone (subscription ended 2026-11-16): the notice names only Google Analytics
// and Reddit, and a yes adds only their two scripts.
t = run();
ok("notice: no HeyCatch", !/heycatch/i.test(t.notice.innerHTML));
ok("notice: names Google Analytics and Reddit, and says both stay off",
  /Google Analytics/.test(t.notice.innerHTML) && /Reddit/.test(t.notice.innerHTML) && /Both stay off unless you say yes/.test(t.notice.innerHTML));
t.press("yes");
ok("yes: only Google's and Reddit's scripts load",
  t.head.children.length === 2 && t.ga() === 1 && t.rdt() === 1);

// 10 Reddit pixel: same yes as analytics, mediaflowswift.com only
t = run();
ok("reddit: nothing before an answer", t.rdt() === 0 && !t.win.rdt);
t.press("no");
ok("reddit: nothing after no", t.rdt() === 0 && !t.win.rdt);
t = run(); t.press("yes");
ok("reddit: pixel.js loaded once after yes", t.rdt() === 1);
ok("reddit: init with our id, then PageVisit",
  t.rdtCalls().join(",") === "init:a2_k5t64qq8523y,track:PageVisit");
t = run({ stored: "yes", host: "longroadsoftware.com" });
ok("reddit: never on another host, even with a yes", t.rdt() === 0 && !t.win.rdt);
ok("reddit: other host still gets GA", t.ga() === 1);
t = run({ stored: "yes", privacyPage: true });
const rToggle = () => { const b = t.choice.children.filter(c => c.className === "consent-change"); b[b.length - 1].click(); };
rToggle();
ok("reddit: turning off clears _rdt_uuid on the registrable domain",
  (t.doc._cookies || []).some(c => /^_rdt_uuid=;.*domain=\./.test(c)));
// pixel.js has not arrived yet: a no must leave nothing queued for it to send.
ok("reddit: a no before pixel.js loads leaves nothing to send", t.rdtCalls().length === 0);
rToggle();
ok("reddit: on again sends init again, then PageVisit, no second script",
  t.rdt() === 1 && t.rdtCalls().join(",") === "init:a2_k5t64qq8523y,track:PageVisit");
// pixel.js has arrived: a no sends nothing more, and a yes counts the page without a second init.
t = run({ stored: "yes", privacyPage: true });
const sent = [];
t.win.rdt.sendEvent = (...a) => sent.push(a[0] + ":" + (a[1] || ""));
rToggle();
ok("reddit: after pixel.js loaded, a no sends nothing", sent.length === 0);
rToggle();
ok("reddit: after pixel.js loaded, on again sends PageVisit only", sent.join(",") === "track:PageVisit");

// 11 Reddit Purchase: only from a finished checkout, only with the yes, only amount/currency/transaction id
const PAID = { total: 32.66, currency: "USD", transactionId: "txn_01k9ppwf885xk7azx0xgnp6kp1" };
const purchases = (t) => t.rdtQueue().filter(a => a[0] === "track" && a[1] === "Purchase");
t = run(); t.press("yes"); t.buy(PAID);
let pq = purchases(t);
ok("purchase: yes + finished checkout sends one Purchase", pq.length === 1);
ok("purchase: carries value, currency and the Paddle transaction id as conversionId",
  pq[0] && pq[0][2].value === 32.66 && pq[0][2].currency === "USD" && pq[0][2].conversionId === "txn_01k9ppwf885xk7azx0xgnp6kp1");
ok("purchase: nothing else on it (no email, name, address, no advanced matching)",
  pq[0] && Object.keys(pq[0][2]).sort().join(",") === "conversionId,currency,value");
ok("purchase: init carries no advanced-matching fields",
  JSON.stringify(t.rdtQueue().find(a => a[0] === "init")[2]) === JSON.stringify({ optOut: false, useDecimalCurrencyValues: true }));
t = run({ stored: "yes" }); t.buy(Object.assign({ email: "sam@example.com", name: "Sam", address: { postal_code: "90210" } }, PAID));
pq = purchases(t);
ok("purchase: extra buyer fields handed in are never passed on",
  pq.length === 1 && !/sam@|Sam|90210/.test(JSON.stringify(t.rdtQueue())));
t = run({ stored: "yes" });
t.buy({ total: 0, currency: "USD", transactionId: "txn_01free" });
ok("purchase: a $0 order is not sent", purchases(t).length === 0);
t.buy({ total: "32.66", currency: "USD", transactionId: "txn_01abc" });
t.buy({ total: 32.66, currency: "usd dollars", transactionId: "txn_01abc" });
t.buy({ total: 32.66, currency: "USD", transactionId: null });
t.buy({ total: 32.66, currency: "USD", transactionId: "sam@example.com" });
t.buy(undefined);
ok("purchase: a missing or odd total, currency or transaction id is not sent", purchases(t).length === 0);
t = run(); t.buy(PAID);
ok("purchase: must-ask visitor with no answer: nothing", !t.win.rdt && t.rdt() === 0);
t = run(); t.press("no"); t.buy(PAID);
ok("purchase: after a no: nothing", !t.win.rdt);
t = run({ stored: "no" }); t.buy(PAID);
ok("purchase: return visitor who said no: nothing", !t.win.rdt);
t = run({ ask: "0", nav: { globalPrivacyControl: true } }); t.buy(PAID);
ok("purchase: outside the EU with Global Privacy Control: nothing", !t.win.rdt && t.ga() === 0);
t = run({ ask: "0", nav: { doNotTrack: "1" } }); t.buy(PAID);
ok("purchase: outside the EU with Do Not Track: nothing", !t.win.rdt && t.ga() === 0);
t = run({ ask: "0" }); t.buy(PAID);
ok("purchase: outside the EU with no signal: sent like the other events", purchases(t).length === 1);
t = run({ stored: "yes", host: "longroadsoftware.com" }); t.buy(PAID);
ok("purchase: never from another host", !t.win.rdt);
// turned off after a yes, with pixel.js already here: the purchase is not sent
t = run({ stored: "yes", privacyPage: true });
const psent = [];
t.win.rdt.sendEvent = (...a) => psent.push(a[1]);
t.choice.children.filter(c => c.className === "consent-change").pop().click();
t.buy(PAID);
ok("purchase: after 'Turn it off': nothing sent", psent.length === 0);
// opted out outside the EU (the privacy page switch; the footer button calls the same stop())
t = run({ ask: "0", privacyPage: true });
t.choice.children.filter(c => c.className === "consent-change").pop().click();
const before11 = t.rdtQueue().length; t.buy(PAID);
ok("purchase: opted out outside the EU: nothing queued", t.rdtQueue().length === before11 && purchases(t).length === 0);

// 12 the thank-you and key pages never load analytics.js, the pixel or the checkout script
for (const page of ["thanks.html", "key.html"]) {
  const html = fs.readFileSync(page, "utf8");
  ok(`${page}: no analytics.js, no Reddit pixel, no rdt(), no pricing.js`,
    !/analytics\.js|redditstatic|rdt\(|pricing\.js|mfs:purchase/.test(html));
}

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

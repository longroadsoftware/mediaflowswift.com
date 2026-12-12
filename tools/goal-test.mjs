/* Behaviour checks for the goal events in analytics.js (download_clicked,
   download_page_clicked, checkout_opened), with a small fake browser. No install:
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
function run({ stored = "yes" } = {}) {
  const tag = makeEl("script"); tag.setAttribute("data-ga", "G-TEST123");
  const sent = [], clicks = [], made = [];
  /* analytics.js must not build code from strings (that is how a module import was done). */
  const fakeFunction = function (...a) { made.push(a); return () => Promise.resolve(); };
  const win = {
    localStorage: { getItem: () => stored, setItem() {} },
    location: { hostname: "mediaflowswift.com", pathname: "/download.html", href: "" },
    addEventListener() {}, removeEventListener() {}, setTimeout: (f, ms) => setTimeout(f, ms),
  };
  const doc = {
    currentScript: tag, head: makeEl("head"), body: makeEl("body"), createElement: makeEl,
    querySelector: () => tag, getElementById: () => null, createTextNode: (t) => ({ textContent: t }),
    addEventListener(t, f) { if (t === "click") clicks.push(f); },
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

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

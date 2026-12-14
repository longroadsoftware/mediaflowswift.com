/* Walks the school discount from end to end (LRS-7619) in a small fake browser: the /education/ page asks the
   licence service for a code, checks the code, and sends the visitor to the home page's plans; pricing.js there
   starts on the yearly prices and opens Paddle's checkout with the discount, and the code leaves the address.
   The licence service is faked with the replies its EDUCATION.md describes. The links in from the other pages
   are followed on a served copy of the site (python3 -m http.server, the README's test step). No install:
     node tools/education-test.mjs            (from the repo root) */
import fs from "node:fs";
import { spawn } from "node:child_process";

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
const tick = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setTimeout(r, 0)); };

const page = fs.readFileSync("education/index.html", "utf8");
const scripts = [...page.matchAll(/<script src="\/([^"]+)"/g)].map(m => m[1]).filter(f => f !== "site.js");
const SANDBOX = "https://mediaflow-licence.mediaflow-licence.workers.dev";
const PRODUCTION = "https://mediaflow-licence-production.mediaflow-licence.workers.dev";
const SCHOOL = "robin@uni.ac.uk";
const DIGITS = "482913";
const CODE = "EDUAB12CD34EF56";

/* The licence service: answers as EDUCATION.md says. down: every request fails as a network error. */
function service(fetched, { down = false, closed = false } = {}) {
  return (url, opts = {}) => {
    fetched.push([url, opts]);
    if (down) return Promise.reject(new TypeError("Failed to fetch"));
    const reply = (status, body) => Promise.resolve({ status, json: () => Promise.resolve(body) });
    const body = JSON.parse(opts.body);
    if (closed) return reply(503, { ok: false, error: "not_open", message: "The education discount isn't open yet." });
    if (url.endsWith("/edu/start")) {
      return /\.(edu|ac\.uk)$/.test(body.email) ? reply(200, { ok: true, minutes: 15 })
        : reply(400, { ok: false, error: "not_school", message: "That doesn't look like a school address." });
    }
    if (url.endsWith("/edu/verify")) {
      return body.email === SCHOOL && body.code === DIGITS ? reply(200, { ok: true, code: CODE, expires_at: "2026-12-20T00:00:00Z", years: 1 })
        : reply(400, { ok: false, error: "wrong_code", message: "That code isn't right." });
    }
    return reply(404, { ok: false, error: "not_found" });
  };
}

function load(search, opts) {
  const fetched = [];
  const els = {};
  const el = (id) => (els[id] = els[id] || { id, textContent: "", value: "", hidden: id === "edu-code" || id === "edu-status",
    disabled: false, listeners: {}, addEventListener(t, f) { this.listeners[t] = f; } });
  const loc = { search, pathname: "/education/", hash: "", origin: "https://mediaflowswift.com", href: "" };
  const fetch = service(fetched, opts);
  const winListeners = {};
  const win = { location: loc, fetch, addEventListener(t, f) { winListeners[t] = f; } };
  const src = scripts.map(f => fs.readFileSync(f, "utf8")).join("\n");
  new Function("window", "document", "URL", src)(win, { getElementById: el }, URL);
  const submit = (form) => els[form].listeners.submit({ preventDefault() {} });
  return { loc, fetched, els, submit, winListeners };
}
const sent = (f) => JSON.parse(f[1].body);

ok("page: loads the scripts it needs and no analytics", ["key-lookup.js", "paddle-config.js", "education.js"].every(f => scripts.includes(f))
  && !/analytics\.js|redditstatic|gtag/.test(page));
ok("page: sends no referrer", /<meta name="referrer" content="no-referrer">/.test(page));

let last = null;
for (const [label, search, base] of [["sandbox", "?sandbox=1", SANDBOX], ["live", "", PRODUCTION]]) {
  const p = load(search);
  p.els["edu-email"].value = ` ${SCHOOL} `;
  p.submit("edu-ask");
  await tick();
  ok(`${label}: the address goes to the ${label} licence service in the body, not the address`,
    p.fetched.length === 1 && p.fetched[0][0] === `${base}/edu/start` && p.fetched[0][1].method === "POST"
    && sent(p.fetched[0]).email === SCHOOL && !/@/.test(p.fetched[0][0]));
  ok(`${label}: the code step opens and names the address`, !p.els["edu-code"].hidden && p.els["edu-sent-to"].textContent === SCHOOL);
  p.els["edu-digits"].value = "482 913";
  p.submit("edu-code");
  await tick();
  ok(`${label}: the email and code go to /edu/verify`, p.fetched.length === 2 && p.fetched[1][0] === `${base}/edu/verify`
    && sent(p.fetched[1]).email === SCHOOL && sent(p.fetched[1]).code === DIGITS);
  const to = new URL(p.loc.href || "https://x/");
  ok(`${label}: the right code goes to the yearly plans with the discount`, to.origin === "https://mediaflowswift.com" && to.pathname === "/"
    && to.hash === "#plans" && to.searchParams.get("discount") === CODE && to.searchParams.get("period") === "year"
    && (to.searchParams.get("sandbox") === "1") === (label === "sandbox") && !/@/.test(p.loc.href));
  last = to;
  p.winListeners.pageshow({ persisted: true });
  ok(`${label}: back with the Back button, the code button works again`, !p.els["edu-check"].disabled && p.els["edu-status"].hidden);
}

const notSchool = load("");
notSchool.els["edu-email"].value = "robin@gmail.com";
notSchool.submit("edu-ask");
await tick();
ok("a non-school address: the service's message is shown as given, no code step",
  notSchool.els["edu-status"].textContent === "That doesn't look like a school address." && notSchool.els["edu-code"].hidden);

const typo = load("");
typo.els["edu-email"].value = "robin@uni";
typo.submit("edu-ask");
await tick();
ok("an address without a dot in its domain is refused before any fetch", typo.fetched.length === 0 && !typo.els["edu-status"].hidden);

const wrong = load("");
wrong.els["edu-email"].value = SCHOOL;
wrong.submit("edu-ask");
await tick();
wrong.els["edu-digits"].value = "000000";
wrong.submit("edu-code");
await tick();
ok("a wrong code: the service's message, no redirect, the button works again",
  wrong.els["edu-status"].textContent === "That code isn't right." && !wrong.loc.href && !wrong.els["edu-check"].disabled);
wrong.els["edu-digits"].value = "12ab";
wrong.submit("edu-code");
await tick();
ok("something that isn't 6 digits is refused before any fetch", wrong.fetched.length === 2);

const closed = load("", { closed: true });
closed.els["edu-email"].value = SCHOOL;
closed.submit("edu-ask");
await tick();
ok("switched off (503 not_open): the service's message is shown", closed.els["edu-status"].textContent === "The education discount isn't open yet.");

const down = load("", { down: true });
down.els["edu-email"].value = SCHOOL;
down.submit("edu-ask");
await tick();
ok("the service doesn't answer: says so, and the button works again", /couldn't reach/.test(down.els["edu-status"].textContent) && !down.els["edu-send"].disabled);

/* The landing: the home page's pricing.js with the address the education page sent us to. */
const pricingSrc = ["url-params.js", "key-lookup.js", "paddle-config.js", "pricing.js"].map(f => fs.readFileSync(f, "utf8")).join("\n");
function plans(search, state = null) {
  const log = [];
  const buttons = ["studio", "pro"].map(t => ({ listeners: [], getAttribute: () => t, disabled: true, addEventListener(e, f) { this.listeners.push(f); } }));
  const choices = ["month", "year"].map(pd => ({ listeners: [], attrs: { "data-period": pd }, getAttribute(k) { return this.attrs[k]; },
    setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(e, f) { this.listeners.push(f); } }));
  const loc = { search, pathname: "/", hash: "#plans", origin: "https://mediaflowswift.com" };
  const history = { state, replaceState(st, t, u) { this.state = st; const q = u.indexOf("?"), h = u.indexOf("#");
    loc.search = q < 0 ? "" : u.slice(q, h < 0 ? undefined : h); } };
  const win = { location: loc, history, matchMedia: () => ({ matches: false }), sessionStorage: { getItem: () => null, setItem() {} } };
  const Paddle = { Environment: { set() {} }, Initialize() {}, PricePreview: () => new Promise(() => {}),
    Checkout: { open(o) { log.push(o); } } };
  win.Paddle = Paddle;
  const doc = { getElementById: () => ({ textContent: "", hidden: true }),
    querySelectorAll: (s) => (s === "[data-buy]" ? buttons : s === ".billing-choice" ? choices : []) };
  new Function("window", "document", "Paddle", "setTimeout", "console", pricingSrc)(win, doc, Paddle, () => {}, { error() {}, warn() {} });
  return { loc, history, log, choices, buy: (t) => buttons.find(b => b.getAttribute() === t).listeners.forEach(f => f()) };
}
const cfg = {}; new Function("window", fs.readFileSync("paddle-config.js", "utf8"))(Object.assign(cfg, { location: { search: "" } }));
const live = cfg.MediaFlowPaddle.environment().prices;

const home = plans(last.search);
ok("plans: the discount code leaves the address at once", !/discount|EDU/.test(home.loc.search) && /period=year/.test(home.loc.search));
ok("plans: they start on the yearly prices", home.choices.find(c => c.attrs["data-period"] === "year").attrs["aria-pressed"] === "true");
home.buy("pro");
ok("plans: Studio Pro yearly opens with the school discount", home.log.length === 1 && home.log[0].items[0].priceId === live.pro.year
  && home.log[0].discountCode === CODE);
const reload = plans(home.loc.search, home.history.state);
reload.buy("studio");
ok("plans: after a reload of the same tab, Studio yearly still opens with the discount", reload.log.length === 1
  && reload.log[0].items[0].priceId === live.studio.year && reload.log[0].discountCode === CODE);
const switched = plans(home.loc.search, home.history.state);
switched.choices.find(c => c.attrs["data-period"] === "month").listeners.forEach(f => f());
switched.buy("pro");
ok("plans: switched to monthly, the checkout opens without the yearly-only code", switched.log.length === 1
  && switched.log[0].items[0].priceId === live.pro.month && !("discountCode" in switched.log[0]));
ok("plans: without period=year in the link, monthly stays first", plans("").choices.find(c => c.attrs["data-period"] === "month").attrs["aria-pressed"] === "true");

/* The links in, followed on a served copy of the site: each page comes back 200 and carries the link, and
   the link's target comes back 200 with the form (or the anchor) the link promises. */
const port = 18000 + Math.floor(Math.random() * 2000);
const server = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1"], { stdio: "ignore" });
const site = `http://127.0.0.1:${port}`;
async function get(path) {
  for (let i = 0; i < 50; i++) {
    try { const r = await fetch(site + path); return { status: r.status, text: await r.text() }; }
    catch { await new Promise(r => setTimeout(r, 100)); }
  }
  return { status: 0, text: "" };
}
const isEducation = (html) => ["edu-ask", "edu-email", "edu-code", "edu-digits", "edu-status"].every(id => html.includes(`id="${id}"`));
const isPrivacy = (html) => /<h1/.test(html);
async function follow(name, from, href, check, scope = (html) => html) {
  const src = await get(from);
  const found = src.status === 200 && scope(src.text).includes(`href="${href}"`);
  const [path, anchor] = href.split("#");
  const dest = found ? await get(path) : { status: 0, text: "" };
  ok(name, found && dest.status === 200 && check(dest.text) && (!anchor || dest.text.includes(`id="${anchor}"`)));
  return dest;
}
try {
  const plansSection = (html) => (html.match(/<section id="plans">[\s\S]*?<\/section>/) || [""])[0];
  const edu = await follow("served: home page Plans section → /education/ loads with the form", "/", "/education/", isEducation, plansSection);
  const scriptsServed = await Promise.all(scripts.map(f => get("/" + f)));
  ok("served: every script /education/ loads comes back 200", edu.status === 200 && scriptsServed.every(r => r.status === 200 && r.text.length > 0));
  await follow("served: FAQ → /education/ loads with the form", "/faq.html", "/education/", isEducation);
  await follow("served: privacy page → /education/ loads with the form", "/privacy.html", "/education/", isEducation);
  await follow("served: /education/ → /privacy.html#education-discount loads with that section", "/education/",
    "/privacy.html#education-discount", isPrivacy);
  const map = await get("/sitemap.xml");
  const loc = (map.text.match(/<loc>https:\/\/mediaflowswift\.com(\/education\/)<\/loc>/) || [])[1];
  const fromMap = loc ? await get(loc) : { status: 0, text: "" };
  ok("served: the sitemap lists /education/ and it loads with the form", map.status === 200 && fromMap.status === 200 && isEducation(fromMap.text));
} finally {
  server.kill();
}

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

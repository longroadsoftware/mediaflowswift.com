/* Walks the school discount from end to end (LRS-7619) in a small fake browser: the /education/ page asks the
   licence service for a code, checks the code, and sends the visitor to the home page's plans; pricing.js there
   starts on the yearly prices and opens Paddle's checkout with the discount, and the code leaves the address.
   The licence service is faked with the replies its EDUCATION.md describes. No install:
     node tools/education-test.mjs            (from the repo root) */
import fs from "node:fs";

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
  const win = { location: loc, fetch };
  const src = scripts.map(f => fs.readFileSync(f, "utf8")).join("\n");
  new Function("window", "document", "URL", src)(win, { getElementById: el }, URL);
  const submit = (form) => els[form].listeners.submit({ preventDefault() {} });
  return { loc, fetched, els, submit };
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
ok("plans: without period=year in the link, monthly stays first", plans("").choices.find(c => c.attrs["data-period"] === "month").attrs["aria-pressed"] === "true");

/* The links in: the plans section, the FAQ and the privacy page. */
ok("home page Plans section links to /education/", /<section id="plans">[\s\S]*href="\/education\/"[\s\S]*<\/section>/.test(fs.readFileSync("index.html", "utf8")));
ok("FAQ links to /education/", /href="\/education\/"/.test(fs.readFileSync("faq.html", "utf8")));
ok("privacy page has the education section the page links to", /id="education-discount"/.test(fs.readFileSync("privacy.html", "utf8")));
ok("the sitemap lists /education/", /<loc>https:\/\/mediaflowswift\.com\/education\/<\/loc>/.test(fs.readFileSync("sitemap.xml", "utf8")));

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

/* The Forever choice, from the pages a buyer reads to the checkout that opens. While either live price id is blank,
   the home and compare pages offer no Forever anywhere and monthly and yearly sell as before; with both ids in,
   every Forever line shows and Buy opens the one-time price. No install:
     node tools/forever-path-test.mjs             (from the repo root)
     node tools/forever-path-test.mjs --go-live   (before merging: also fails while a live id is blank, because the
                                                   FAQ, refund page and llms.txt say Forever as soon as they are live) */
import fs from "node:fs";

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
const read = (f) => fs.readFileSync(f, "utf8");
const FILLED = { studio: "pri_test_studio_forever", pro: "pri_test_pro_forever" };
const cfgSrc = read("paddle-config.js");
const liveAt = cfgSrc.indexOf("production: {");

/* paddle-config.js with the live Forever ids blank or filled, whatever they are today. */
function config(ids) {
  let n = 0;
  const live = cfgSrc.slice(liveAt).replace(/forever: "[^"]*"/g, () => `forever: "${[ids.studio, ids.pro][n++]}"`);
  ok("config: two live Forever ids", n === 2);
  return cfgSrc.slice(0, liveAt) + live;
}

/* A page's data-forever elements and structured data, with the page's own scripts run over them. */
async function open(page, ids, search = "") {
  const html = read(page);
  const src = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1].replace(/^\//, ""));
  const marked = [...html.matchAll(/<[a-z]+[^>]*\sdata-forever(\s+hidden)?[^>]*>/g)].map((m) => ({ hidden: !!m[1] }));
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => ({ textContent: m[1] }));
  const node = (attrs) => ({ attrs, listeners: [], hidden: false, disabled: false, textContent: "", getAttribute(k) { return this.attrs[k]; },
    setAttribute(k, v) { this.attrs[k] = v; }, addEventListener(e, f) { this.listeners.push(f); }, click() { this.listeners.forEach((f) => f()); } });
  const choices = [...html.matchAll(/<button[^>]*data-period="(\w+)"[^>]*>/g)]
    .map((m) => Object.assign(node({ "data-period": m[1] }), { hidden: /\shidden/.test(m[0]) }));
  const buys = [...html.matchAll(/data-buy="(\w+)"/g)].map((m) => node({ "data-buy": m[1] }));
  const amounts = [...html.matchAll(/data-price-for="(\w+)"/g)].map((m) => node({ "data-price-for": m[1] }));
  const pers = [node({})], notice = node({}), opened = [], asked = [];
  const doc = { getElementById: () => notice, dispatchEvent() {},
    querySelectorAll: (s) => ({ "[data-forever]": marked, 'script[type="application/ld+json"]': ld, ".billing-choice": choices,
      "[data-buy]": buys, "[data-price-for]": amounts, "[data-per]": pers })[s] || [] };
  const Paddle = { Environment: { set() {} }, Initialize() {}, Checkout: { open: (o) => opened.push(o) },
    PricePreview: ({ items }) => { asked.push(...items.map((i) => i.priceId));
      return Promise.resolve({ data: { details: { lineItems: items.map((i) => ({ price: { id: i.priceId }, formattedTotals: { subtotal: "price of " + i.priceId } })) } } }); } };
  const win = { location: { search, pathname: "/", hash: "", origin: "https://mediaflowswift.com" }, Paddle, matchMedia: () => ({ matches: false }),
    history: { state: null, replaceState() {} }, sessionStorage: { getItem: () => null, setItem() {} } };
  const code = src.filter((f) => fs.existsSync(f)).map((f) => (f === "paddle-config.js" ? config(ids) : read(f)));
  new Function("window", "document", "Paddle", "setTimeout", "console", code.join("\n"))(win, doc, Paddle, () => {}, { error() {}, warn() {} });
  await new Promise((r) => setTimeout(r, 0));
  const offers = ld.map((l) => JSON.parse(l.textContent)).filter((d) => d.offers).flatMap((d) => d.offers);
  return { marked, choices, buys, amounts, pers, opened, asked, offers, forever: choices.find((c) => c.attrs["data-period"] === "forever") };
}

for (const ids of [{ studio: "", pro: "" }, { studio: FILLED.studio, pro: "" }, { studio: "", pro: FILLED.pro }]) {
  const what = `live ids ${ids.studio ? "Studio only" : ids.pro ? "Pro only" : "blank"}`;
  const home = await open("index.html", ids);
  ok(`home, ${what}: no Forever button`, home.forever && home.forever.hidden);
  ok(`home, ${what}: every Forever line hidden`, home.marked.length === 5 && home.marked.every((m) => m.hidden));
  ok(`home, ${what}: no Forever offer for search engines`, home.offers.length === 2 && !/forever/i.test(JSON.stringify(home.offers)));
  ok(`home, ${what}: monthly and yearly prices asked for, nothing else`, home.asked.length === 4 && home.asked.every((id) => /^pri_01/.test(id)));
  home.buys.find((b) => b.attrs["data-buy"] === "studio").click();
  ok(`home, ${what}: Buy opens a monthly checkout`, home.opened.length === 1 && home.opened[0].items[0].priceId === home.asked[0]);
  const compare = await open("compare/index.html", ids);
  ok(`compare, ${what}: the Forever row and line are hidden`, compare.marked.length === 2 && compare.marked.every((m) => m.hidden));
}

const home = await open("index.html", FILLED);
ok("home, on sale: the Forever button and every Forever line show", !home.forever.hidden && home.marked.every((m) => !m.hidden));
ok("home, on sale: search engines read both one-time offers", home.offers.length === 4
  && home.offers.some((o) => o.price === "149.00") && home.offers.some((o) => o.price === "299.00"));
home.forever.click();
ok("home, on sale: Forever says once", home.pers[0].textContent === "once");
for (const tier of ["studio", "pro"]) {
  ok(`home, on sale: ${tier} shows its one-time price`, home.amounts.find((a) => a.attrs["data-price-for"] === tier).textContent === "price of " + FILLED[tier]);
  home.opened.length = 0;
  home.buys.find((b) => b.attrs["data-buy"] === tier).click();
  ok(`home, on sale: Buy ${tier} opens its one-time checkout`, home.opened.length === 1 && home.opened[0].items[0].priceId === FILLED[tier]);
}
ok("compare, on sale: the Forever row shows", (await open("compare/index.html", FILLED)).marked.every((m) => !m.hidden));

/* The app's trial link sells only the trial, which Forever doesn't have (LRS-11574): no Forever button or line, and
   even a click on the hidden choice opens no checkout. */
for (const claim of ["a".repeat(32), "broken"]) {
  const trial = await open("index.html", FILLED, `?claim=${claim}`);
  ok(`trial visit (${claim.slice(0, 6)}): no Forever button and no Forever line`, trial.forever.hidden && trial.marked.length === 5 && trial.marked.every((m) => m.hidden));
  trial.forever.click();
  trial.buys.forEach((b) => b.click());
  ok(`trial visit (${claim.slice(0, 6)}): Forever opens no checkout`, trial.opened.length === 0);
}

const sandbox = await open("index.html", { studio: "", pro: "" }, "?sandbox=1");
ok("sandbox: Forever shows with the test prices", !sandbox.forever.hidden && sandbox.marked.every((m) => !m.hidden));
ok("sandbox: test prices are not offered to search engines", sandbox.offers.length === 2);

/* The words, the same on each page that gives them. */
const faq = read("faq.html"), refunds = read("refunds.html"), llms = read("llms.txt");
const inForce = [["faq.html", faq], ["index.html", read("index.html")], ["compare/index.html", read("compare/index.html")], ["llms.txt", llms]];
for (const [f, s] of inForce) ok(`${f}: both one-time prices`, /\$149|USD 149/.test(s) && /\$299|USD 299/.test(s));
const answer = JSON.parse(faq.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]).mainEntity
  .find((q) => q.name === "What does Forever include?").acceptedAnswer.text;
const shown = faq.match(/<summary>What does Forever include\?<\/summary>\s*<p>([\s\S]*?)<\/p>/)[1].replace(/&rsaquo;/g, "›").replace(/&rsquo;/g, "’");
ok("faq: search engines and people read the same Forever answer", answer === shown);
/* How to upgrade (MediaFlowSwift 1.13): Forever in the app, a monthly or yearly change through support. */
const plain = (h) => h.replace(/<[^>]*>/g, "").replace(/&rsaquo;/g, "›").replace(/&rsquo;/g, "’").replace(/&hellip;/g, "…").replace(/\s+/g, " ").trim();
const UPGRADE = "How do I upgrade or change my plan?";
const upgrade = JSON.parse(faq.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]).mainEntity.find((q) => q.name === UPGRADE).acceptedAnswer.text;
ok("faq: search engines and people read the same upgrade answer", upgrade === plain(faq.split(`<summary>${UPGRADE}</summary>`)[1].split("</details>")[0]));
for (const f of ["faq.html", "index.html", "compare/index.html", "support.html"]) {
  const words = plain(read(f));
  ok(`${f}: Forever is switched to in the app, a monthly or yearly change goes to support`, /To move to Forever,? open Settings › Plan in the app and click Show Today’s Prices/.test(words)
    && /To move between Studio and Studio Pro on a monthly or yearly plan, or between monthly and yearly,.{0,60} (write|writes) to support@mediaflowswift\.com/.test(words));
}
ok("faq and refunds: 30 days, then no refund", /within 30 days of paying\. After that a Forever license is not refunded/.test(shown)
  && /Forever licenses:<\/strong> a full refund within 30 days of the payment, no reason needed\. After 30 days a Forever license is not refunded/.test(refunds));
ok("refunds: the 14 days are for monthly and yearly plans", /Monthly and yearly plans, within 14 days/.test(refunds));

/* No page may say MediaFlowSwift can't be bought once: two comparison pages and a blog post still did after Forever went on sale. */
const pages = fs.readdirSync(".", { recursive: true }).filter((f) => /\.(md|html|txt)$/.test(f) && !/^(_site|node_modules|docs|tools|changes|\.git)\//.test(f));
ok("every page: the site's pages were found", pages.length > 100);
const NOT_ONCE = [/rather pay once than/i, /MediaFlowSwift has no one-time/i, /\bboth are (sold by )?subscription/i, /MediaFlowSwift (is|are) (a )?subscription/i,
  /(MediaFlowSwift|Studio Pro)[^.]{0,80}subscription only/i, /<td>One-time purchase, no subscription<\/td><td>&mdash;<\/td>/];
for (const f of pages) for (const re of NOT_ONCE) ok(`${f}: says MediaFlowSwift is subscription only (${re})`, !re.test(read(f)));
for (const f of ["vs/neofinder/index.md", "vs/lightroom/index.md"]) ok(`${f}: offers Forever, with a link to the plans`, /one-time Forever license \(\[see the plans\]\(\/#plans\)\)/.test(read(f)));

if (process.argv.includes("--go-live")) {
  const ids = [...cfgSrc.slice(liveAt).matchAll(/forever: "([^"]*)"/g)].map((m) => m[1]);
  ok("go-live: both live Forever ids are in, and are not the test ones", ids.length === 2 && ids[0] !== ids[1]
    && ids.every((id) => /^pri_01/.test(id) && !cfgSrc.slice(0, liveAt).includes(id)));
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

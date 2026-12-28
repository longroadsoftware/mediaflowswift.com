// node --test cloudflare/traffic.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { getLink } from "../tools/download-get-link.mjs";
import { mustAsk, sourceOf, mapHost, landingFor, whoIs, isPageLink, tagHref, carryParams, guideParams, deviceOf, launchFor, launchFromRequest, recordLaunch, stats } from "./traffic.js";

const HOME = "50.42.107.18/32,2001:1960:6800:88df::/64";
const ENV = { EXCLUDE_IPS: HOME };
const PHONE = "Mozilla/5.0 (Linux; Android 14; SM-A546B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";
const req = (path, h = {}) => {
  const r = new Request("https://mediaflowswift.com" + path, {
    headers: { "User-Agent": MAC, "Accept-Language": "en-US", "CF-Connecting-IP": "41.0.0.1", ...h },
  });
  return r;
};
const src = (path, referer) => sourceOf(new URL("https://mediaflowswift.com" + path), referer, "mediaflowswift.com");

test("referrer hosts map to sources", () => {
  const cases = {
    "www.youtube.com": "youtube", "m.youtube.com": "youtube", "youtu.be": "youtube",
    "googleads.g.doubleclick.net": "youtube", "www.googleadservices.com": "youtube",
    "www.google.com": "google", "www.google.co.za": "google", "www.bing.com": "bing",
    "duckduckgo.com": "duckduckgo", "l.facebook.com": "facebook", "m.facebook.com": "facebook",
    "fb.me": "facebook", "www.instagram.com": "instagram", "t.co": "x", "x.com": "x",
    "old.reddit.com": "reddit", "www.tiktok.com": "tiktok", "lnkd.in": "linkedin",
    "chatgpt.com": "ai-chatgpt", "www.perplexity.ai": "ai-perplexity", "claude.ai": "ai-claude",
    "gemini.google.com": "ai-gemini", "peerpush.com": "peerpush", "longroadsoftware.com": "longroadsoftware",
    "news.ycombinator.com": "hackernews", "alternativeto.net": "alternativeto",
    "saashub.com": "saashub", "www.uneed.best": "uneed", "sideprojectors.com": "sideprojectors",
    "comingup.io": "comingup",
    "some-blog.example.org": "some-blog.example.org",
  };
  for (const [host, want] of Object.entries(cases)) assert.equal(mapHost(host).source, want, host);
  assert.equal(mapHost("googleads.g.doubleclick.net").medium, "paid");
  for (const host of ["saashub.com", "uneed.best", "sideprojectors.com", "comingup.io"])
    assert.equal(mapHost(host).medium, "referral", host);
});

test("utm beats referrer; junk utm is cleaned", () => {
  assert.deepEqual(src("/?utm_source=YouTube&utm_medium=paid&utm_campaign=promo-no-trash", "https://www.google.com/"),
    { source: "youtube", medium: "paid", campaign: "promo-no-trash" });
  assert.deepEqual(src("/?utm_source=%3Cscript%3Ex%20y&utm_campaign=" + "a".repeat(90)),
    { source: "scriptxy", medium: "", campaign: "a".repeat(40) });
  assert.equal(src("/?utm_source=%3C%3E").source, "unknown");
});

test("Google Ads click ids count as YouTube paid (the promos carry no utm tag)", () => {
  assert.deepEqual(src("/?gclid=abc"), { source: "youtube", medium: "paid", campaign: "" });
  assert.deepEqual(src("/?gad_source=1&gad_campaignid=2346"), { source: "youtube", medium: "paid", campaign: "2346" });
});

test("Reddit Ads clicks count as Reddit paid (no referrer from the Reddit apps, no utm on the ad)", () => {
  const R = (campaign = "reddit-ads") => ({ source: "reddit", medium: "paid", campaign });
  assert.deepEqual(src("/?rdt_cid=1234567890abcdef"), R());
  assert.deepEqual(src("/download.html?rdt_cid=x&utm_campaign=MFS%20Campaign"), R("mfscampaign"));
  for (const m of ["paid", "cpc", "ads", "paid_social", "CPC"])
    assert.deepEqual(src(`/?utm_source=reddit&utm_medium=${m}`), R(), m);
  assert.deepEqual(src("/?utm_source=Reddit&utm_medium=paid&utm_campaign=mfs-sales"), R("mfs-sales"));
  // a click id with no ad referrer still wins over "direct", and over the Reddit forum referrer
  assert.deepEqual(src("/?rdt_cid=x", "https://www.reddit.com/"), R());
  assert.deepEqual(src("/", "https://www.reddit.com/"), { source: "reddit", medium: "forum", campaign: "" });
});

test("explicit utm tags still win over a Reddit click id, as they do over gclid", () => {
  assert.deepEqual(src("/?rdt_cid=x&utm_source=newsletter&utm_medium=email&utm_campaign=dec"),
    { source: "newsletter", medium: "email", campaign: "dec" });
  assert.deepEqual(src("/?utm_source=reddit&utm_medium=social"), { source: "reddit", medium: "social", campaign: "" });
  assert.deepEqual(src("/?gclid=a&rdt_cid=b").source, "youtube"); // same order as before: Google's id first
});

test("the Reddit click id value is never stored or carried", () => {
  const id = "secretclickid123";
  const r = req(`/?rdt_cid=${id}`, { "User-Agent": PHONE });
  Object.defineProperty(r, "cf", { value: { country: "US" } });
  const landing = landingFor(r, ENV, "mediaflowswift.com");
  assert.deepEqual(landing, { who: "human", source: "reddit", medium: "paid", campaign: "reddit-ads", landing: "/", country: "us", device: "mobile" });
  assert.equal(JSON.stringify(landing).includes(id), false);
  const carry = carryParams(new URL(`https://mediaflowswift.com/?rdt_cid=${id}`), landing);
  assert.equal(carry, "src=reddit&med=paid&cmp=reddit-ads");
  assert.equal(tagHref("/download.html", carry), "/download.html?src=reddit&med=paid&cmp=reddit-ads");
  // the next page carries the same source and is not counted again
  assert.equal(landingFor(req("/download.html?src=reddit&med=paid&cmp=reddit-ads"), ENV, "mediaflowswift.com"), null);
});

test("no referrer = direct; our own referrer = not a landing", () => {
  assert.deepEqual(src("/", null), { source: "direct", medium: "", campaign: "" });
  assert.equal(src("/faq.html", "https://mediaflowswift.com/"), null);
  assert.equal(src("/faq.html", "https://www.mediaflowswift.com/x"), null);
  assert.deepEqual(src("/", "not a url"), { source: "direct", medium: "", campaign: "" });
});

test("bots, scripts and the family are kept apart from humans", () => {
  assert.equal(whoIs(req("/"), ENV), "human");
  assert.equal(whoIs(req("/", { "User-Agent": "Googlebot/2.1" }), ENV), "bot");
  assert.equal(whoIs(req("/", { "User-Agent": "curl/8.4" }), ENV), "bot");
  assert.equal(whoIs(req("/", { "User-Agent": "" }), ENV), "bot");
  assert.equal(whoIs(req("/", { "Accept-Language": "" }), ENV), "bot");
  assert.equal(whoIs(req("/", { "CF-Connecting-IP": "50.42.107.18" }), ENV), "us");
  assert.equal(whoIs(req("/", { "CF-Connecting-IP": "2001:1960:6800:88df:6108:3cc:a6cd:a2f" }), ENV), "us");
});

test("a landing records source, path, country and device; internal clicks with src are not counted again", () => {
  const r = req("/vs/offshoot/?utm_source=youtube&utm_medium=video&utm_campaign=oit-abc", { "User-Agent": PHONE });
  Object.defineProperty(r, "cf", { value: { country: "ZA" } });
  assert.deepEqual(landingFor(r, ENV, "mediaflowswift.com"), {
    who: "human", source: "youtube", medium: "video", campaign: "oit-abc", landing: "/vs/offshoot/", country: "za", device: "mobile",
  });
  assert.equal(landingFor(req("/download.html?src=youtube&med=video"), ENV, "mediaflowswift.com"), null);
  assert.equal(landingFor(req("/faq.html", { Referer: "https://mediaflowswift.com/" }), ENV, "mediaflowswift.com"), null);
  assert.equal(landingFor(new Request("https://mediaflowswift.com/", { method: "HEAD" }), ENV, "mediaflowswift.com"), null);
  assert.equal(landingFor(req("/"), ENV, "mediaflowswift.com").country, "xx");
});

test("only page links get the source carried, never assets, other sites or fragments", () => {
  for (const h of ["/", "/faq.html", "/vs/offshoot/", "download.html", "/manual/getting-started/#x", "https://mediaflowswift.com/about/"])
    assert.equal(isPageLink(h), true, h);
  for (const h of ["#plans", "/images/a.jpg", "/site.css", "mailto:x@y.z", "https://github.com/x", "//cdn.x/y", "/downloads/latest.json", ""])
    assert.equal(isPageLink(h), false, h);
  assert.equal(tagHref("/#plans", "src=youtube"), "/?src=youtube#plans");
  assert.equal(tagHref("/x?a=1", "src=youtube"), "/x?a=1&src=youtube");
});

test("carry params come from the landing, or are passed on from the link", () => {
  assert.equal(carryParams(new URL("https://m.com/"), { source: "youtube", medium: "paid", campaign: "" }), "src=youtube&med=paid");
  assert.equal(carryParams(new URL("https://m.com/x?src=reddit&med=forum&cmp=t1"), null), "src=reddit&med=forum&cmp=t1");
  assert.equal(carryParams(new URL("https://m.com/x"), null), "");
  assert.equal(deviceOf(PHONE), "mobile");
  assert.equal(deviceOf(MAC), "desktop");
});

test("the notice is asked in the EU, EEA, UK and Switzerland, and when the country is unknown", () => {
  for (const c of ["DE", "fr", "IE", "GB", "CH", "NO", "IS", "LI", "JE", "GI", "", null, "XX", "T1", "zzz"]) assert.equal(mustAsk(c), true, String(c));
  for (const c of ["US", "CA", "ZA", "AU", "NZ", "MX", "BR", "IN", "JP"]) assert.equal(mustAsk(c), false, c);
});

// download.html builds its /get link in the page; run that script with a tiny fake page.
const downloadPage = readFileSync(new URL("../download.html", import.meta.url), "utf8");
const downloadHref = (search, servedHref) => getLink(downloadPage, search, servedHref);

test("a guide names itself on its download link only when the visitor has no real source", () => {
  const at = (path, params) => guideParams(path, params);
  assert.equal(at("/guides/sd-card-x/", "src=direct"), "src=guide-sd-card-x&med=guide");
  assert.equal(at("/guides/sd-card-x/index.html", ""), "src=guide-sd-card-x&med=guide");
  for (const p of ["src=reddit&med=paid&cmp=reddit-ads", "src=google&med=organic", "src=guide-other&med=guide"])
    assert.equal(at("/guides/sd-card-x/", p), "", p);
  for (const p of ["/guides/", "/", "/faq.html", "/vs/offshoot/"]) assert.equal(at(p, "src=direct"), "", p);
});

test("every guide's tag fits the 60 characters a source may have", () => {
  for (const e of readdirSync(new URL("../guides/", import.meta.url), { withFileTypes: true }).filter((d) => d.isDirectory()))
    assert.equal(new URLSearchParams(guideParams(`/guides/${e.name}/`, "")).get("src"), `guide-${e.name}`);
});

test("download.html passes the carried source to /get, also for a visitor who landed on it", async () => {
  assert.equal(await downloadHref("?src=reddit&med=paid&cmp=reddit-ads", "/?src=reddit&med=paid&cmp=reddit-ads#plans"),
    "/get?src=reddit&med=paid&cmp=reddit-ads");
  // landed straight on download.html from a Reddit ad: the address has only rdt_cid, the Worker tagged the button
  assert.equal(await downloadHref("?rdt_cid=secret", "/?src=reddit&med=paid&cmp=reddit-ads#plans"),
    "/get?src=reddit&med=paid&cmp=reddit-ads");
  assert.equal(await downloadHref("", "/#plans"), "/get");
});

const post = (body, h = {}) => new Request("https://mediaflowswift.com/api/first-launch", {
  method: "POST", body, headers: { "Content-Type": "application/json", "CF-Connecting-IP": "41.0.0.1", ...h },
});

test("a first launch counts the version only; junk becomes other", async () => {
  assert.deepEqual(await launchFromRequest(post('{"v":"1.14.0"}'), ENV), { who: "human", version: "1.14.0", source: "" });
  assert.deepEqual(await launchFromRequest(post('{"v":"1.14.0","src":"install-1234abcd"}'), ENV), { who: "human", version: "1.14.0", source: "" });
  assert.equal((await launchFromRequest(post('{"v":"1.14.0"}', { "CF-Connecting-IP": "50.42.107.18" }), ENV)).who, "us");
  for (const bad of ['{"v":"1.14.0; DROP"}', '{"v":"1"}', '{"v":"1.2.3.4.5"}', '{"v":14}', "not json", "[1]", "", '"x"'])
    assert.equal((await launchFromRequest(post(bad), ENV)).version, "other", bad);
  assert.equal((await launchFromRequest(post('{"v":"1.14.0","pad":"' + "x".repeat(2000) + '"}'), ENV)).version, "other");
  assert.equal(launchFor({ v: "1.14.0", src: { a: 1 } }, "", ENV).source, "");
  // Over 1 KB with no Content-Length (streamed): reading stops at the cap and it counts as "other".
  const big = new TextEncoder().encode('{"v":"1.14.0","pad":"' + "x".repeat(4000) + '"}');
  const stream = new ReadableStream({ start(c) { for (let i = 0; i < big.length; i += 500) c.enqueue(big.slice(i, i + 500)); c.close(); } });
  const chunked = new Request("https://mediaflowswift.com/api/first-launch", { method: "POST", body: stream, duplex: "half" });
  assert.equal(chunked.headers.get("Content-Length"), null);
  assert.equal((await launchFromRequest(chunked, ENV)).version, "other");
  assert.deepEqual(Object.keys(launchFor({ v: "1.14.0", ip: "1.2.3.4", id: "abc" }, "41.0.0.1", ENV)).sort(), ["source", "version", "who"]);
});

function fakeDb(missingLaunches = false) {
  const calls = [];
  return {
    calls,
    prepare(sql) {
      return {
        bind(...args) {
          calls.push({ sql, args });
          const fail = missingLaunches && sql.includes("launches");
          return {
            run: async () => ({}),
            all: async () => { if (fail) throw new Error("no such table: launches"); return { results: [{ sql }] }; },
          };
        },
      };
    },
  };
}

test("a launch adds one to that day's row, and stats carry launches (none before the migration)", async () => {
  const db = fakeDb();
  await recordLaunch(db, "2027-01-25", { who: "human", version: "1.14.0", source: "" });
  assert.match(db.calls[0].sql, /INSERT INTO launches[^]*DO UPDATE SET n = n \+ 1/);
  assert.deepEqual(db.calls[0].args, ["2027-01-25", "human", "1.14.0", ""]);
  assert.equal((await stats(fakeDb(), 7)).launches.length, 1);
  const s = await stats(fakeDb(true), 7);
  assert.deepEqual(s.launches, []);
  assert.equal(s.visits.length, 1);
});

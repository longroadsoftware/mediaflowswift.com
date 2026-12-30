// Who sent us visitors (LON-3645, approved by Mike 2026-11-12).
//
// Google Analytics only counts visitors who press Yes on the notice, and most people never answer it.
// This counts, per day, how many visits ARRIVED from each kind of source (YouTube, a search engine,
// a direct visit, a utm-tagged link...), with no cookie, no storage in the browser and nothing kept
// about the visitor: only daily totals in the D1 database `lrs-traffic`.
//
// Never stored: IP address, full referrer URL or its path, user agent, any id. The IP is only
// compared in memory with the family's home addresses (HOME_IPS), like lrs-downloads does.
//
// Downloads by source: on a counted landing, internal links on the page get `src`/`med`/`cmp`
// added, so the source rides along in the URL as the visitor moves around, and lrs-downloads
// (mediaflowswift.com/get) can count the download against it. A request that already carries
// `src` is the same visitor moving around: it is never counted as a new visit.

export const BOT_UA = /bot|crawl|spider|slurp|preview|facebookexternalhit|curl|wget|python|httpclient|headless|okhttp|go-http|java\/|monitor|uptime|lighthouse|scan|fetch|axios|node|ruby|perl|php|libwww|httpx|aiohttp|scrapy|phantom|selenium|puppeteer|playwright/i;

// Same rules as lrs-downloads (copied: the two Workers deploy separately).
export function chicagoDate(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

function v4ToBig(ip) {
  const p = ip.split(".");
  if (p.length !== 4 || p.some((x) => !/^\d{1,3}$/.test(x) || +x > 255)) return null;
  return p.reduce((a, x) => (a << 8n) | BigInt(+x), 0n);
}

function v6ToBig(ip) {
  if (!ip.includes(":")) return null;
  let [head, tail] = ip.split("::");
  if (ip.split("::").length > 2) return null;
  const h = head ? head.split(":") : [];
  const t = tail !== undefined ? (tail ? tail.split(":") : []) : null;
  let parts;
  if (t === null) parts = h;
  else parts = [...h, ...Array(8 - h.length - t.length).fill("0"), ...t];
  if (parts.length !== 8 || parts.some((x) => !/^[0-9a-f]{1,4}$/i.test(x))) return null;
  return parts.reduce((a, x) => (a << 16n) | BigInt(parseInt(x, 16)), 0n);
}

/** true when ip is inside one of the comma-separated CIDRs (IPv4 or IPv6). */
export function ipExcluded(ip, list) {
  if (!ip || !list) return false;
  for (const raw of list.split(",")) {
    const cidr = raw.trim();
    if (!cidr) continue;
    const [net, lenStr] = cidr.split("/");
    const v6 = net.includes(":");
    const bits = v6 ? 128 : 32;
    const len = lenStr === undefined ? bits : +lenStr;
    const a = v6 ? v6ToBig(ip) : v4ToBig(ip);
    const b = v6 ? v6ToBig(net) : v4ToBig(net);
    if (a === null || b === null || !(len >= 0 && len <= bits)) continue;
    const shift = BigInt(bits - len);
    if (a >> shift === b >> shift) return true;
  }
  return false;
}

const clean = (s, max = 40) => String(s || "").toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, max);

// Referrer host -> source. Host only; the path is never looked at or kept.
const HOSTS = [
  [/(^|\.)(googleads\.g\.doubleclick\.net|doubleclick\.net|googlesyndication\.com|googleadservices\.com)$/, "youtube", "paid"],
  [/(^|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)$/, "youtube", "video"],
  [/(^|\.)google\.[a-z.]+$/, "google", "organic"],
  [/(^|\.)bing\.com$/, "bing", "organic"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo", "organic"],
  [/(^|\.)(search\.)?yahoo\.[a-z.]+$/, "yahoo", "organic"],
  [/(^|\.)ecosia\.org$/, "ecosia", "organic"],
  [/(^|\.)search\.brave\.com$/, "brave", "organic"],
  [/(^|\.)(facebook\.com|fb\.me|fb\.com)$/, "facebook", "social"],
  [/(^|\.)instagram\.com$/, "instagram", "social"],
  [/(^|\.)(t\.co|x\.com|twitter\.com)$/, "x", "social"],
  [/(^|\.)(reddit\.com|redd\.it)$/, "reddit", "forum"],
  [/(^|\.)tiktok\.com$/, "tiktok", "social"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin", "social"],
  [/(^|\.)(chatgpt\.com|chat\.openai\.com)$/, "ai-chatgpt", "ai"],
  [/(^|\.)perplexity\.ai$/, "ai-perplexity", "ai"],
  [/(^|\.)claude\.ai$/, "ai-claude", "ai"],
  [/(^|\.)gemini\.google\.com$/, "ai-gemini", "ai"],
  [/(^|\.)copilot\.microsoft\.com$/, "ai-copilot", "ai"],
  [/(^|\.)news\.ycombinator\.com$/, "hackernews", "forum"],
  [/(^|\.)peerpush\.(com|net)$/, "peerpush", "referral"],
  [/(^|\.)alternativeto\.net$/, "alternativeto", "referral"],
  [/(^|\.)producthunt\.com$/, "producthunt", "referral"],
  [/(^|\.)saashub\.com$/, "saashub", "referral"],
  [/(^|\.)uneed\.best$/, "uneed", "referral"],
  [/(^|\.)sideprojectors\.com$/, "sideprojectors", "referral"],
  [/(^|\.)comingup\.io$/, "comingup", "referral"],
  [/(^|\.)longroadsoftware\.com$/, "longroadsoftware", "referral"],
  [/(^|\.)checkandroll\.app$/, "checkandroll", "referral"],
  [/(^|\.)onislandtime\.life$/, "onislandtime", "referral"],
  [/(^|\.)github\.com$/, "github", "referral"],
];

export function mapHost(host) {
  host = String(host || "").toLowerCase().replace(/^www\./, "");
  if (host.startsWith("gemini.google.")) return { source: "ai-gemini", medium: "ai" };
  for (const [re, source, medium] of HOSTS) if (re.test(host)) return { source, medium };
  return { source: clean(host, 60) || "unknown", medium: "referral" };
}

// utm_medium values an ad tool may use for a paid Reddit click; all are counted as "paid".
const REDDIT_PAID_MEDIUMS = new Set(["paid", "cpc", "ads", "paid_social"]);
const redditPaid = (q) => ({ source: "reddit", medium: "paid", campaign: clean(q.get("utm_campaign")) || "reddit-ads" });

/** Where this landing came from: utm tags first, then an ad click id (Google, Reddit), then the referrer host. */
export function sourceOf(url, referer, ownHost) {
  const q = url.searchParams;
  if (q.get("utm_source")) {
    const source = clean(q.get("utm_source")) || "unknown", medium = clean(q.get("utm_medium"));
    if (source === "reddit" && REDDIT_PAID_MEDIUMS.has(medium)) return redditPaid(q);
    return { source, medium, campaign: clean(q.get("utm_campaign")) };
  }
  // The YouTube promotions carry no utm tag (Mike left them as they are). Google adds a click id.
  if (q.get("gclid") || q.get("gad_source") || q.get("gbraid") || q.get("wbraid") || q.get("gad_campaignid")) {
    return { source: "youtube", medium: "paid", campaign: clean(q.get("gad_campaignid") || q.get("utm_campaign")) };
  }
  // Reddit Ads clicks carry no utm tag and the Reddit apps send no referrer; Reddit adds rdt_cid.
  // Only whether it is there counts: the click id's value is never copied into the count or kept.
  if (q.get("rdt_cid")) return redditPaid(q);
  let host = "";
  try { host = referer ? new URL(referer).hostname : ""; } catch { host = ""; }
  if (!host) return { source: "direct", medium: "", campaign: "" };
  if (host.toLowerCase().replace(/^www\./, "") === ownHost) return null; // our own page: not a landing
  return { ...mapHost(host), campaign: "" };
}

/** "human", "us" (Mike/Sheri at home) or "bot". */
export function whoIs(request, env) {
  const ua = request.headers.get("User-Agent") || "";
  if (!ua || BOT_UA.test(ua)) return "bot";
  // Every real browser sends these; scripts and most scanners don't.
  if (!request.headers.get("Accept-Language")) return "bot";
  if (ipExcluded(request.headers.get("CF-Connecting-IP") || "", env.HOME_IPS || "")) return "us";
  return "human";
}

export const deviceOf = (ua) => (/Mobi|Android|iPhone|iPad|iPod/i.test(ua || "") ? "mobile" : "desktop");

/** What to count for this page request, or null when it is not a new landing. */
export function landingFor(request, env, ownHost) {
  if (request.method !== "GET") return null;
  const url = new URL(request.url);
  if (url.searchParams.get("src")) return null; // same visitor moving around the site
  const src = sourceOf(url, request.headers.get("Referer"), ownHost);
  if (!src) return null;
  const ua = request.headers.get("User-Agent") || "";
  return {
    who: whoIs(request, env),
    ...src,
    landing: url.pathname.slice(0, 80),
    country: clean((request.cf && request.cf.country) || "", 2) || "xx",
    device: deviceOf(ua),
  };
}

export async function recordVisit(db, site, day, v) {
  await db.prepare(
    `INSERT INTO visits (day, site, who, source, medium, campaign, landing, country, device, n)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, 1)
     ON CONFLICT (day, site, who, source, medium, campaign, landing, country, device) DO UPDATE SET n = n + 1`
  ).bind(day, site, v.who, v.source, v.medium, v.campaign, v.landing, v.country, v.device).run();
}

/** What to count when a Download-button download has gone out whole, or null when this isn't one. lrs-downloads
 *  (mediaflowswift.com/get) sends the browser here with via=get, or via=us for Mike's and Sheri's marked browsers
 *  (their cookie is only sent to /get), plus the visit's src/med/cmp. The app's own updates carry no `via`. */
export function finishedFor(request, env, version) {
  const q = new URL(request.url).searchParams, via = q.get("via");
  if (request.method !== "GET" || (via !== "get" && via !== "us")) return null;
  return {
    who: via === "us" ? "us" : whoIs(request, env),
    version,
    source: clean(q.get("src"), 60) || "unknown", medium: clean(q.get("med")), campaign: clean(q.get("cmp")),
    country: clean((request.cf && request.cf.country) || "", 2) || "xx",
    device: deviceOf(request.headers.get("User-Agent")),
  };
}

export async function recordFinished(db, site, day, f) {
  await db.prepare(
    `INSERT INTO downloads_finished (day, site, who, version, source, medium, campaign, country, device, n)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, 1)
     ON CONFLICT (day, site, who, version, source, medium, campaign, country, device) DO UPDATE SET n = n + 1`
  ).bind(day, site, f.who, f.version, f.source, f.medium, f.campaign, f.country, f.device).run();
}

// First-launch count (LRS-7627). Mike's decision is board task LRS-7620 (2026-12-13), which replaces LON-1646's
// "skip the anonymous daily count" for this one count; the app sends it only after the person says yes (house rule).
// MediaFlowSwift sends one POST the first time a new copy opens, with its version number. The day's total goes up
// by one and that is all. Never stored: IP address (only compared in memory with HOME_IPS, like visits), user
// agent, country, any header, any id, or anything else the sender chooses (`source` is always "" for now, so no
// caller-picked value can become a per-install id).
const VERSION = /^\d{1,3}(\.\d{1,3}){1,3}$/;
const LAUNCH_MAX_BYTES = 1024;

/** What to count for a first-launch body (parsed JSON, or null when it wasn't JSON). Junk still counts, as "other". */
export function launchFor(body, ip, env) {
  const b = body && typeof body === "object" && !Array.isArray(body) ? body : {};
  return {
    who: ipExcluded(ip, env.HOME_IPS || "") ? "us" : "human",
    version: typeof b.v === "string" && VERSION.test(b.v) ? b.v : "other",
    source: "",
  };
}

/** The body as text, or null once it passes `max` bytes. Stops reading there, whatever Content-Length claims. */
async function readCapped(request, max) {
  if (+(request.headers.get("Content-Length") || 0) > max) return null;
  if (!request.body) return "";
  const reader = request.body.getReader(), parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) { await reader.cancel().catch(() => {}); return null; }
    parts.push(value);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const p of parts) { all.set(p, at); at += p.byteLength; }
  return new TextDecoder().decode(all);
}

export async function launchFromRequest(request, env) {
  let body = null;
  try { body = JSON.parse(await readCapped(request, LAUNCH_MAX_BYTES)); } catch { body = null; }
  return launchFor(body, request.headers.get("CF-Connecting-IP") || "", env);
}

export async function recordLaunch(db, day, l) {
  await db.prepare(
    `INSERT INTO launches (day, who, version, source, n) VALUES (?1, ?2, ?3, ?4, 1)
     ON CONFLICT (day, who, version, source) DO UPDATE SET n = n + 1`
  ).bind(day, l.who, l.version, l.source).run();
}

/** Internal page link (not an asset, not another site, not a #fragment)? */
export function isPageLink(href) {
  if (!href || href.startsWith("#")) return false;
  let path = href;
  const own = href.match(/^https:\/\/mediaflowswift\.com(\/[^]*)?$/i);
  if (own) path = own[1] || "/";
  else if (href.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(href)) return false;
  path = path.split(/[?#]/)[0];
  const last = path.split("/").pop();
  return !last.includes(".") || last.endsWith(".html");
}

export function tagHref(href, params) {
  const [beforeHash, hash] = href.split("#", 2);
  const sep = beforeHash.includes("?") ? "&" : "?";
  return `${beforeHash}${sep}${params}${hash !== undefined ? "#" + hash : ""}`;
}

/** src/med/cmp to carry on internal links: from this landing, or from the link that brought them here. */
export function carryParams(url, landing) {
  const q = url.searchParams;
  const src = landing ? landing.source : clean(q.get("src"), 60);
  if (!src) return "";
  const med = landing ? landing.medium : clean(q.get("med"));
  const cmp = landing ? landing.campaign : clean(q.get("cmp"));
  const p = new URLSearchParams({ src });
  if (med) p.set("med", med);
  if (cmp) p.set("cmp", cmp);
  return p.toString();
}

/** On a guide, what its links to the download page carry when nothing better is known (LRS-9690): the guide itself,
    so a download can be counted against it. A visitor with a real source (an ad, a search engine, YouTube...) keeps
    that source: "" here. `params` is what carryParams gave. */
export function guideParams(path, params) {
  const guide = path.match(/^\/guides\/([a-z0-9-]+)\/(index\.html)?$/);
  const src = new URLSearchParams(params).get("src");
  if (!guide || (src && src !== "direct")) return "";
  return new URLSearchParams({ src: clean(`guide-${guide[1]}`, 60), med: "guide" }).toString();
}

const isDownloadPage = (href) => new URL(href, "https://mediaflowswift.com/").pathname === "/download.html";

/** Adds `params` to every internal page link; links to the download page get `downloadParams` instead, if given. */
export function rewriteLinks(resp, params, downloadParams = "") {
  if (!params && !downloadParams) return resp;
  return new HTMLRewriter()
    .on("a[href]", {
      element(el) {
        const href = el.getAttribute("href");
        if (!isPageLink(href)) return;
        const add = (downloadParams && isDownloadPage(href)) ? downloadParams : params;
        if (add) el.setAttribute("href", tagHref(href, add));
      },
    })
    .transform(resp);
}

export async function stats(db, days) {
  const n = Math.min(Math.max(parseInt(days, 10) || 7, 1), 400);
  const since = new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
  const v = await db.prepare(`SELECT day, site, who, source, medium, campaign, landing, country, device, n FROM visits WHERE day >= ?1 ORDER BY day, n DESC`).bind(since).all();
  // Downloads: the old table (no browser/os, "" here) plus downloads_v2 once Hermes has run its migration (LRS-8983).
  const cols = "day, site, who, source, medium, campaign, country, device";
  const d = await db.prepare(
    `SELECT ${cols}, browser, os, n FROM downloads_v2 WHERE day >= ?1
     UNION ALL SELECT ${cols}, '' AS browser, '' AS os, n FROM downloads WHERE day >= ?1 ORDER BY day, n DESC`
  ).bind(since).all()
    // UNION ALL, not GROUP BY: lrs-downloads writes only one of the two tables at a time, so no row is counted twice.
    // Only a missing downloads_v2 falls back; any other error is real and is passed on.
    .catch((e) => {
      if (!/no such table: downloads_v2/.test(String(e && e.message))) throw e;
      return db.prepare(`SELECT ${cols}, '' AS browser, '' AS os, n FROM downloads WHERE day >= ?1 ORDER BY day, n DESC`).bind(since).all();
    });
  // Until Hermes runs the launches migration on lrs-traffic, the table is missing: report none rather than fail.
  const l = await db.prepare(`SELECT day, who, version, source, n FROM launches WHERE day >= ?1 ORDER BY day, n DESC`).bind(since).all()
    .catch(() => ({ results: [] }));
  // The same for downloads that were sent whole.
  const f = await db.prepare(`SELECT day, site, who, version, source, medium, campaign, country, device, n FROM downloads_finished WHERE day >= ?1 ORDER BY day, n DESC`).bind(since).all()
    .catch(() => ({ results: [] }));
  return { since, visits: v.results, downloads: d.results, finished: f.results, launches: l.results };
}

// Where the law asks for a yes before analytics cookies (Mike, 2026-11-13): the EU, the rest of the
// EEA, the UK (with its crown dependencies and Gibraltar) and Switzerland. An unknown country
// (no cf data, Tor "T1", "XX") is asked too: when in doubt, ask.
const ASK = new Set(("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE " +
  "IS LI NO GB GG JE IM GI CH").split(" "));
export function mustAsk(country) {
  const c = String(country || "").toUpperCase();
  return !/^[A-Z]{2}$/.test(c) || c === "XX" || c === "T1" || ASK.has(c);
}

// mediaflowswift.com on Cloudflare (moved from GitHub Pages, 2026-11-11).
// Static files come from Jekyll's _site. Exact file paths are served by Cloudflare directly;
// this script only runs for paths that are not a file, and copies GitHub Pages' rules so that
// every existing address keeps working exactly as before:
//   /pricing, /downloads, /faq/ etc. -> 301 to the real page, query kept (ALIAS below, LRS-8338)
//   /folder/      -> folder/index.html
//   /page         -> page.html (200), or 301 to /page/ when page/index.html exists
//   /a .. /z, /0 .. /9  -> 302 to /?utm_source=heycatch&utm_campaign=<x> (old campaign short links,
//                          still in printed and social posts; "heycatch" is only their source tag,
//                          the site no longer uses HeyCatch and nothing is sent to it)
//   anything else -> 404.html with status 404
// It also runs first for files (run_worker_first), so it can count where each visit came from
// (cloudflare/traffic.js, D1 `lrs-traffic`, daily totals only; LON-3645) and serve those totals at
// /api/traffic-stats to the KPI report. Counting never slows or breaks a page: it runs after the
// response (waitUntil) and every error is caught. /api/first-launch adds one to the day's count of new app copies.
// /api/ask is the "Ask a question" helper (cloudflare/ask.js).
import { handleAsk } from "./ask.js";
import { askInFooter } from "./ask-footer.js";
import { landingFor, recordVisit, chicagoDate, carryParams, guideParams, rewriteLinks, whoIs, stats, mustAsk, launchFromRequest, recordLaunch } from "./traffic.js";

const SITE = "mediaflowswift.com";

const SECURITY = {
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
};

// Guessable 404 addresses from old links, typos and address-bar guesses (LRS-8338): 301 to the real
// page, keeping the query string so src/utm tags on shared links still reach it. Exact paths only,
// so /downloads/latest.json, /downloads/CHANGELOG.md and the zip below keep working exactly as now.
const ALIAS = {
  "/pricing": "/#plans", "/pricing/": "/#plans", "/prices": "/#plans", "/plans": "/#plans",
  "/downloads": "/download.html", "/downloads/": "/download.html", "/download": "/download.html", "/download/": "/download.html",
};
// Only 301 these once the target page is actually there, so a future rename can't create a redirect loop.
const ALIAS_IF_EXISTS = { "/faq/": "/faq.html", "/privacy/": "/privacy.html", "/terms/": "/terms.html", "/support/": "/support.html" };

async function asset(env, url, path) {
  const r = await env.ASSETS.fetch(new Request(new URL(path, url.origin)));
  return r.status === 200 ? r : null;
}

/** The alias's destination path for an exact guessable address, or null. */
async function aliasFor(env, url, path) {
  if (ALIAS[path]) return ALIAS[path];
  const to = ALIAS_IF_EXISTS[path];
  return to && (await asset(env, url, to)) ? to : null;
}

function withHeaders(resp, status) {
  const r = new Response(resp.body, { status: status || resp.status, headers: resp.headers });
  for (const [k, v] of Object.entries(SECURITY)) r.headers.set(k, v);
  return r;
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

/** Tell analytics.js whether this visitor must be asked first (EU, EEA, UK, Switzerland, or unknown). */
function markRegion(resp, request) {
  const ask = mustAsk(request.cf && request.cf.country) ? "1" : "0";
  return new HTMLRewriter().on("script[data-ga]", { element(el) { el.setAttribute("data-ask", ask); } }).transform(resp);
}

/** A page went out: count the landing (if it is one) and carry its source on internal links. */
function page(resp, request, env, ctx, status) {
  const out = askInFooter(markRegion(withHeaders(resp, status), request), new URL(request.url).pathname);
  if ((status || resp.status) !== 200 || request.method !== "GET") return out;
  let landing = null;
  try {
    const url = new URL(request.url);
    landing = landingFor(request, env, SITE);
    if (landing && env.TRAFFIC) {
      ctx.waitUntil(recordVisit(env.TRAFFIC, SITE, chicagoDate(), landing).catch((e) => console.error("visit count failed", String(e))));
    }
    // Bots and our own visits keep the plain links (search engines must never see ?src= links).
    if (landing && landing.who !== "human") return out;
    const params = carryParams(url, landing);
    const guide = whoIs(request, env) === "human" ? guideParams(url.pathname, params) : "";
    return rewriteLinks(out, params, guide);
  } catch (e) {
    console.error("traffic failed", String(e));
    return out;
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = decodeURIComponent(url.pathname);

    if (path === "/api/traffic-stats") {
      const auth = request.headers.get("Authorization") || "";
      if (!env.TRAFFIC_STATS_KEY || !safeEqual(auth, `Bearer ${env.TRAFFIC_STATS_KEY}`)) return new Response("no", { status: 401 });
      return new Response(JSON.stringify(await stats(env.TRAFFIC, url.searchParams.get("days"))), {
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
      });
    }

    // First launch of a new copy of the app (LRS-7627; Mike's decisions LRS-7620 and LRS-7639; from 1.14 the app
    // sends it once without asking, listed in Settings > Privacy). Always 204, even for junk, so the app has nothing
    // to learn or retry. Only the day's total is kept; nothing about who sent it.
    if (path === "/api/first-launch") {
      if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
      try {
        const l = await launchFromRequest(request, env);
        if (env.TRAFFIC) ctx.waitUntil(recordLaunch(env.TRAFFIC, chicagoDate(), l).catch((e) => console.error("launch count failed", String(e))));
      } catch (e) {
        console.error("launch count failed", String(e));
      }
      return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
    }

    // The "Ask a question" helper (LRS-7798): answers from our own pages through Workers AI (Free plan), see ask.js.
    if (path === "/api/ask") return handleAsk(request, env);

    // The app zip (over the 25 MiB asset limit) comes from the GitHub Release of the same version. Fetched here and
    // streamed back, never redirected: the app's updater refuses redirects. Same bytes as latest.json's sha256.
    const zip = path.match(/^\/downloads\/(MediaFlowswift-(\d+(?:\.\d+)+)\.zip)$/);
    if (zip && (request.method === "GET" || request.method === "HEAD")) {
      // #130: versions before 1.12.2 can be unlocked with a hand-made licence (VideoProductionManager#1958), so they are
      // no longer offered. Checked here, before the edge-cached GitHub fetch, so a cached old zip can't still be served.
      const v = zip[2].split(".").map(Number), min = [1, 12, 2];
      let older = false;
      for (let i = 0; i < Math.max(v.length, min.length); i++) {
        const a = v[i] || 0, b = min[i] || 0;
        if (a !== b) { older = a < b; break; }
      }
      if (older) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
      const src = `https://github.com/longroadsoftware/mediaflowswift.com/releases/download/v${zip[2]}/${zip[1]}`;
      const r = await fetch(src, { method: request.method, redirect: "follow", cf: { cacheEverything: true, cacheTtl: 86400 } });
      if (r.status !== 200) return new Response("Not found", { status: 404 });
      const h = new Headers();
      h.set("Content-Type", "application/zip");
      const len = r.headers.get("Content-Length");
      if (len) h.set("Content-Length", len);
      h.set("Cache-Control", "public, max-age=3600");
      h.set("X-Robots-Tag", "noindex");
      return new Response(request.method === "HEAD" ? null : r.body, { status: 200, headers: h });
    }

    // The Windows installer (LRS-8707), the same way: tools/publish-windows-release.sh puts it on the GitHub Release
    // windows-v<version> and never in git. Same bytes as latest-windows.json's sha256, which the download page shows.
    const msi = path.match(/^\/downloads\/windows\/(MediaFlowSwift-(\d+(?:\.\d+)+)\.msi)$/);
    if (msi && (request.method === "GET" || request.method === "HEAD")) {
      const src = `https://github.com/longroadsoftware/mediaflowswift.com/releases/download/windows-v${msi[2]}/${msi[1]}`;
      const r = await fetch(src, { method: request.method, redirect: "follow", cf: { cacheEverything: true, cacheTtl: 86400 } });
      if (r.status !== 200) return new Response("Not found", { status: 404 });
      const h = new Headers();
      h.set("Content-Type", "application/x-msi");
      const len = r.headers.get("Content-Length");
      if (len) h.set("Content-Length", len);
      h.set("Cache-Control", "public, max-age=3600");
      h.set("X-Robots-Tag", "noindex");
      return new Response(request.method === "HEAD" ? null : r.body, { status: 200, headers: h });
    }

    // 301 a guessable address to the real page, before the file/asset lookup below (see ALIAS above).
    const alias = await aliasFor(env, url, path);
    if (alias) {
      const hash = alias.indexOf("#");
      const base = hash < 0 ? alias : alias.slice(0, hash);
      return Response.redirect(`${url.origin}${base}${url.search}${hash < 0 ? "" : alias.slice(hash)}`, 301);
    }

    // Files (run_worker_first sends them here too): serve as-is; HTML pages also get counted.
    if (!path.endsWith("/")) {
      const file = await env.ASSETS.fetch(request);
      if (file.status === 200 || file.status === 304) {
        const type = file.headers.get("Content-Type") || "";
        if (type.startsWith("text/html") && file.status === 200) return page(file, request, env, ctx);
        // _headers isn't applied to files the Worker hands back, so set the same headers here.
        const out = withHeaders(file);
        if (path.startsWith("/images/")) out.headers.set("Cache-Control", "public, max-age=604800");
        return out;
      }
    }

    const short = path.match(/^\/([a-z0-9])\/?$/);
    if (short) {
      return Response.redirect(`${url.origin}/?utm_source=heycatch&utm_campaign=${short[1]}`, 302);
    }

    if (path.endsWith("/")) {
      const r = await asset(env, url, path + "index.html");
      if (r) return page(r, request, env, ctx);
    } else {
      const pg = await asset(env, url, path + ".html");
      if (pg) return page(pg, request, env, ctx);
      if (await asset(env, url, path + "/index.html")) {
        return Response.redirect(`${url.origin}${url.pathname}/${url.search}`, 301);
      }
    }

    const nf = await asset(env, url, "/404.html");
    if (nf) return askInFooter(markRegion(withHeaders(nf, 404), request), "/404.html");
    return new Response("Not found", { status: 404 });
  },
};

/* Following a page's links the way a browser does, through the site Worker (tools/site-worker.mjs), for the tests
   that walk a customer's path (guide-path-test.mjs, page-path-test.mjs). */
import fs from "node:fs";
import { SITE } from "./site-worker.mjs";

/** Every <a href> on a page: { href, text } with the text as a person reads it. */
export const linksOf = (html) => [...html.matchAll(/<a\s[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)]
  .map((m) => ({ href: m[1].replace(/&amp;/g, "&"), text: plainText(m[2]) }));
export const pathOf = (href) => new URL(href, SITE).pathname;
export const internal = (href) => href && !/^(mailto|tel|javascript|data):/.test(href) && new URL(href, SITE).origin === SITE;

/** HTML as a person reads it: no tags, entities decoded, curly quotes straight (kramdown curls them), spaces collapsed. */
export function plainText(html) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"' };
  return html.replace(/<[^>]+>/g, "")
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10)))
    .replace(/&(\w+);/g, (m, n) => named[n] ?? m)
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
}

/** land(href) for this Worker: follows redirects like a browser. Returns { status, url, html, hops }, cached by address.
    `extra` headers (such as Referer) go with every request. */
export function lander(mf, agent, extra = {}) {
  // A person, so the Worker tags links with ?src= as it does live: whoIs() in cloudflare/traffic.js takes a visitor
  // with no Accept-Language for a bot. (Node's fetch would send "*" by itself; said here so no test leans on that.)
  const headers = { "User-Agent": `Mozilla/5.0 ${agent}`, "Accept-Language": "en-US", ...extra };
  const cache = new Map();
  return async function land(href) {
    const start = new URL(href, SITE);
    start.hash = "";
    if (cache.has(start.href)) return cache.get(start.href);
    let url = start, r, hops = 0;
    for (;;) {
      r = await mf.dispatchFetch(url.href, { redirect: "manual", headers });
      if (![301, 302, 303, 307, 308].includes(r.status) || hops === 5) break;
      url = new URL(r.headers.get("Location"), url);
      hops++;
    }
    const isHtml = (r.headers.get("Content-Type") || "").startsWith("text/html");
    const out = { status: r.status, url, hops, html: isHtml ? await r.text() : (await r.arrayBuffer(), "") };
    cache.set(start.href, out);
    return out;
  };
}

/** The first <h1> on a page, as a person reads it ("" if none). */
export const h1Of = (html) => plainText((html.match(/<h1[\s>][^]*?<\/h1>/) || [""])[0]);

/** Follows every link on the page at `where` (but /get, see guide-path-test.mjs) to its final answer: a 200, and the
    heading a #link names. Links are read from the page's own address, as a browser does (#faq stays on the page).
    Reports through ok(name, cond, more); calls seen(link, landing) for each. Returns the links, each
    { href, text, url } with url the address it was read as. */
export async function followLinks(where, html, land, ok, seen = () => {}) {
  const from = new URL(where, SITE);
  const links = linksOf(html).filter((l) => internal(l.href)).map((l) => ({ ...l, url: new URL(l.href, from).href }))
    .filter((l) => pathOf(l.url) !== "/get");
  for (const link of links) {
    const to = await land(link.url);
    ok(`${where} -> ${link.href}: 200`, to.status === 200, `${to.status} at ${to.url.pathname}`);
    const id = decodeURIComponent(new URL(link.url).hash.slice(1));
    if (id && to.html) ok(`${where} -> ${link.href}: lands on #${id}`, to.html.includes(`id="${id}"`));
    seen(link, to);
  }
  return links;
}

/** Follows each of the page's links to the download page (as followLinks returned them) the way a customer goes on
    to download: the download page with its button, then the manifest that button reads and the app zip it names
    (LRS-9333, review of #222; first in guide-path-test.mjs, LRS-8620). Returns how many download links there were. */
export async function followDownloads(where, links, land, ok) {
  const downloads = links.filter((l) => pathOf(l.url) === "/download.html");
  for (const { href, url } of downloads) {
    const page = await land(url);
    ok(`${where} -> ${href}: the download page with its button`, page.status === 200 && page.url.pathname === "/download.html"
      && /<a [^>]*id="get"/.test(page.html), `${page.status} ${page.url.pathname}`);
  }
  if (downloads.length) {
    const { version } = JSON.parse(fs.readFileSync("downloads/latest.json", "utf8"));
    const manifest = await land("/downloads/latest.json");
    const zip = await land(`/downloads/MediaFlowswift-${version}.zip`);
    ok(`${where}: download manifest and app ${version} zip answer 200`, manifest.status === 200 && zip.status === 200,
      `${manifest.status} ${zip.status}`);
  }
  return downloads.length;
}

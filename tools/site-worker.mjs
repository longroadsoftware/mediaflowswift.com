/* The site Worker (cloudflare/worker.js) in Cloudflare's own runtime (workerd, through Miniflare), serving this
   repo's pages, for the tests that walk a customer's path through it (worker-pages-test.mjs, guide-path-test.mjs,
   page-path-test.mjs).
   Pages come from _site when Jekyll has built it, otherwise from the repo root.

   Without _site, startSiteWorker({ markdown: true }) also answers each Jekyll page (Markdown or HTML with front
   matter) with a stand-in: its layout around its body, Markdown links made into <a href>, headings given the
   ids kramdown gives them (as tools/check-links.py reads them), **bold** made into <strong> as kramdown does, and
   each run of "1. " lines (blank lines between them or not) made into an <ol> of <li>. The layout is rendered by a
   real Liquid engine (liquidjs) with the page's front matter, site.data from _data and Jekyll's filters, so what a
   layout adds (such as the Other camera guides list in _layouts/guide.html) is on the page; Liquid inside the page's
   own text is dropped, and site.pages is empty. Enough to follow links and land on headings; not the real look of the page.

   Needs Miniflare, liquidjs and yaml (free, from npm); see loadPackage below. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

export const SITE = "https://mediaflowswift.com";
export const ROOT = fs.existsSync("_site/index.html") ? "_site" : ".";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };

// The npm packages these tests use (all free). Found in this order: an installed package, or a one-time
// `npm install` into the system temp folder (Miniflare can also come from MINIFLARE=/path/to/node_modules/miniflare).
const PACKAGES = { miniflare: "miniflare@4", liquidjs: "liquidjs@10", yaml: "yaml@2" };
async function loadPackage(name) {
  if (name === "miniflare" && process.env.MINIFLARE) return import(pathToFileURL(path.join(process.env.MINIFLARE, "dist/src/index.js")).href);
  try { return await import(name); } catch { /* not installed here */ }
  const dir = path.join(os.tmpdir(), "lrs-miniflare");
  const missing = Object.keys(PACKAGES).filter((n) => !fs.existsSync(path.join(dir, "node_modules", n, "package.json")));
  if (missing.length) {
    console.log(`Installing ${missing.join(", ")} into ${dir} (once)...`);
    execFileSync("npm", ["install", "--prefix", dir, "--no-audit", "--no-fund", ...missing.map((n) => PACKAGES[n])], { stdio: "inherit" });
  }
  const mod = await import(pathToFileURL(createRequire(path.join(dir, "package.json")).resolve(name)).href);
  return { ...mod.default, ...mod };
}

/** Liquid (liquidjs) set up like Jekyll's for the layouts: dates in UTC as GitHub Pages builds them, and Jekyll's own
    filters (jsonify, number_of_words; markdownify passes text through). Also the site's _data files, parsed. */
export async function jekyllLiquid() {
  const [{ Liquid }, YAML] = await Promise.all([loadPackage("liquidjs"), loadPackage("yaml")]);
  const engine = new Liquid({ timezoneOffset: 0 });
  engine.registerFilter("jsonify", (v) => JSON.stringify(v ?? null));
  engine.registerFilter("number_of_words", (v) => String(v ?? "").split(/\s+/).filter(Boolean).length);
  engine.registerFilter("markdownify", (v) => v);
  const data = Object.fromEntries(fs.readdirSync("_data").filter((f) => /\.(ya?ml|json)$/.test(f))
    .map((f) => [f.replace(/\.\w+$/, ""), YAML.parse(fs.readFileSync(path.join("_data", f), "utf8"))]));
  return { engine, yaml: YAML, data };
}

/** The id kramdown gives a heading (same rule as kramdown_ids in tools/check-links.py). */
export function kramdownId(text) {
  return text.replace(/[ \t]+#+$/, "").toLowerCase().replace(/[^\p{L}\p{M}\p{Nd}\p{Pc}\- \t]/gu, "").replace(/[ \t]/g, "-");
}

const LIQUID = /{%[\s\S]*?%}|{{[\s\S]*?}}/g;
const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** File Jekyll would write (/guides/index.html) -> { file, fields, front, h1, html } for every Jekyll page in the repo:
    its source file, front matter (fields: its one-line keys; front: all of it parsed, only with `liquid`), the text
    of its own "# " heading (null if the layout makes the H1), and its stand-in HTML (see the note at the top).
    Without `liquid` (from jekyllLiquid()) the stand-in HTML is rougher: {{ page.x }} is filled in from the front
    matter and other Liquid is dropped. */
export function jekyllPages(liquid = null) {
  const pages = new Map();
  const skip = new Set(["node_modules", "tools", "cloudflare", "docs"]);
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.name.startsWith(".") || e.name.startsWith("_") || skip.has(e.name)) continue;
      const rel = path.join(dir, e.name);
      if (e.isDirectory()) { walk(rel); continue; }
      if (!/\.(md|html)$/.test(e.name) || rel === "README.md") continue;
      const text = fs.readFileSync(rel, "utf8");
      if (!text.startsWith("---\n")) continue;
      const end = text.indexOf("\n---\n", 4);
      const fields = Object.fromEntries(text.slice(4, end).split("\n").map((l) => l.match(/^(\w+):\s*"?(.*?)"?\s*$/)).filter(Boolean).map((m) => [m[1], m[2]]));
      const url = fields.permalink || "/" + rel.replace(/\\/g, "/").replace(/(^|\/)index\.(md|html)$/, "$1").replace(/\.md$/, ".html");
      const seen = {};
      let h1 = null;
      const body = text.slice(end + 5).split("\n").map((line) => {
        const h = line.match(/^(#{1,6})[ \t]+(.*?)[ \t]*$/);
        if (!h) return line;
        if (h[1] === "#" && h1 === null) h1 = h[2];
        const base = kramdownId(h[2]), n = seen[base] = (seen[base] ?? -1) + 1;
        return `<h${h[1].length} id="${n ? `${base}-${n}` : base}">${h[2]}</h${h[1].length}>`;
      }).join("\n").replace(/\[([^\]]*)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*(\S(?:.*?\S)?)\*\*/g, "<strong>$1</strong>")
        .replace(/(?:^\d+\. .*\n?(?:\n(?=\d+\. ))?)+/gm, (list) => {  // blank lines between items: still one list,
          const loose = /\n\n/.test(list.trim());                         // each item a <p>, as kramdown does
          return `<ol>\n${list.trim().split("\n").filter(Boolean).map((l) => l.replace(/^\d+\. /, ""))
            .map((l) => `<li>${loose ? `<p>${l}</p>` : l}</li>`).join("\n")}\n</ol>\n`;
        });
      const layoutFile = path.join("_layouts", (fields.layout || "") + ".html");
      const layout = fields.layout && fs.existsSync(layoutFile) ? fs.readFileSync(layoutFile, "utf8") : "{{ content }}";
      const front = liquid ? liquid.yaml.parse(text.slice(4, end)) : null;
      const html = liquid
        ? liquid.engine.parseAndRenderSync(layout, { content: body.replace(LIQUID, ""), site: { url: SITE, data: liquid.data, pages: [] },
          page: { ...front, url } })
        : layout.replace("{{ content }}", () => body).replace(/{{ site\.url }}{{ page\.url }}/g, SITE + url)
          .replace(/{{\s*page\.(\w+)(?:\s*\|\s*escape)?\s*}}/g, (_, k) => escapeHtml(fields[k] ?? "")).replace(LIQUID, "");
      pages.set(url.endsWith("/") ? url + "index.html" : url, { file: rel, fields, front, h1, html });
    }
  };
  walk(".");
  return pages;
}

/** Starts the Worker. Returns { mf, zipFetches }; call mf.dispose() when done. `traffic` gives it an empty counting
    database made from cloudflare/traffic-schema.sql. */
export async function startSiteWorker({ markdown = false, traffic = false } = {}) {
  const standIns = markdown && ROOT === "." ? jekyllPages(await jekyllLiquid()) : new Map();
  /** Stand-in for the static-assets binding: the site's files, 404 for anything else (as Cloudflare does). */
  const assets = (request) => {
    const urlPath = decodeURIComponent(new URL(request.url).pathname);
    if (standIns.has(urlPath)) return new Response(standIns.get(urlPath).html, { headers: { "Content-Type": TYPES[".html"] } });
    const file = path.resolve(ROOT, urlPath.replace(/^\/+/, ""));
    if (!file.startsWith(path.resolve(ROOT)) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return new Response("", { status: 404 });
    return new Response(fs.readFileSync(file), { headers: { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" } });
  };
  // The Worker imports the search index, which Wrangler builds before each deploy.
  execFileSync("python3", ["tools/build-ask-index.py"], { stdio: "pipe" });
  const { Miniflare } = await loadPackage("miniflare");
  const zipFetches = [];
  const mf = new Miniflare({
    modules: true,
    scriptPath: "cloudflare/worker.js",
    modulesRoot: ".",
    modulesRules: [{ type: "ESModule", include: ["**/*.js"] }],
    // The newest date the last Miniflare 4 runtime supports; wrangler.jsonc has 2026-11-01. HTMLRewriter is the same.
    compatibilityDate: "2026-08-01",
    serviceBindings: { ASSETS: assets },
    ...(traffic ? { d1Databases: ["TRAFFIC"] } : {}),
    bindings: { TURNSTILE_SITE_KEY: "", HOME_IPS: "" },
    // The Worker streams the app zip from the GitHub Release; answer that here so the tests run offline.
    outboundService: (request) => {
      zipFetches.push(request.url);
      return new Response("zip", { status: 200, headers: { "Content-Length": "3" } });
    },
  });
  if (traffic) {
    const db = await mf.getD1Database("TRAFFIC");
    const sql = fs.readFileSync("cloudflare/traffic-schema.sql", "utf8").replace(/--.*$/gm, "");
    for (const one of sql.split(";").map((x) => x.trim()).filter(Boolean)) await db.prepare(one).run();
  }
  return { mf, zipFetches };
}

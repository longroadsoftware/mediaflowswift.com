/* The site Worker (cloudflare/worker.js) in Cloudflare's own runtime (workerd, through Miniflare), serving this
   repo's pages, for the tests that walk a customer's path through it (worker-pages-test.mjs, guide-path-test.mjs,
   page-path-test.mjs).
   Pages come from _site when Jekyll has built it, otherwise from the repo root.

   Without _site, startSiteWorker({ markdown: true }) also answers each Jekyll page (Markdown or HTML with front
   matter) with a stand-in: its layout around its body, Markdown links made into <a href> and headings given the
   ids kramdown gives them (as tools/check-links.py reads them). Enough to follow links and land on headings; not
   the real look of the page.

   Needs Miniflare (free, from npm). Found in this order: MINIFLARE=/path/to/node_modules/miniflare, an installed
   "miniflare" package, or a one-time `npm install` into the system temp folder. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

export const SITE = "https://mediaflowswift.com";
export const ROOT = fs.existsSync("_site/index.html") ? "_site" : ".";
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };

async function loadMiniflare() {
  if (process.env.MINIFLARE) return import(pathToFileURL(path.join(process.env.MINIFLARE, "dist/src/index.js")).href);
  try { return await import("miniflare"); } catch { /* not installed here */ }
  const dir = path.join(os.tmpdir(), "lrs-miniflare");
  const main = path.join(dir, "node_modules/miniflare/dist/src/index.js");
  if (!fs.existsSync(main)) {
    console.log(`Installing Miniflare into ${dir} (once)...`);
    execFileSync("npm", ["install", "--prefix", dir, "--no-audit", "--no-fund", "miniflare@4"], { stdio: "inherit" });
  }
  return import(pathToFileURL(main).href);
}

/** The id kramdown gives a heading (same rule as kramdown_ids in tools/check-links.py). */
export function kramdownId(text) {
  return text.replace(/[ \t]+#+$/, "").toLowerCase().replace(/[^\p{L}\p{M}\p{Nd}\p{Pc}\- \t]/gu, "").replace(/[ \t]/g, "-");
}

const escapeHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** File Jekyll would write (/guides/index.html) -> { file, fields, h1, html } for every Jekyll page in the repo: its
    source file, front matter, the text of its own "# " heading (null if the layout makes the H1), and its stand-in
    HTML (see the note at the top; {{ page.x }} is filled in from the front matter, other Liquid is dropped). */
export function jekyllPages() {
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
      }).join("\n").replace(/\[([^\]]*)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
      const layoutFile = path.join("_layouts", (fields.layout || "") + ".html");
      const layout = fields.layout && fs.existsSync(layoutFile) ? fs.readFileSync(layoutFile, "utf8") : "{{ content }}";
      const html = layout.replace("{{ content }}", () => body).replace(/{{ site\.url }}{{ page\.url }}/g, SITE + url)
        .replace(/{{\s*page\.(\w+)(?:\s*\|\s*escape)?\s*}}/g, (_, k) => escapeHtml(fields[k] ?? ""))
        .replace(/{%[\s\S]*?%}|{{[\s\S]*?}}/g, "");
      pages.set(url.endsWith("/") ? url + "index.html" : url, { file: rel, fields, h1, html });
    }
  };
  walk(".");
  return pages;
}

/** Starts the Worker. Returns { mf, zipFetches }; call mf.dispose() when done. */
export async function startSiteWorker({ markdown = false } = {}) {
  const standIns = markdown && ROOT === "." ? jekyllPages() : new Map();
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
  const { Miniflare } = await loadMiniflare();
  const zipFetches = [];
  const mf = new Miniflare({
    modules: true,
    scriptPath: "cloudflare/worker.js",
    modulesRoot: ".",
    modulesRules: [{ type: "ESModule", include: ["**/*.js"] }],
    // The newest date the last Miniflare 4 runtime supports; wrangler.jsonc has 2026-11-01. HTMLRewriter is the same.
    compatibilityDate: "2026-08-01",
    serviceBindings: { ASSETS: assets },
    bindings: { TURNSTILE_SITE_KEY: "", EXCLUDE_IPS: "" },
    // The Worker streams the app zip from the GitHub Release; answer that here so the tests run offline.
    outboundService: (request) => {
      zipFetches.push(request.url);
      return new Response("zip", { status: 200, headers: { "Content-Length": "3" } });
    },
  });
  return { mf, zipFetches };
}

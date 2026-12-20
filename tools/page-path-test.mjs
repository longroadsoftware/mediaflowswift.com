/* Customer-path check for any page, through the site Worker in Cloudflare's own runtime (tools/site-worker.mjs)
   (LRS-8828, review of #311). For each page: open it the way a browser does, check it answers 200 at its own
   address with the H1 and <title> its source gives it now, then follow every link on it to its final answer
   (redirects followed, a 200, and the heading a #link names). -v also prints each link's words next to the H1 of the
   page it lands on, so a reworded link can be read against where it goes.

     node tools/page-path-test.mjs [-v]                       every page this branch changed (vs origin/main): its
                                                              source or its layout; every page if _data, _includes or
                                                              the stand-in code (site-worker, path-walk) changed
     node tools/page-path-test.mjs [-v] /guides/ /blog/...    just these

   Guides also have tools/guide-path-test.mjs (download button, plans link, sitemap). Without a Jekyll build (_site)
   pages are stand-ins (see tools/site-worker.mjs) and a <title> made by Liquid beyond {{ page.title }} (blog posts)
   is empty, so only the H1 is checked there. Exit 0 = all passed. */
import { execFileSync } from "node:child_process";
import { ROOT, jekyllPages, startSiteWorker } from "./site-worker.mjs";
import { followLinks, h1Of, lander, plainText } from "./path-walk.mjs";

const args = process.argv.slice(2);
const verbose = args.includes("-v");
const pages = jekyllPages();
const urlOf = (key) => key.replace(/index\.html$/, "");
let paths = args.filter((a) => a !== "-v");
if (!paths.length) {
  const base = execFileSync("git", ["merge-base", "origin/main", "HEAD"], { encoding: "utf8" }).trim();
  const changed = new Set(execFileSync("git", ["diff", "--name-only", base], { encoding: "utf8" }).split("\n"));
  const layouts = new Set([...changed].map((f) => f.match(/^_layouts\/(.+)\.html$/)?.[1]).filter(Boolean));
  const shared = [...changed].some((f) => /^(_data|_includes)\/|^tools\/(site-worker|path-walk)\.mjs$/.test(f));
  paths = [...pages].filter(([, p]) => shared || changed.has(p.file) || layouts.has(p.fields.layout)).map(([key]) => urlOf(key));
}

let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };
const { mf } = await startSiteWorker({ markdown: true });
const land = lander(mf, "page-path-test");

try {
  for (const where of paths) {
    const before = fail;
    const page = await land(where);
    ok(`${where}: loads`, page.status === 200 && page.url.pathname === where, `${page.status} ${page.url.pathname}`);
    const source = pages.get(where.endsWith("/") ? where + "index.html" : where);
    const served = { h1: h1Of(page.html), title: plainText((page.html.match(/<title>([^]*?)<\/title>/) || ["", ""])[1]) };
    if (source) {
      const h1 = plainText(source.h1 ?? source.fields.title ?? "");
      const title = plainText(source.fields.seo_title || source.fields.title || "");
      ok(`${where}: H1 is "${h1}"`, served.h1 === h1, `got "${served.h1}"`);
      if (served.title || ROOT !== ".") ok(`${where}: <title> has "${title}"`, served.title.includes(title), `got "${served.title}"`);
    }
    if (verbose) console.log(`${where}\n  H1     ${served.h1}\n  title  ${served.title || "(not built without Jekyll)"}`);
    const links = await followLinks(where, page.html, land, ok, (link, to) => {
      if (verbose) console.log(`  ${to.status} ${link.href}\n      "${link.text}" -> ${to.url.pathname} "${h1Of(to.html)}"`);
    });
    console.log(`${fail === before ? "ok  " : "FAIL"} ${where} (${links.length} links)`);
  }
} finally {
  await mf.dispose();
}
console.log(`${pass} passed, ${fail} failed (${paths.length} pages, from ${ROOT === "." ? "the repo root as stand-ins" : "_site"})`);
process.exit(fail ? 1 : 0);

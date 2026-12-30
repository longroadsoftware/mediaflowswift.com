/* Customer-path check for any page, through the site Worker in Cloudflare's own runtime (tools/site-worker.mjs)
   (LRS-8828, review of #311). For each page: open it the way a browser does, check it answers 200 at its own
   address with the H1 and <title> its source gives it now, then follow every link on it to its final answer
   (redirects followed, a 200, and the heading a #link names), and any link to the download page on to its button,
   the manifest and the app zip, as a customer downloading goes (LRS-9333). A page with `faq` front matter, on a layout that shows
   it (the manual's and the blog's; guides write their questions into the page instead), must show each question
   and answer, in order, under its "Frequently asked questions" heading (#faq), with the same ones in its FAQPage
   structured data, whose #faq address lands on that heading (LRS-9088, review of #346). A blog post's table of
   contents must link to it. A guide or alternatives page with `faq` must have the same ones in its FAQPage, and
   every alternatives page (and any guide with that heading) must show the questions, in order and each with an
   answer, under "Questions people ask" (LRS-9615, review of #372). A guide with `howto_steps`
   must have a HowTo with a name whose steps are, word for word and in order, one whole numbered list a visitor sees
   on the page; an @id on it must land (LRS-9089, review of #348). A page in
   RELATED must link to the pages listed for it, each landing on that page (LRS-10592, review of #400). -v also prints each link's
   words next to the H1 of the page it lands on, so a reworded link can be read against where it goes.

     node tools/page-path-test.mjs [-v]                       every page this branch changed (vs origin/main): its
                                                              source or its layout; every page if _data, _includes or
                                                              the stand-in code (site-worker, path-walk) changed
     node tools/page-path-test.mjs [-v] /guides/ /blog/...    just these

   Guides also have tools/guide-path-test.mjs (download button, plans link, sitemap). Without a Jekyll build (_site)
   pages are stand-ins (see tools/site-worker.mjs) and a <title> made by Liquid beyond {{ page.title }} (blog posts)
   is empty, so only the H1 is checked there. Exit 0 = all passed. */
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { ROOT, jekyllLiquid, jekyllPages, startSiteWorker } from "./site-worker.mjs";
import { followDownloads, followLinks, h1Of, lander, pathOf, plainText } from "./path-walk.mjs";

/** Links between related pages that must stay: page -> the pages it must link to. Add a line when a page gets one. */
const RELATED = {
  "/blog/2026/10/find-all-video-files-on-mac/": ["/guides/where-does-my-sd-card-show-up-on-a-mac/"],
  "/vs/google-photos/": ["/vs/dropbox/"],
  "/guides/family-holiday-videos-from-several-phones-on-mac/": ["/guides/organize-youth-sports-game-footage-on-mac/"],
  "/guides/organize-podcast-video-footage-on-mac/": ["/guides/organize-livestream-vod-footage-on-mac/"],
  "/guides/sd-card-not-showing-up-on-mac/": ["/guides/321-backup-rule-for-video-footage/", "/guides/where-does-my-sd-card-show-up-on-a-mac/"],
  "/guides/copy-video-from-sd-card-to-mac/": ["/guides/where-does-my-sd-card-show-up-on-a-mac/"],
  "/guides/where-does-my-sd-card-show-up-on-a-mac/": ["/blog/2026/11/sd-card-as-backup/"],
  "/guides/digital-shot-list-and-scene-log-on-mac/": ["/guides/manage-film-production-paperwork-digitally-mac/"],
  "/guides/dailies-report-and-hand-off-file-for-editor/": ["/guides/manage-film-production-paperwork-digitally-mac/", "/blog/2026/10/dailies-workflow-mac/"],
  "/guides/organize-insta360-footage-on-mac/": ["/guides/organize-livestream-vod-footage-on-mac/"],
  "/vs/hedge/": ["/guides/organize-livestream-vod-footage-on-mac/"],
  "/vs/offshoot/": ["/guides/organize-youth-sports-game-footage-on-mac/", "/vs/dropbox/", "/guides/offshoot-vs-shotput-pro/", "/vs/stow/"],
  "/vs/shotput-pro/": ["/guides/organize-youth-sports-game-footage-on-mac/", "/guides/offshoot-vs-shotput-pro/", "/vs/stow/"],
  "/vs/silverstack/": ["/guides/321-backup-rule-for-video-footage/", "/vs/dropbox/"],
  "/guides/two-checked-copies-of-a-card-on-a-mac/": ["/guides/321-backup-rule-for-video-footage/", "/guides/time-machine-backup-video-footage-mac/"],
  "/blog/2026/12/trip-footage-without-the-mess/": ["/guides/321-backup-rule-for-video-footage/"],
  "/guides/organize-dash-cam-rv-backup-camera-footage-mac/": ["/guides/organize-trail-wildlife-camera-footage-on-mac/"],
  "/guides/organize-national-park-hiking-footage-mac/": ["/guides/organize-trail-wildlife-camera-footage-on-mac/", "/guides/organize-boating-fishing-footage-on-mac/"],
  "/vs/chronosync/": ["/vs/freefilesync/", "/vs/time-machine/"],
  "/vs/backblaze/": ["/vs/time-machine/"],
  "/vs/time-machine/": ["/guides/time-machine-backup-video-footage-mac/", "/vs/backblaze/", "/vs/chronosync/"],
  "/guides/time-machine-backup-video-footage-mac/": ["/vs/time-machine/"],
  "/guides/321-backup-rule-for-video-footage/": ["/blog/2026/12/trip-footage-without-the-mess/", "/vs/backblaze/"],
  "/guides/organize-trail-wildlife-camera-footage-on-mac/": ["/guides/organize-dash-cam-rv-backup-camera-footage-mac/", "/guides/organize-national-park-hiking-footage-mac/", "/guides/organize-hunting-trip-footage-on-mac/"],
  "/vs/freefilesync/": ["/vs/chronosync/"],
  "/guides/organize-rv-trip-footage-on-mac/": ["/guides/organize-boating-fishing-footage-on-mac/"],
  "/guides/organize-gopro-footage-on-mac/": ["/guides/organize-boating-fishing-footage-on-mac/"],
  "/guides/organize-drone-footage-on-mac/": ["/guides/organize-boating-fishing-footage-on-mac/"],
  "/guides/organize-panasonic-lumix-footage-on-mac/": ["/guides/organize-fujifilm-footage-on-mac/"],
  "/guides/organize-sony-canon-camera-footage-on-mac/": ["/guides/organize-fujifilm-footage-on-mac/"],
  "/guides/organize-canon-eos-r-footage-on-mac/": ["/guides/organize-nikon-z-camera-footage-on-mac/"],
  "/guides/organize-sony-fx3-fx30-footage-on-mac/": ["/guides/organize-nikon-z-camera-footage-on-mac/"],
  "/guides/off-site-backup-for-video-footage-mac/": ["/vs/backblaze/"],
  "/guides/label-and-catalog-archive-drives-for-video/": ["/blog/2026/11/external-hard-drives-for-video-mac/"],
  "/guides/do-archive-drives-go-bad-on-a-shelf/": ["/guides/safe-to-delete-raw-footage-mac/"],
  "/vs/postlab/": ["/vs/frame-io/"],
};

const args = process.argv.slice(2);
const verbose = args.includes("-v");
const pages = jekyllPages(await jekyllLiquid());
const faqLayouts = new Set(fs.readdirSync("_layouts").filter((f) => fs.readFileSync(`_layouts/${f}`, "utf8").includes('<section class="faq"'))
  .map((f) => f.replace(/\.html$/, "")));
/** The H1 a page's source gives it: the one in its body, or its title where the layout writes it (blog posts). */
const sourceH1 = (page) => plainText(page?.h1 ?? page?.fields.title ?? "");
const urlOf = (key) => key.replace(/index\.html$/, "");
let paths = args.filter((a) => a !== "-v");
if (!paths.length) {
  const base = execFileSync("git", ["merge-base", "origin/main", "HEAD"], { encoding: "utf8" }).trim();
  const changed = new Set(execFileSync("git", ["diff", "--name-only", base], { encoding: "utf8" }).split("\n"));
  const layouts = new Set([...changed].map((f) => f.match(/^_layouts\/(.+)\.html$/)?.[1]).filter(Boolean));
  const shared = [...changed].some((f) => /^(_data|_includes)\/|^tools\/(site-worker|path-walk)\.mjs$/.test(f));
  paths = [...pages].filter(([, p]) => shared || changed.has(p.file) || layouts.has(p.fields.layout)).map(([key]) => urlOf(key));
  // Plain HTML pages (no front matter, such as /vs/offshoot/) aren't Jekyll pages, so add the changed ones in RELATED.
  paths.push(...Object.keys(RELATED).filter((where) => !paths.includes(where) && changed.has(`${where.slice(1)}index.html`)));
}

let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };
const { mf } = await startSiteWorker({ markdown: true });
const land = lander(mf, "page-path-test");

/** The page's structured data (JSON-LD) item of this @type, as search engines read it. */
const structured = (html, type) => [...html.matchAll(/<script type="application\/ld\+json">([^]*?)<\/script>/g)]
  .flatMap((m) => { const d = JSON.parse(m[1]); return d["@graph"] ?? [d]; }).find((n) => n["@type"] === type);

/** The page's HowTo as search engines read it, against the numbered lists (<ol>) a visitor follows on the page:
    its steps must be exactly one of them, every item in order. */
async function checkHowto(where, html) {
  const schema = structured(html, "HowTo");
  ok(`${where}: HowTo has a name`, !!plainText(String(schema?.name ?? "")), JSON.stringify(schema?.name));
  const steps = JSON.stringify((schema?.step ?? []).map((s) => plainText(String(s.text ?? ""))));
  const lists = [...html.matchAll(/<ol[\s>][^]*?<\/ol>/g)]
    .map((m) => JSON.stringify([...m[0].matchAll(/<li>([^]*?)<\/li>/g)].map((li) => plainText(li[1]))));
  ok(`${where}: HowTo's steps are one numbered list on the page, in order`, steps !== "[]" && lists.includes(steps),
    `HowTo ${steps} page lists ${lists.join(" ")}`);
  ok(`${where}: HowTo steps numbered 1 to n`, (schema?.step ?? []).every((s, i) => s.position === i + 1));
  if (!schema?.["@id"]) return;
  const id = new URL(schema["@id"]).hash.slice(1), to = await land(schema["@id"]);
  ok(`${where}: HowTo ${schema["@id"]} lands`, to?.status === 200 && !!id && to.html.includes(`id="${id}"`));
}

/** The page has exactly one FAQPage, with these questions and answers (JSON of [q, a] pairs). Returns it. */
function checkFaqSchema(where, html, want) {
  ok(`${where}: one FAQPage`, (html.match(/"@type":\s*"FAQPage"/g) || []).length === 1);
  const schema = structured(html, "FAQPage");
  const listed = (schema?.mainEntity ?? []).map((q) => [plainText(q.name), plainText(q.acceptedAnswer.text)]);
  ok(`${where}: FAQPage has the same FAQ(s)`, JSON.stringify(listed) === want, JSON.stringify(listed));
  return schema;
}

/** A guide's or alternatives page's FAQ: its FAQPage, and the bold questions a visitor reads under "Questions people
    ask", each with an answer after it. The answers on the page may be worded differently ("$899", not "899 US dollars"). */
function checkWrittenFaq(where, html, faq) {
  checkFaqSchema(where, html, JSON.stringify(faq.map((f) => [plainText(f.q), plainText(f.a)])));
  const section = html.split('<h2 id="questions-people-ask">')[1]?.split(/<h2[\s>]/)[0];
  if (section === undefined && !where.startsWith("/alternatives/")) return;
  const shown = [...(section ?? "").matchAll(/<strong>([^<]*\?)<\/strong>([^]*?)(?=<strong>[^<]*\?<\/strong>|$)/g)]
    .map((m) => [plainText(m[1]), plainText(m[2])]);
  ok(`${where}: shows its ${faq.length} question(s), in order, each answered`,
    JSON.stringify(shown.map(([q]) => q)) === JSON.stringify(faq.map((f) => plainText(f.q))) && shown.every(([, a]) => a), JSON.stringify(shown));
}

/** The page's FAQ as a visitor reads it (under #faq) and as search engines read it (FAQPage), against its front matter. */
async function checkFaq(where, html, faq) {
  const want = JSON.stringify(faq.map((f) => [plainText(f.q), plainText(f.a)]));
  const section = (html.match(/<section class="faq"[^>]*>([^]*?)<\/section>/) || ["", ""])[1];
  ok(`${where}: FAQ under its heading`, /<h2 id="faq">Frequently asked questions<\/h2>/.test(section));
  const shown = [...section.matchAll(/<h3>([^]*?)<\/h3>\s*<p>([^]*?)<\/p>/g)].map((m) => [plainText(m[1]), plainText(m[2])]);
  ok(`${where}: shows its ${faq.length} FAQ(s)`, JSON.stringify(shown) === want, JSON.stringify(shown));
  if (html.includes('<nav class="toc"')) ok(`${where}: contents list links to the FAQ`,
    /<a href="#faq">/.test((html.match(/<nav class="toc"[^]*?<\/nav>/) || [""])[0]));
  const schema = checkFaqSchema(where, html, want);
  const to = schema && await land(schema["@id"]);
  ok(`${where}: FAQPage ${schema?.["@id"]} lands on #faq`, to?.status === 200 && to.html.includes('id="faq"'));
}

try {
  for (const where of paths) {
    const before = fail;
    const page = await land(where);
    ok(`${where}: loads`, page.status === 200 && page.url.pathname === where, `${page.status} ${page.url.pathname}`);
    const source = pages.get(where.endsWith("/") ? where + "index.html" : where);
    const served = { h1: h1Of(page.html), title: plainText((page.html.match(/<title>([^]*?)<\/title>/) || ["", ""])[1]) };
    if (source) {
      const h1 = sourceH1(source);
      const title = plainText(source.fields.seo_title || source.fields.title || "");
      ok(`${where}: H1 is "${h1}"`, served.h1 === h1, `got "${served.h1}"`);
      if (served.title || ROOT !== ".") ok(`${where}: <title> has "${title}"`, served.title.includes(title), `got "${served.title}"`);
    }
    if (source?.front?.faq) await (faqLayouts.has(source.fields.layout) ? checkFaq : checkWrittenFaq)(where, page.html, source.front.faq);
    if (verbose && source?.front?.faq) console.log(`  FAQ    ${source.front.faq.length} questions checked`);
    if (source?.front?.howto_steps) await checkHowto(where, page.html);
    if (verbose) console.log(`${where}\n  H1     ${served.h1}\n  title  ${served.title || "(not built without Jekyll)"}`);
    const links = await followLinks(where, page.html, land, ok, (link, to) => {
      if (verbose) console.log(`  ${to.status} ${link.href}\n      "${link.text}" -> ${to.url.pathname} "${h1Of(to.html)}"`);
    });
    for (const want of RELATED[where] ?? []) {
      const link = links.find((l) => pathOf(l.url) === want);
      ok(`${where}: links to ${want}`, !!link);
      if (!link) continue;
      const to = await land(link.url), h1 = sourceH1(pages.get(want + "index.html"));
      ok(`${where} -> "${link.text}": lands on ${want}`, to.status === 200 && to.url.pathname === want && h1 !== "" && h1Of(to.html) === h1,
        `${to.status} ${to.url.pathname} "${h1Of(to.html)}"`);
      console.log(`  ${to.status} ${where} -> "${link.text}" -> ${to.url.pathname} "${h1Of(to.html)}"`);
    }
    const downloads = await followDownloads(where, links, land, ok);
    console.log(`${fail === before ? "ok  " : "FAIL"} ${where} (${links.length} links${downloads ? `, ${downloads} to the download page, on to the app zip` : ""})`);
  }
} finally {
  await mf.dispose();
}
console.log(`${pass} passed, ${fail} failed (${paths.length} pages, from ${ROOT === "." ? "the repo root as stand-ins" : "_site"})`);
process.exit(fail ? 1 : 0);

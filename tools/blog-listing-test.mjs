/* A reader finding a blog post, through the site Worker (tools/site-worker.mjs). LRS-11052, review of #434.
   For every post: open it (200), check its <title>, meta description and og:description are the ones its front
   matter gives, then check every place that lists it (the blog index, its category, its year and month, the RSS
   feed) shows that same description, and the sitemap has its updated date. Fails when a post was edited and
   `python3 tools/build-blog.py` was not run after it.

     node tools/blog-listing-test.mjs

   Exit 0 = all passed. */
import { SITE, jekyllLiquid, jekyllPages, startSiteWorker } from "./site-worker.mjs";
import { lander, linksOf, pathOf, plainText } from "./path-walk.mjs";

const posts = [...jekyllPages(await jekyllLiquid()).entries()]
  .filter(([, p]) => p.fields.layout === "post" && !p.front.noindex)
  .map(([file, p]) => ({ url: file.replace(/index\.html$/, ""), ...p.front }));
const { mf } = await startSiteWorker({ markdown: true });
const land = lander(mf, "blog-listing-test");
let passed = 0, failed = 0;
const check = (ok, what) => { if (ok) passed++; else { failed++; console.log(`FAIL ${what}`); } };
const attr = (html, name) => plainText(html.match(new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`))?.[1] ?? "");
const day = (d) => (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10);

/** A feed or sitemap, which lander() leaves out because it only reads HTML. */
const fetchText = async (where) => {
  const r = await mf.dispatchFetch(SITE + where);
  return { status: r.status, html: await r.text() };
};
/** The one block (post card or feed item) on a page that links to this post, or "". The Worker adds ?src= to links. */
const blockFor = (html, url, tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?</${tag}>`, "g"))]
  .map((m) => m[0]).find((b) => linksOf(b).some((l) => pathOf(l.href) === url) || b.includes(`<link>${SITE}${url}</link>`)) ?? "";

try {
  check(posts.length > 0, "no posts found");
  const sitemap = (await fetchText("/sitemap.xml")).html, feed = await fetchText("/blog/feed.xml");
  for (const p of posts) {
    const before = failed, want = plainText(p.description), short = p.seo_title || p.title;
    const page = await land(p.url);
    check(page.status === 200, `${p.url} answers ${page.status}`);
    // The layout adds the blog's name after the title when it fits.
    const title = plainText(page.html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
    const titles = ["", " | MediaFlowSwift", " | MediaFlowSwift Blog"].map((s) => plainText(short) + s);
    check(titles.includes(title), `${p.url} <title> is "${title}", front matter says "${short}"`);
    for (const name of ["description", "og:description"]) check(attr(page.html, name) === want, `${p.url} ${name} differs from its front matter`);
    const [, , year, month] = p.url.split("/");
    const lists = [["/blog/", "article"], [`/blog/category/${p.category}/`, "article"], [`/blog/${year}/`, "article"],
      [`/blog/${year}/${month}/`, "article"], ["/blog/feed.xml", "item"]];
    for (const [list, tag] of lists) {
      const { status, html } = tag === "item" ? feed : await land(list);
      const block = blockFor(html, p.url, tag);
      const shown = plainText(block.match(/<description>([\s\S]*?)<\/description>|<\/h\d>\s*<p>([\s\S]*?)<\/p>/)?.slice(1).find(Boolean) ?? "");
      check(status === 200 && shown === want, `${list} (${status}) shows "${shown}" for ${p.url}`);
    }
    const lastmod = sitemap.match(new RegExp(`<loc>${SITE}${p.url}</loc><lastmod>([^<]*)`))?.[1];
    check(lastmod === day(p.updated ?? p.published), `sitemap.xml lastmod ${lastmod} for ${p.url}, updated ${day(p.updated ?? p.published)}`);
    if (failed === before) console.log(`ok   ${p.url}  <title>${title}</title>`);
  }
} finally {
  await mf.dispose();
}
console.log(`${passed} passed, ${failed} failed (${posts.length} posts)`);
process.exit(failed ? 1 : 0);

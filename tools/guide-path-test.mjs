/* Customer-path check for the guides (LRS-8620, review of #300), through the site Worker in Cloudflare's own
   runtime (tools/site-worker.mjs). For each guide: open /guides/ the way a browser does, click through to the
   guide, then follow every link on it to its final answer (redirects followed, a 200, and the heading a #link
   names), the Download the free trial button to the download page, its manifest and the app zip, and any link to
   /#plans to the plans section on the home page. Also checks the sitemap lists the guide, and that each camera guide
   (_data/camera_guides.yml) ends with one Other camera guides list: every other camera guide, then the download page,
   each link landing on that guide (LRS-9012); other guides have no such list.
   A guide with howto_steps shows them as one numbered list, and its HowTo JSON-LD names the same steps (LRS-9605).
   A guide with a faq list is served with exactly one FAQPage, asking and answering what its front matter does, in the
   same order; a guide without one has no FAQPage (LRS-10134).

     node tools/guide-path-test.mjs                                  every guide linked from /guides/
     node tools/guide-path-test.mjs organize-blackmagic-camera-footage-on-mac [...]   just these

   Each guide's download buttons are also followed as visitors from different places (LRS-9690), up to the /get link
   download.html builds: no known source counts for the guide, an ad or a search engine keeps the credit.

   Links off mediaflowswift.com are not fetched (the test runs offline). Where /get lands (the lrs-downloads
   Worker) is not in this repo; tools/download-goal-path-test.mjs clicks that button and Hermes's live check
   follows it. Without a Jekyll build (_site) the guide pages are stand-ins, see tools/site-worker.mjs.
   Exit 0 = all passed. */
import fs from "node:fs";
import { ROOT, SITE, jekyllLiquid, jekyllPages, startSiteWorker } from "./site-worker.mjs";
import { getLink } from "./download-get-link.mjs";
import { followDownloads, followLinks, h1Of, internal, lander, linksOf, pathOf, plainText } from "./path-walk.mjs";

let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };
const { mf } = await startSiteWorker({ markdown: true });
const land = lander(mf, "guide-path-test");
// Who arrives on a guide, and the source its downloads must be counted against (null = the guide itself).
const plain = lander(mf, "guide-path-test");
const BOTS = [["a search engine", lander(mf, "Googlebot")], ["a script with no Accept-Language", lander(mf, "guide-path-test", { "Accept-Language": "" })]];
const google = lander(mf, "guide-path-test", { Referer: "https://www.google.com/" });
const inside = lander(mf, "guide-path-test", { Referer: SITE + "/guides/" });
const VISITORS = [
  ["typed the address", plain, "", null],
  ["came from our own page, no source", inside, "", null],
  ["direct, moving around the site", plain, "?src=direct", null],
  ["Reddit ad", plain, "?rdt_cid=x", "src=reddit&med=paid&cmp=reddit-ads"],
  ["Google search", google, "", "src=google&med=organic"],
  ["YouTube, moving around the site", plain, "?src=youtube&med=video&cmp=v1", "src=youtube&med=video&cmp=v1"],
];

const index = await land("/guides/");
ok("/guides/ loads", index.status === 200, String(index.status));
const listed = [...new Set(linksOf(index.html).map((l) => pathOf(l.href)).filter((p) => /^\/guides\/[^/]+\/$/.test(p)))];
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : listed.map((p) => p.split("/")[2]);
const sitemap = fs.readFileSync("sitemap.xml", "utf8");
const liquid = await jekyllLiquid();
const cameras = liquid.data.camera_guides;
const sources = jekyllPages(liquid);  // each page's own H1 and front matter, from its source
const straight = (s) => plainText(s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"');  // kramdown curls quotes

try {
  for (const slug of slugs) {
    const where = `/guides/${slug}/`;
    const before = fail;
    // 1. From the guides list to the guide.
    const entry = linksOf(index.html).find((l) => pathOf(l.href) === where);
    ok(`${where}: linked from /guides/`, !!entry);
    ok(`${where}: in the sitemap`, sitemap.includes(`<loc>${SITE}${where}</loc>`));
    const guide = await land(entry ? entry.href : where);
    ok(`${where}: loads`, guide.status === 200 && guide.url.pathname === where, `${guide.status} ${guide.url.pathname}`);
    // 2. Every link on the page to its final answer, and to the heading it names.
    const links = await followLinks(where, guide.html, land, ok);
    // 3. The download button (Download the free trial), one before the first section heading: the download page,
    //    its manifest, the app zip.
    const top = guide.html.slice(guide.html.indexOf("<h1")).split(/<h2[\s>]/)[0];  // after the menu, before the first section
    ok(`${where}: a download button`, await followDownloads(where, links, land, ok) > 0);  // "Download the free trial" and kin
    ok(`${where}: one before the first section`, /<a [^>]*href="\/download\.html["?#]/.test(top));
    //    Each visitor's download is counted against the right source: guide -> button -> download.html -> /get.
    for (const [who, go, query, source] of VISITORS) {
      const want = "/get?" + (source ?? `src=guide-${slug}&med=guide`);
      const buttons = linksOf((await go(where + query)).html).filter((l) => internal(l.href) && pathOf(l.href) === "/download.html");
      ok(`${where} (${who}): has a download button`, buttons.length > 0);
      for (const { href } of buttons) {
        const page = await go(href);
        const served = (page.html.match(/<a [^>]*id="get"[^>]*>/) || [""])[0].match(/href="([^"]*)"/)?.[1].replace(/&amp;/g, "&");
        const got = await getLink(page.html, page.url.search, served);
        ok(`${where} (${who}) -> ${href}: counted as ${want}`, got === want, got);
      }
    }
    for (const [who, go] of BOTS) {
      const seen = linksOf((await go(where)).html).filter((l) => internal(l.href) && l.href.includes("src="));
      ok(`${where}: ${who} sees no src= links`, seen.length === 0, seen.map((l) => l.href).join(" "));
    }
    // 4. Any link to the plans (See the plans, however it is worded): the home page's plans section.
    for (const { href } of links.filter((l) => pathOf(l.href) === "/" && new URL(l.href, SITE).hash === "#plans")) {
      const home = await land(href);
      ok(`${where} -> ${href}: the plans section`, home.status === 200 && home.url.pathname === "/" && home.html.includes('id="plans"'));
    }
    // 5. Camera guides: the Other camera guides list, each link to the guide it names, the last to the download page.
    const lists = guide.html.match(/<nav class="other-guides"[\s\S]*?<\/nav>/g) || [];
    const camera = cameras.some((g) => g.url === where);
    ok(`${where}: ${camera ? "one" : "no"} Other camera guides list`, lists.length === (camera ? 1 : 0), `${lists.length} found`);
    if (camera && lists.length) {
      const listed = linksOf(lists[0]);
      const want = [...cameras.filter((g) => g.url !== where).map((g) => g.url), "/download.html"];
      ok(`${where}: the list is the other ${want.length - 1} camera guides, then the download page`,
        listed.map((l) => pathOf(l.href)).join(" ") === want.join(" "), listed.map((l) => pathOf(l.href)).join(" "));
      for (const { href, text } of listed) {
        const page = await land(href), to = pathOf(href), g = cameras.find((c) => c.url === to);
        const h1 = g ? plainText(sources.get(to + "index.html")?.h1 ?? "") : "";
        ok(`${where} -> "${text}": lands on ${to}`, page.status === 200 && page.url.pathname === to
          && (g ? text === plainText(g.name) && h1 !== "" && h1Of(page.html) === h1 : /<a [^>]*id="get"/.test(page.html)),
          `${page.status} ${page.url.pathname} "${h1Of(page.html)}"`);
      }
    }
    const front = sources.get(where + "index.html")?.front ?? {};
    const blocks = [...guide.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    // 6. The steps a search engine is given (HowTo JSON-LD) are the front matter's, and one numbered list on the page.
    const steps = (front.howto_steps ?? []).map(straight);
    if (steps.length) {
      const howtos = blocks.filter((b) => b["@type"] === "HowTo");
      const same = (list) => JSON.stringify(list) === JSON.stringify(steps);
      ok(`${where}: one HowTo with the ${steps.length} steps`, howtos.length === 1 && same(howtos[0].step.map((s) => straight(s.text))));
      const shown = [...guide.html.matchAll(/<ol[^>]*>([\s\S]*?)<\/ol>/g)]
        .map((ol) => [...ol[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map((li) => straight(li[1]).trim()));
      ok(`${where}: those steps are a numbered list on the page`, shown.some(same));
    }
    // 7. The questions a search engine is given (FAQPage JSON-LD) are the front matter's, word for word and in order.
    const faq = front.faq ?? [];
    const faqPages = blocks.filter((b) => b["@type"] === "FAQPage");
    ok(`${where}: ${faq.length ? "one" : "no"} FAQPage`, faqPages.length === (faq.length ? 1 : 0), `${faqPages.length} found`);
    if (faq.length && faqPages.length) {
      const served = faqPages[0].mainEntity.map((e) => ({ q: e.name, a: e.acceptedAnswer.text }));
      ok(`${where}: FAQPage has the ${faq.length} questions and answers in its front matter`,
        JSON.stringify(served) === JSON.stringify(faq.map(({ q, a }) => ({ q, a }))), `\n  served ${JSON.stringify(served)}`);
    }
    console.log(`${fail === before ? "ok  " : "FAIL"} ${where} (${links.length} links${faq.length ? `, ${faq.length} FAQ questions` : ""}${camera ? `, ${lists.length && linksOf(lists[0]).length} in Other camera guides` : ""})`);
  }
} finally {
  await mf.dispose();
}
console.log(`${pass} passed, ${fail} failed (${slugs.length} guides, pages from ${ROOT === "." ? "the repo root, guides as stand-ins" : "_site"})`);
process.exit(fail ? 1 : 0);

/* Customer-path check for the FAQ's answers about a plan that has ended (LRS-9638, review of #381) and a project saved
   by a newer version (LRS-10949, review of #423), through the site Worker (tools/site-worker.mjs). Opens /faq.html as a browser does and checks that its FAQPage data asks the same
   questions, in order, as the page; that the plan-ended answer reads the same in both; that the answer it points to
   "above" is above it; and that its plans link lands on the plans section with a plan to choose. The newer-version answer must read the same in
   both too, and its link must land on the manual's section, which shows the strip's words and how to fix it.

     node tools/faq-path-test.mjs        exit 0 = all passed

   Every other link on the page: node tools/page-path-test.mjs /faq.html */
import { startSiteWorker } from "./site-worker.mjs";
import { followLinks, lander, plainText } from "./path-walk.mjs";

const ENDED = "My plan ended. Do I keep my work, and does my old key still work?";
const PAUSES = "What happens when a plan ends?";
const NEWER = "A strip at the top says my project was saved by a newer version, and I can't change anything";
const NEWER_MANUAL = "/manual/troubleshooting/#a-project-saved-by-a-newer-version";

let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };
// plainText leaves &rsaquo; as written; the page's Settings › Plan needs it.
const text = (html) => plainText(html.replace(/&rsaquo;/g, "›"));

const { mf } = await startSiteWorker({ markdown: true });
try {
  const land = lander(mf, "faq-path-test");
  const page = await land("/faq.html");
  ok("/faq.html loads", page.status === 200, page.status);

  const shown = [...page.html.matchAll(/<details class="faq"[^>]*>\s*<summary>([^]*?)<\/summary>([^]*?)<\/details>/g)]
    .map((m) => ({ q: text(m[1]), html: m[2] }));
  const data = [...page.html.matchAll(/<script type="application\/ld\+json">([^]*?)<\/script>/g)]
    .map((m) => JSON.parse(m[1])).find((d) => d["@type"] === "FAQPage");
  const listed = (data?.mainEntity ?? []).map((e) => ({ q: text(e.name), a: text(e.acceptedAnswer.text) }));
  ok("the page has questions", shown.length > 0);
  ok("FAQPage has as many questions as the page", listed.length === shown.length, `${listed.length} of ${shown.length}`);
  shown.forEach(({ q }, i) => ok(`FAQPage question ${i + 1}`, listed[i]?.q === q, `page "${q}", data "${listed[i]?.q}"`));

  const at = shown.findIndex(({ q }) => q === ENDED), above = shown.findIndex(({ q }) => q === PAUSES);
  ok("the plan-ended question is on the page", at >= 0);
  if (at >= 0) {
    const { html } = shown[at];
    ok("its answer is the same in FAQPage", listed[at]?.a === text(html), `\n  page ${text(html)}\n  data ${listed[at]?.a}`);
    ok(`it points to "${PAUSES}", which is above it`, text(html).includes(PAUSES) && above >= 0 && above < at);
    const links = await followLinks("/faq.html", html, land, ok);
    const plans = links.map((l) => new URL(l.url)).find((u) => u.pathname === "/" && u.hash === "#plans");  // the Worker adds ?src=
    ok("it links to the plans", !!plans);
    if (plans) {
      const section = ((await land(plans.href)).html.match(/<section id="plans">([^]*?)<\/section>/) ?? ["", ""])[1];
      ok("the plans section offers Studio and Studio Pro", /Studio Pro/.test(text(section)) && /Studio(?! Pro)/.test(text(section)));
    }
  }

  const newer = shown.findIndex(({ q }) => q === NEWER);
  ok("the newer-version question is on the page", newer >= 0);
  if (newer >= 0) {
    const { html } = shown[newer];
    ok("its answer is the same in FAQPage", listed[newer]?.a === text(html), `\n  page ${text(html)}\n  data ${listed[newer]?.a}`);
    const link = (await followLinks("/faq.html", html, land, ok))
      .find((l) => { const u = new URL(l.url); return u.pathname + u.hash === NEWER_MANUAL; });  // the Worker adds ?src=
    ok("it links to the manual's section", !!link);
    if (link) {
      const manual = await land(link.url);
      // From the heading the link names to the next one of its level.
      const section = text((manual.html.split(/(?=<h2[\s>])/).find((h) => /^<h2[^>]*id="a-project-saved-by-a-newer-version"/.test(h))) ?? "");
      ok("the section shows the strip's words", section.includes("This project was saved by a newer MediaFlowSwift."), manual.url.pathname);
      ok("the section says how to fix it", section.includes("How to fix it") && section.includes("Check for Updates…"));
    }
  }
} finally {
  await mf.dispose();
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

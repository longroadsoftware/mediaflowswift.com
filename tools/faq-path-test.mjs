/* Customer-path check for the FAQ's answers about a plan that has ended (LRS-9638, review of #381), a project saved
   by a newer version (LRS-10949, review of #423) and copying a card to more than one drive (LRS-11043, review of #436), through the site Worker (tools/site-worker.mjs). Opens /faq.html as a browser does and checks that its FAQPage data asks the same
   questions, in order, as the page; that the plan-ended answer reads the same in both; that the answer it points to
   "above" is above it; and that its plans link lands on the plans section with a plan to choose. The other two (IN_MANUAL)
   must read the same in both too, and link to the manual's section, which must say what the answer relies on.

     node tools/faq-path-test.mjs        exit 0 = all passed

   Every other link on the page: node tools/page-path-test.mjs /faq.html */
import { startSiteWorker } from "./site-worker.mjs";
import { followLinks, lander, plainText } from "./path-walk.mjs";

const ENDED = "My plan ended. Do I keep my work, and does my old key still work?";
const PAUSES = "What happens when a plan ends?";
/** Answers that send the reader to a section of the manual: the question, the section, and what that section must say. */
const IN_MANUAL = [
  { q: "A strip at the top says my project was saved by a newer version, and I can't change anything",
    manual: "/manual/troubleshooting/#a-project-saved-by-a-newer-version",
    says: ["This project was saved by a newer MediaFlowSwift.", "How to fix it", "Check for Updates…"] },
  { q: "Can it copy a card to more than one drive at once?",
    manual: "/manual/importing-media/#also-copy-to",
    says: ["Also copy to line on the Import sheet", "copies each clip to a second folder or drive", "two checked copies besides the card"] },
];

let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };
// plainText leaves &rsaquo; as written; the page's Settings › Plan needs it.
const text = (html) => plainText(html.replace(/&rsaquo;/g, "›"));

/** The words under the heading with this id, up to the next heading of its level or above. */
const sectionOf = (html, id) => {
  const parts = html.split(/(?=<h[1-6][\s>])/), level = (h) => Number(h.match(/^<h([1-6])/)?.[1] ?? 7);
  const from = parts.findIndex((h) => h.match(/^<h[1-6][^>]*\sid="([^"]*)"/)?.[1] === id);
  if (from < 0) return "";
  const next = parts.findIndex((h, i) => i > from && level(h) <= level(parts[from]));
  return text(parts.slice(from, next < 0 ? undefined : next).join(""));
};
// FAQPage leaves out a closing "See <link>.", which only means something on the page.
const withoutSee = (html) => html.replace(/\s*See <a [^>]*>[^<]*<\/a>\.(?=\s*<\/p>\s*$)/, "");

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

  for (const { q, manual, says } of IN_MANUAL) {
    const i = shown.findIndex((s) => s.q === q);
    ok(`"${q}" is on the page`, i >= 0);
    if (i < 0) continue;
    const { html } = shown[i], answer = text(withoutSee(html));
    ok(`"${q}": its answer is the same in FAQPage`, listed[i]?.a === answer, `\n  page ${answer}\n  data ${listed[i]?.a}`);
    const link = (await followLinks("/faq.html", html, land, ok))
      .find((l) => { const u = new URL(l.url); return u.pathname + u.hash === manual; });  // the Worker adds ?src=
    ok(`"${q}": it links to ${manual}`, !!link);
    if (!link) continue;
    const section = sectionOf((await land(link.url)).html, manual.split("#")[1]);
    ok(`${manual} is a section of the page`, section !== "");
    for (const words of says) ok(`${manual} says "${words}"`, section.includes(words));
  }
} finally {
  await mf.dispose();
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

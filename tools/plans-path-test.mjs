/* Customer-path check for what Studio Pro says about YouTube (LRS-9044): opens the home and compare pages in
   headless Chrome, every request answered by the site Worker (tools/site-worker.mjs), and reads the words on screen
   in the Studio Pro plan card (monthly, then after a click on Yearly) and in the plans tables.

     node tools/plans-path-test.mjs            (from the repo root)

   Needs Miniflare, as tools/site-worker.mjs says. CHROME=/path/to/chrome overrides the browser. Outside addresses
   (Paddle's prices) are not reached. Exit 0 = all passed. */
import { chrome } from "./chrome-cdp.mjs";
import { SITE, startSiteWorker } from "./site-worker.mjs";

let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };

const CARD = "Upload in YouTube Studio; MediaFlow sets the title, description, chapters, tags, thumbnail and captions for you";
const ROW = "Upload straight from MediaFlow with the visibility you choose (advanced)";

const { mf } = await startSiteWorker({ markdown: true });
const { page, on, js, until, close } = await chrome({ name: "plans-path" });
on(async (m) => {
  if (m.method !== "Fetch.requestPaused") return;
  const { requestId, request } = m.params;
  if (new URL(request.url).origin !== SITE) return page("Fetch.failRequest", { requestId, errorReason: "Failed" }).catch(() => {});
  const r = await mf.dispatchFetch(request.url, { method: request.method, headers: request.headers, redirect: "manual" });
  await page("Fetch.fulfillRequest", { requestId, responseCode: r.status,
    responseHeaders: [...r.headers].map(([name, value]) => ({ name, value })),
    body: Buffer.from(await r.arrayBuffer()).toString("base64") }).catch(() => {});
});

// The words a visitor sees in an element, scrolled into view first ("" if it is missing or hidden).
const shown = (selector) => js(`(() => { const el = document.querySelector(${JSON.stringify(selector)});
  if (!el || !el.checkVisibility()) return "";
  el.scrollIntoView(); return el.innerText.replace(/\\s+/g, " ").trim(); })()`);
const open = async (where) => {
  await page("Page.navigate", { url: SITE + where });
  ok(`${where} loads`, await until(`location.pathname === ${JSON.stringify(where)} && document.readyState === "complete" && !!document.querySelector("h1")`));
};
// The plans table row that says ROW, with its Studio and Studio Pro cells.
const uploadRow = () => js(`[...document.querySelectorAll("table tr")].filter((r) => r.checkVisibility())
  .map((r) => [...r.cells].map((c) => c.innerText.trim())).find((c) => c[0] === ${JSON.stringify(ROW)}) || null`);

try {
  await page("Fetch.enable", { patterns: [{ urlPattern: "*" }] });
  await page("Page.enable");
  for (const where of ["/", "/compare/"]) {
    await open(where);
    const row = await uploadRow();
    ok(`${where}: the plans table says an upload keeps the visibility you choose, in Studio Pro only`,
      row && row[1] === "—" && row[2] === "✓", JSON.stringify(row));
    ok(`${where}: nothing on screen says private draft`, !/private draft/i.test(await shown("body")));
    if (where !== "/") continue;
    const pro = '#plan-cards [data-tier="pro"]';
    for (const period of ["month", "year"]) {
      await js(`document.querySelector('.billing-choice[data-period="${period}"]').click()`);
      ok(`the ${period} choice is pressed`, await js(`document.querySelector('.billing-choice[data-period="${period}"]').getAttribute("aria-pressed") === "true"`));
      const card = await shown(pro);
      ok(`Studio Pro card (${period}) says how the YouTube upload works`, card.includes(CARD), card);
    }
  }
} finally {
  close();
  await mf.dispose();
}
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

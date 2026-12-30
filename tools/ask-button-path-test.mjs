/* The "Ask a question" button in the lower right corner, used the way a visitor uses it: headless Chrome on the real
   site Worker (Miniflare), at desktop, narrow-window and phone size. On each page the button is on screen in the corner at the top
   and at the bottom of the page, is what a click there really lands on, covers no footer link, loads nothing until it
   is clicked, then opens the helper; Escape closes it and focus goes back to the button. The analytics notice stays
   clickable on top of it.

     node tools/ask-button-path-test.mjs          this repo's pages through the site Worker
     node tools/ask-button-path-test.mjs --live   the live site
   CHROME=/path/to/chrome overrides the browser. Exit 0 = all passed. */
import http from "node:http";
import { chrome, sleep } from "./chrome-cdp.mjs";

const LIVE = process.argv.includes("--live");
const PAGES = ["/", "/faq.html", "/support.html", "/download.html", "/about/", "/vs/offshoot/", "/no-such-page",
  "/manual/importing-media/", "/manual/organizing-media/", "/guides/organize-ski-snowboard-trip-footage-on-mac/"]
  .concat(LIVE ? ["/manual/", "/blog/", "/guides/", "/terms.html"] : []);
let pass = 0, fail = 0;
const ok = (name, cond, more = "") => { if (cond) pass++; else { fail++; console.log("FAIL:", name, more); } };

let base = "https://mediaflowswift.com", server, mf;
if (!LIVE) {
  ({ mf } = await (await import("./site-worker.mjs")).startSiteWorker({ markdown: true }));
  server = http.createServer(async (req, res) => {
    const r = await mf.dispatchFetch("https://mediaflowswift.com" + req.url, { headers: { "User-Agent": "Mozilla/5.0 ask-button-path-test" }, redirect: "manual" });
    const h = Object.fromEntries(r.headers); delete h["content-encoding"]; delete h["content-length"]; delete h["strict-transport-security"];
    res.writeHead(r.status, h);
    res.end(Buffer.from(await r.arrayBuffer()));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${server.address().port}`;
}
const { page, on, js, until, close } = await chrome({ name: "askbutton", wait: 60000 });
const requests = [];
on((m) => { if (m.method === "Network.requestWillBeSent") requests.push(m.params.request.url); });
const spot = () => js(`(() => { const b = document.querySelector(".ask-float"); if (!b) return null;
  const r = b.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
  return { x, y, right: document.documentElement.clientWidth - r.right, bottom: innerHeight - r.bottom, h: r.height, top: document.elementFromPoint(x, y) === b }; })()`);
const corner = (s) => !!s && s.top && s.right >= 8 && s.right <= 40 && s.bottom >= 8 && s.bottom <= 40 && s.h >= 44;
try {
  await page("Page.enable"); await page("Network.enable"); await page("Runtime.enable");
  for (const [size, width, height] of [["desktop", 1440, 900], ["narrow window", 1200, 800], ["phone", 390, 780]]) {
    await page("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: size === "phone" });
    for (const p of PAGES) {
      const name = `${size} ${p}`;
      requests.length = 0;
      await page("Page.navigate", { url: base + p });
      await sleep(300);
      await until("document.readyState === 'complete'");
      await sleep(400);
      if (await js("!!document.querySelector('.consent [data-said=no]')")) {
        ok(`${name}: the analytics notice's No is on top`, await js(`(() => { const n = document.querySelector(".consent [data-said=no]"), r = n.getBoundingClientRect();
          return n.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); })()`));
        await js("document.querySelector('.consent [data-said=no]').click()");
        await sleep(200);
      }
      if (await js("!!document.querySelector('.menu-drop')")) {
        await js("document.querySelector('.menu-drop').open = true");
        ok(`${name}: hidden while the Products menu is open`, await js("getComputedStyle(document.querySelector('.ask-float')).visibility === 'hidden'"));
        await js("document.querySelector('.menu-drop').open = false");
      }
      const top = await spot();
      ok(`${name}: in the corner at the top`, corner(top), JSON.stringify(top));
      await js("document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, document.documentElement.scrollHeight)");
      await sleep(300);
      const end = await spot();
      ok(`${name}: in the corner at the bottom`, corner(end), JSON.stringify(end));
      const hit = await js(`(() => { const b = document.querySelector(".ask-float").getBoundingClientRect();
        return [...document.querySelectorAll("footer a, footer button")].filter((a) => [...a.getClientRects()].some((r) =>
          r.width && r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top)).map((a) => a.textContent.trim()); })()`);
      ok(`${name}: covers no footer link`, hit.length === 0, hit.join(", "));
      ok(`${name}: no sideways scroll`, await js("document.documentElement.scrollWidth <= document.documentElement.clientWidth"));
      ok(`${name}: helper not loaded before the click`, !requests.some((u) => /\/ask\.(js|css)|\/api\/ask/.test(u)));
      for (const type of ["mousePressed", "mouseReleased"]) await page("Input.dispatchMouseEvent", { type, x: end.x, y: end.y, button: "left", clickCount: 1 });
      ok(`${name}: a click opens the helper`, await until("!!document.querySelector('.ask-backdrop') && !document.querySelector('.ask-backdrop').hidden", 10000));
      await until("document.activeElement.id === 'ask-q'", 3000);
      for (const type of ["keyDown", "keyUp"]) await page("Input.dispatchKeyEvent", { type, key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
      ok(`${name}: Escape closes it, focus back on the button`, await js("document.querySelector('.ask-backdrop').hidden && document.activeElement.className === 'ask-float'"));
    }
  }
} catch (e) { fail++; console.log("FAIL: the run stopped:", e.message); } finally { close(); if (server) server.close(); if (mf) await mf.dispose(); }
console.log(`ask button (${LIVE ? "live" : "local"}): ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

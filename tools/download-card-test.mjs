/* Download card (download.html): the manifest fills the version, size and date, the button goes through
   our counter (/get), and the "check it yourself" section shows with our SHA-256 only when the manifest has one.
   If the manifest can't load, the card says so and the check section stays hidden. Runs the page's inline
   script in a small fake browser. No install:
     node tools/download-card-test.mjs            (from the repo root) */
import fs from "node:fs";

let pass = 0, fail = 0;
function ok(name, cond) { if (cond) { pass++; } else { fail++; console.log("FAIL:", name); } }
const tick = async () => { for (let i = 0; i < 10; i++) await new Promise(r => setTimeout(r, 0)); };

const html = fs.readFileSync("download.html", "utf8");
const script = html.match(/<script>\s*\/\* The same manifest the app reads[\s\S]*?<\/script>/)[0].replace(/^<script>|<\/script>$/g, "");
const manifest = JSON.parse(fs.readFileSync("downloads/latest.json", "utf8"));

// The markup the script and the stylesheet rely on.
ok("check section starts hidden", /<section class="verify" id="check" hidden/.test(html));
ok("fingerprint element inside check section", /id="check"[\s\S]*<code class="fingerprint" id="sha"><\/code>[\s\S]*<\/section>/.test(html));
ok("VirusTotal link opens safely", /href="https:\/\/www\.virustotal\.com\/" target="_blank" rel="noopener noreferrer"/.test(html));
ok("Terminal command shown", html.includes("<kbd>shasum -a 256</kbd>"));
const css = fs.readFileSync("site.css", "utf8");
ok("check section padding overrides the page-section padding", /#release \.verify \{[^}]*padding: 1\.618rem 0 0/.test(css));
ok("fingerprint is not shown at licence-key size", /#release code\.fingerprint \{[^}]*font-size: 0\.875rem/.test(css));
ok("nothing sets display on #check (hidden must keep working)", !/#release \.verify \{[^}]*display:/.test(css) && !/#check \{[^}]*display:/.test(css));

function el(attrs = {}) {
  const a = { ...attrs };
  return { textContent: "", hidden: !!a.hidden, href: a.href || "", rel: "",
    getAttribute: k => (k === "href" ? a.href : a[k]) ?? null, removeAttribute: k => { delete a[k]; }, _a: a };
}
async function run(fetchImpl, search = "") {
  const els = { version: el(), meta: el(), get: el({ href: "/#plans", "aria-disabled": "true" }), status: el({ hidden: true }),
    sha: el(), check: el({ hidden: true }) };
  const document = { getElementById: id => els[id] };
  const location = { search, href: "https://mediaflowswift.com/download.html" + search };
  new Function("document", "location", "fetch", "URL", "URLSearchParams", script)(document, location, fetchImpl, URL, URLSearchParams);
  await tick();
  return els;
}

const good = await run(() => Promise.resolve({ ok: true, json: () => Promise.resolve(manifest) }), "?src=reddit&med=ad");
ok("version shown", good.version.textContent === "MediaFlowSwift " + manifest.version);
ok("size in Finder megabytes", good.meta.textContent.includes((Math.round(manifest.size / 1e6 * 10) / 10) + " MB"));
ok("button goes through the counter with the source", good.get.href === "/get?src=reddit&med=ad");
ok("button enabled", good.get._a["aria-disabled"] === undefined);
ok("check section shown", good.check.hidden === false);
ok("our SHA-256 shown", good.sha.textContent === manifest.sha256 && /^[0-9a-f]{64}$/.test(manifest.sha256));

const noSha = await run(() => Promise.resolve({ ok: true, json: () => Promise.resolve({ ...manifest, sha256: undefined }) }));
ok("no hash, no check section", noSha.check.hidden === true);

const down = await run(() => Promise.resolve({ ok: false, status: 404 }));
ok("manifest missing: says so", down.status.hidden === false && down.status.textContent.length > 0);
ok("manifest missing: check section stays hidden", down.check.hidden === true);

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

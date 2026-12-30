/* Download card (download.html): the manifest fills the version, size and date, the button goes through
   our counter (/get), and the "check it yourself" section shows with our SHA-256 only when the manifest has one.
   If the manifest can't load, the card says so and the check section stays hidden. Runs the page's inline
   script in a small fake browser, and follows the Windows button through the site Worker to the installer. No install:
     node tools/download-card-test.mjs            (from the repo root) */
import fs from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";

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
ok("check section padding overrides the page-section padding", /#release \.verify(?:, #release-windows \.verify)? \{[^}]*padding: 1\.618rem 0 0/.test(css));
ok("fingerprint is not shown at licence-key size", /#release code\.fingerprint(?:, #release-windows code\.fingerprint)? \{[^}]*font-size: 0\.875rem/.test(css));
ok("nothing shows #check by display (hidden must keep working)", ![...css.matchAll(/#release \.verify \{[^}]*\}/g)].some(m => /display:\s*(?![\s]|none)/.test(m[0])) && !/#check \{[^}]*display:/.test(css));
// Phones: the card leads with sending the link to a Mac; the zip becomes a small link; the old buried line is gone.
ok("phone send block sits before the download button", /<div class="phone-send">[\s\S]*data-send-to-mac[\s\S]*<\/div>\s*<a class="cta" id="get"/.test(html));
ok("phone send link is a mailto with the download page", /class="phone-send">[\s\S]*?href="mailto:\?subject=[^"]*mediaflowswift\.com%2Fdownload\.html"/.test(html));
ok("send-to-mac.js loaded", html.includes('<script src="/send-to-mac.js" defer></script>'));
ok("no second send-to-mac line further down", !html.includes('class="note send-to-mac"'));
ok("phone block hidden on wide screens", /#release \.phone-send \{ display: none; \}/.test(css));
const phone = css.match(/\/\* On a phone the card leads[\s\S]*?\n\}\n/)[0];
ok("phone: block shown, verify hidden, download becomes a text link", /\(max-width: 40rem\)/.test(phone) && /\.phone-send \{ display: block/.test(phone) && /\.verify \{ display: none/.test(phone) && /#get \{[^}]*background: none/.test(phone));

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

// Windows card: hidden until downloads/latest-windows.json exists (Windows 1.0 hasn't shipped), since the
// Mac card's "being prepared" fallback would be the wrong message for an OS we never offered at all.
const winScript = html.match(/<script>\s*\/\* The Windows card[\s\S]*?<\/script>/)[0].replace(/^<script>|<\/script>$/g, "");
ok("Windows keybox starts hidden", /<div class="keybox" id="release-windows" role="region" hidden/.test(html));
ok("Windows fingerprint element inside its own check section", /id="check-windows"[\s\S]*<code class="fingerprint" id="sha-windows"><\/code>[\s\S]*<\/section>/.test(html));
// Get-FileHash prints capitals; the page shows lowercase, so the command has to lowercase its answer to "match exactly".
ok("PowerShell command prints only the hash, in lowercase", /<kbd>\(Get-FileHash<\/kbd>[^<]*drag the \.msi[^<]*<kbd>\)\.Hash\.ToLower\(\)<\/kbd>/.test(html));
ok("#release-windows shares the download card's padding and fingerprint styling", /#release, #release-windows \{ padding: 1\.618rem; \}/.test(css) && /#release code\.fingerprint, #release-windows code\.fingerprint \{/.test(css));

const winManifest = { version: "1.16", build: 512, url: "https://mediaflowswift.com/downloads/windows/MediaFlowSwift-1.16.msi",
  size: 61234567, sha256: "a".repeat(64), published: "2026-12-21", download: "https://github.com/longroadsoftware/mediaflowswift.com/releases/download/windows-v1.16/MediaFlowSwift-1.16.msi" };

async function runWindows(fetchImpl) {
  const els = { "version-windows": el(), "meta-windows": el(), "get-windows": el({ href: "#", "aria-disabled": "true" }),
    "sha-windows": el(), "release-windows": el({ hidden: true }), "windows-coming": el() };
  const document = { getElementById: id => els[id] };
  new Function("document", "fetch", winScript)(document, fetchImpl);
  await tick();
  return els;
}

const winGood = await runWindows(() => Promise.resolve({ ok: true, json: () => Promise.resolve(winManifest) }));
ok("Windows version shown", winGood["version-windows"].textContent === "MediaFlowSwift " + winManifest.version);
ok("Windows size in Finder megabytes", winGood["meta-windows"].textContent.includes((Math.round(winManifest.size / 1e6 * 10) / 10) + " MB"));
ok("Windows button links straight to the installer", winGood["get-windows"].href === winManifest.url);
ok("Windows button enabled", winGood["get-windows"]._a["aria-disabled"] === undefined);
ok("Windows SHA-256 shown", winGood["sha-windows"].textContent === winManifest.sha256);
ok("Windows card revealed", winGood["release-windows"].hidden === false);
ok("\"Windows version is coming\" line goes once it's here", winGood["windows-coming"].hidden === true);

const winDown = await runWindows(() => Promise.resolve({ ok: false, status: 404 }));
ok("no Windows release yet: card stays hidden", winDown["release-windows"].hidden === true);
ok("no Windows release yet: the coming line stays", winDown["windows-coming"].hidden === false);

const winBad = await runWindows(() => Promise.resolve({ ok: true, json: () => Promise.resolve({ ...winManifest, sha256: undefined }) }));
ok("Windows manifest missing a hash: card stays hidden", winBad["release-windows"].hidden === true);
const winUpper = await runWindows(() => Promise.resolve({ ok: true, json: () => Promise.resolve({ ...winManifest, sha256: "A".repeat(64) }) }));
ok("Windows hash not in the lowercase form the command prints: card stays hidden", winUpper["release-windows"].hidden === true);

// Follow the Windows button to its final answer: the address the card puts on it goes through the real site Worker,
// with only GitHub faked, and the bytes that come back must hash to what the card shows.
execFileSync("python3", ["tools/build-ask-index.py"], { stdio: "pipe" }); // worker.js needs this built file (not committed)
const { default: worker } = await import("../cloudflare/worker.js");
const msi = Buffer.from("a stand-in for the installer's bytes");
const msiManifest = { ...winManifest, size: msi.length, sha256: createHash("sha256").update(msi).digest("hex") };
async function press(m) {
  const card = await runWindows(() => Promise.resolve({ ok: true, json: () => Promise.resolve(m) }));
  const real = globalThis.fetch;
  globalThis.fetch = async url => String(url) === winManifest.download ? new Response(msi, { status: 200 }) : new Response("missing", { status: 404 });
  try {
    const env = { ASSETS: { fetch: async () => new Response("not found", { status: 404 }) } };
    const res = await worker.fetch(new Request(card["get-windows"].href), env, { waitUntil() {} });
    return { card, res, bytes: Buffer.from(await res.arrayBuffer()) };
  } finally { globalThis.fetch = real; }
}
const got = await press(msiManifest);
ok("Windows button answers 200 with an installer", got.res.status === 200 && got.res.headers.get("Content-Type") === "application/x-msi");
ok("the installer's SHA-256 is the one on the card", createHash("sha256").update(got.bytes).digest("hex") === got.card["sha-windows"].textContent);
const gone = await press({ ...msiManifest, version: "1.17", url: winManifest.url.replace("1.16", "1.17") });
ok("a manifest naming an installer that isn't there is a 404", gone.res.status === 404);

// send-to-mac.js: with a share sheet, a tap shares the download page instead of opening mail; without one, the mailto stays.
const sendJs = fs.readFileSync("send-to-mac.js", "utf8");
function sendRun(share) {
  const handlers = [], shared = [];
  const link = { addEventListener: (ev, fn) => handlers.push([ev, fn]) };
  const document = { querySelectorAll: s => (s === "[data-send-to-mac]" ? [link] : []) };
  const navigator = share ? { share: d => { shared.push(d); return Promise.resolve(); } } : {};
  new Function("document", "navigator", sendJs)(document, navigator);
  let prevented = false;
  handlers.forEach(([ev, fn]) => ev === "click" && fn({ preventDefault: () => { prevented = true; } }));
  return { handlers, shared, prevented };
}
const withShare = sendRun(true);
ok("share sheet opens with the download page", withShare.prevented && withShare.shared.length === 1 && withShare.shared[0].url === "https://mediaflowswift.com/download.html");
ok("no share sheet: mailto left alone", sendRun(false).handlers.length === 0);

console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

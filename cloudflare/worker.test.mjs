// node --test cloudflare/worker.test.mjs   (from the repo root; no install)
// The alias redirects for guessable 404 addresses (LRS-8338): /pricing, /downloads and friends should
// 301 to the real page instead of 404.html. The rest of the Worker (file serving, counting, the
// "Ask a question" helper) is walked against the real Cloudflare runtime by tools/worker-pages-test.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

// worker.js imports ask.js -> ask-search.js -> ask-index.js, which is built, not committed (see .gitignore).
execFileSync("python3", ["tools/build-ask-index.py"], { stdio: "pipe" });
const { default: worker } = await import("./worker.js");

const ORIGIN = "https://mediaflowswift.com";
const ctx = { waitUntil() {} };

function env(files = []) {
  const present = new Set(files);
  return {
    ASSETS: {
      async fetch(request) {
        const path = new URL(request.url).pathname;
        return present.has(path) ? new Response("ok", { status: 200 }) : new Response("not found", { status: 404 });
      },
    },
  };
}

const get = (path, files) => worker.fetch(new Request(ORIGIN + path), env(files), ctx);

test("/pricing, /prices, /plans and their trailing slash all 301 to the plans section", async () => {
  for (const path of ["/pricing", "/pricing/", "/prices", "/plans"]) {
    const res = await get(path, []);
    assert.equal(res.status, 301, path);
    const loc = new URL(res.headers.get("Location"));
    assert.equal(loc.pathname, "/", path);
    assert.equal(loc.hash, "#plans", path);
  }
});

test("/downloads, /download and their trailing slash all 301 to the download page", async () => {
  for (const path of ["/downloads", "/downloads/", "/download", "/download/"]) {
    const res = await get(path, []);
    assert.equal(res.status, 301, path);
    assert.equal(new URL(res.headers.get("Location")).pathname, "/download.html", path);
  }
});

test("the query string (src/utm tags) survives the redirect, before any hash", async () => {
  const res = await get("/pricing?utm_source=newsletter&utm_campaign=dec", []);
  const loc = new URL(res.headers.get("Location"));
  assert.equal(loc.search, "?utm_source=newsletter&utm_campaign=dec");
  assert.equal(loc.hash, "#plans");
  const res2 = await get("/downloads?src=reddit", []);
  assert.equal(new URL(res2.headers.get("Location")).search, "?src=reddit");
});

test("/faq/, /privacy/, /terms/, /support/ 301 only once their target page exists", async () => {
  const files = ["/faq.html", "/privacy.html", "/terms.html"];
  for (const [path, to] of [["/faq/", "/faq.html"], ["/privacy/", "/privacy.html"], ["/terms/", "/terms.html"]]) {
    const res = await get(path, files);
    assert.equal(res.status, 301, path);
    assert.equal(new URL(res.headers.get("Location")).pathname, to, path);
  }
  // support.html isn't in this fake file set, so /support/ must not redirect (no redirect loop to a missing page).
  const res = await get("/support/", files);
  assert.notEqual(res.status, 301);
});

test("the Windows installer is streamed from its windows-v Release, never redirected (LRS-8707)", async () => {
  const real = globalThis.fetch;
  const asked = [];
  globalThis.fetch = async (url) => {
    asked.push(String(url));
    return String(url).endsWith("/windows-v1.16/MediaFlowSwift-1.16.msi")
      ? new Response("msi bytes", { status: 200, headers: { "Content-Length": "9" } })
      : new Response("missing", { status: 404 });
  };
  try {
    const res = await get("/downloads/windows/MediaFlowSwift-1.16.msi", []);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Location"), null);
    assert.equal(res.headers.get("Content-Type"), "application/x-msi");
    assert.equal(await res.text(), "msi bytes");
    assert.equal((await get("/downloads/windows/MediaFlowSwift-1.17.msi", [])).status, 404);
    assert.deepEqual(asked, [
      "https://github.com/longroadsoftware/mediaflowswift.com/releases/download/windows-v1.16/MediaFlowSwift-1.16.msi",
      "https://github.com/longroadsoftware/mediaflowswift.com/releases/download/windows-v1.17/MediaFlowSwift-1.17.msi",
    ]);
    // Anything else under downloads/windows/ (the FFmpeg source, a made-up name) is a plain file, not a Release fetch:
    // a file that is there is served, a made-up name is a 404, and neither goes to GitHub.
    asked.length = 0;
    const source = "/downloads/windows/ffmpeg-source-autobuild-2026-10-31-12-59.tar.xz";
    assert.equal((await get("/downloads/windows/MediaFlowSwift-1.16.msi.exe", [source])).status, 404);
    assert.equal((await get(source, [source])).status, 200);
    // A version with no dot is not an installer address (publish-windows-release.sh refuses one too).
    assert.equal((await get("/downloads/windows/MediaFlowSwift-2.msi", [source])).status, 404);
    assert.deepEqual(asked, []);
  } finally {
    globalThis.fetch = real;
  }
});

test("the Mac zip is streamed from its v Release, never redirected, and only from 1.12.2 on (#141, LRS-8850)", async () => {
  const real = globalThis.fetch;
  const asked = [];
  globalThis.fetch = async (url) => {
    asked.push(String(url));
    return String(url).endsWith("/v1.14/MediaFlowswift-1.14.zip")
      ? new Response("zip bytes", { status: 200, headers: { "Content-Length": "9" } })
      : new Response("missing", { status: 404 });
  };
  try {
    const res = await get("/downloads/MediaFlowswift-1.14.zip", []);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get("Location"), null);
    assert.equal(res.headers.get("Content-Type"), "application/zip");
    assert.equal(await res.text(), "zip bytes");
    // A version with no Release (GitHub answers non-200) is a 404.
    assert.equal((await get("/downloads/MediaFlowswift-1.15.zip", [])).status, 404);
    // Versions before 1.12.2 are no longer offered (#130), and are refused before any GitHub fetch.
    assert.equal((await get("/downloads/MediaFlowswift-1.12.1.zip", [])).status, 404);
    assert.deepEqual(asked, [
      "https://github.com/longroadsoftware/mediaflowswift.com/releases/download/v1.14/MediaFlowswift-1.14.zip",
      "https://github.com/longroadsoftware/mediaflowswift.com/releases/download/v1.15/MediaFlowswift-1.15.zip",
    ]);
  } finally {
    globalThis.fetch = real;
  }
});

test("exact paths only: the zip, latest.json and CHANGELOG under /downloads/ keep working as before", async () => {
  const files = ["/downloads/latest.json", "/downloads/CHANGELOG.md"];
  for (const path of files) {
    const res = await get(path, files);
    assert.notEqual(res.status, 301, path);
    assert.equal(res.status, 200, path);
  }
});

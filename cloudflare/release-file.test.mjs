// node --test cloudflare/release-file.test.mjs
// Resuming an interrupted download, and counting the Download-button downloads that went out whole.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import { stats } from "./traffic.js";

// Cloudflare's own stream class; Node has only the general one. The real one runs in tools/worker-pages-test.mjs.
globalThis.FixedLengthStream ??= class extends TransformStream { constructor() { super(); } };
execFileSync("python3", ["tools/build-ask-index.py"], { stdio: "pipe" });
const { default: worker } = await import("./worker.js");

const FILE = "0123456789", ETAG = '"abc"', ZIP = "/downloads/MediaFlowswift-1.13.zip";
const SAFARI = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15";
const BROWSER = { "User-Agent": SAFARI, "Accept-Language": "en-US", "CF-Connecting-IP": "8.8.8.8" };

/** GitHub's file host: whole file, or the one range asked for. */
async function github(url, init) {
  const h = { ETag: ETAG, "Last-Modified": "Mon, 21 Dec 2026 10:00:00 GMT" };
  const m = /^bytes=(\d*)-(\d*)$/.exec(init.headers.Range || "");
  if (!m) return new Response(FILE, { headers: { ...h, "Content-Length": "10" } });
  const from = m[1] ? +m[1] : 10 - +m[2], to = m[1] && m[2] ? Math.min(+m[2], 9) : 9;
  if (from > 9) return new Response("", { status: 416, headers: { "Content-Range": "bytes */10" } });
  return new Response(FILE.slice(from, to + 1), { status: 206, headers: { ...h, "Content-Length": String(to - from + 1), "Content-Range": `bytes ${from}-${to}/10` } });
}

function database(migrated = true) {
  const raw = new DatabaseSync(":memory:");
  raw.exec(fs.readFileSync(new URL("./traffic-schema.sql", import.meta.url), "utf8"));
  if (!migrated) raw.exec("DROP TABLE downloads_finished");
  const run = (sql, args, how) => raw.prepare(sql)[how](...args);
  return { raw, prepare: (sql) => ({ bind: (...a) => ({ run: async () => run(sql, a, "run"), all: async () => ({ results: run(sql, a, "all") }) }) }) };
}

async function visit(path, headers = {}, { db = database(), method = "GET", giveUp = false, env = {} } = {}) {
  const real = globalThis.fetch, waits = [];
  globalThis.fetch = github;
  try {
    const res = await worker.fetch(new Request("https://mediaflowswift.com" + path, { method, headers }), { TRAFFIC: db, ...env }, { waitUntil: (p) => waits.push(p) });
    let body = "";
    if (giveUp) await res.body.cancel(); else body = await res.text();
    await Promise.all(waits);
    const rows = (await stats(db, 7)).finished.map((r) => ({ ...r }));
    return { res, body, rows, waits };
  } finally { globalThis.fetch = real; }
}

test("a browser can pick a download up where it stopped", async () => {
  const { res, body } = await visit(ZIP, { ...BROWSER, Range: "bytes=4-", "If-Range": ETAG });
  assert.equal(res.status, 206);
  assert.equal(body, "456789");
  assert.equal(res.headers.get("Content-Range"), "bytes 4-9/10");
  assert.equal(res.headers.get("Content-Length"), "6");
});

test("If-Range for another file gets the whole file from the start", async () => {
  for (const other of ['"old"', 'W/"abc"', "Sun, 20 Dec 2026 10:00:00 GMT"]) {
    const { res, body } = await visit(ZIP, { ...BROWSER, Range: "bytes=4-", "If-Range": other });
    assert.equal(res.status, 200, other);
    assert.equal(body, FILE, other);
  }
});

test("a range past the end is a 416; several ranges or a bad one get the whole file", async () => {
  const past = await visit(ZIP, { ...BROWSER, Range: "bytes=50-" });
  assert.equal(past.res.status, 416);
  assert.equal(past.res.headers.get("Content-Range"), "bytes */10");
  for (const Range of ["bytes=0-1,4-5", "pages=1-2"]) {
    const { res, body } = await visit(ZIP, { ...BROWSER, Range });
    assert.equal(res.status, 200, Range);
    assert.equal(body, FILE, Range);
  }
});

test("the app's updater gets the plain 200 it needs and is never counted", async () => {
  const { res, body, rows, waits } = await visit(ZIP, { "User-Agent": "MediaFlowSwift/1.12.2" });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("Location"), null);
  assert.equal(res.headers.get("Content-Length"), "10");
  assert.equal(body, FILE);
  assert.deepEqual(rows, []);
  assert.equal(waits.length, 0); // not even piped through the counter
});

test("a button download sent whole counts once, with its source", async () => {
  const { rows } = await visit(ZIP + "?via=get&src=YouTube&med=paid&cmp=promo", BROWSER);
  assert.equal(rows.length, 1);
  const { day, ...row } = rows[0];
  assert.match(day, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(row, { site: "mediaflowswift.com", who: "human", version: "1.13", source: "youtube", medium: "paid", campaign: "promo", country: "xx", device: "desktop", n: 1 });
});

test("given up = not counted; its resumed rest = counted once", async () => {
  const db = database(), path = ZIP + "?via=get";
  assert.deepEqual((await visit(path, BROWSER, { db, giveUp: true })).rows, []);
  assert.deepEqual((await visit(path, { ...BROWSER, Range: "bytes=0-4" }, { db })).rows, []);
  const { rows } = await visit(path, { ...BROWSER, Range: "bytes=5-" }, { db });
  assert.deepEqual(rows.map((r) => [r.who, r.source, r.n]), [["human", "unknown", 1]]);
});

test("ours and scripts are kept apart; a HEAD or a plain link counts nothing", async () => {
  assert.equal((await visit(ZIP + "?via=us", BROWSER)).rows[0].who, "us");
  assert.equal((await visit(ZIP + "?via=get", BROWSER, { env: { HOME_IPS: "8.8.8.8/32" } })).rows[0].who, "us");
  assert.equal((await visit(ZIP + "?via=get", { "User-Agent": "curl/8" })).rows[0].who, "bot");
  assert.deepEqual((await visit(ZIP + "?via=get", BROWSER, { method: "HEAD" })).rows, []);
  assert.deepEqual((await visit(ZIP, BROWSER)).rows, []);
});

test("over the limit, before the migration, or with the database down: the file still goes out", async () => {
  const over = await visit(ZIP + "?via=get", BROWSER, { env: { FINISHED_RATE: { limit: async () => ({ success: false }) } } });
  assert.deepEqual([over.body, over.rows], [FILE, []]);
  const early = await visit(ZIP + "?via=get", BROWSER, { db: database(false) });
  assert.deepEqual([early.body, early.rows], [FILE, []]);
});

test("from the download page: the button's file is counted only once it is all sent, an app update never", async () => {
  const site = (p) => fs.readFileSync(new URL(".." + p, import.meta.url), "utf8");
  const manifest = site("/download.html").match(/fetch\("(\/downloads\/latest\.json)"/)[1];
  const { url, version } = JSON.parse(site(manifest));
  assert.equal(new URL(url).origin, "https://mediaflowswift.com");

  const db = database(), waits = [], real = globalThis.fetch;
  const totals = async () => { const s = await stats(db, 7); return { pressed: s.downloads.length, finished: s.finished.map((r) => [r.version, r.n]) }; };
  const ask = (address, headers) => worker.fetch(new Request(address, { headers }), { TRAFFIC: db }, { waitUntil: (p) => waits.push(p) });
  const isOurZip = (res) => assert.deepEqual([res.status, res.headers.get("Content-Type"), res.headers.get("Location")], [200, "application/zip", null]);
  globalThis.fetch = github;
  try {
    const update = await ask(url, { "User-Agent": "MediaFlowSwift/1.12.2" });
    isOurZip(update);
    assert.equal(await update.text(), FILE);
    await Promise.all(waits);
    assert.deepEqual(await totals(), { pressed: 0, finished: [] });

    const button = await ask(url + "?via=get", BROWSER);
    isOurZip(button);
    await new Promise((done) => setTimeout(done, 50)); // time enough to count too early, if it were going to
    assert.deepEqual(await totals(), { pressed: 0, finished: [] });
    assert.equal(await button.text(), FILE);
    await Promise.all(waits);
    assert.deepEqual(await totals(), { pressed: 0, finished: [[version, 1]] });
  } finally { globalThis.fetch = real; }
});

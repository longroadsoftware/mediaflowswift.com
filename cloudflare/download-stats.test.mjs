// node --test cloudflare/download-stats.test.mjs
// /api/traffic-stats download rows carry browser and OS once downloads_v2 exists (LRS-8983).
import { test } from "node:test";
import assert from "node:assert/strict";
import { stats } from "./traffic.js";

function fakeDb(missing = []) {
  const sqls = [];
  return {
    sqls,
    prepare(sql) {
      return {
        bind: () => ({
          all: async () => {
            sqls.push(sql);
            const gone = missing.find((t) => new RegExp(`FROM ${t}\\b`).test(sql));
            if (gone) throw new Error(`D1_ERROR: no such table: ${gone}`);
            return { results: [{ sql }] };
          },
        }),
      };
    },
  };
}

test("download rows come from downloads_v2 plus the old table, with browser and os", async () => {
  const s = await stats(fakeDb(), 7);
  assert.equal(s.downloads.length, 1);
  assert.match(s.downloads[0].sql, /browser, os, n FROM downloads_v2 WHERE[^]*UNION ALL[^]*'' AS browser, '' AS os, n FROM downloads WHERE/);
});

test("before the migration: the old table only, browser and os empty", async () => {
  const s = await stats(fakeDb(["downloads_v2"]), 7);
  assert.equal(s.downloads.length, 1);
  assert.match(s.downloads[0].sql, /'' AS browser, '' AS os, n FROM downloads WHERE/);
  assert.doesNotMatch(s.downloads[0].sql, /downloads_v2/);
  assert.equal(s.visits.length, 1);
});

// The same query on a real SQLite loaded with traffic-schema.sql, the way D1 runs it.
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";

function sqliteDb(withV2 = true) {
  const raw = new DatabaseSync(":memory:");
  raw.exec(fs.readFileSync(new URL("./traffic-schema.sql", import.meta.url), "utf8"));
  if (!withV2) raw.exec("DROP TABLE downloads_v2");
  const d1 = { prepare: (sql) => ({ bind: (...args) => ({ all: async () => {
    try { return { results: raw.prepare(sql).all(...args).map((r) => ({ ...r })) }; }
    catch (e) { throw new Error(`D1_ERROR: ${e.message}`); }
  } }) }) };
  return { raw, d1 };
}
const today = new Date().toISOString().slice(0, 10);
const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
const row = "site, who, source, medium, campaign, country, device";

test("real SQLite: rows from both tables, merged and ordered by day then count", async () => {
  const { raw, d1 } = sqliteDb();
  raw.prepare(`INSERT INTO downloads (day, ${row}, n) VALUES (?, 'mfs', 'human', 'youtube', '', '', 'US', 'desktop', 3)`).run(yesterday);
  raw.prepare(`INSERT INTO downloads_v2 (day, ${row}, browser, os, n) VALUES (?, 'mfs', 'human', 'direct', '', '', 'US', 'desktop', 'safari', 'macos', 2)`).run(today);
  raw.prepare(`INSERT INTO downloads_v2 (day, ${row}, browser, os, n) VALUES (?, 'mfs', 'bot', 'direct', '', '', 'US', 'desktop', 'other', 'linux', 5)`).run(today);
  raw.prepare(`INSERT INTO downloads_v2 (day, ${row}, browser, os, n) VALUES ('2000-01-01', 'mfs', 'human', 'direct', '', '', 'US', 'desktop', 'chrome', 'windows', 9)`).run();
  const s = await stats(d1, 7);
  assert.deepEqual(s.downloads.map((r) => [r.day, r.browser, r.os, r.n]),
    [[yesterday, "", "", 3], [today, "other", "linux", 5], [today, "safari", "macos", 2]]);
});

test("real SQLite: before the migration, the old table with browser and os empty", async () => {
  const { raw, d1 } = sqliteDb(false);
  raw.prepare(`INSERT INTO downloads (day, ${row}, n) VALUES (?, 'mfs', 'human', 'youtube', '', '', 'US', 'desktop', 4)`).run(today);
  const s = await stats(d1, 7);
  assert.deepEqual(s.downloads.map((r) => [r.browser, r.os, r.n]), [["", "", 4]]);
});

test("any other query error is passed on, not hidden by the fallback", async () => {
  await assert.rejects(stats(fakeDb(["downloads"]), 7), /no such table: downloads\b/);
});

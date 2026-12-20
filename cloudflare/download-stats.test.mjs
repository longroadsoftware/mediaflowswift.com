// node --test cloudflare/download-stats.test.mjs
// /api/traffic-stats download rows carry browser and OS once downloads_v2 exists (LRS-8982).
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

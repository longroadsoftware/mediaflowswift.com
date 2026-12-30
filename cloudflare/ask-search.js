// Keyword search (BM25) over our own pages for the "Ask a question" helper (LRS-7798).
// The index is built ahead of time by tools/build-ask-index.py (cloudflare/ask-index.js); tokens() here must
// match tokens() there. The index is parsed on the first question an isolate gets, never for page views.
import { META, TEXT } from "./ask-index.js";

const STOP = new Set(`a about above after again all also am an and any are as at be because been before being below
between both but by can could did do does doing down during each few for from further had has have having he her
here hers him his how i if in into is it its itself just me more most my no nor not now of off on once only or
other our ours out over own same she should so some such than that the their theirs them then there these they
this those through to too under until up very was we were what when where which while who whom why will with
would you your yours yourself mediaflowswift mediaflow app get use using want need please tell know still ok`.split(/\s+/));

export function stem(w) {
  if (w.endsWith("ies") && w.length > 4) w = w.slice(0, -3) + "y";
  else if (w.endsWith("s") && !w.endsWith("ss") && w.length > 3) w = w.slice(0, -1);
  if (w.endsWith("ing") && w.length > 5) w = w.slice(0, -3);
  else if (w.endsWith("ed") && w.length > 4) w = w.slice(0, -2);
  if (w.endsWith("e") && w.length > 3) w = w.slice(0, -1);
  return w;
}

// Contractions are filler, like the words they stand for. Split at the apostrophe, "won't" became "won", so "Who won
// the Super Bowl?" matched every passage that says "won't".
const CONTRACTION = /\b[a-z]+n['’]t\b|['’](?:ll|re|ve)\b/g;

export function tokens(text) {
  return String(text).toLowerCase().replace(CONTRACTION, " ").replace(/[^a-z0-9]+/g, " ").split(" ")
    .filter((w) => w.length > 1 && !STOP.has(w)).map(stem);
}

let index = null;
export function loadIndex() {
  if (!index) index = JSON.parse(META);
  return index;
}

function postings(ix, term) {
  const s = ix.post[term];
  if (!s) return null;
  return s.split(",").map((p) => p.split(":").map(Number));
}

const K1 = 1.2, B = 0.75;

/**
 * The best passages for a question, and how much of the question they cover: `cover` is the share of the
 * question's weight (rare words weigh more; words we never use weigh the most) found in the best passage.
 */
export function search(question, limit = 4) {
  const ix = loadIndex();
  const terms = [...new Set(tokens(question))];
  if (!terms.length) return { hits: [], cover: 0 };
  const maxIdf = Math.log(1 + (ix.len.length + 0.5) / 0.5);
  const scores = new Map(), matched = new Map();
  for (const t of terms) {
    const post = postings(ix, t);
    if (!post) continue;
    const idf = ix.idf[t];
    for (const [d, tf] of post) {
      const s = ix.w[d] * idf * (tf * (K1 + 1)) / (tf + K1 * (1 - B + B * ix.len[d] / ix.avg));
      scores.set(d, (scores.get(d) || 0) + s);
      matched.set(d, (matched.get(d) || 0) + idf);
    }
  }
  const total = terms.reduce((sum, t) => sum + (ix.idf[t] ?? maxIdf), 0);
  const ranked = [...scores.entries()].sort((a, b) => b[1] - a[1]);
  const hits = [], seen = new Set();
  for (const [d, score] of ranked) {
    const text = TEXT.slice(ix.off[d], ix.off[d + 1]);
    if (seen.has(ix.u[d] + text.slice(0, 40))) continue;
    seen.add(ix.u[d] + text.slice(0, 40));
    hits.push({ title: ix.t[d], url: ix.u[d], text, score, cover: matched.get(d) / total });
    if (hits.length === limit) break;
  }
  return { hits, cover: hits.length ? hits[0].cover : 0 };
}

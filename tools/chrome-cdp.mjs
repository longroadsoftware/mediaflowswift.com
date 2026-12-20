/* A small Chrome DevTools Protocol client: headless Chrome for the tests that walk a customer's path in a real
   browser (ask-path-test.mjs, download-goal-path-test.mjs, manual-anchor-path-test.mjs).
   CHROME=/path/to/chrome overrides the browser (default google-chrome). */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Starts Chrome with one blank tab. Returns { page(method, params), on(handler), js(expr), until(expr, ms), close() }:
    page sends a command to the tab, on gets every event, js evaluates in the tab (awaiting a promise) and returns
    the value, until polls js until it is truthy or `wait` ms pass. */
export async function chrome({ name = "test", wait = 15000 } = {}) {
  const bin = process.env.CHROME || "google-chrome";
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `${name}-chrome-`));
  const proc = spawn(bin, ["--headless=new", "--no-sandbox", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
    "--remote-debugging-port=0", `--user-data-dir=${dir}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const wsUrl = await new Promise((resolve, reject) => {
    let err = "";
    proc.stderr.on("data", (d) => { err += d; const m = err.match(/DevTools listening on (ws:\S+)/); if (m) resolve(m[1]); });
    proc.on("exit", () => reject(new Error("Chrome did not start: " + err.slice(0, 300))));
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let id = 0;
  const waiting = new Map(), handlers = [];
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && waiting.has(m.id)) { const [res, rej] = waiting.get(m.id); waiting.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
    else handlers.forEach((h) => h(m));
  });
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    waiting.set(++id, [res, rej]);
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);
  const js = async (expr) => {
    const r = await page("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || expr);
    return r.result.value;
  };
  const until = async (expr, ms = wait) => {
    for (const end = Date.now() + ms; Date.now() < end; await sleep(100)) if (await js(expr)) return true;
    return false;
  };
  const close = () => { try { proc.kill(); } catch (e) { /* gone */ } setTimeout(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }), 500); };
  return { page, on: (h) => handlers.push(h), js, until, close };
}

// Stand-ins for the two outside services the contact Worker talks to, so the
// tests run with plain node and no install: Cloudflare siteverify and the
// Purelymail SMTP socket. Shared by guard.test.mjs and contact-path.test.mjs.
import { registerHooks } from "node:module";

// A placeholder, not a real key: siteverify is faked below.
export const FAKE_KEY = "placeholder-for-tests";

export function testEnv(extra = {}) {
  const env = { SMTP_USER: "forms", SMTP_PASSWORD: FAKE_KEY, ...extra };
  env.TURNSTILE_SECRET = FAKE_KEY;
  return env;
}

// A fetch that answers siteverify with `body` and records each call.
export function fakeSiteverify(body, ok = true) {
  const calls = [];
  const fn = async (url, init) => {
    calls.push({ url, init });
    return { ok, json: async () => body };
  };
  fn.calls = calls;
  return fn;
}

export const GOOD_ANSWER = { success: true, hostname: "mediaflowswift.com", action: "contact" };

// An SMTP server that says yes to everything and records what it was sent.
// connections counts how many times the Worker opened a socket at all.
export const smtp = { connections: 0, lines: [], reset() { this.connections = 0; this.lines = []; } };

function fakeSocket() {
  smtp.connections++;
  let push;
  const readable = new ReadableStream({ start(c) { push = (s) => c.enqueue(new TextEncoder().encode(s)); } });
  push("220 fake smtp ready\r\n");
  const writable = new WritableStream({
    write(chunk) {
      const text = new TextDecoder().decode(chunk);
      smtp.lines.push(text);
      push(text.startsWith("DATA") ? "354 go ahead\r\n" : "250 ok\r\n");
    },
  });
  return { readable, writable };
}

// index.js imports connect from "cloudflare:sockets", which only exists on
// Cloudflare. Point that import at fakeSocket before loading the Worker.
globalThis.__fakeConnect = fakeSocket;
registerHooks({
  resolve(spec, ctx, next) {
    if (spec !== "cloudflare:sockets") return next(spec, ctx);
    return {
      url: "data:text/javascript,export const connect = (...a) => globalThis.__fakeConnect(...a);",
      shortCircuit: true,
    };
  },
});

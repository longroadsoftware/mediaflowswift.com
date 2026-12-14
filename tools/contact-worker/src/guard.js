// Checks a contact form request must pass before anything is sent (LRS-7877).
// Everything the page sends can be forged by a script, so the one check that
// counts is Cloudflare Turnstile, verified here on the server.

export const MAX_BODY_BYTES = 20000;

const SITE_HOSTS = new Set(["mediaflowswift.com", "www.mediaflowswift.com"]);
const LOCAL = /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/;
const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

// Localhost is allowed only when ALLOW_LOCALHOST=1 (.dev.vars for wrangler dev).
export function allowedOrigin(origin, env = {}) {
  origin = origin || "";
  if (/^https:\/\//.test(origin) && SITE_HOSTS.has(origin.slice(8))) return origin;
  if (env.ALLOW_LOCALHOST === "1" && LOCAL.test(origin)) return origin;
  return "";
}

// Reads the body but stops once it passes max bytes, whatever Content-Length says.
// Returns the text, or null when it is too long.
export async function readCapped(request, max = MAX_BODY_BYTES) {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const parts = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > max) {
      try { await reader.cancel(); } catch (e) { /* already closed */ }
      return null;
    }
    parts.push(value);
  }
  const all = new Uint8Array(total);
  let at = 0;
  for (const part of parts) { all.set(part, at); at += part.byteLength; }
  return new TextDecoder().decode(all);
}

// True only when Cloudflare says the token is good and was made on our site.
// No secret set means no check is possible, so nothing passes.
export async function verifyTurnstile(token, env, ip, fetchFn = fetch) {
  if (!env.TURNSTILE_SECRET) return false;
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const form = new FormData();
  form.append("secret", env.TURNSTILE_SECRET);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  try {
    const res = await fetchFn(VERIFY_URL, { method: "POST", body: form });
    if (!res.ok) return false;
    const out = await res.json();
    return out.success === true && SITE_HOSTS.has(out.hostname || "")
      && (!out.action || out.action === "contact");
  } catch (e) {
    return false;
  }
}

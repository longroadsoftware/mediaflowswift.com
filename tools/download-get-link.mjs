/* The /get link download.html's own script gives its button, worked out without a browser: the page's script runs
   against a tiny fake page. Used by cloudflare/traffic.test.mjs and tools/guide-path-test.mjs; the real click in
   Chrome is tools/download-goal-path-test.mjs. */

/** html: download.html as served; search: its address's query; servedHref: the button's href as served. */
export async function getLink(html, search, servedHref) {
  const script = html.match(/<script>\s*(\/\* The same manifest[^]*?)<\/script>/)[1];
  const el = (attrs = {}) => ({ attrs, hidden: false, textContent: "", dataset: {},
    getAttribute(k) { return this.attrs[k]; }, removeAttribute(k) { delete this.attrs[k]; } });
  const els = { version: el(), meta: el(), get: el({ href: servedHref }), status: el(), sha: el(), check: el() };
  const document = { getElementById: (id) => els[id] };
  const location = { search, href: "https://mediaflowswift.com/download.html" + search };
  const fetch = async () => ({ ok: true, json: async () => ({ version: "1.12.0", url: "https://x/y.zip", size: 1e7 }) });
  new Function("document", "location", "fetch", "URL", "URLSearchParams", script)(document, location, fetch, URL, URLSearchParams);
  for (let i = 0; i < 5; i++) await new Promise((r) => setImmediate(r));
  return els.get.href;
}

/**
 * "Ask a question" in every page's footer, after Support (LRS-7798), added by the site Worker so the many hand-made
 * footers need no edit. Not on any thank-you or key page (checkout), in the root or a folder (a future
 * proof-copy/thanks.html too). The link only goes to the contact page until site.js, on click, loads the helper.
 * Kept out of worker.js: Cloudflare refuses a Worker whose main module exports anything but handlers (a string such as
 * ASK_LINK stops the whole site Worker from starting; tools/worker-pages-test.mjs runs it in the real runtime).
 */
export const ASK_LINK = '<a href="/contact.html" data-ask-open>Ask a question</a>';
export function askInFooter(resp, path, Rewriter = HTMLRewriter) {
  if (/(?:^|\/)(thanks|key)(\.html)?$/.test(path)) return resp;
  return new Rewriter().on('footer nav a[href="/support.html"]', { element(el) { el.after(ASK_LINK, { html: true }); } }).transform(resp);
}

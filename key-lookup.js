/* Fetches a licence key with the transaction number and the buyer's email (LON-7267, audit M3). The number
 * alone is no longer enough: it is on receipts and in support mail. Used by thanks.html and key.html. */
window.MediaFlowKey = (function () {
  var STORE = "mfs:buyer";   // written by remember(), which pricing.js calls at checkout.completed

  function answer(r) { return r.json().then(function (body) { return { status: r.status, body: body }; }); }

  /** POST /key {transaction_id, email}. A licence service that does not have that route yet answers "not_found",
   *  or its browser preflight fails so the request rejects; only then is the old lookup by number alone used,
   *  which that service still answers. A wrong email gets a different error and never reaches it. */
  function lookup(base, txn, email) {
    function byNumber() {
      return window.fetch(base + "/key?transaction_id=" + encodeURIComponent(txn), { cache: "no-store", referrerPolicy: "origin" }).then(answer);
    }
    function orOld(res) { return res.status === 404 && res.body && res.body.error === "not_found" ? byNumber() : res; }
    return window.fetch(base + "/key", { method: "POST", cache: "no-store", referrerPolicy: "origin",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify({ transaction_id: txn, email: email }) })
      .then(function (r) { return answer(r).then(orOld); }, byNumber);   // the old lookup runs at most once
  }

  /** The checkout's email, kept in this tab only (sessionStorage) so the thank-you page can send it. Never in the address. */
  function remember(txn, email) {
    try { if (txn && email) window.sessionStorage.setItem(STORE, JSON.stringify({ txn: txn, email: email })); } catch (e) { /* storage off */ }
  }

  /** The email remembered for this transaction number, or "". */
  function recall(txn) {
    try {
      var kept = JSON.parse(window.sessionStorage.getItem(STORE) || "null");
      return kept && kept.txn === txn && typeof kept.email === "string" ? kept.email : "";
    } catch (e) { return ""; }
  }

  /** One check for every page: something@domain.tld. The licence service checks again. */
  function isEmail(text) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text); }

  return { lookup: lookup, remember: remember, recall: recall, isEmail: isEmail };
})();

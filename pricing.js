/* Plans section: local prices from Paddle, a monthly/yearly/forever toggle, and Buy buttons that open
 * Paddle's overlay checkout for exactly the price shown. Reads paddle-config.js.
 * Only Paddle's own formatted prices (before tax, matching the catalog) are displayed; nothing is calculated or reformatted here. */
(function () {
  var cfg = window.MediaFlowPaddle;
  var notice = document.getElementById("paddle-notice");
  var buttons = document.querySelectorAll("[data-buy]");
  var amounts = document.querySelectorAll("[data-price-for]");
  var pers = document.querySelectorAll("[data-per]");
  var choices = document.querySelectorAll(".billing-choice");
  var period = "month"; // monthly first (Mike, 2026-12-06)
  var per = { month: "a month", year: "a year", forever: "once" };
  var prices = {}; // price id -> Paddle's formatted price before tax
  var ready = false;

  /* A link may carry ?email=... to fill in Paddle's checkout. Read it once, keep it in memory, and take it
   * out of the address bar now: analytics.js is deferred, so it runs after this, and Google Analytics and
   * Reddit's pixel both send the page address. Without this they would receive the buyer's email. */
  var prefillEmail = (function () {
    var email = window.MediaFlowUrl.takeParams(["email"]).email;
    return email && window.MediaFlowKey.isEmail(email) ? email : null;
  })();

  /* A link may carry ?discount=CODE (the /education/ page sends a one-time school code this way) and
   * ?period=year to start on the yearly prices, which that code is limited to. The app's Start Free Trial
   * (MediaFlowSwift 1.14, LON-6795) opens this page with ?claim=<32 hex>, a random one-time token: Paddle carries
   * it to the license service, which hands the app the new key for it.
   * A checkout the app made (switching plans) arrives as ?_ptxn=<transaction id>. Paddle.js would open it from
   * the address by itself, but the id must not reach Google or Reddit either, so it is taken out here, before
   * Paddle.Initialize and analytics.js, and openLinked() opens it.
   * All three leave the address bar for the same reason as the email, and stay in this tab's history entry so a
   * reload keeps them (taken in one call: each call replaces what the last one kept). */
  var kept = window.MediaFlowUrl.takeParams(["discount", "_ptxn", "claim"], true);
  var linkDiscount = /^[A-Za-z0-9]{1,32}$/.test(kept.discount || "") ? kept.discount : null;
  var linkTransaction = /^txn_[a-z0-9]+$/.test(kept._ptxn || "") ? kept._ptxn : null;
  // null: an ordinary visit. "": a claim that is not a token, so the trial checkout stops (LRS-9470).
  var claim = kept.claim === undefined ? null : /^[0-9a-f]{32}$/.test(kept.claim) ? kept.claim : "";
  var trialCheckout = false; // the last opened checkout was the 14-day card-up-front trial
  var yearOnly = new URLSearchParams(window.location.search).get("period") === "year";
  if (yearOnly) period = "year";

  function say(text) {
    notice.textContent = text;
    notice.hidden = !text;
  }

  function refuse(reason) {
    say("Prices are not available right now (" + reason + "). Email support@mediaflowswift.com and we will sort it out.");
    amounts.forEach(function (el) { el.textContent = "—"; });
    buttons.forEach(function (b) { b.disabled = true; });
  }

  function priceId(tier) {
    return cfg.environment().prices[tier][period];
  }

  /** The same plan with the 14-day trial (LON-6793), or null when this environment has none for it. */
  function trialPriceId(tier) {
    var trial = cfg.environment().trialPrices;
    return (trial && trial[tier] && trial[tier][period]) || null;
  }

  function render() {
    amounts.forEach(function (el) {
      var id = priceId(el.getAttribute("data-price-for"));
      el.textContent = prices[id] || "…";
    });
    pers.forEach(function (el) { el.textContent = per[period]; });
    choices.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-period") === period)); });
    buttons.forEach(function (b) { b.disabled = !ready || !prices[priceId(b.getAttribute("data-buy"))]; });
  }

  function theme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  /* mark: "trial" (a hint only: thanks.html says "trial" once the key is back), "changed" (a plan change: same key
   * as before, so the page has none to fetch), or null for an ordinary purchase. */
  function thanksUrl(transactionId, mark) {
    var url = new URL("/thanks.html", window.location.origin);
    if (cfg.isSandbox()) url.searchParams.set("sandbox", "1");
    if (transactionId) url.searchParams.set("_ptxn", transactionId);
    if (mark) url.searchParams.set(mark, "1");
    return url.toString();
  }

  /* Tell analytics.js that a checkout finished, before we leave for the thank-you page (which never
   * loads analytics). It decides whether anything is sent: only with the visitor's analytics yes, and
   * not for a $0 order. Only the total paid and its currency leave here: never the transaction number,
   * the customer, their email or address (Mike, 2026-12-11: value/currency only). Each checkout is
   * reported once, even if Paddle repeats the event. Sandbox checkouts are tests, not sales. */
  var reported = {};
  function reportPurchase(data) {
    if (cfg.isSandbox() || !data) return;
    var key = data.transaction_id || data.id;
    if (!key || reported[key]) return; // no id: we can't promise once, so don't report it
    reported[key] = true;
    var detail = {
      total: data.totals && typeof data.totals.total === "number" ? data.totals.total : null,
      currency: typeof data.currency_code === "string" ? data.currency_code : null
    };
    try {
      document.dispatchEvent(new CustomEvent("mfs:purchase", { detail: detail }));
    } catch (e) { /* an old browser without CustomEvent: the redirect still happens */ }
  }

  function open(tier) {
    // No successUrl here: Paddle does not add the transaction number to it, and the thank-you page needs it.
    // The checkout.completed event below carries the number, and we go to the thank-you page ourselves.
    var open = { items: [{ priceId: priceId(tier), quantity: 1 }],
      settings: { displayMode: "overlay", variant: "one-page", theme: theme(), showAddDiscounts: true } };
    // With a claim, only the trial is sold: never the no-trial price to someone who came for the trial (LRS-9470).
    if (claim !== null) {
      if (!claim) return say("This free trial link is incomplete, so no checkout was opened. Click Start Free Trial in the app again, or email support@mediaflowswift.com.");
      var trialId = trialPriceId(tier);
      if (!trialId) return say("The free trial checkout is not available right now, so no checkout was opened. Email support@mediaflowswift.com and we will sort it out.");
      open.items = [{ priceId: trialId, quantity: 1 }];
      open.customData = { claim_token: claim };
    }
    trialCheckout = claim !== null;
    if (prefillEmail) open.customer = { email: prefillEmail };
    // A code in the link (?discount=CODE) is applied before the checkout opens; the field stays for typing one.
    // A link with ?period=year carries a yearly-only code, so a visitor who switched to monthly checks out without it.
    if (linkDiscount && (period === "year" || !yearOnly)) open.discountCode = linkDiscount;
    Paddle.Checkout.open(open);
  }

  /* Paid: forget the link's checkout, so Back from the thank-you page doesn't open it again. */
  function forgetLinked() {
    window.MediaFlowUrl.forgetParams(["_ptxn"]);
  }

  /* The checkout a link brought, as it was made: its price, credit and plan-change mark are on the transaction. */
  function openLinked() {
    if (linkTransaction) Paddle.Checkout.open({ transactionId: linkTransaction, settings: { displayMode: "overlay", theme: theme() } });
  }

  function loadPrices() {
    var env = cfg.environment();
    var items = [];
    cfg.tiers.forEach(function (t) {
      items.push({ priceId: env.prices[t.id].month, quantity: 1 });
      items.push({ priceId: env.prices[t.id].year, quantity: 1 });
      if (cfg.hasForever()) items.push({ priceId: env.prices[t.id].forever, quantity: 1 });
    });
    // No address: Paddle works out the visitor's country and currency itself.
    Paddle.PricePreview({ items: items }).then(function (result) {
      result.data.details.lineItems.forEach(function (item) {
        prices[item.price.id] = item.formattedTotals.subtotal;
      });
      ready = true;
      render();
    }).catch(function (error) {
      console.error("PricePreview failed", error);
      refuse("the price service did not answer");
    });
  }

  choices.forEach(function (c) {
    c.addEventListener("click", function () { period = c.getAttribute("data-period"); render(); });
  });
  buttons.forEach(function (b) {
    b.addEventListener("click", function () { open(b.getAttribute("data-buy")); });
  });

  if (!cfg) return refuse("the plan list is missing");
  var missing = cfg.missing();
  if (missing) return refuse(missing);
  // The Forever choice appears only once both one-time prices exist in this environment.
  // A trial visit (?claim=) never offers it: only the trial is sold then, and Forever has none.
  cfg.trialVisit = claim !== null; // forever.js, which runs next, then leaves the page's Forever lines hidden too
  choices.forEach(function (c) { if (c.getAttribute("data-period") === "forever") c.hidden = !cfg.hasForever() || cfg.trialVisit; });
  if (!window.Paddle) return refuse("the payment script did not load");

  if (cfg.isSandbox()) {
    Paddle.Environment.set("sandbox");
    say("Sandbox: test prices and test cards only. Nothing here is a real purchase.");
  }
  Paddle.Initialize({
    token: cfg.environment().token,
    eventCallback: function (event) {
      if (event.name === "checkout.completed") {
        var txn = event.data && (event.data.transaction_id || event.data.id);
        reportPurchase(event.data);
        forgetLinked();
        // The thank-you page sends this email with the number: the number alone no longer gets the key (LON-7267).
        // Kept in this tab only (key-lookup.js); never in the address.
        window.MediaFlowKey.remember(txn, event.data && event.data.customer && event.data.customer.email);
        // A checkout the app made to change a plan (the license service marks it) keeps the buyer's key.
        var planChange = Boolean(event.data && event.data.custom_data && event.data.custom_data.plan_change);
        // Kept now: opening another plan before the redirect below would change trialCheckout (LRS-10223).
        var trial = trialCheckout && !planChange;
        // The claim token is one-time: going back to the plans in this tab and buying again must not reuse it (LRS-9716).
        if (trial) { claim = null; window.MediaFlowUrl.forgetParams(["claim"]); }
        say(planChange ? "Payment complete." : trial ? "Your free trial has started. Fetching your license key…" : "Payment complete. Fetching your license key…");
        setTimeout(function () { window.location.href = thanksUrl(txn, planChange ? "changed" : trial ? "trial" : null); }, 1500);
      }
      if (event.name === "checkout.error" || event.name === "checkout.payment-error") console.warn(event.name, event);
    }
  });
  render();
  loadPrices();
  openLinked();
})();

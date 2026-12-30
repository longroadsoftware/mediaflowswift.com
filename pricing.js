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
   * ?period=year to start on the yearly prices, which that code is limited to. The code leaves the address
   * bar for the same reason as the email, and stays in this tab's history entry so a reload keeps it.
   * A checkout the app made (switching plans) arrives as ?_ptxn=<transaction id>. Paddle.js would open it from
   * the address by itself, but the id must not reach Google or Reddit either, so it is taken out here, before
   * Paddle.Initialize and analytics.js, and openLinked() opens it. */
  var kept = window.MediaFlowUrl.takeParams(["discount", "_ptxn"], true);
  var linkDiscount = /^[A-Za-z0-9]{1,32}$/.test(kept.discount || "") ? kept.discount : null;
  var linkTransaction = /^txn_[a-z0-9]+$/.test(kept._ptxn || "") ? kept._ptxn : null;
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

  function thanksUrl(transactionId, planChange) {
    var url = new URL("/thanks.html", window.location.origin);
    if (cfg.isSandbox()) url.searchParams.set("sandbox", "1");
    if (transactionId) url.searchParams.set("_ptxn", transactionId);
    if (planChange) url.searchParams.set("changed", "1"); // same key as before, so the page has none to fetch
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
    if (prefillEmail) open.customer = { email: prefillEmail };
    // A code in the link (?discount=CODE) is applied before the checkout opens; the field stays for typing one.
    // A link with ?period=year carries a yearly-only code, so a visitor who switched to monthly checks out without it.
    if (linkDiscount && (period === "year" || !yearOnly)) open.discountCode = linkDiscount;
    Paddle.Checkout.open(open);
  }

  /* Paid: forget the link's checkout, so Back from the thank-you page doesn't open it again. */
  function forgetLinked() {
    try {
      var state = window.history.state;
      if (!state || !state.taken || !state.taken._ptxn) return;
      var taken = Object.assign({}, state.taken);
      delete taken._ptxn;
      window.history.replaceState(Object.assign({}, state, { taken: taken }), "");
    } catch (e) { /* no history API: nothing kept */ }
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
  choices.forEach(function (c) { if (c.getAttribute("data-period") === "forever") c.hidden = !cfg.hasForever(); });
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
        say(planChange ? "Payment complete." : "Payment complete. Fetching your license key…");
        setTimeout(function () { window.location.href = thanksUrl(txn, planChange); }, 1500);
      }
      if (event.name === "checkout.error" || event.name === "checkout.payment-error") console.warn(event.name, event);
    }
  });
  render();
  loadPrices();
  openLinked();
})();

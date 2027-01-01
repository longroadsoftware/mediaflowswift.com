/* Shows what a page says about Forever only once it can be bought: everything marked data-forever stays hidden
 * until both one-time price ids are in paddle-config.js for this environment, and on a trial visit from the app
 * (pricing.js sets trialVisit), where only the trial is sold. On the live site it then adds the two
 * Forever offers to the home page's structured data, which search engines read. Loads after paddle-config.js. */
(function () {
  var cfg = window.MediaFlowPaddle;
  if (!cfg || !cfg.hasForever() || cfg.trialVisit) return;
  document.querySelectorAll("[data-forever]").forEach(function (el) { el.hidden = false; });
  if (cfg.isSandbox()) return; // test prices are not an offer
  document.querySelectorAll('script[type="application/ld+json"]').forEach(function (el) {
    var data = JSON.parse(el.textContent);
    if (data["@type"] !== "SoftwareApplication" || !data.offers) return;
    data.offers.push(
      { "@type": "Offer", name: "Studio (Forever, one-time)", price: "149.00", priceCurrency: "USD" },
      { "@type": "Offer", name: "Studio Pro (Forever, one-time)", price: "299.00", priceCurrency: "USD" });
    el.textContent = JSON.stringify(data);
  });
})();

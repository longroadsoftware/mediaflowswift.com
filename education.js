/* The /education/ page (LRS-7619): a school email address gets a 6-digit code from the licence service
 * (POST /edu/start), the code gets a one-time Paddle discount (POST /edu/verify), and the visitor goes on to
 * the yearly plans with ?discount=<that code>, which pricing.js applies when the checkout opens.
 * The address is sent in a POST body only, never in the page address, and is not kept by this page. */
(function () {
  var cfg = window.MediaFlowPaddle;
  var askForm = document.getElementById("edu-ask");
  var codeForm = document.getElementById("edu-code");
  var emailEl = document.getElementById("edu-email");
  var codeEl = document.getElementById("edu-digits");
  var sendBtn = document.getElementById("edu-send");
  var checkBtn = document.getElementById("edu-check");
  var sentTo = document.getElementById("edu-sent-to");
  var status = document.getElementById("edu-status");
  var email = "";

  function say(text) { status.textContent = text; status.hidden = !text; }

  function post(path, body) {
    var base = cfg && cfg.environment().licenceService;
    if (!base) return Promise.reject(new Error("no licence service"));
    return window.fetch(base + path, { method: "POST", cache: "no-store", referrerPolicy: "origin",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (b) { return { status: r.status, body: b || {} }; }); });
  }

  /* The service's own message is shown as given; these cover a reply without one. */
  function trouble(res) {
    return (res.body && res.body.message) || "That didn't work. Try again in a minute, or email support@mediaflowswift.com.";
  }
  function offline() {
    say("We couldn't reach the discount service. Try again in a minute, or email support@mediaflowswift.com.");
  }

  /** Where the code goes: the home page's plans, yearly, with the discount; sandbox=1 carries through. */
  function plansUrl(code) {
    var url = new URL("/", window.location.origin);
    if (cfg.isSandbox()) url.searchParams.set("sandbox", "1");
    url.searchParams.set("discount", code);
    url.searchParams.set("period", "year");
    url.hash = "plans";
    return url.toString();
  }

  /* Coming back with the Back button shows the page as it was left ("Taking you to the yearly plans…",
   * button off); make it usable again. */
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) { checkBtn.disabled = false; say(""); }
  });

  askForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var typed = emailEl.value.trim();
    if (!window.MediaFlowKey.isEmail(typed)) return say("Enter your school email address.");
    sendBtn.disabled = true;
    say("Sending your code…");
    post("/edu/start", { email: typed }).then(function (res) {
      sendBtn.disabled = false;
      if (!(res.body.ok && res.status === 200)) return say(trouble(res));
      email = typed;
      sentTo.textContent = typed;
      codeForm.hidden = false;
      say("");
      codeEl.focus && codeEl.focus();
    }, function () { sendBtn.disabled = false; offline(); });
  });

  codeForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var code = codeEl.value.replace(/\s+/g, "");
    if (!/^\d{6}$/.test(code)) return say("The code is the 6 digits in the email we just sent.");
    if (!email) return say("Enter your school email address first.");
    checkBtn.disabled = true;
    say("Checking…");
    post("/edu/verify", { email: email, code: code }).then(function (res) {
      if (res.status === 200 && res.body.ok && /^[A-Za-z0-9]{1,32}$/.test(res.body.code || "")) {
        say("That's it. Taking you to the yearly plans with your discount…");
        window.location.href = plansUrl(res.body.code);
        return;
      }
      checkBtn.disabled = false;
      say(trouble(res));
    }, function () { checkBtn.disabled = false; offline(); });
  });
})();

/* The "Ask a question" panel (LRS-7798). site.js loads this file, and this file loads ask.css, only when
   someone clicks an [data-ask-open] link, so a page view never fetches either. Questions go to /api/ask
   (cloudflare/ask.js); nothing is kept in cookies or storage, and the chat lives only in this page.
   "Talk to a person" is always in the header. It sends the question (and the chat, only if the box is ticked)
   to the support desk through the contact form's Worker, the same way contact.html does. Since LRS-7882 that
   Worker always checks Cloudflare Turnstile (contact.html's own check, same site key), so the handoff renders
   that same widget, only once the panel is opened, and sends its token along. */
(function () {
  if (window.MFSAsk) return;
  var CONTACT = "https://mediaflow-contact.mediaflow-licence.workers.dev";
  var CONTACT_SITE_KEY = "0x4AAAAAAGvSNymoZRtOcQMg"; // same key and action ("contact") as contact.html
  var TURNSTILE = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  var chat = [];       // [{q, a}] for this page only
  var lastQ = "";
  var pass = "";       // the server's 30-minute pass after a first question passes Turnstile
  var tsKey = null, tsWidget = null, tsToken = "";
  var handWidget = null, handToken = "", handCheck;
  var tsReady = false, tsRequested = false, tsQueue = [];
  var opener = null, root, panel, log, form, box, ask, check, hand, sent, ready = false, busy = false;

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === "class") e.className = attrs[k]; else e.setAttribute(k, attrs[k]);
    }
    if (text) e.textContent = text;
    return e;
  }

  function build() {
    var css = el("link", { rel: "stylesheet", href: "/ask.css" });
    css.onload = function () { ready = true; if (root && root.dataset.want) show(); };
    document.head.appendChild(css);

    root = el("div", { class: "ask-backdrop", hidden: "" });
    panel = el("div", { class: "ask-panel", role: "dialog", "aria-modal": "true", "aria-labelledby": "ask-title", "aria-describedby": "ask-note" });
    var head = el("div", { class: "ask-head" });
    head.appendChild(el("h2", { id: "ask-title" }, "Ask a question"));
    var person = el("button", { type: "button", class: "ask-person" }, "Talk to a person");
    person.addEventListener("click", function () { openHandoff(); });
    var close = el("button", { type: "button", class: "ask-close", "aria-label": "Close" }, "×");
    close.addEventListener("click", hide);
    head.appendChild(person);
    head.appendChild(close);
    panel.appendChild(head);

    panel.appendChild(el("p", { id: "ask-note", class: "ask-note" },
      "This is an AI helper, not a person. It answers from our manual, FAQ and guides and links to the page it used, but it can get things wrong. If you'd rather talk to a person, that button is always up there."));

    log = el("div", { class: "ask-log", "aria-live": "polite" });
    panel.appendChild(log);

    check = el("div", { class: "ask-check", hidden: "" });
    panel.appendChild(check);

    form = el("form", { class: "ask-form" });
    form.appendChild(el("label", { for: "ask-q" }, "Your question"));
    box = el("textarea", { id: "ask-q", rows: "2", maxlength: "500", placeholder: "For example: how do I import from an SD card?" });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : submit(e); }
    });
    form.appendChild(box);
    ask = el("button", { type: "submit", class: "cta" }, "Ask");
    form.appendChild(ask);
    form.addEventListener("submit", submit);
    panel.appendChild(form);

    hand = buildHandoff();
    panel.appendChild(hand);

    var foot = el("p", { class: "ask-foot" }, "We don't keep your questions or the answers. ");
    foot.appendChild(el("a", { href: "/privacy.html#ask-a-question" }, "How the helper handles them"));
    panel.appendChild(foot);

    root.appendChild(panel);
    root.addEventListener("click", function (e) { if (e.target === root) hide(); });
    document.addEventListener("keydown", trap);
    document.body.appendChild(root);

    fetch("/api/ask", { method: "GET" }).then(function (r) { return r.json(); }).then(function (cfg) {
      if (cfg && cfg.turnstile) { tsKey = cfg.turnstile; loadTurnstile(); }
    }).catch(function () {});
  }

  function buildHandoff() {
    var f = el("form", { class: "ask-handoff", hidden: "" });
    f.appendChild(el("h3", { id: "ask-hand-title" }, "Send this to support"));
    f.appendChild(el("p", { class: "ask-hint" }, "A person on the support team reads it and writes back to the email you give. It goes to support@mediaflowswift.com, the same as the contact form, and isn't added to any mailing list."));
    [["ask-name", "Your name", "text", "name"], ["ask-email", "Your email", "email", "email"]].forEach(function (x) {
      f.appendChild(el("label", { for: x[0] }, x[1]));
      var i = el("input", { id: x[0], name: x[3], type: x[2], required: "", autocomplete: x[3], maxlength: x[3] === "email" ? "120" : "80" });
      f.appendChild(i);
    });
    f.appendChild(el("label", { for: "ask-msg" }, "Your message"));
    f.appendChild(el("textarea", { id: "ask-msg", name: "message", rows: "4", required: "", maxlength: "3000" }));
    var lab = el("label", { class: "choice" });
    var tick = el("input", { type: "checkbox", id: "ask-include", name: "include" });
    lab.appendChild(tick);
    lab.appendChild(document.createTextNode(" Include this chat with the AI helper"));
    f.appendChild(lab);
    var hp = el("p", { class: "hp", "aria-hidden": "true" });
    hp.appendChild(el("input", { name: "company_url", type: "text", tabindex: "-1", autocomplete: "off" }));
    f.appendChild(hp);
    handCheck = el("div", { class: "ask-check", hidden: "" });
    f.appendChild(handCheck);
    var row = el("div", { class: "ask-row" });
    row.appendChild(el("button", { type: "submit", class: "cta" }, "Send to support"));
    var back = el("button", { type: "button", class: "cta quiet" }, "Back to questions");
    back.addEventListener("click", closeHandoff);
    row.appendChild(back);
    f.appendChild(row);
    sent = el("p", { class: "ask-sent", role: "status" });
    f.appendChild(sent);
    f.addEventListener("submit", sendHandoff);
    return f;
  }

  /* Loads the Turnstile script at most once, how many widgets ever need it. */
  function whenTurnstileReady(fn) {
    if (window.turnstile) { fn(); return; }
    tsQueue.push(fn);
    if (tsRequested) return;
    tsRequested = true;
    window.MFSAskTurnstileLoaded = function () {
      tsReady = true;
      var q = tsQueue; tsQueue = [];
      q.forEach(function (f) { f(); });
    };
    var s = el("script", { src: TURNSTILE + "&onload=MFSAskTurnstileLoaded", async: "" });
    document.head.appendChild(s);
  }

  function loadTurnstile() {
    check.hidden = false;
    whenTurnstileReady(function () {
      tsWidget = window.turnstile.render(check, {
        sitekey: tsKey, size: "flexible", appearance: "interaction-only",
        callback: function (t) { tsToken = t; },
        "expired-callback": function () { tsToken = ""; },
      });
    });
  }

  /* Only rendered once "Talk to a person" is opened, so nothing of it loads before then (LRS-7946). */
  function ensureHandoffTurnstile() {
    if (handWidget !== null) return;
    handCheck.hidden = false;
    whenTurnstileReady(function () {
      if (handWidget !== null) return;
      handWidget = window.turnstile.render(handCheck, {
        sitekey: CONTACT_SITE_KEY, action: "contact", size: "flexible", appearance: "interaction-only",
        callback: function (t) { handToken = t; },
        "expired-callback": function () { handToken = ""; },
      });
    });
  }

  function resetHandoffCheck() {
    handToken = "";
    if (handWidget !== null && window.turnstile) window.turnstile.reset(handWidget);
  }

  function focusables() {
    return Array.prototype.filter.call(panel.querySelectorAll("a[href], button, textarea, input:not([tabindex='-1']), iframe"),
      function (x) { return !x.disabled && x.offsetParent !== null; });
  }

  function trap(e) {
    if (!root || root.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); hide(); return; }
    if (e.key !== "Tab") return;
    var f = focusables();
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
  }

  function show() {
    root.hidden = false;
    delete root.dataset.want;
    document.documentElement.classList.add("ask-open");
    (hand.hidden ? box : hand.querySelector("input")).focus();
  }

  function hide() {
    root.hidden = true;
    document.documentElement.classList.remove("ask-open");
    if (opener && opener.focus) opener.focus();
  }

  function open(from) {
    opener = from || document.activeElement;
    if (!root) build();
    if (ready) show(); else root.dataset.want = "1";
  }

  function add(cls, text) {
    var item = el("div", { class: "ask-msg " + cls });
    String(text).split(/\n{2,}/).forEach(function (p) { item.appendChild(el("p", {}, p)); });
    log.appendChild(item);
    log.scrollTop = log.scrollHeight;
    return item;
  }

  function answer(res, q) {
    var item = add("ask-a ask-" + (res.kind || "error"), res.text || "");
    if (res.links && res.links.length) {
      var from = el("p", { class: "ask-from" }, res.kind === "answer" ? "From: " : "See: ");
      res.links.forEach(function (l, i) {
        if (i) from.appendChild(document.createTextNode(" · "));
        from.appendChild(el("a", { href: l.url }, l.title));
      });
      item.appendChild(from);
    }
    if (res.kind && res.kind !== "answer" && res.kind !== "verify") {
      var b = el("button", { type: "button", class: "cta ask-send" }, "Send this to support");
      b.addEventListener("click", function () { openHandoff(q); });
      item.appendChild(b);
    }
    chat.push({ q: q, a: res.text || "" });
  }

  function submit(e) {
    if (e && e.preventDefault) e.preventDefault();
    var q = box.value.replace(/\s+/g, " ").trim();
    if (!q || busy) return;
    if (tsKey && !pass && !tsToken) { add("ask-a ask-verify", "Please finish the quick check above the question box, then ask again."); return; }
    busy = true;
    ask.disabled = true;
    lastQ = q;
    add("ask-q", q);
    box.value = "";
    var wait = add("ask-a ask-wait", "Looking through the manual…");
    var body = { q: q };
    if (pass) body.pass = pass; else if (tsToken) body.ts = tsToken;
    fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); })
      .catch(function () { return { kind: "error", text: "Something went wrong on my end. Try again in a minute, or send your question to a person." }; })
      .then(function (res) {
        wait.remove();
        if (res.pass) { pass = res.pass; check.hidden = true; }
        if (res.kind === "verify" && tsWidget !== null && window.turnstile) { tsToken = ""; window.turnstile.reset(tsWidget); }
        answer(res, q);
        busy = false;
        ask.disabled = false;
        box.focus();
      });
  }

  function openHandoff(q) {
    var msg = hand.querySelector("#ask-msg");
    if (!msg.value) msg.value = q || lastQ || "";
    sent.textContent = "";
    // The contact Worker accepts a form from 2 seconds to 2 hours after it was opened.
    if (!(Date.now() - Number(hand.dataset.started) < 90 * 60 * 1000)) hand.dataset.started = String(Date.now());
    hand.hidden = false;
    form.hidden = true;
    ensureHandoffTurnstile();
    hand.querySelector("input").focus();
  }

  function closeHandoff() {
    hand.hidden = true;
    form.hidden = false;
    box.focus();
  }

  /* What the support desk receives: the visitor's own message, then (only if ticked) the chat, newest kept. */
  function message() {
    var text = hand.querySelector("#ask-msg").value.trim();
    var out = text + "\n\n(Sent from the Ask a question helper on " + location.pathname + ")";
    if (hand.querySelector("#ask-include").checked && chat.length) {
      var lines = chat.map(function (c) { return "Q: " + c.q + "\nAI: " + c.a; });
      var tail = "";
      for (var i = lines.length - 1; i >= 0 && (out + tail).length + lines[i].length < 3900; i--) tail = "\n\n" + lines[i] + tail;
      out += "\n\nThe chat with the AI helper:" + tail;
    }
    return out;
  }

  function sendHandoff(e) {
    e.preventDefault();
    if (!handToken) { sent.textContent = "The check that you're a person hasn't finished yet. Give it a few seconds, then press Send again."; return; }
    var btn = hand.querySelector("button[type=submit]");
    btn.disabled = true;
    sent.textContent = "Sending…";
    var email = hand.querySelector("#ask-email").value.trim();
    var token = handToken;
    fetch(CONTACT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic: "help",
        name: hand.querySelector("#ask-name").value.trim(),
        email: email,
        message: message(),
        company_url: hand.querySelector("input[name=company_url]").value,
        started: Number(hand.dataset.started),
        turnstile: token,
      }),
    }).then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (res) {
        if (res && res.ok) {
          sent.textContent = "Sent. Someone on the support team will write back to " + email + ".";
          hand.querySelector("#ask-msg").value = "";
        } else {
          sent.textContent = (res && res.error) || "That didn't send. Write to support@mediaflowswift.com instead.";
        }
      })
      .catch(function () { sent.textContent = "That didn't send. Write to support@mediaflowswift.com instead."; })
      .then(function () { btn.disabled = false; resetHandoffCheck(); });
  }

  window.MFSAsk = {
    open: function (from) {
      open(from);
      if (!hand.dataset.started) hand.dataset.started = String(Date.now());
    },
    send: openHandoff,
  };
  window.MFSAsk.open(window.MFSAskOpener);
})();

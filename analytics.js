/* Analytics (Google Analytics and Reddit's ad pixel). In the EU, the rest
   of the EEA, the UK and Switzerland it is off until the visitor says yes
   (Mike, 2026-11-13: ask only where the law asks).

   No Google or Reddit code is in any page of this site; this file loads them.
   The site's Cloudflare Worker sets data-ask on this script tag from the
   visitor's country: "1" = ask first (EU/EEA/UK/CH, or country unknown),
   "0" = elsewhere. No data-ask (a copy served some other way) = ask first.

   Where we ask: nothing loads until the visitor presses Yes on the notice; no
   answer counts as no. Elsewhere: Google Analytics and the Reddit pixel load
   without a notice, unless the browser sends Global Privacy Control or Do Not
   Track, or the visitor has turned it off ("Don't count my visits" in the
   footer, or the privacy page). Answers are kept in localStorage, which sets
   no cookie.

   Pages load it with the measurement id on the tag:
     <script src="/analytics.js" data-ga="G-XXXXXXX" defer></script>
   An optional data-privacy="..." sets where the notice's link points,
   for the site whose privacy page lives on another domain.
*/
(function () {
  var tag = document.currentScript || document.querySelector("script[data-ga]");
  var id = tag && tag.getAttribute("data-ga");
  if (!id) return;
  var privacyUrl = (tag && tag.getAttribute("data-privacy")) || "/privacy.html";
  var store = "analytics-consent";
  var loaded = false;
  /* Ask first unless the Worker said this visitor is outside the EU/EEA/UK/CH. */
  var mustAsk = !(tag && tag.getAttribute("data-ask") === "0");
  /* The browser's own "don't track me" settings (Global Privacy Control, Do Not Track). */
  var browserSaysNo = navigator.globalPrivacyControl === true ||
    navigator.doNotTrack === "1" || window.doNotTrack === "1";

  /* Delete cookies on the host and on the registrable domain. Google and
     Reddit set theirs on the registrable domain, not on the host, so clearing
     location.hostname alone would miss them if this site were ever served from
     www. The two-label guess is right for mediaflowswift.com; it would be
     wrong for a suffix like co.uk. */
  function clearCookies(names) {
    var labels = location.hostname.split(".");
    var registrable = labels.length > 2 ? labels.slice(-2).join(".") : location.hostname;
    for (var i = 0; i < names.length; i++) {
      document.cookie = names[i] + "=; Max-Age=0; path=/";
      document.cookie = names[i] + "=; Max-Age=0; path=/; domain=" + location.hostname;
      document.cookie = names[i] + "=; Max-Age=0; path=/; domain=." + registrable;
    }
  }

  /* Reddit's ad pixel (Mike, 2026-12-11): tells Reddit which visits came from
     our Reddit ads and what they did next (a page view, a download, opening
     checkout, buying), so those ads can be measured. Same yes as Google Analytics:
     it loads only when they load and stops when they stop.
     MEDIAFLOWSWIFT.COM ONLY. longroadsoftware.com has its own copy of this
     file and its privacy page does not name Reddit, so the pixel refuses to
     load on any other host even if this block is copied there.
     Keep Reddit's Event Setup Tool and automatic events OFF for this pixel in
     Ads Manager: after a no, pixel.js stays on the page until a reload, and
     only our own calls are cut off. */
  var rdtId = "a2_k5t64qq8523y";
  var rdtLoaded = false;
  var rdtOn = false;
  var rdtInitSent = false;

  function loadReddit() {
    var host = location.hostname;
    if (host !== "mediaflowswift.com" && !/\.mediaflowswift\.com$/.test(host)) return;
    rdtOn = true;
    if (!rdtLoaded) {
      rdtLoaded = true;
      var p = window.rdt = function () {
        if (p.sendEvent) p.sendEvent.apply(p, arguments);
        else p.callQueue.push(arguments);
      };
      p.callQueue = [];
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://www.redditstatic.com/ads/pixel.js";
      document.head.appendChild(s);
    }
    /* First yes, or yes again after a no that emptied the queue before
       pixel.js arrived: init has to go (again) before the page visit. */
    if (!rdtInitSent) {
      rdtInitSent = true;
      window.rdt("init", rdtId, { optOut: false, useDecimalCurrencyValues: true });
    }
    window.rdt("track", "PageVisit");
  }

  /* A no after a yes: send Reddit nothing more and delete its visitor cookies.
     If pixel.js has not arrived yet, our init and page visit are still waiting
     in its queue and it would send them when it lands, so throw them away. */
  function stopReddit() {
    rdtOn = false;
    if (window.rdt && !window.rdt.sendEvent && window.rdt.callQueue) {
      window.rdt.callQueue.length = 0;
      rdtInitSent = false;
    }
    clearCookies(["_rdt_uuid", "_rdt_cid", "_rdt_em"]);
  }

  /* Our goal names in Reddit's standard events: a trial download is a Lead,
     opening checkout is AddToCart. Other events are not sent to Reddit. */
  function trackReddit(name) {
    if (!rdtOn || !window.rdt) return;
    if (name === "download_clicked") window.rdt("track", "Lead");
    else if (name === "checkout_opened") window.rdt("track", "AddToCart");
  }

  /* A Paddle checkout finished on this page (Mike, 2026-12-11 22:50, via
     Hermes clarify: value/currency only). pricing.js sends "mfs:purchase"
     from Paddle's checkout.completed event, once per checkout, before it moves
     on to the thank-you page (which never loads this file). Reddit gets a
     Purchase with the amount paid and its currency, and nothing else: no
     order or transaction number, no name, email, address or card, and no
     Reddit advanced matching. A $0 order (a trial, a full discount) is not
     sent. Same yes as everything else: off, it sends nothing. */
  function purchaseReddit(event) {
    if (!rdtOn || !window.rdt) return;
    var d = (event && event.detail) || {};
    var value = typeof d.total === "number" ? d.total : NaN;
    var currency = typeof d.currency === "string" ? d.currency : "";
    if (!isFinite(value) || value <= 0) return;
    if (!/^[A-Z]{3}$/.test(currency)) return;
    window.rdt("track", "Purchase", { value: value, currency: currency });
  }
  document.addEventListener("mfs:purchase", purchaseReddit);

  /* What the visitor said on this page, when the browser will not keep it. */
  var saidHere = null;

  function answer() {
    try { return window.localStorage.getItem(store) || saidHere; } catch (e) { return saidHere; }
  }

  function remember(said) {
    saidHere = said;
    try { window.localStorage.setItem(store, said); } catch (e) { /* this page only */ }
  }

  function load() {
    loadReddit();
    window["ga-disable-" + id] = false;
    if (loaded) {
      /* Said yes, then no, then yes again without reloading. Google's script
         is already here and the flag is clear, but nothing has been sent
         since the no, so this visit would go uncounted while the privacy
         page says no reload is needed. Ask for it again. */
      if (window.gtag) window.gtag("config", id);
      return;
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    window.gtag("js", new Date());
    window.gtag("config", id);
  }

  /* Someone who says no after having said yes: stop sending, and clear
     what was set. Google reads this flag, so nothing more is sent without
     a reload. */
  function stop() {
    stopReddit();
    window["ga-disable-" + id] = true;
    clearCookies(["_ga", "_ga_" + id.replace(/^G-/, ""), "_gid"]);
  }

  /* The notice is fixed to the bottom of the window, so without this it sits
     over the footer links, including the privacy link, until the visitor
     answers. Hold the page open by the notice's own height while it shows. */
  var showing = null;

  function holdPageOpen() {
    if (showing) document.body.style.paddingBottom = showing.offsetHeight + "px";
  }

  function letPageClose() {
    showing = null;
    document.body.style.paddingBottom = "";
    window.removeEventListener("resize", holdPageOpen);
  }

  function ask() {
    var box = document.createElement("div");
    box.className = "consent";
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "Count this visit and measure our ads?");
    box.innerHTML =
      '<div class="consent-inner">' +
      "<h2>Count this visit and measure our ads?</h2>" +
      "<p>Google Analytics would keep a random visitor id in your browser and be told " +
      "the pages, the buttons and links you click, where you came from, your browser and device, " +
      "and roughly where you are. Reddit’s ad pixel would keep its own visitor id and be told " +
      "the pages you visit and whether you download, open checkout or buy, to measure our ads on Reddit. " +
      "Both stay off unless you say yes. Saying no changes nothing on the site.</p>" +
      '<p class="consent-buttons">' +
      '<button type="button" data-said="yes">Yes, count my visit</button>' +
      '<button type="button" data-said="no">No</button>' +
      "</p>" +
      '<p class="consent-more">What we collect and why &mdash; our <a href="' +
      privacyUrl + '">privacy page</a>.</p>' +
      "</div>";
    box.addEventListener("click", function (event) {
      var said = event.target.getAttribute && event.target.getAttribute("data-said");
      if (!said) return;
      remember(said);
      if (said === "yes") load();
      if (box.parentNode) box.parentNode.removeChild(box);
      letPageClose();
      showChoice();
    });
    document.body.appendChild(box);
    showing = box;
    holdPageOpen();
    window.addEventListener("resize", holdPageOpen);
  }

  /* The privacy page carries <p id="analytics-choice">, so a visitor can
     see what they chose and change it. Other pages have no such element
     and this does nothing. */
  function showChoice() {
    var slot = document.getElementById("analytics-choice");
    if (!slot) return;
    var said = answer();
    if (said !== "yes" && said !== "no") {
      if (mustAsk) {
        slot.textContent = showing
          ? "You have not answered yet. Analytics is off; the notice at the bottom of the page asks."
          : "We have not asked you yet.";
        return;
      }
      if (browserSaysNo) {
        slot.textContent = "Your browser asks sites not to track you, so analytics is off. ";
        said = "no";
      } else {
        slot.textContent = "Analytics is on for this visit (outside the EU, UK and Switzerland we don't ask first). ";
        said = "yes";
      }
    } else {
      slot.textContent = said === "yes"
        ? "You said yes to analytics on this site. "
        : "You said no to analytics on this site. Nothing is sent. ";
    }
    var change = document.createElement("button");
    change.type = "button";
    change.className = "consent-change";
    change.textContent = said === "yes" ? "Turn it off" : "Turn it on";
    change.addEventListener("click", function () {
      var now = counting() ? "no" : "yes";
      remember(now);
      if (now === "yes") load(); else stop();
      showChoice();
      showOptOut();
    });
    slot.appendChild(change);
    slot.appendChild(document.createTextNode(" — no reload needed."));
  }

  function counting() {
    return loaded && !window["ga-disable-" + id];
  }

  /* Send a named event. Both calls return at once, so a click that leaves
     the page (the download) is never held up. */
  function track(name, props) {
    if (window.gtag) window.gtag("event", name, props);
    trackReddit(name);
  }

  /* Name the moments that matter, so the analytics can count them as goals:
     someone pressing the real download, and someone opening checkout.
     A link to the download page is a different, earlier step.
     Only while counting is on; otherwise nothing is loaded to send them to.
     The button is not a download until its address is the download counter
     (/get on our own domain): before the version loads it still points at
     the plans. */
  function goal(event) {
    if (!counting()) return;
    var el = event.target && event.target.closest && event.target.closest("a, button");
    if (!el) return;
    var href = el.getAttribute("href") || "";
    var name = null, props = {};
    /* Where the link goes, not how it is spelled: a link set from a script can
       be written out in full (https://mediaflowswift.com/get?src=...), and
       download.html adds ?src=...&med=...&cmp=... when the visitor's source
       was carried in. */
    var to = null;
    try { to = href ? new URL(href, location.href) : null; } catch (e) { /* not a link we count */ }
    var downloading = (!!to && to.origin === location.origin && to.pathname === "/get") ||
      href.indexOf("lrs-downloads") !== -1;
    if (el.hasAttribute("data-buy")) {
      name = "checkout_opened"; props.plan = el.getAttribute("data-buy");
    } else if (downloading) {
      name = "download_clicked";
    } else if (href === "/download.html" || href.indexOf("/download.html") === 0) {
      name = "download_page_clicked";
    }
    if (!name) return;
    props.page = location.pathname;
    track(name, props);
  }
  document.addEventListener("click", goal, true);

  /* Outside the EU/UK/CH there is no notice, so every page's footer carries the way out. */
  var optOut = null;
  function showOptOut() {
    if (mustAsk) return;
    var footer = document.querySelector("footer .wrap") || document.querySelector("footer");
    if (!footer) return;
    if (!optOut) {
      optOut = document.createElement("p");
      optOut.className = "consent-optout";
      footer.appendChild(optOut);
    }
    optOut.textContent = "";
    if (counting()) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "consent-change";
      b.textContent = "Don’t count my visits";
      b.addEventListener("click", function () {
        remember("no");
        stop();
        showOptOut();
        showChoice();
      });
      optOut.appendChild(b);
    } else {
      optOut.appendChild(document.createTextNode("Your visits aren’t counted by analytics. "));
      var a = document.createElement("a");
      a.href = privacyUrl;
      a.textContent = "Privacy";
      optOut.appendChild(a);
    }
  }

  function start() {
    var said = answer();
    if (said === "yes") load();
    else if (said === "no") { /* stays off */ }
    else if (mustAsk) ask();
    else if (!browserSaysNo) load();
    showChoice();
    showOptOut();
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();

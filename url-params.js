/* Takes private values out of the page address (LON-7267). Load before any script that reads one.
 * Kept apart from paddle-config.js on purpose: that file holds the checkout price ids. */
window.MediaFlowUrl = (function () {
  /** Reads the named query parameters and takes them out of the address bar, keeping every other
   *  parameter (sandbox=1 above all: paddle-config.js reads the address each time). Returns
   *  name -> value for the ones present. Used for anything private in a link: a buyer's email, a
   *  transaction number. With remember, the values go into this tab's history entry instead, so a
   *  reload of the same page still finds them (the browser may keep that entry in its saved session). */
  function takeParams(names, remember) {
    var params = new URLSearchParams(window.location.search);
    var taken = {};
    names.forEach(function (n) {
      if (params.has(n)) { taken[n] = params.get(n); params.delete(n); }
    });
    try {
      var state = window.history.state;
      if (!Object.keys(taken).length) return remember && state && state.taken ? state.taken : taken;
      if (remember) state = Object.assign({}, state, { taken: taken });
      var rest = params.toString();
      window.history.replaceState(state, "", window.location.pathname + (rest ? "?" + rest : "") + window.location.hash);
    } catch (e) { /* no history API: nothing to tidy */ }
    return taken;
  }

  return { takeParams: takeParams };
})();

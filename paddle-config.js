/* Paddle catalog and environment for mediaflowswift.com.
 *
 * Edit the tiers and price ids here; nothing else on the site knows about them.
 * Client-side tokens are public by design (they can only open checkouts and preview prices);
 * the API key stays in the licence service and is never on this site.
 *
 * Environment: production, unless the page URL carries ?sandbox=1. There is no silent default:
 * an environment whose token or price ids are blank shows a plain notice instead of prices.
 * Sandbox and live are separate accounts, so ids from one never work in the other.
 * Forever (one-time) ids are optional: while either tier's is blank, the Forever choice stays hidden
 * and monthly and yearly sell as before.
 */
window.MediaFlowPaddle = (function () {
  var environments = {
    sandbox: {
      token: "test_d722e70ada0734b95ca60bcd10d",
      licenceService: "https://mediaflow-licence.mediaflow-licence.workers.dev", // the sandbox Worker, deployed 2026-09-23
      prices: {
        studio: { month: "pri_01m4mgp3bc5b6nfmng3m14z1st", year: "pri_01m4mgp3s30ryms10xj4k56jk8", forever: "pri_01m7v1bp0w5ke4mydhngr3qad4" },
        pro:    { month: "pri_01m4mgp59ad0rdbw6fcx24hsnw", year: "pri_01m4mgp5yt268k9bd4pp242nvh", forever: "pri_01m7v1bpbwktcyrhvnnr8g4afz" }
      },
      // The same plans with a 14-day trial and a card up front (Mike's decision of 2026-12-10, LRS-6790; ids from
      // LRS-6793), sold only to a checkout the app opened with its one-time claim token (MediaFlowSwift 1.14, LRS-6795).
      // Every trial is of Studio Pro; the plan picked here is the one that starts, and is charged, when it ends.
      // Same amounts as above, and they must stay so: the plan cards show the prices above to a trial visitor too.
      trialPrices: {
        studio: { month: "pri_01m9ggbw0qz6wbkk0121wtszv7", year: "pri_01m9ggbvw4fmn98k520x27je1n" },
        pro:    { month: "pri_01m9ggbvqftengszd470k3s652", year: "pri_01m9ggbvht2p0c1ar49g5g3mdd" }
      }
    },
    production: {
      token: "live_f5b3acbcf166c01adb719e99b9a", // client-side token "mediaflowswift.com", Long Road Software LLC account, made 2026-10-11
      licenceService: "https://mediaflow-licence-production.mediaflow-licence.workers.dev",
      prices: {
        studio: { month: "pri_01m4mhm37z25v41ja1x2pa76ks", year: "pri_01m4mhm3q1q66zjeze0f8g4aqa", forever: "pri_01mb3j7d3hh5qbyhhx6bdr874a" },
        pro:    { month: "pri_01m4mhm4xr2es76r2xadgpp0d1", year: "pri_01m4mhm5fyefrj2wh81j3pqwh0", forever: "pri_01mb3j7dd0vbajvegww88a5t6y" }
      },
      trialPrices: {
        studio: { month: "pri_01m9ggbzvtbvhc94k72pedqyvj", year: "pri_01m9ggbzqef2xex6qr5scdfxmk" },
        pro:    { month: "pri_01m9ggbzh7fsfkwndtjt9pt560", year: "pri_01m9ggbzbt7y6y55cv20zwh1w7" }
      }
    }
  };

  // What the plan cards say. Features here must agree with the manual's Plans topic.
  var tiers = [
    {
      id: "studio",
      name: "Studio",
      description: "All the file management",
      features: [
        "Import from cards, phones and folders",
        "Categorize, review, rate, tag",
        "Organize to the destination, proved copies",
        "Free Up Space, Archive and restore",
        "Proxies, editing drive, Library Moved",
        "Reports, Help, updates, problem reports"
      ]
    },
    {
      id: "pro",
      name: "Studio Pro",
      description: "Studio, plus publishing and the studio database",
      features: [
        "Everything in Studio",
        "Titles, descriptions, chapters and tags drafted for you",
        "Upload to YouTube with the visibility you choose (advanced; sign in with your Google account; nothing to set up)",
        "Results read back from YouTube",
        "Shared database server across your Macs"
      ]
    }
  ];

  function isSandbox() {
    return new URLSearchParams(window.location.search).get("sandbox") === "1";
  }

  function environmentName() {
    return isSandbox() ? "sandbox" : "production";
  }

  function environment() {
    return environments[environmentName()];
  }

  /** Why this environment cannot sell yet, or null when it is complete. */
  function missing() {
    var env = environment();
    if (!env.token) return "no client token for " + environmentName();
    var blank = tiers.filter(function (t) {
      var p = env.prices[t.id];
      return !p || !p.month || !p.year;
    });
    if (blank.length) return "no " + environmentName() + " price ids for " + blank.map(function (t) { return t.name; }).join(", ");
    return null;
  }

  /** True when every tier has a one-time Forever price id in this environment. */
  function hasForever() {
    var env = environment();
    return tiers.every(function (t) { return env.prices[t.id] && env.prices[t.id].forever; });
  }

  return { tiers: tiers, environmentName: environmentName, environment: environment, isSandbox: isSandbox, missing: missing, hasForever: hasForever };
})();

-- lrs-traffic (LON-3645): daily totals only. No IP, no full referrer, no user agent, no visitor id.
-- who: human | us (Mike/Sheri at home) | bot. day: America/Chicago date.
CREATE TABLE IF NOT EXISTS visits (
  day TEXT NOT NULL, site TEXT NOT NULL, who TEXT NOT NULL,
  source TEXT NOT NULL, medium TEXT NOT NULL, campaign TEXT NOT NULL, landing TEXT NOT NULL,
  country TEXT NOT NULL, device TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, site, who, source, medium, campaign, landing, country, device)
);
CREATE TABLE IF NOT EXISTS downloads (
  day TEXT NOT NULL, site TEXT NOT NULL, who TEXT NOT NULL,
  source TEXT NOT NULL, medium TEXT NOT NULL, campaign TEXT NOT NULL,
  country TEXT NOT NULL, device TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, site, who, source, medium, campaign, country, device)
);
-- Downloads by source with browser family and OS (LRS-8983): written by lrs-downloads (mediaflowswift.com/get), which
-- keeps writing the table above until this one exists. browser: safari | chrome | firefox | edge | opera | samsung | other.
-- os: macos | windows | ios | ipados | android | chromeos | linux | other. One word each, never a version or the user agent.
CREATE TABLE IF NOT EXISTS downloads_v2 (
  day TEXT NOT NULL, site TEXT NOT NULL, who TEXT NOT NULL,
  source TEXT NOT NULL, medium TEXT NOT NULL, campaign TEXT NOT NULL,
  country TEXT NOT NULL, device TEXT NOT NULL, browser TEXT NOT NULL, os TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, site, who, source, medium, campaign, country, device, browser, os)
);
-- First launches of the app (LRS-7627): one row per day/who/version/source, n = how many. Nothing about the sender.
-- who: human | us. version: "1.14.0" or "other". source: download source tag, "" until the app sends one.
-- Migration (Hermes, once): npx wrangler d1 execute lrs-traffic --remote --file cloudflare/traffic-schema.sql
CREATE TABLE IF NOT EXISTS launches (
  day TEXT NOT NULL, who TEXT NOT NULL, version TEXT NOT NULL, source TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, who, version, source)
);
-- Download-button downloads that were sent to the last byte (downloads above counts button presses). Written by the
-- site Worker (cloudflare/release-file.js says when). who: human | us | bot. version: the zip's, e.g. "1.13".
CREATE TABLE IF NOT EXISTS downloads_finished (
  day TEXT NOT NULL, site TEXT NOT NULL, who TEXT NOT NULL, version TEXT NOT NULL,
  source TEXT NOT NULL, medium TEXT NOT NULL, campaign TEXT NOT NULL,
  country TEXT NOT NULL, device TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, site, who, version, source, medium, campaign, country, device)
);

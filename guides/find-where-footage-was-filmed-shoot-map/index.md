---
layout: guide
title: "Find Where a Video Clip Was Filmed on Mac (Shoot Map)"
description: "The Shoot Map pins every clip with GPS data by location, clustered and clickable. Once Maps is on, showing the map sends the area you're viewing to Apple."
published: "2026-10-13"
updated: "2026-12-19"
permalink: /guides/find-where-footage-was-filmed-shoot-map/
faq:
  - q: "How do I see where my footage was filmed?"
    a: "Open the Shoot Map with Cmd+Opt+M, or choose Workflow → Plan & Deliver → Shoot Map. The map itself stays off until you turn on Maps in Settings › Privacy, or click Turn On Maps, because showing a map sends the area you're viewing to Apple; until then the app counts and lists the locations with no map and no pins."
  - q: "What does the map show?"
    a: "Every clip with GPS data as a pin, with clips shot within 50 m of each other sharing one numbered pin. Click a pin to see its clips and select them in the media list, filter by category or a minimum star rating, and on macOS 14 and later switch the map between Standard, Satellite and Hybrid."
  - q: "How do I know which clips even have GPS data?"
    a: "Three places tell you, without digging through file info one clip at a time: the sidebar's Places section, a clip's Full Metadata tab, and Workflow → Analyze…, which counts it for you, for example \"needs GPS — 38 of 212 clips have it.\" Most dedicated cameras don't record GPS; phones and drones usually do."
  - q: "Why is the map off by default?"
    a: "Drawing the map sends the area you're viewing to Apple's MapKit mapping service, so it stays off in Settings › Privacy until you turn on Maps or click Turn On Maps. Place names is a separate opt-in that sends each clip's coordinates, rounded to about 110 m, to Apple, so you can see a readable place name instead of raw digits."
  - q: "Where does the map fall short?"
    a: "A camera-only project may show nothing at all, since most dedicated cameras don't record GPS. Where data does exist, it marks where the phone or drone was, not what it was pointed at, so a drone shot of a distant ridge gets pinned at the drone's own position, not the ridge. Pins group clips within 50 m of each other; GPS Scene Detection offers radii from 25 m to 250 m instead."
---
# Find Where a Video Clip Was Filmed on Mac (Shoot Map)

The Shoot Map puts your clips on a map by where they were filmed, using the GPS data saved in each file. Only clips that carry GPS data can land on the map at all, which in practice means footage from a phone or a drone. A dedicated camera usually doesn't record it.

Below: what the map needs to work, the privacy setting that turns it on, and where the map's usefulness runs out.

<figure class="guide-figure"><img src="/images/guides/find-where-footage-was-filmed-shoot-map.svg" width="720" height="260" style="max-width:100%;height:auto" alt="Flow diagram: a clip with GPS data (phone or drone footage) feeds the Shoot Map, which clusters clips within 50 meters into one numbered pin; clicking a pin shows its clips so you can select them in the media list. A separate branch shows Maps off by default in Settings; once you turn it on, showing the map sends the area you're viewing to Apple." loading="lazy"><figcaption>Clips with GPS data become pins. The map itself is drawn only after you turn on Maps, which sends the area you're viewing to Apple. Place names is a separate switch that also sends clip coordinates, rounded to about 110 m, to Apple.</figcaption></figure>

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-find-where-footage-was-filmed-shoot-map&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## How do I see where my footage was filmed?

Open the Shoot Map with Cmd+Opt+M, or choose Workflow → Plan & Deliver → Shoot Map. The map itself stays off until you turn on Maps in Settings › Privacy, or click the Turn On Maps button, because showing a map sends the area you're viewing to Apple. Until then the app counts and lists the locations, with no map and no pins.

Once Maps is on, every clip that carries GPS data shows up as a pin, and clips shot close together share one numbered pin. Click a pin to see its clips and select them in the media list.

## What does the map show?

> The Shoot Map displays all clips with GPS data on a map. Clips shot at the same place share one numbered pin. Click a pin to see its clips and select them in the media list.

Clips within 50 m of each other share one pin, with a number showing how many. Click that pin and the sidebar shows its clips, with clip details; click one clip's own pin and it's selected in the media list straight away. Once you've got a location's clips selected, Select All in Browser pulls every one of them into the media list at once, ready for a batch edit. Two filters narrow what you see first: by Category, or by a minimum star rating. On macOS 14 and later you can switch the map itself between Standard, Satellite and Hybrid; macOS 13 only draws the standard map.

The sidebar lists every cluster, sorted by clip count, with its place name, clip count, a few sample filenames and category badges. Click one to zoom the map there.

## How do I know which clips even have GPS data?

You don't have to guess or dig through file info one clip at a time — the app tells you in three places. The Places section of the sidebar lists everywhere your clips were shot, built from their GPS data, and only shows up once at least one clip has it. Open a clip's Full Metadata and a GPS section is there if the file carries one. And Workflow → Analyze… counts it for you on the rows that need it, so you might see something like "needs GPS — 38 of 212 clips have it."

That last number is a real one worth sitting with for a second: on a typical travel day, most of your clips won't have GPS at all. A mirrorless camera almost never records it. Say 212 clips come back from a day of shooting, and only 38 of them — the ones from a phone and a drone — carry location data. Those 38 are all the Shoot Map has to work with, and that's fine; it was never meant to place everything. If 14 of those 38 were shot within 50 m of one trailhead, they land as a single pin with a 14 on it. Filter to four stars and up, and that pin narrows down to just your best shots there, ready for Select All in Browser to grab in one go.

## Turning the map on

The map is off by default, and worth knowing why before you turn it on:

> The map itself is off until you turn on Maps in Settings › Privacy, or with the Turn On Maps button: showing a map sends the area you are looking at to Apple. Until then the locations are counted without a map.

What actually leaves your Mac is the area you're looking at, sent to fetch map tiles from Apple's mapping service — the same [MapKit](https://developer.apple.com/documentation/mapkit) framework any Mac or iOS app uses to draw a map. Having GPS data on a clip doesn't send anything by itself; drawing the map is the step that does. (Place names, below, is a separate switch, and it does send clip coordinates.) Apple's [Maps privacy page](https://www.apple.com/legal/privacy/data/en/apple-maps/) says it rounds precise locations to less-exact ones within 24 hours, but that's written about Apple's own Maps app — it doesn't say whether the same rounding applies to a map another app draws with MapKit.

Leave Maps off and the Shoot Map still counts and lists every location. It just won't draw the map itself.

## Getting readable place names first

A pin works off raw coordinates just fine, but the sidebar and cluster details read a lot better with an actual place name attached instead of a string of digits. That's its own separate opt-in, off until you turn on "Place names for GPS coordinates" in Settings › Privacy — and once it's on, it sends each clip's coordinates, rounded to about 110 m, to Apple. The manual's tip from the related GPS Scene Detection feature applies here too:

> Run Place names first (Workflow → Analyze… → Place names, once called Geocode Locations) so clips have readable place names. GPS Scenes works with raw coordinates too, but named places make the suggestions much easier to review.

## Sanity-checking GPS Scene Detection

If you've run GPS Scene Detection to group nearby clips into proposed scenes, the map is a good second opinion before you accept its groupings:

> Use the Shoot Map alongside GPS Scene Detection to visually verify scene groupings before applying them.

The two features read the same GPS data but do different jobs — one proposes scenes from it, the other just shows you the pins — so running one doesn't require the other. On a shoot with more than one location, though, it's worth looking at both.

## Where the map falls short

A camera-only project may show nothing at all, since most dedicated cameras don't record GPS. Where data does exist, it marks where the phone or drone was, not what it was pointed at, so a drone shot of a distant ridge gets pinned at the drone's own position, not the ridge. Pins group clips within 50 m of each other; if you want a tighter or looser grouping, GPS Scene Detection offers radii from 25 m to 250 m instead. And the GPS data itself lives in the project file only — a shared database doesn't carry it, so you'll need to open the project file, not just its database copy, to see the pins.

## Handing locations to your editor

NLE Template Export for Final Cut Pro puts the place name and GPS coordinates on every clip, and its CSV (Universal) target writes the same thing as plain columns, one row per clip. See [NLE Template Export](/manual/reports/#nle-template-export).

## Read more

- [Interactive Shoot Map](/manual/organizing-media/#interactive-shoot-map) — every map feature and filter, in full
- [GPS Scene Detection](/manual/organizing-media/#gps-scene-detection) — grouping clips into scenes by where and when they were shot
- [Privacy: What Leaves This Mac](/manual/setup-network/#privacy-what-leaves-this-mac) — what each opt-in switch actually sends, and to whom

## Other guides

- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — narrowing to a location's clips is one more way to focus a review session.
- [How to Automate Video File Organization on Your Mac](/guides/automate-video-file-organization-on-mac/) — the map shows where clips were shot; Organize Media files them into Category and Camera folders.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — drone clips are one of the main sources of GPS data the map works from.

[All guides](/guides/) — the full list.

## See your own shoot on the map

The Shoot Map is part of MediaFlowSwift, the app described above. [Download it](/download.html?src=guide-find-where-footage-was-filmed-shoot-map&med=guide) — the full app is free to try for 14 days, no card required, and it needs macOS 13 or later on an Apple silicon or Intel Mac.

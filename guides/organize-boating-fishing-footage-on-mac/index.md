---
layout: guide
title: "How to Organize Boating and Fishing Trip Footage on a Mac"
description: "MediaFlowSwift imports footage from a phone, an action camera and a drone on a day on the water, checks each copy, and lets you find one lake or launch's clips again by date, place or tag."
published: "2026-12-27"
updated: "2026-12-27"
permalink: /guides/organize-boating-fishing-footage-on-mac/
howto_name: "How to import footage from a day of boating or fishing"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives'
  - 'MediaFlowSwift scans the card for video, photo and audio files, including subfolders'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the device this card came from. If it isn''t listed yet, click New camera… and name it, for example "Bow Cam" or "Drone"'
  - 'Click Import Selected'
faq:
  - q: "I'm on the water with no signal. Does import need a connection?"
    a: "No. Import, the checksum check, Organize Media and Free Up Space all run on your Mac. The thing to plan around is your license check: without a signal the last answer holds for two weeks, and after that importing and Organize pause until MediaFlowSwift can check again. Connect once within each two weeks if you're out longer than that. How to Organize Footage While Traveling With Slow or No Internet covers the other features that want a connection."
  - q: "How do I keep one lake or launch's footage apart from the next trip's?"
    a: "Tags, dates and place names do that job, not folder names. Select a trip's clips, open the Edit tab and add a tag such as the lake or ramp's name. The shot date is already on every clip, so a date-range search splits two trips apart on its own."
  - q: "Does MediaFlowSwift know which lake or dock a clip is from?"
    a: "Only for clips with GPS data, usually your phone and drone. Turn on Place names in Settings › Privacy and MediaFlowSwift adds a readable place name to those clips. A bow-mounted action camera that doesn't record GPS, or a clip shot once you're out past where your phone had a fix, needs a tag instead."
  - q: "Can I fly a drone over the water and import its footage the same way?"
    a: "Yes, the import and checksum steps are the same as any other card. Whether you can fly at all is up to the marina, park or waterway you're on, and losing a drone over water means losing the card too, so check the local rules and your own comfort with the wind before you launch."
  - q: "What about the catch shot from an underwater housing?"
    a: "Import it the same way as the rest of the day's clips, with the Camera picker set to the housing's camera. Because GPS doesn't reach underwater, tag it by hand rather than relying on the map. How to Organize Scuba Diving and Underwater Footage on a Mac covers an underwater camera's card in full."
---
# How to Organize Boating and Fishing Trip Footage on a Mac

To organize boating or fishing trip footage on a Mac, import each day's clips in MediaFlowSwift with a camera name for your phone, your bow-mounted action camera, your drone, or whatever else you carried, then run Organize Media. Every clip is copied into a folder for its category and a folder for its camera, and every copy is checked against the card or the phone.

Next: what's different about a day on the water, how to import from more than one camera, how the folders end up laid out, how to tell one trip or launch from another, and what still works once you're out of signal range.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's different about a day on the water?

A short trip out from one ramp is usually one or two cameras and one stretch of water. A season of trips, or a week away on a bigger boat, spreads that across several launches, docks and coves, and often three recording devices: a phone for quick clips, an action camera mounted on the bow or the trolling motor, and a drone for the shots of the boat from above. Naming a folder for every cove and every trip gets unworkable fast, and a phone can lose its GPS fix once you're well out from shore. The parts that help are the same ones already in the app: a camera name per device, Category and Camera folders that don't care how many launches you've used, and dates, place names and tags to sort it all out afterward.

## How do I import footage from a day on the water?

For a card from an action camera or a drone, follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives
3. MediaFlowSwift scans the card for video, photo and audio files, including subfolders
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the device this card came from. If it isn't listed yet, click New camera… and name it, for example "Bow Cam" or "Drone"
6. Click Import Selected

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

For your phone, connect it by USB and unlock it, choose File → Import…, pick iPhone under Source, select your phone in the Device picker, tick the clips you want and click Import Selected. A phone import has no Camera picker, so once it's done, select those clips, right-click and choose Set Camera, then pick or add "Phone." Each item is checked the same way as it's copied. Importing never deletes anything from the card or the phone.

Keep using the same camera name for the same device across the whole season. That's what keeps the bow camera's footage together with the bow camera's, and the drone's with the drone's, no matter how many ramps you've launched from.

## How do I sort boating and fishing footage into folders?

After each import, MediaFlowSwift proposes a category, camera and scene for every clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge; click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, and checks every copy:

> The layout is Destination / Category / Camera / Filename.

So a sunrise clip from the drone ends up in a path like `Lake Season 2026/B-roll/Drone/DJI_0134.MP4`, and a clip the bow camera caught at the same spot lands in `Lake Season 2026/B-roll/Bow Cam/GOPR0022.MP4`. The destination can be an external drive, a network share or a folder on your Mac. Import and run Organize Media after every trip; each day's footage just joins the same Category and Camera folders as the trips before it.

## How do I keep one trip or launch apart from the next?

A season of weekend trips to the same lake doesn't need its own folder for "the north cove" or "the Saturday with the big one." Tags, dates and place names do that instead, and the search field finds them again. Three things tell one trip's footage from another's, and you can use more than one:

The first is the date. Every clip already carries the date it was shot, so `shot:2026-06-10..2026-06-10` finds one Saturday without any tagging.

The second is the place name, for clips with GPS data. Turn on Place names in Settings › Privacy, then choose Workflow → Analyze… → Place names. Clips from your phone or drone get a readable place name instead of raw coordinates, as long as they held a GPS fix when they were shot. This sends each clip's coordinates, rounded to about 110 m, to Apple, and nothing else about the clip.

The third is a tag, for everything else. Select the clips from one trip, whatever camera they came from, open the Edit tab and add a tag such as the lake or ramp's name. Tags don't need GPS data, so they're the only option once you're out past where your phone or drone last held a fix.

## How do I find one trip's footage again later?

Use the toolbar search field (Cmd+F). Chips of different kinds all have to match, so you can combine them:

- `camera:drone` finds every camera whose name holds "drone"
- `shot:2026-06-10..2026-06-10` finds clips shot that day
- `place:norris` finds clips whose place name has "norris" anywhere in it
- `tag:"the big one"` finds everything you marked with that exact tag. Put quotes around a tag or place name that has spaces

`camera:drone tag:"north cove"` finds only the drone's clips from one cove, out of a whole season's footage.

## Working with no signal on the water

A lot of a day on the water can be out of range of a signal. Import, the checksum check, Organize Media and Free Up Space all run on your Mac and need nothing from the network. A day with no signal doesn't stop you from importing, checking and clearing a card once you're back at the dock.

Two weeks is the limit to plan around. Once you enter a license key, MediaFlowSwift checks it once a day when it can, and without a signal the last answer holds for two weeks. After that, importing and Organize pause until it can check again. Your projects still open, and nothing you made is taken away. If you're away longer than that, connect once within each two weeks, even briefly, and click Check now in Settings › Plan.

Looking up place names and drawing the Shoot Map's map both need a connection, and each has its own switch in Settings › Privacy that's off until you turn it on. They can wait until you're back in town. [How to Organize Footage While Traveling With Slow or No Internet](/guides/organize-footage-traveling-no-internet-mac/) goes through the other features that use a connection.

## Can I erase a card once that trip's clips are organized?

Use Clear Card, not Finder. Its review opens as soon as you click Done after Organize Media, and it deletes only the clips whose organized copy it has read back in full and found to match:

> "Verified at destination" — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

A file no project imported reads "Not imported" and is kept. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Importing from iPhone or Camera](/manual/importing-media/#importing-from-iphone-or-camera) — the iPhone source, the Device picker and how a phone import is checked
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including date, place and tag
- [Interactive Shoot Map](/manual/organizing-media/#interactive-shoot-map) — the map's filters and clusters, in full
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps
- [Privacy: What Leaves This Mac](/manual/setup-network/#privacy-what-leaves-this-mac) — what place names and maps send to Apple

## Other guides

- [How to Organize Footage While Traveling With Slow or No Internet](/guides/organize-footage-traveling-no-internet-mac/) — exactly what needs a connection on the water, and what doesn't.
- [How to Organize RV Trip Footage on a Mac](/guides/organize-rv-trip-footage-on-mac/) — the same multi-camera routine for a road trip with stops along the way.
- [How to Organize National Park and Hiking Trip Footage on a Mac](/guides/organize-national-park-hiking-footage-mac/) — the same routine for a trip spread across trailheads instead of launches.
- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — the same import and folder routine for a bow-mounted or helmet action camera.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — the same routine for a drone card, plus GPS Scenes and the Shoot Map in more detail.
- [How to Organize Scuba Diving and Underwater Footage on a Mac](/guides/organize-underwater-scuba-diving-footage-on-mac/) — the catch shot or the dive, and why GPS doesn't reach underwater.
- [How to Organize iPhone Video on a Mac](/guides/organize-iphone-video-on-mac/) — the phone part of the trip in detail: original files, dates and places, and checked copies before you delete from the phone.
- [Find Where a Video Clip Was Filmed on Mac (Shoot Map)](/guides/find-where-footage-was-filmed-shoot-map/) — the Shoot Map's pins, clusters and privacy settings, in full.

[All guides](/guides/) — the full list.

## Organize your own boating and fishing footage

Checked imports, Category and Camera folders for every device, and search by date, place and tag are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

---
layout: guide
title: "How to Organize Footage From a Multi-Day Ski or Snowboard Trip on a Mac"
description: "MediaFlowSwift imports footage from your phone, helmet camera and drone on a ski or snowboard trip, checks each copy, and lets you find one day's runs again by date, place or tag."
published: "2026-12-28"
permalink: /guides/organize-ski-snowboard-trip-footage-on-mac/
howto_name: "How to import footage from a day on the mountain"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives'
  - 'Choose the card from the Choose Card… menu (a single connected card is picked for you)'
  - 'MediaFlowSwift scans the card for video, photo and audio files, including subfolders'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the device this card came from. If it isn''t listed yet, click New camera… and name it, for example "Helmet Cam" or "Drone"'
  - 'Click Import Selected'
faq:
  - q: "Can I fly a drone at a ski resort for some of these shots?"
    a: "That's up to the resort, not MediaFlowSwift. Many resorts restrict or ban drones on the mountain, especially near lifts and groomed runs, so check the resort's own rules before you launch. If you do fly, import and checking work the same as any other card."
  - q: "My helmet camera's battery dies fast in the cold. Does that affect the import?"
    a: "No. Cold just means more batteries and more cards to get through the day, and more imports back at the lodge or the car. Each import is checked on its own, so a card with only a few minutes on it imports and checks the same way a full one does."
  - q: "How do I keep one day on the mountain separate from the next?"
    a: "Tags, dates and place names do that job, not folder names. Select a day's clips, open the Edit tab and add a tag such as the mountain or run's name. The shot date is already on every clip, so a date-range search splits a multi-day trip on its own."
  - q: "Does MediaFlowSwift know which mountain or run a clip is from?"
    a: "Only for clips with GPS data, usually your phone. A helmet camera often has no GPS, so it needs a tag instead. Turn on Place names in Settings › Privacy and MediaFlowSwift adds a readable place name to the clips that do carry GPS data."
---
# How to Organize Footage From a Multi-Day Ski or Snowboard Trip on a Mac

To organize footage from a multi-day ski or snowboard trip on a Mac, import each day's clips in MediaFlowSwift with a camera name for your phone, your helmet camera, your drone, or whatever else you carried up the mountain, then run Organize Media. Every clip is copied into a folder for its category and a folder for its camera, and every copy is checked against the card or the phone.

Next: what's different about a trip spread across several days and runs, how to import from more than one camera, where the files end up, and how to tell one day on the mountain from the next.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's different about a ski or snowboard trip?

A single afternoon on the hill is usually one camera and one run. A multi-day trip stretches that across several days, lifts and runs, and often two or three recording devices: a phone for lift lines and video from the lodge, a helmet camera for the runs themselves, and sometimes a drone for a wide shot of the mountain. Cold weather also means shorter battery life, so a day often ends up split across more cards than usual. Naming a folder for every run gets unworkable fast, and you're importing between runs or back at the lodge, not all at once at a desk. The parts that help are the ones already in the app: a camera name per device, Category and Camera folders that don't care how many cards a day took, and dates and tags to sort it out afterward.

## How do I import footage from a day on the mountain?

For a card from a helmet camera or a drone, follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives
3. Choose the card from the Choose Card… menu (a single connected card is picked for you)
4. MediaFlowSwift scans the card for video, photo and audio files, including subfolders
5. Review the file list and untick anything you don't want
6. Set the Camera picker to the device this card came from. If it isn't listed yet, click New camera… and name it, for example "Helmet Cam" or "Drone"
7. Click Import Selected

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

For your phone, connect it by USB and unlock it, choose File → Import…, pick iPhone under Source, select your phone in the Device picker, tick the clips you want and click Import Selected. A phone import has no Camera picker, so once it's done, select those clips, right-click and choose Set Camera, then pick or add "Phone." Importing never deletes anything from the card or the phone.

Cold weather shortens a helmet camera's battery, so a single day can end up on two or three cards instead of one. That's fine: keep using the same camera name for that device each time you import, and every card's footage joins the same folder as the rest of that camera's clips, no matter how many cards or cold-weather battery changes the day took.

## How do I sort runs and lift lines into folders?

After each import, MediaFlowSwift proposes a category, camera and scene for every clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge; click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, and checks every copy:

> The layout is Destination / Category / Camera / Filename.

So a run from the helmet camera ends up in a path like `Ski Trip 2026/B-roll/Helmet Cam/GOPR0042.MP4`, and a lodge clip from your phone lands in `Ski Trip 2026/B-roll/Phone/IMG_5190.MOV`. The destination can be an external drive, a network share or a folder on your Mac. You can run Import and Organize Media after every run, at lunch, or back at the lodge each evening; each day's footage just joins the same Category and Camera folders as the days before it.

## How do I keep one day on the mountain apart from the next?

A multi-day trip doesn't need its own folder for "day 2" or "the back bowl." Three things tell one day or run from another, and you can use more than one.

The first is the date. Every clip already carries the date it was shot, so `shot:2026-01-10..2026-01-12` finds three days without any tagging.

The second is the place name, for clips with GPS data. Turn on Place names in Settings › Privacy, then choose Workflow → Analyze… → Place names. Clips from your phone get a readable place name instead of raw coordinates. This sends each clip's coordinates, rounded to about 110 m, to Apple, and nothing else about the clip. A helmet camera usually has no GPS, so its clips won't get a place name this way.

The third is a tag, for everything else, including any helmet camera footage. Select the clips from a run or a day, whatever camera they came from, open the Edit tab and add a tag such as the mountain or run's name.

## How do I find one day's runs again later?

Use the toolbar search field (Cmd+F). Chips of different kinds all have to match, so you can combine them:

- `camera:"helmet cam"` finds that camera's clips
- `shot:2026-01-10..2026-01-12` finds clips shot on those days
- `tag:back-bowl` finds everything you marked with that tag

`camera:"helmet cam" shot:2026-01-11` finds only the helmet camera's clips from one specific day, out of the whole trip's footage.

## Can I erase a card once that day's clips are organized?

Use Clear Card, not Finder. Its review opens as soon as you click Done after Organize Media, and it deletes only the clips whose organized copy it has read back in full and found to match:

> "Verified at destination" — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

A file no project imported reads "Not imported" and is kept. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves. Cold fingers and gloves make it easy to mix up which card is which; Clear Card checks what's actually on the card, and keeps anything it can't match to an organized copy.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Importing from iPhone or Camera](/manual/importing-media/#importing-from-iphone-or-camera) — the iPhone source, the Device picker and how a phone import is checked
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including date, place and tag
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps
- [Privacy: What Leaves This Mac](/manual/setup-network/#privacy-what-leaves-this-mac) — what place names send to Apple

## Other guides

- [The 3-2-1 Backup Rule for Video Footage](/guides/321-backup-rule-for-video-footage/) — once a day's runs are organized, what a real second and third copy look like.
- [How to Organize National Park and Hiking Trip Footage on a Mac](/guides/organize-national-park-hiking-footage-mac/) — the same multi-day, multi-camera routine, spread across trails instead of runs.
- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — the import and folder routine for a helmet or action camera card, with long recordings kept together.
- [How to Organize iPhone Video on a Mac](/guides/organize-iphone-video-on-mac/) — the phone part of the trip in detail: original files, dates and places, and checked copies before you delete from the phone.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — the same routine for a drone card, for the resorts that allow one.
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — re-import a card after a cold-weather battery swap without copying the same clips twice.

[All guides](/guides/) — the full list.

## Organize your own ski or snowboard trip footage

Checked imports, Category and Camera folders for every device, and search by date and tag are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

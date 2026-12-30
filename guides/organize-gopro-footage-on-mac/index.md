---
layout: guide
title: "How to Organize GoPro Footage on a Mac"
description: "Import a GoPro card with every copy checked, keep a long recording's chapters together, and sort the clips into Category and Camera folders."
published: "2026-12-05"
updated: "2026-12-19"
permalink: /guides/organize-gopro-footage-on-mac/
howto_name: "How to import a GoPro card on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the GoPro. If it isn''t listed, click New camera… and name it, for example "GoPro HERO12" or "Helmet GoPro"'
  - 'Click Import Selected'
faq:
  - q: "What does MediaFlowSwift import from a GoPro card?"
    a: "Just your footage: the .MP4 clips and any JPG photos. A GoPro's own LRV preview and THM thumbnail files are left out without being counted, since they're the card's bookkeeping, not footage. GoPro's GPR raw photos aren't imported yet either; the Import sheet counts them on a line at the bottom so you can copy them yourself before you clear the card."
  - q: "How do I import a GoPro card?"
    a: "Put the card in a reader or the Mac's SD slot, choose File → Import…, pick Cards & drives under Source, review the file list, set the Camera picker to your GoPro (or add a new camera name), then click Import Selected. Each file is checked as it's copied: MediaFlowSwift computes its SHA-256 checksum from the card, writes the copy, then reads the whole copy back and compares the two. Importing never deletes anything from the card."
  - q: "Why does one GoPro recording show up as several files?"
    a: "A GoPro splits a long recording into chapter files, such as GX012324 and GX022324. MediaFlowSwift's Table shows them as one row with a label giving the chapter count and total length, and keeps them together whatever column you sort by. Each chapter is still its own file, so a rating or tag on the first row applies only to that chapter; expand the row to rate or tag the others."
  - q: "How do I sort the GoPro clips into folders?"
    a: "After import, MediaFlowSwift proposes a category, camera and scene for each clip and you click a cell to accept the proposal. Then choose Workflow → Organize Media… and confirm: each clip is copied into Destination / Category / Camera / Filename, and every copy is checked. A recording's chapters come from the same camera, so they land in the same camera folder."
  - q: "How do I find the GoPro clips again later?"
    a: "Use the toolbar search field (Cmd+F). Typing camera:gopro finds every camera whose name holds gopro, so GoPro HERO12 and Helmet GoPro both match. Typing two words requires both to match, so you can find just the beach clips from the GoPro rather than every GoPro clip and every beach clip."
  - q: "Can I erase the GoPro card once the clips are organized?"
    a: "Use Clear Card, not Finder. It deletes only clips whose organized copy it has read back in full and found to match. A .MP4's LRV and THM files are listed and deleted with it, and chaptered recordings are verified and deleted separately, so a verified chapter never takes an unverified one with it. Clear Card only looks in the card's DCIM folder, and a file no project imported, such as a GPR raw photo, is kept."
---
# How to Organize GoPro Footage on a Mac

To organize GoPro footage on a Mac, import the card in MediaFlowSwift with the Camera picker set to your GoPro, then run Organize Media. Every clip is copied into a folder for its category and a folder for its camera, and every copy is checked against the card. A long recording that the GoPro split into chapter files shows as one row, so it doesn't scatter through your list.

Next: what's on a GoPro card and what MediaFlowSwift takes from it, how chapters are handled, how the folders are laid out, and how to clear the card safely afterwards.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What does MediaFlowSwift import from a GoPro card?

A GoPro card holds more than your clips. Beside each .MP4 the camera writes a small low-resolution .LRV and a .THM thumbnail for its own use. MediaFlowSwift's import skips those quietly:

> Two kinds are left out without being counted: hidden files, and the small files a camera or phone writes for its own use beside the clips, because they are the card’s bookkeeping rather than footage: a GoPro’s LRV and THM, …

So the list you review is just your footage: the .MP4 clips and any JPG photos. GoPro's GPR raw photos are the exception. MediaFlowSwift doesn't import them yet, and the sheet counts them on a line at the bottom, for example "3 files left out: 3 .GPR". Copy those yourself before you clear the card.

## How do I import a GoPro card?

Put the card in a reader, or the Mac's SD slot, and follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the GoPro. If it isn't listed, click New camera… and name it, for example "GoPro HERO12" or "Helmet GoPro"
6. Click Import Selected

If you shoot with two GoPros on the same day, import each card with its own camera name. The camera name you pick becomes the camera folder later, so the helmet clips and the chest-mount clips stay apart.

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac’s memory, and compares the two.

Importing never deletes anything from the card.

## Why does one GoPro recording show up as several files?

A GoPro splits a long recording into chapter files, such as GX012324 and GX022324. In Finder those land far apart when you sort by name. In MediaFlowSwift's Table they're one row:

> In the Table they appear as one row: the first chapter, with a label such as “2 chapters · 20:54” giving the count and the total length. Click the arrow at the left of the row to show the other chapters beneath it

The recording stays together whatever column you sort by. MediaFlowSwift doesn't join or change the files, though. Each chapter is still its own file, so a rating or a tag on the first row applies to that chapter only. Expand the row to rate the others. To see every file on its own row, turn off Group Chapters of One Recording in the Filter menu.

## How do I sort the GoPro clips into folders?

After the import, MediaFlowSwift proposes a category, camera and scene for each clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge. Click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, and checks every copy:

> The layout is Destination / Category / Camera / Filename.

So a beach clip from the helmet camera on a Maui trip ends up in a path like `Maui Trip/B-roll/Helmet GoPro/GX012324.MP4`. The destination can be an external drive, a network share or a folder on your Mac. A recording's chapters come from the same camera, so they land in the same camera folder. If the GoPro's chapters are in different categories, they go in different category folders.

## How do I find the GoPro clips again later?

The toolbar search field (Cmd+F) knows each clip's camera. Type `camera:gopro` and it finds every camera whose name holds "gopro", so "GoPro HERO12" and "Helmet GoPro" both match. Type two words and every word must match:

> gopro beach finds the beach clips from the GoPro, not every GoPro clip and every beach clip

## Can I erase the GoPro card once the clips are organized?

Use Clear Card, not Finder. When the clips came from a card, Clear Card's review opens as soon as you click Done after Organize Media. It deletes only the clips whose organized copy it has read back in full and found to match. It handles a GoPro's own files too:

> A .MP4 owns the .LRV proxy and .THM thumbnail that share its name; they are listed and deleted with it. Chaptered recordings (GX010123, GX020123) are separate clips and are verified separately, so a verified chapter never takes an unverified one with it.

Clear Card only looks in the card's DCIM folder, and a file no project imported, such as a GPR raw photo, reads "Not imported" and is kept. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Table View](/manual/managing-clips/#table-view) — how chapters of one recording are grouped
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a GoPro card, and what it keeps

## Other guides

- [How to Organize Boating and Fishing Trip Footage on a Mac](/guides/organize-boating-fishing-footage-on-mac/) — a GoPro mounted on the bow, alongside a phone and a drone, across a season of launches.
- [How to Organize DJI Osmo Pocket and Osmo Action Footage on a Mac](/guides/organize-dji-osmo-pocket-action-footage-on-mac/) — the closest comparable action camera, with the Osmo 360's .OSV/.LRF pair and D-Log M covered.
- [How to Automate Video File Organization on Your Mac](/guides/automate-video-file-organization-on-mac/) — Category and Camera folders for every camera, and templates that chain the routine.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging the clips once they're in.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — keeping a GoPro's clips apart from a main camera and a drone at one event.
- [How to Organize Scuba Diving and Underwater Footage on a Mac](/guides/organize-underwater-scuba-diving-footage-on-mac/) — the same checked import and chapter handling, in a housing underwater, where tags, not folders, keep one dive separate from the next.

[All guides](/guides/) — the full list.

## Organize your own GoPro footage

Checked imports, grouped chapters and Category and Camera folders are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

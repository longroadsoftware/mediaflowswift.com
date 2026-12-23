---
layout: guide
title: "How to Organize Nikon Z Camera Footage on a Mac"
description: "What a Nikon Z6, Z7, Z8 or Z9 writes to its card, whether it keeps its own clip list, and how to import, file and clear it safely."
published: "2026-12-20"
updated: "2026-12-21"
permalink: /guides/organize-nikon-z-camera-footage-on-mac/
howto_name: "How to import a Nikon Z card on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the body. If it isn''t listed, click New camera… and name it, for example "Z8" or "Z6III B-cam"'
  - 'Click Import Selected'
faq:
  - q: "Does a Nikon Z card keep its own clip list, the way a Sony or Canon XF card does?"
    a: "No. A Nikon Z card writes its photos and video into a plain DCIM folder, like a GoPro's or a phone's. There's no clip-list folder like Sony's PRIVATE folder or Canon XF's CONTENTS folder, so a Nikon Z card gets the plain DCIM rule, covered below."
  - q: "Does MediaFlowSwift import Nikon NEF raw photos?"
    a: "No. NEF is Nikon's raw still format, and like other camera raw formats except DNG, it isn't imported yet. A line at the bottom of the Import sheet counts any raw stills found on the card, and they stay there, so copy them yourself."
  - q: "What about N-RAW or ProRes RAW on the Z8 and Z9?"
    a: "N-RAW isn't imported yet. It's saved as .NEV files, and like other formats MediaFlowSwift doesn't take, they're counted on a line at the bottom of the Import sheet and stay on the card, so copy them yourself. ProRes RAW is saved as a MOV file, so it's picked up like any other MOV. This guide covers the ordinary H.264 or H.265 video most shoots use."
  - q: "Does Clear Card erase my Nikon Z card after import?"
    a: "It can, but only inside DCIM. Clear Card scans the card's DCIM folder and deletes a clip only once its organized copy has been read back in full and found to match. Nothing outside DCIM is read or touched."
---
# How to Organize Nikon Z Camera Footage on a Mac

A Nikon Z card writes into a plain DCIM folder, the same layout as a GoPro's or a phone's, with no clip list of its own the way a Sony or Canon XF card keeps. That means Clear Card can delete the copied clips from the card itself, instead of just telling you when it's safe to format. Import the card in MediaFlowSwift with the Camera picker set to the body, then run Organize Media: every clip gets copied into a folder for its category and a folder for its camera, and each copy is checked against the original as it's made. Organize never deletes anything from the card. Clips come off the card only when you run Clear Card, or when you tick the card group in Free Up Space, which moves them into a Cleanup folder on your Mac. Both check each copy again first.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-nikon-z-camera-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on a Nikon Z card?

A Z6, Z6II, Z6III, Z7, Z7II, Z8 or Z9 writes its photos and video into a DCIM folder on the card, in a numbered folder such as 100NZ_9. Video is saved as MOV or MP4, in H.264 or H.265, depending on the recording settings you chose in the camera's menu. The Z8 and Z9 can also record N-RAW or ProRes RAW inside the camera. That's a separate recording mode, and this guide covers ordinary video. N-RAW (.NEV files) isn't imported yet and is counted at the bottom of the Import sheet. ProRes RAW is a MOV file, so it comes in like other MOV files.

Raw stills are another matter: Nikon's NEF files aren't imported, the same as other camera raw stills except DNG. A line at the bottom of the Import sheet counts them, and they stay on the card, so copy them yourself.

## Does a Nikon Z card keep its own clip list?

No, and that's worth knowing, because some cameras do. A Sony mirrorless card keeps its own list of clips in a PRIVATE folder, and a Canon XF camcorder keeps one in a CONTENTS folder. Clear Card looks for those folders, and when it finds one, it checks every clip on the card, deletes nothing, and tells you when it's safe to format the card in the camera.

A Nikon Z card isn't laid out that way. There's no clip-list folder for Clear Card to find, so a Nikon Z card gets the plain DCIM rule, covered below, the same as a GoPro or a phone.

## How do I import a Nikon Z card?

Put the card in a reader, or the Mac's SD slot, and follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the body. If it isn't listed, click New camera… and name it, for example "Z8" or "Z6III B-cam"
6. Click Import Selected

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Importing never deletes anything from the card. If you're running two bodies on the same shoot, say a Z8 for the main camera and a Z6III for a second angle, import each card with its own camera name so their clips stay apart. To leave with a second checked copy from the start, turn on Also copy to on the Import sheet; [How to Keep Two Checked Copies of a Memory Card](/guides/two-checked-copies-of-a-card-on-a-mac/) covers it. Re-importing the same card later, say after a dailies check, won't double your footage either: see [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/).

## How do I file the clips by shoot?

After the import, MediaFlowSwift proposes a category, camera and scene for each clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge. Click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. Every clip is copied into the project's destination, and every copy is checked:

> The layout is Destination / Category / Camera / Filename.

An interview clip from the Z8 on a short film ends up in a path like `Harbor Short/Interview/Z8/DSC_0234.MOV`. The camera's own file name is kept. Give each shoot its own project, with a destination folder named for the shoot, and that shoot's clips stay together on the drive.

## How do I find the clips later?

Use the toolbar search field (Cmd+F). Search chips narrow the list to exactly what you want:

- `camera:z8` finds every camera whose name holds "z8", so name your bodies so they're easy to search for
- `shot:2026-10-01..2026-10-31` finds clips shot in those days
- `cat:broll` (it finds B-roll), `tag:raw` and `scene:"Scene 4"` find a whole category, tag or scene
- `rating:4` finds clips rated four stars and up

Chips of different kinds must all match, so `camera:z8 cat:interview` finds only the interviews shot on that body.

## When is the card safe to format?

Use Clear Card, not Finder. Because a Nikon Z card isn't one of the cards a camera keeps its own clip list on, Clear Card falls back to its ordinary rule:

> Only the card's DCIM folder is scanned. Nothing else on the card is read or touched.

A clip in DCIM is deleted only once its organized copy has been read back in full and found to match.

You review the list of clips it found and click Delete. The confirmation restates how many clips and files will go, their total size and file types, and the Delete button stays off until you tick its checkbox. Clear Card then reads each organized copy back once more, deletes the verified clips from DCIM, and writes the list of what it cleared to the card's MISC folder, as a file named cleared-files- followed by the date and time. Emptied folders such as 100NZ_9 stay on the card. Then you eject it.

Formatting the card in the camera after that is your call. Before you do, make sure anything Clear Card kept, such as NEF raw stills or N-RAW video, is copied somewhere else.

[Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) covers what the organize-time check proves, so you know what you're relying on before you do.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and every format import takes
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Clear Card](/manual/organizing-media/#clear-card) — the DCIM-only rule, and which cameras get the camera-owned exception

## Other guides

- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — a Sony mirrorless card keeps its own clip list (PRIVATE/M4ROOT) and gets Clear Card's camera-owned rule, while a Canon mirrorless card is cleared inside DCIM, like a Nikon Z one.
- [How to Organize Panasonic Lumix Footage on a Mac](/guides/organize-panasonic-lumix-footage-on-mac/) — another plain DCIM mirrorless card, and why it's not the same format as the older Panasonic P2.
- [How to Organize Blackmagic Camera Footage on a Mac](/guides/organize-blackmagic-camera-footage-on-mac/) — a card with no DCIM folder at all, and a raw format MediaFlowSwift doesn't import yet.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging the clips once they're in.

[All guides](/guides/) — the full list.

## Organize your own Nikon Z footage

Checked imports, Category and Camera folders, and a clear answer on whether your card keeps its own clip list are built into MediaFlowSwift. It comes with a 14-day free trial of the full app, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-nikon-z-camera-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

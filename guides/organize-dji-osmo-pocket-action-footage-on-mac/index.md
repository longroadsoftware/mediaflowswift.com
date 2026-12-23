---
layout: guide
title: "How to Organize DJI Osmo Pocket and Osmo Action Footage on a Mac"
description: "What an Osmo Pocket or Osmo Action card writes, including the Osmo 360's .OSV and .LRF pair and the D-Log M color profile, and how to import, file and clear it safely."
published: "2026-12-20"
permalink: /guides/organize-dji-osmo-pocket-action-footage-on-mac/
howto_name: "How to import a DJI Osmo Pocket or Osmo Action card on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the gimbal or action camera. If it isn''t listed, click New camera… and name it, for example "Osmo Pocket 3" or "Osmo Action 5"'
  - 'Click Import Selected'
faq:
  - q: "Is an Osmo Pocket or Osmo Action card the same as a DJI drone card?"
    a: "Close, but they're a different product line. Both write into a DCIM folder, so they get the same plain DCIM rule in MediaFlowSwift. See How to Organize DJI Drone Footage on a Mac if you're after the drone line instead."
  - q: "Does MediaFlowSwift import the Osmo 360's .OSV files?"
    a: "No. .OSV is the Osmo 360's panoramic video container, and it isn't one of the video types MediaFlowSwift takes (MP4, MOV, M4V, AVI), so it's counted at the bottom of the Import sheet and left on the card. Copy it yourself first."
  - q: "What about the .LRF file next to each Osmo clip?"
    a: "MediaFlowSwift leaves it on the card without counting it. An .LRF is a low-resolution preview DJI writes for its own app, the same file a DJI drone writes beside its clips, and it's treated as bookkeeping, not footage."
  - q: "Does shooting in D-Log M change what's imported?"
    a: "No. D-Log M is a flat color profile baked into the same MP4 or MOV file, not a separate raw format, so it comes in exactly like any other clip. Footage shot in D-Log M just looks flat until it's graded, which is worth knowing before you review it."
  - q: "Does Clear Card erase my Osmo card after import?"
    a: "It can, but only inside DCIM. Osmo Pocket and Osmo Action cards aren't laid out with a camera-owned clip list, so Clear Card uses its ordinary rule: it deletes a clip from DCIM only once its organized copy has been read back in full and found to match."
---
# How to Organize DJI Osmo Pocket and Osmo Action Footage on a Mac

To organize Osmo Pocket or Osmo Action footage on a Mac, import the card in MediaFlowSwift with the Camera picker set to the gimbal or action camera, then run Organize Media. Every clip is copied into a folder for its category and a folder for its camera, with every copy checked against the card. An Osmo Pocket or Osmo Action card writes into a plain DCIM folder, the same as a GoPro or a phone, so it gets the ordinary Clear Card rule, the same as a DJI drone's card.

Next: what's on an Osmo card, the Osmo 360's .OSV and .LRF pair, the D-Log M color profile, how to import and file the clips, and when the card is safe to format.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-dji-osmo-pocket-action-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on an Osmo Pocket or Osmo Action card?

An Osmo Pocket or Osmo Action camera, such as the Pocket 3 or Action 5 Pro, writes its clips into a `DCIM/DJI 001`-style folder on the card, the same plain layout as a GoPro or a phone rather than a camera-owned clip list. Ordinary clips are MP4 or MOV, in H.264 or H.265, and come in like any other video file.

The Osmo 360 is a different case. Its panoramic shots are saved as `.OSV` files, and MediaFlowSwift doesn't import that format yet; it's counted on the line at the bottom of the Import sheet, the same as any format it hasn't added, so copy an .OSV file yourself before you clear the card. Beside every Osmo clip, including the .OSV ones, DJI writes a small `.LRF` file, a low-resolution preview for its own app:

> Two kinds are left out without being counted: hidden files, and the small files a camera or phone writes for its own use beside the clips, because they are the card's bookkeeping rather than footage: a GoPro's LRV and THM, a DJI drone's LRF and SRT, …

An Osmo's .LRF gets the same treatment as a drone's: MediaFlowSwift leaves it on the card and doesn't count it, since it's DJI's own preview file, not footage.

## Does shooting D-Log M change what gets imported?

No. D-Log M is a flat color profile some Osmo models offer, not a raw or separate file format. It's baked straight into the same MP4 or MOV, so it's imported exactly like any other clip. The only difference is what it looks like: footage shot in D-Log M comes in flat and desaturated on purpose, meant to be graded afterward, so don't judge exposure or color on the thumbnail before you've graded a frame.

## How do I import an Osmo card?

Put the card in a reader, or the Mac's SD slot, and follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the gimbal or action camera. If it isn't listed, click New camera… and name it, for example "Osmo Pocket 3" or "Osmo Action 5"
6. Click Import Selected

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Importing never deletes anything from the card. If you're running an Osmo alongside another camera on the same shoot, import each card with its own camera name so their clips stay apart. A file already in the project with the same name and size is marked Duplicate and skipped, so re-importing a card later doesn't copy the same footage twice; see [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/).

## How do I file the clips by shoot?

After the import, MediaFlowSwift proposes a category, camera and scene for each clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge. Click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. Every clip is copied into the project's destination, and every copy is checked:

> The layout is Destination / Category / Camera / Filename.

A B-roll clip from an Osmo Pocket on a short film ends up in a path like `Harbor Short/B-roll/Osmo Pocket 3/DJI_0012.MP4`. MediaFlowSwift keeps the camera's own file name. Give each shoot its own project, with a destination folder named for the shoot, and that shoot's clips stay together on the drive.

## How do I find the clips later?

Use the toolbar search field (Cmd+F). Search chips narrow the list to exactly what you want:

- `camera:osmo` finds every camera whose name holds "osmo", so name your gimbal or action camera so it's easy to search for
- `shot:2026-10-01..2026-10-31` finds clips shot in those days
- `cat:broll` (it finds B-roll), `tag:raw` and `scene:"Scene 4"` find a whole category, tag or scene
- `rating:4` finds clips rated four stars and up

Chips of different kinds must all match, so `camera:osmo cat:broll` finds only the B-roll shot on that camera.

## When is the card safe to format?

Use Clear Card, not Finder. Because an Osmo card isn't laid out with a camera-owned clip list, Clear Card falls back to its ordinary rule:

> Only the card's DCIM folder is scanned. Nothing else on the card is read or touched.

A clip in DCIM is deleted only once its organized copy has been read back in full and found to match.

You review the list of clips it found, click Delete and confirm. Clear Card reads each organized copy back once more, deletes the verified clips from DCIM, and writes a list of what it cleared to the card. Before you format the card in the camera, make sure anything Clear Card left behind, such as an .OSV panoramic file, is copied somewhere else.

[Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) covers what the organize-time check proves, so you know what you're relying on before you do.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and every format import takes
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Clear Card](/manual/organizing-media/#clear-card) — the DCIM-only rule, and which cameras get the camera-owned exception

## Other guides

- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — the same DJI brand, but the drone line, with its own .LRF and .SRT pair and GPS tagging.
- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — the closest comparable action camera, with long recordings kept together.
- [How to Organize Insta360 Footage on a Mac](/guides/organize-insta360-footage-on-mac/) — another 360° camera, and what its own card format means for import.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging the clips once they're in.

[All guides](/guides/) — the full list.

## Organize your own Osmo footage

Checked imports, Category and Camera folders, and a clear answer on what's left on the card are built into MediaFlowSwift. It comes with a 14-day free trial of the full app, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-dji-osmo-pocket-action-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

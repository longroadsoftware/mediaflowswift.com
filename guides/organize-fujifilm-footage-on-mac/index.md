---
layout: guide
title: "How to Organize Fujifilm Footage on a Mac"
description: "Fujifilm X-T5, X-H2S and GFX cards write video as plain DCIM MOV or MP4. MediaFlowSwift imports it with a checksum check, sorts it by camera, and only clears the card once the copy is proved."
published: "2026-12-20"
updated: "2026-12-28"
permalink: /guides/organize-fujifilm-footage-on-mac/
howto_name: "How to import a Fujifilm card on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the body. If it isn''t listed, click New camera… and name it, for example "X-T5" or "X-H2S B-cam"'
  - 'Click Import Selected'
faq:
  - q: "Is Fujifilm's F-Log or F-Log2 a separate video format?"
    a: "No. F-Log and F-Log2 are flat picture profiles baked into the clip when you record it, not a separate file type. The clip is still an ordinary MOV or MP4, and MediaFlowSwift imports it the same as any other video from the card."
  - q: "Does MediaFlowSwift import Fujifilm's .RAF raw stills?"
    a: "No. Camera raw stills other than DNG, including Fujifilm's RAF, are left out of every import. A line at the bottom of the Import sheet counts them, and they stay on the card, so copy them yourself."
  - q: "Does Clear Card erase my Fujifilm card after import?"
    a: "It can, but only inside DCIM. A Fujifilm X-T5, X-H2S or GFX body writes its clips into a plain DCIM folder, not into a camera-owned clip list like a Sony mirrorless card's PRIVATE/M4ROOT. Clear Card scans DCIM and deletes a clip only once its organized copy has been read back in full and found to match."
  - q: "Does the camera's file name, like DSCF1234.MP4, matter for importing?"
    a: "No. Import goes by file extension, so a Fujifilm clip comes in like any other MOV or MP4 file, whatever folder or file number the camera gave it."
---
# How to Organize Fujifilm Footage on a Mac

To organize Fujifilm footage on a Mac, import the card in MediaFlowSwift with the Camera picker set to the body, then run Organize Media. Every clip is copied into a folder for its category and a folder for its camera, and each copy is checked against the original as it's made. A Fujifilm card is a plain DCIM card, the same layout as a GoPro's or a phone's, so there's no camera-owned clip list to hunt for before you clear it. That means Clear Card can delete the copied clips from the card itself, instead of just telling you when it's safe to format.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on a Fujifilm card?

A Fujifilm X-T5, X-H2S or GFX body writes its photos and video into a DCIM folder on the card, in a numbered folder such as 100_FUJI. Video is saved as MOV or MP4, depending on the recording format you chose in the camera's menu. F-Log and F-Log2 are picture profiles recorded into that file, not a different file type, the same as Panasonic Lumix's V-Log. There's no separate "not imported yet" video format to watch for here. Raw stills are a separate matter: Fujifilm's RAF files aren't imported, the same as other camera raw stills except DNG. A line at the bottom of the Import sheet counts them, and they stay on the card, so copy them yourself.

Fujifilm cards also carry an FFDB folder, which the camera keeps for itself, not footage. MediaFlowSwift doesn't import it. If any of its files show up in the left-out count at the bottom of the Import sheet, that's expected. Clear Card leaves it alone, since it only ever deletes verified clips inside DCIM. Formatting the card in the camera builds a fresh one, so there's nothing you need to do with it.

## How do I import a Fujifilm card?

Put the card in a reader, or the Mac's SD slot, and follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the body. If it isn't listed, click New camera… and name it, for example "X-T5" or "X-H2S B-cam"
6. Click Import Selected

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Importing never deletes anything from the card. If you're running two bodies on the same shoot, say an X-T5 for B-roll and an X-H2S for interviews, import each card with its own camera name so their clips stay apart. To leave with a second checked copy from the start, turn on Also copy to on the Import sheet; [How to Keep Two Checked Copies of a Memory Card](/guides/two-checked-copies-of-a-card-on-a-mac/) covers it. Re-importing the same card later won't double your footage either: see [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/).

## How do I file the clips by shoot?

After the import, MediaFlowSwift proposes a category, camera and scene for each clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge. Click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. Every clip is copied into the project's destination, and every copy is checked:

> The layout is Destination / Category / Camera / Filename.

An F-Log2 interview clip from the X-H2S on a short film ends up in a path like `Harbor Short/Interview/X-H2S/DSCF1234.MP4`. The camera's own file name is kept. Give each shoot its own project, with a destination folder named for the shoot, and that shoot's clips stay together on the drive.

## How do I find the clips later?

Use the toolbar search field (Cmd+F). Search chips narrow the list to exactly what you want:

- `camera:x-t5` finds every camera whose name holds "x-t5", so name your bodies so they're easy to search for
- `shot:2026-10-01..2026-10-31` finds clips shot in those days
- `cat:broll` (it finds B-roll), `tag:flog` and `scene:"Scene 4"` find a whole category, tag or scene
- `rating:4` finds clips rated four stars and up

Chips of different kinds must all match, so `camera:x-h2s cat:interview` finds only the interviews shot on that body.

## When is the card safe to format?

Use Clear Card, not Finder. Organize never deletes anything from the card itself; clips come off only when you run Clear Card, or when you tick the card group in Free Up Space, which moves them into a Cleanup folder on your Mac instead. Both check each copy again first. Because a Fujifilm card isn't one of the cards a camera keeps its own clip list on, Clear Card falls back to its ordinary rule:

> Only the card's DCIM folder is scanned. Nothing else on the card is read or touched.

A clip in DCIM is deleted only once its organized copy has been read back in full and found to match. You review the list of clips it found, click Delete and confirm. Clear Card reads each organized copy back once more, deletes the verified clips from DCIM, and writes a list of what it cleared to the card. Emptied folders such as 100_FUJI stay on the card. Then you eject it.

Formatting the card in the camera after that is your call. Before you do, make sure anything Clear Card kept, such as RAF raw stills, is copied somewhere else.

[Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) covers what the organize-time check proves, so you know what you're relying on before you do.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and every format import takes
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Clear Card](/manual/organizing-media/#clear-card) — the DCIM-only rule, and which cameras get the camera-owned exception

## Other guides

- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — the same mirrorless DCIM pattern, except a Sony mirrorless card keeps its own clip list and gets Clear Card's camera-owned rule instead.
- [How to Organize Panasonic Lumix Footage on a Mac](/guides/organize-panasonic-lumix-footage-on-mac/) — the same Log-profile analogy: V-Log is a picture profile, not a separate file type, exactly like F-Log and F-Log2.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second checked copy before the card goes back in the camera.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging the clips once they're in.

[All guides](/guides/) — the full list.

## Organize your own Fujifilm footage

Checked imports, Category and Camera folders, and a clear answer on whether your card is a plain DCIM card or a camera-owned one are built into MediaFlowSwift. It comes with a 14-day free trial of the full app, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

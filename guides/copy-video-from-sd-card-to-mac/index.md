---
layout: guide
title: "How to Copy Video from an SD Card to a Mac (and Check It All Came Across)"
description: "Finder, Image Capture and Photos can all copy a card. What each one is good for, what can go wrong, and how to know every file made it before you wipe the card."
published: "2026-12-21"
updated: "2026-12-21"
permalink: /guides/copy-video-from-sd-card-to-mac/
howto_name: "How to copy video from an SD card to a Mac with every file checked"
howto_steps:
  - 'Put the card in the Mac''s SD slot or a card reader and wait for it to show up in Finder'
  - 'In MediaFlowSwift, open your project and choose File → Import…'
  - 'Under Cards & drives, choose the card from the Choose Card… menu (a single card is picked for you)'
  - 'Check the files to bring in and set the Camera picker to the camera that shot them'
  - 'Click Import Selected and wait for the completion card to say every clip was copied and checked against the card'
  - 'Copy out by hand, in Finder, any files the sheet lists as left out that you want to keep'
  - 'Click Eject, and pull the card only once MediaFlowSwift says it is safe to remove'
faq:
  - q: "What's the simplest way to copy video from an SD card to a Mac?"
    a: "Finder. Make a folder on your Mac or an external drive, open the card in Finder, select everything at the top level of the card, and drag it into that folder. Copy the whole card, not just the clips you can see in DCIM or PRIVATE, so the files the camera keeps beside each clip come along too. Then eject the card before you pull it out."
  - q: "Should I import camera video into Photos?"
    a: "Usually not. Photos keeps the video inside its library, where editing apps and other tools can't easily get at the original files, and it takes up room on your Mac's own disk. If iCloud Photos is on, the full-size files may also be moved off the Mac to save space. It's fine for phone clips you only want to watch. For footage you plan to edit, copy the files to a folder you control."
  - q: "Does Finder check that a copy is good?"
    a: "No. Finder tells you the copy finished, or stops with an error if it can't finish. It doesn't compare what landed on the drive with what's on the card. A copy can have the right name and size and still have damaged data inside. Only a checksum comparison proves the two files are the same."
  - q: "How does MediaFlowSwift check a card copy?"
    a: "As each file copies, it takes the file's SHA-256 checksum from the card, writes the copy, then reads the whole copy back from the drive and compares the two. A copy that doesn't match is made once more. If it fails again, the import stops and names the file. Nothing is ever deleted from the card during an import."
  - q: "Does MediaFlowSwift copy every file on the card?"
    a: "No. It imports video (MP4, MOV, M4V, AVI), images (JPG, JPEG, PNG, HEIC, DNG) and audio (WAV, MP3, AAC, M4A). Other formats, such as AVCHD's MTS and M2TS, MXF, BRAW, R3D, Insta360's INSV and camera raw stills other than DNG, are left out and counted at the bottom of the Import sheet. Copy those yourself in Finder before you format the card."
---
# How to Copy Video from an SD Card to a Mac (and Check It All Came Across)

Put the card in your Mac, open it in Finder, and drag the whole card into a folder on your Mac or an external drive. That's the free way, and for a lot of people it's enough. The part Finder skips is proving that every file arrived intact, and that's the part that matters before you wipe the card and shoot over it.

This guide covers the free ways first: Finder, Image Capture and Photos, and what each one is good for. Then it covers what can go wrong with a card copy, and how MediaFlowSwift copies a card and checks every file it brings in.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

If the card doesn't show up on your Mac at all, start with [SD Card Not Showing Up on Mac?](/guides/sd-card-not-showing-up-on-mac/) and come back here once it mounts.

## Copying a card with Finder

Finder is built in, it's quick, and it copies exactly what's on the card. A few habits make it a lot safer:

1. Make a new folder for this card first, on your Mac or on an external drive. Name it something you'll understand in a year, like the date and the camera.
2. Open the card in Finder. Select everything at the top level of the card, not just the clips you can see, and drag it into the new folder.
3. Wait for the copy to finish. If Finder shows an error, don't skip past it. Something didn't copy.
4. Eject the card (the eject arrow next to it in the Finder sidebar) before you pull it out.

Why copy the whole card instead of picking clips out of DCIM or PRIVATE? Cameras keep more than video on a card. Next to each clip there are often small files with the clip's metadata or a preview, and some cameras store video outside DCIM entirely (Sony's PRIVATE folder is the usual example). Editing apps sometimes need that layout to read the clips properly. Copy the whole card and you've got everything the camera wrote, laid out the way the camera wrote it.

If you're copying to an external drive, check how it's formatted. A drive formatted as MS-DOS (FAT32) can't hold a file over 4 GB, so longer clips won't fit on it at all. APFS or exFAT is what you want.

## Image Capture

Image Capture comes with every Mac, in the Applications folder. Pick the card on the left, choose where the files should go, and click Download All. It's handy when you just want the clips and photos in one folder.

The catch is that it copies the media files it recognizes into a single folder, not the card's folder layout. The side files cameras keep next to each clip get left behind, and on cards where the camera keeps its video outside DCIM it can miss clips. For camera footage you plan to edit, a Finder copy of the whole card is the safer habit.

## Photos, and why it's a poor home for camera video

Photos will happily import a card, and for phone clips you only want to watch, it's fine. For camera footage you plan to edit, it gets in the way. The video ends up inside the Photos library, where your editing app and other tools can't easily get at the original files. It also lives on your Mac's own disk, which fills up fast with video. If iCloud Photos is turned on with Optimize Mac Storage, the full-size files can be moved off the Mac to iCloud to save space.

If you shoot on an iPhone, [How to Organize iPhone Video on a Mac (HEVC, ProRes and Cinematic)](/guides/organize-iphone-video-on-mac/) covers getting video off the phone without Photos.

## What can go wrong with a card copy

Most copies go fine. When one doesn't, it's usually one of these:

- **A short copy.** The copy stopped partway, the drive filled up, or you cancelled it and didn't notice what got left behind. Comparing the file count and total size of the card with the copy (select both in Finder and choose File → Get Info) catches this one.
- **A copy that looks right but isn't.** A file can arrive with the right name and the right size and still have damaged data inside. It often still opens and plays for a while. You find out weeks later in the edit, when a clip stutters or goes black. Counts and sizes won't catch this. Only a checksum comparison will.
- **A card pulled too early.** If the card comes out while the Mac is still writing to it or reading from it, the copy can be incomplete and the card itself can be left in a bad state. Always eject first and wait until the card disappears from Finder.
- **A clip split across files.** Many cameras split a long recording into several files on the card. Pick out only the first one by hand and the rest of the take stays behind. Copying the whole card avoids this.

If you're comfortable in Terminal, `shasum -a 256` on a file and on its copy gives you a real check: if the two long strings match, the files are identical. It works one file at a time, though, which gets old fast with a full card.

## How MediaFlowSwift copies a card and checks every file

MediaFlowSwift's import does the copy and the checking together. Choose File → Import…, pick the card under Cards & drives, set the camera that shot it, and click Import Selected. It scans the whole card, subfolders included.

As each file copies, MediaFlowSwift takes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive and compares the two. A copy that doesn't match is made once more. If it fails a second time, the import stops and tells you which file. When the last file is done, it asks the drive to finish writing anything it's still holding in its own memory before the copies count as checked. The card at the end says so, for example "All 24 clips copied and checked against the card."

It also covers a few of the other things on that list:

- **Nothing is deleted from the card** during an import, so if a copy fails the original is still there to try again.
- **Running out of room.** The sheet checks for space before it starts, and warns about a FAT32 drive that can't hold files over 4 GB.
- **Cancelling** stops between files and throws away the half-written one, so you don't end up with a partial file that looks complete.
- **Pulling the card.** The Eject button shows an "Ejecting…" step and then tells you when it's safe to remove the card.

What it doesn't do is copy every file on the card. Import takes video (MP4, MOV, M4V, AVI), images (JPG, JPEG, PNG, HEIC, DNG) and audio (WAV, MP3, AAC, M4A). AVCHD's MTS and M2TS, MXF, BRAW, R3D, Insta360's INSV and INSP, TIFF, and camera raw stills other than DNG are left out. The bottom of the Import sheet counts what was left out by type, so you know what to copy by hand in Finder. The small side files cameras write next to each clip are skipped too, since they're the card's own bookkeeping rather than footage.

For a second copy on another drive as you import, see [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/).

## Before you wipe the card

A checked import is the first step, not the last. Once your clips are organized, Clear Card reads each organized copy back in full and checks it against the checksum taken at import, right before it deletes anything from the card. On an ordinary card it only looks in the DCIM folder, and it never covers formats import left out. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) goes through exactly what it checks and what it doesn't.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet step by step, and how each copy is checked
- [What Is Left Out](/manual/importing-media/#what-is-left-out) — every format import skips, and why
- [Ejecting or Clearing a Card](/manual/importing-media/#ejecting-or-clearing-a-card) — Eject, and where Clear Card fits in
- [Where Imports Go](/manual/importing-media/#where-imports-go) — copying to this Mac, an external drive, or the drive your organized media goes to

## Other guides

- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — what has to be true before formatting the card is safe.
- [SD Card Not Showing Up on Mac? Here's the Fix](/guides/sd-card-not-showing-up-on-mac/) — tell a reader problem from a card problem, without reformatting.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second checked copy, at import or later.
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — re-importing a card without copying what's already in.

[All guides](/guides/) — the full list.

## Copy your next card with a check

The checked import is part of MediaFlowSwift, the app this guide describes. [Download it](/download.html) and run the full app for 14 days, no credit card, on macOS 13 or later on an Apple silicon or Intel Mac.

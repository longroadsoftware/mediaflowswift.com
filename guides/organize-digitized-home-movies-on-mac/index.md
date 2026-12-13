---
layout: guide
title: "How to Organize Digitized Home Movies on a Mac"
description: "Bring in a drive of digitized VHS, 8mm or camcorder tapes with every copy checked, tell decades and family members apart without camera metadata, and archive the originals' files for good."
published: "2026-12-13"
permalink: /guides/organize-digitized-home-movies-on-mac/
faq:
  - q: "Can MediaFlowSwift import videos that didn't come from a card?"
    a: "Yes. Choose Folder as the source in the Import sheet and point it at the drive or folder your digitizing service or capture device wrote to. MediaFlowSwift checks the copy the same way it checks a card: a SHA-256 checksum is taken as each file is copied, then the whole copy is read back from the drive and compared against it."
  - q: "How do I keep home movies from different decades or family members apart with no camera metadata?"
    a: "A digitized tape has no camera make, GPS or date the way a card does. Use the Camera picker to name the source instead, such as \"Dad's Camcorder\" or \"VHS Box 3\", and use categories and tags for the rest, such as a decade, a family member or an event. Both are free text you set yourself."
  - q: "Will MediaFlowSwift catch two different digitized copies of the same tape?"
    a: "Only if the files match by name and exact size. A tape digitized twice, by two services or two passes of the same machine, usually comes out a different size each time, so MediaFlowSwift won't mark the second one Duplicate. Check the dates and totals on both digitizing jobs yourself before you archive either one."
  - q: "Can I search old home movies by what someone says in them?"
    a: "Yes, once MediaFlowSwift has transcribed them. Workflow → Analyze… → Transcribe runs on-device speech recognition, and the search field then matches a word or phrase against every transcript. It's a good way to find the one clip where a grandparent tells a particular story, across a whole shelf of digitized tapes."
---
# How to Organize Digitized Home Movies on a Mac

To organize digitized home movies on a Mac, import the folder a digitizing service or capture device wrote to, with Folder as the source in MediaFlowSwift's Import sheet. Every file is checked against a checksum as it copies, the same as a card. Since a tape carries no camera metadata, name the source by hand in the Camera picker, such as "VHS Box 3" or "Dad's Camcorder 1998", and use categories and tags for the decade, family member or event. Organize Media then files each clip into its own folder, and you can archive the lot to a numbered shelf drive once it's checked.

Next: what MediaFlowSwift does with a folder of digitized files, how to tell tapes and family members apart without the metadata a camera gives you, what the duplicate check can and can't catch here, and how to archive the finished library.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What does MediaFlowSwift do with a folder of digitized tapes?

A digitizing service, or a capture box plugged into a VCR or camcorder, usually hands back a drive of files rather than a card. MediaFlowSwift's Import sheet has a Folder source for exactly that: point it at the drive or folder, and it scans every subfolder for supported video, photo and audio files. The files a digitizing pass produces are almost always MP4 or MOV, both of which MediaFlowSwift imports.

The copy is checked the same way a card import is:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

So a bad sector on the digitizing service's drive, or a dropped byte in the copy, gets caught before you trust the file and put the tape in a box in the attic for good.

## How do I import a drive of digitized footage?

1. Connect the drive the digitizing service or capture device wrote to
2. Choose File → Import…
3. Under Source, pick Folder and click Choose Folder…, then pick the folder the files are in
4. Review the file list. Untick anything you don't want, such as a service's own menu or title-card file
5. Set the Camera picker to a name for this tape or box, such as "VHS Box 3" or "Dad's Camcorder 1998". Click New camera… if it isn't listed yet
6. Click Import Selected

Name each tape or box as its own "camera". That name becomes the folder it's filed under later, so a shelf of forty tapes doesn't become one undivided pile of clips.

## How do I keep tapes and family members apart without a camera's metadata?

A memory card tells MediaFlowSwift which camera shot a clip, and often where and when. A digitized tape only tells you what the capture file's own date is, which is usually the day it was digitized, not the day it was filmed. Two things stand in for what a camera would otherwise give you:

- **The camera name.** Give each tape or box its own name in the Camera picker, as above, rather than one generic "Camcorder" for everything. "Grandma's House 1985" and "Lake Trip 1991" sort and file apart from each other even though neither carries a real date.
- **Categories and tags.** A category is one setting per clip, such as a decade or an event, and names the folder Organize Media files the clip into:

> A category says what kind of clip this is. Each clip has one. When you organize media, the category name becomes a folder at the destination.

Add your own categories for this, such as "1980s", "Christmas" or a family member's name, in Settings › Categories. Tags are free-form and a clip can carry several, so you can add a person's name as a tag on top of a decade category, and the search field matches either.

The filename-keyword suggestions Workflow → Analyze… → Categories looks for, such as "interview" or "broll", won't find anything useful on a tape labeled VTS_01_1.MP4, so expect to categorize digitized footage by hand the first time through a box. Once you've categorized a few clips from one tape the same way, MediaFlowSwift's learned history starts proposing that category for the rest of that same camera name.

## Will the duplicate check catch a tape digitized twice?

Not reliably. MediaFlowSwift marks an import Duplicate only when a file matches one already in the project by name and exact size:

> A file counts as already in the project when a clip there has the same name as the card file and exactly the same size.

A tape run through a digitizer twice, or digitized once by a service and once on your own capture box, almost never produces two files of the same size, even frame for frame the same recording. So if a box of tapes went to two places, check the dates and totals on both digitizing jobs yourself, and decide which copy to keep, before you import both or archive either.

## How do I archive the finished library once it's organized?

Once a tape's clips are categorized, choose Workflow → Organize Media… to file them at your project's destination, in a folder for each category and camera name. From there, [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/) covers numbering a shelf drive and keeping the record of what went where, so a box of forty digitized tapes becomes a drive you can actually find things on, rather than a pile of unlabeled discs.

If a service already gave you a drive of digitized files you organized by hand, before MediaFlowSwift, [Bring Your Existing Archive Drives into MediaFlow](/guides/bring-existing-archive-drives-into-mediaflow/) covers cataloging it without touching the files already on it.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Folder source, what gets checked, and which file types import
- [Working with Categories](/manual/tags-categories/#working-with-categories) — adding your own categories, such as a decade or a family member
- [Working with Tags](/manual/tags-categories/#working-with-tags) — free-form tags on top of a category
- [Auto-Suggest Categories](/manual/tags-categories/#auto-suggest-categories) — what it learns from a camera name over time

## Other guides

- [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/) — one sticker per drive, and the record of what went where.
- [Bring Your Existing Archive Drives into MediaFlow](/guides/bring-existing-archive-drives-into-mediaflow/) — catalog a drive you already filled by hand.
- [How to Find a Clip by What Was Said in It on a Mac](/guides/search-video-by-what-was-said/) — find the one tape where someone tells a particular story.

[All guides](/guides/) — the full list.

## Organize your own digitized home movies

Checked imports, your own categories and tags, and archive tracking are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

---
layout: guide
title: "How to Organize Canon EOS R and Cinema EOS Footage on a Mac"
description: "Where a Canon EOS R or Cinema EOS camera puts its clips, which Canon files MediaFlowSwift imports and which it doesn't (.CRM, MXF, CR3), and what to check before you format the card."
published: "2026-12-21"
updated: "2026-12-21"
permalink: /guides/organize-canon-eos-r-footage-on-mac/
howto_name: "How to import a Canon EOS R or Cinema EOS card on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. If only one card is connected, it''s already picked'
  - 'Let MediaFlowSwift scan the card. It looks through every folder, not just DCIM, for video, photo and audio files'
  - 'Look at the line at the bottom of the sheet. Any .CRM, .MXF or .CR3 files are counted there, not listed, because they aren''t imported'
  - 'Set the Camera picker to the Canon body. If it isn''t there yet, click New camera… and type a name such as "R5 II" or "C70"'
  - 'Click Import Selected'
faq:
  - q: "Does MediaFlowSwift import Canon RAW (.CRM) movies?"
    a: "No, not yet. A .CRM file never shows up in the Import sheet's list. It's counted on the line at the bottom instead, so you know how many are on the card. To work with Canon RAW in MediaFlowSwift, render it to ProRes or MP4 first, for example in DaVinci Resolve, and import those files."
  - q: "My Cinema EOS camera records XF-AVC. Can MediaFlowSwift import it?"
    a: "Not directly. XF-AVC clips are MXF files, and MXF is one of the formats import passes over. Copy those clips with Canon's own XF Utility, or record MP4 if your camera offers it and that suits the job. Only clips saved as .MXF are left out. If your camera saves XF-AVC S or XF-HEVC S clips as .MP4 files, as EOS R bodies like the R5 Mark II do, those are MP4s and come in like any other."
  - q: "Will Clear Card erase the movies on my EOS R5 Mark II card?"
    a: "No. Clear Card only ever deletes from a card's DCIM folder, and the R5 Mark II keeps its movies in XFVC and CRM folders outside DCIM. Check your copies yourself, then format the card in the camera."
  - q: "Does MediaFlowSwift import Canon CR3 photos?"
    a: "Not yet. CR3 and CR2 raw stills are left out and counted at the bottom of the Import sheet. JPG, HEIC and DNG photos come in fine, so you can convert the raw files to DNG if you want them in the same project."
---
# How to Organize Canon EOS R and Cinema EOS Footage on a Mac

To organize Canon EOS R or Cinema EOS footage on a Mac, import the whole card in MediaFlowSwift with the Camera picker set to the body, then run Organize Media. MP4 and MOV clips are copied, checked against the card and filed by category and camera, wherever on the card the camera put them. Canon RAW (.CRM), XF-AVC (.MXF) and CR3 raw stills aren't imported yet, so copy or convert those yourself, and check them before you format the card in the camera.

Below: where Canon puts things, what comes in and what doesn't, how to import and file a shoot, and what to check before the card goes back in the camera.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Where does a Canon camera put its clips?

It depends a lot on the body, so it's worth opening your card in Finder once and having a look.

The EOS R5 Mark II is a good example of how far movies can be from your photos. Canon's manual for it lists three places: photos go in a DCIM folder with a name like 100EOSR5, MP4 movies go in REEL folders inside a folder called XFVC, and RAW movies (.CRM) go in REEL folders inside a folder called CRM ([Canon EOS R5 Mark II manual: Folder Settings](https://cam.start.canon/en/C017/manual/html/UG-07_Set-up_0040.html)). So if you only look in DCIM, you'll see your stills and wonder where the day's video went.

The Cinema EOS C70 does it differently again. Its MP4 clips and photos go in DCIM, in folders named with a folder number and the recording date, and the clips are called MVI_0001.MP4 and so on. An MP4 is also split into separate files about every 4 GB, and Canon offers a free MP4 Join Tool to put them back together. XF-AVC clips are a different format, and Canon points you to its own XF Utility to save them on a computer ([Canon EOS C70 instruction manual, PDF](https://canon.a.bigcontent.io/v1/static/EOSC70-manualInstrucciones-EN)).

Beside the clips, Canon cameras also write small files for their own bookkeeping, such as XML and index files. Leave all of those, and the folders, exactly where they are.

## Which Canon files does MediaFlowSwift import?

Import goes by file extension. It takes video as MP4, MOV, M4V or AVI, photos as JPG, JPEG, PNG, HEIC or DNG, and audio as WAV, MP3, AAC or M4A. It searches every folder on the card, so MP4s in an XFVC reel folder come in the same as MP4s in DCIM.

Three Canon formats don't come in yet:

- Canon RAW movies (.CRM), which aren't one of the types import takes
- XF-AVC clips (.MXF), which the manual names among the formats left out
- CR3 and CR2 raw stills, which turn up in the manual's own example: "15 files left out: 12 .CR3, 3 .INSV"

None of these get lost quietly. Once the scan is done, a line at the bottom of the Import sheet counts what was passed over, by type. The XML and index files Canon writes are skipped without being counted, since they're the card's bookkeeping, not footage.

For RAW, render .CRM files to ProRes or MP4 in an app that reads Canon RAW, such as DaVinci Resolve, and import the rendered files. For XF-AVC, copy the clips off with Canon's XF Utility and keep that copy safe, or record MP4 when the job doesn't need XF-AVC. Either way, the originals are yours to copy and check. MediaFlowSwift's checks only cover files it imported.

## How do I import a Canon card?

Put the card in a reader and do this:

1. Choose File → Import…
2. Under Source, pick Cards & drives. If only one card is connected, it's already picked
3. Let MediaFlowSwift scan the card. It looks through every folder, not just DCIM, for video, photo and audio files
4. Look at the line at the bottom of the sheet. Any .CRM, .MXF or .CR3 files are counted there, not listed, because they aren't imported
5. Set the Camera picker to the Canon body. If it isn't there yet, click New camera… and type a name such as "R5 II" or "C70"
6. Click Import Selected

Every file is checked on the way in. MediaFlowSwift works out a SHA-256 checksum from the card, writes the copy, then reads the whole copy back from the drive and compares the two. A copy that doesn't match is made once more, and if that fails too, the import stops and names the file. Nothing is deleted from the card during an import.

A few Canon-specific things to watch:

- If you shoot photos alongside video, untick Photos in the Bring in: row to leave them on the card for your photo app.
- On a C70, an MP4 split at 4 GB comes in as separate clips, one per file. Join them with Canon's MP4 Join Tool first if you'd rather have one.
- If an R body and a Cinema EOS body shot the same job, import each card with its own camera name, so the two never mix.

If you'd like a second checked copy from the start, turn on Also copy to. [How to Keep Two Checked Copies of a Memory Card](/guides/two-checked-copies-of-a-card-on-a-mac/) walks through it.

## How do I file the clips?

After the import, MediaFlowSwift suggests a category, camera and scene for each clip, based on what's in the file, such as its frame rate and camera make. Suggestions show in italics with a confidence badge, and nothing is applied until you click to accept.

Then choose Workflow → Organize Media… and confirm. Each clip is copied to the project's destination, in this layout:

> The layout is Destination / Category / Camera / Filename.

A B-roll clip from the R5 II on a brewery shoot ends up somewhere like `Brewery Promo/B-roll/R5 II/MVI_0412.MP4`. Canon's file names stay as they are. One project per shoot, with a destination folder named for it, keeps each job together on the drive.

## How do I find a clip later?

Use the search field in the toolbar (Cmd+F) with search chips:

- `camera:r5` finds every camera with "r5" in its name, which is why short, plain camera names help
- `shot:2026-11-01..2026-11-30` finds what you shot that month
- `cat:interview` or `tag:wide` narrows to a category or a tag you added
- `rating:4` finds clips rated four stars or more

Chips of different kinds have to match together, so `camera:c70 cat:interview` finds only the C70's interviews.

## What should I check before I format the card?

Clear Card is how MediaFlowSwift tells you a card is safe to erase, and on a Canon card it's worth knowing what it can see. It reads only the card's DCIM folder:

> Only the card’s DCIM folder is scanned. Nothing else on the card is read or touched.

So it depends on where your camera put things.

**Movies in DCIM**, as on the C70's MP4 clips: Clear Card checks each clip's organized copy, reading it back in full, and deletes a card file only when its copy matches. If the card also has a CONTENTS folder, say from recording XF-AVC on the same card, the CONTENTS rule below applies instead and nothing is deleted, MP4s included.

**Movies outside DCIM**, as on the R5 Mark II's XFVC and CRM folders: Clear Card won't touch them. It can clear the photos in DCIM, but the movies stay on the card, and checking them is up to you.

**A card with a CONTENTS folder**, the layout the manual names for Canon XF: MediaFlowSwift treats it as a card the camera keeps its own clip list on. It deletes nothing at all, checks every clip on the card against its organized copy, and tells you "Safe to format this card in the camera" or "Not safe to format yet". MXF clips it never imported have no checked copy, so they keep the card at "Not safe" until you've copied them yourself.

Whatever the card, .CRM, .MXF and CR3 files are never covered by MediaFlowSwift's checks. Copy them to a drive, check that copy, and only then format the card from the camera's own menu. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [What Is Left Out](/manual/importing-media/#what-is-left-out) — every type import takes, and the ones it counts and passes over
- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, Bring in: and the Camera picker
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Clear Card](/manual/organizing-media/#clear-card) — the DCIM rule, and cards laid out by the camera

## Other guides

- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — Sony's PRIVATE/M4ROOT card next to a Canon one, if you shoot both makers.
- [How to Organize Sony FX3 and FX30 Footage on a Mac](/guides/organize-sony-fx3-fx30-footage-on-mac/) — Sony's cinema-line bodies, with proxies and two-card recording.
- [How to Organize Blackmagic Camera Footage on a Mac](/guides/organize-blackmagic-camera-footage-on-mac/) — another raw format MediaFlowSwift doesn't import, and how to work around it.
- [How to Organize Nikon Z Camera Footage on a Mac](/guides/organize-nikon-z-camera-footage-on-mac/) — a plain DCIM card, like the R5 Mark II's photos, with N-RAW and ProRes RAW on the Z8 and Z9 left out the same way CRM and MXF are here.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — two checked copies before the card goes back in the camera.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — keeping a Canon A-cam apart from a GoPro or a drone on the same day.

[All guides](/guides/) — the full list.

## Organize your own Canon footage

Checked imports from wherever your Canon put its clips, Category and Camera folders, and a straight answer on what's still only on the card are all part of MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

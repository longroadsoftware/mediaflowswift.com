---
layout: guide
title: "How to Organize Insta360 and 360° Camera Footage on a Mac"
description: "Copy an Insta360 card with every file checked, export 360° clips to MP4, then file them by camera and find them later by date, place or tag."
published: "2026-12-05"
updated: "2026-12-21"
permalink: /guides/organize-insta360-footage-on-mac/
howto_name: "How to import Insta360 clips on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Folder, then click Choose Folder… and pick the export folder. For single-lens MP4 clips still on the card, pick Cards & drives instead'
  - 'MediaFlowSwift scans the source, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the camera, for example "Insta360" for an X4. If it isn''t listed, click New camera… and type that name'
  - 'Click Import Selected'
faq:
  - q: "Does MediaFlowSwift import Insta360 INSV files?"
    a: "No. INSV and INSP are not formats MediaFlowSwift imports yet. The Import sheet counts them among the files left out and copies nothing. Export the clips to MP4 in Insta360 Studio first, then import the MP4 files."
  - q: "Can MediaFlowSwift play or reframe 360° video?"
    a: "No. It has no 360° viewer and no reframing. An exported MP4 is filed, checked and searched like any other MP4. Use Insta360 Studio to look around inside a shot or reframe it."
  - q: "Can Clear Card erase an Insta360 card?"
    a: "Only partly. It deletes only clips whose organized copy it has read back in full and found to match. INSV files are never imported, so they are never deleted. It deletes an LRV proxy only with a verified MP4 of the same name, and on an Insta360 card the names differ (LRV_ and VID_), so the LRV files stay too. Check your own copy of them, then format the card in the camera."
---
# How to Organize Insta360 and 360° Camera Footage on a Mac

To organize Insta360 footage on a Mac, first copy the whole card to a dated folder and check the copy with a checksum, because MediaFlowSwift doesn't import Insta360's own .insv files. Then export the clips you want to MP4 in Insta360 Studio, and import those MP4 files into MediaFlowSwift. Each one is copied, checked, filed in a folder for its category and its camera, and found later by date, place or tag. Single-lens clips that the camera already saved as MP4 can be imported straight from the card.

Next: what's on an Insta360 card, how to make a checked copy, what MediaFlowSwift does with 360° files, how to name, tag and find the clips, and when the card is safe to erase.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on an Insta360 card?

Insta360 keeps its footage in the card's DCIM folder, in a subfolder called Camera01. Its [file format page for the X4](https://onlinemanual.insta360.com/x4/en-us/operating-tutorials/storage/fileformat) lists what each mode writes:

- **360° video** is an .insv file whose name starts with VID_. Some models and modes write two VID files for one clip, one for each lens
- **A proxy** is an .lrv file whose name starts with LRV_. It's a low-resolution copy the camera and app use for playback and preview
- **Single-lens video** is an ordinary .mp4 file, also starting with VID_, usually with an LRV beside it
- **Photos** are .insp, .jpg or .dng files starting with IMG_

Every name carries the date and time it was shot, for example VID_20260416_213000_00_001. So the files already sort by date before you do anything.

## How do I make a checked copy before erasing the card?

Insta360's own [file transfer steps](https://onlinemanual.insta360.com/x4/en-us/operating-tutorials/file-transfer/transfer) say to open DCIM, then Camera01, and copy the files to your computer. Copy the whole Camera01 folder, not single files, so a clip's VID and LRV files stay together.

Dragging the folder in Finder tells you the copy finished, not that it's intact. To prove it, compare a SHA-256 checksum of each file on the card with its copy. macOS has `shasum` built in. [Checksum Verification: Prove Your Card Copy Before Erasing](/blog/2026/10/checksum-verification-before-erasing-card/#how-do-you-verify-a-card-copy-by-hand-on-a-mac) walks through it step by step: hash the card, copy the folder, then check the copy. Every line should end in OK. A FAILED line names the file to copy again.

Name the folder by date and place, for example `2026-10-22 Smokies Insta360`, on the drive where you keep originals. That folder is your master copy of the .insv files. MediaFlowSwift won't make one for you.

## What does MediaFlowSwift do with 360° files?

MediaFlowSwift imports by file type, and the manual lists exactly which types it takes:

> Left out are camera raw stills other than DNG (CR3, CR2, ARW, NEF, RAF and GoPro’s GPR), AVCHD recordings (MTS, M2TS), Insta360 recordings (INSV, INSP), MXF, BRAW and R3D, and TIFF.

So the Import sheet lists the .INSV files among those left out and copies none of them. LRV proxies aren't imported either. MediaFlowSwift also has no 360° viewer and no reframing. Those are Insta360 Studio's job.

To bring 360° footage in, export it to MP4 first. Insta360's guide to [editing and exporting 360° video in Studio](https://onlinemanual.insta360.com/studio/en-us/operation-guide/file-management/instructions-for-vr-panoramic-video-editing-and-export) covers a full 360° export. You can also reframe a clip into a flat shot and export that. Either way you get an MP4 file, and MediaFlowSwift handles it like any other MP4: copied, checked, filed and searched. It plays as a flat picture. It doesn't look around inside the sphere.

## How do I import the Insta360 clips?

Put the MP4 exports in one folder, then follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Folder, then click Choose Folder… and pick the export folder. For single-lens MP4 clips still on the card, pick Cards & drives instead
3. MediaFlowSwift scans the source, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the camera, for example "Insta360" for an X4. If it isn't listed, click New camera… and type that name
6. Click Import Selected

MediaFlowSwift recognizes Insta360 cameras. A Luna Ultra or an Ace Pro 2 is named after its model, and any other Insta360, the X4 included, is named Insta360. Using that same name in step 5 keeps all of that camera's clips in one folder, even if an export from Studio no longer says which camera shot it.

When you import a video an Insta360 camera recorded in I-Log, its flat color profile, MediaFlowSwift adds the tag I-Log, so you can find the clips that still need grading.

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac’s memory, and compares the two.

Then choose Workflow → Organize Media… and confirm. Each clip is copied into this layout and checked again:

> The layout is Destination / Category / Camera / Filename.

So a reframed ride ends up in a path like `Smokies Trip/B-roll/Insta360/VID_20261022_101500_00_004.mp4`. The file name is whatever Studio gave the export; MediaFlowSwift keeps it. It doesn't rename clips by date or place. If you name your exports in Studio, keep the date in the name, so the master .insv file is easy to find again.

## How do I tag and find the clips later?

Select clips, open the Edit tab and type a tag such as "360" or "trail". With several clips selected, Add Tags adds it to all of them. A "360" tag is handy for telling full 360° exports from reframed flat ones.

Use the toolbar search field (Cmd+F) to find them again. Search chips narrow the list:

- `camera:insta360` finds every camera whose name holds "insta360"
- `shot:2026-10-01..2026-10-31` finds clips shot in those days
- `place:gatlinburg` finds clips whose place name holds that word, once you turn on Place names in Settings › Privacy and run Workflow → Analyze… → Place names
- `tag:360` finds a whole tag

Chips of different kinds must all match, so `camera:insta360 tag:360` finds only the full 360° exports from that camera. A shot date or place comes from the data in the exported file, so check a few of your exports in the Full Metadata tab. If they carry none, tag the clips with the trip or place instead.

## Can I erase the Insta360 card once the clips are organized?

Not with Clear Card alone. Clear Card looks only in the card's DCIM folder, and it deletes only clips whose organized copy it has read back in full and found to match:

> “Verified at destination” — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

Single-lens MP4 clips you imported from the card can reach that state. The .insv files never do, because they were never imported, so Clear Card keeps them. It deletes an .lrv proxy only together with a verified .mp4 of the same name, and Insta360's proxies start with LRV_ while its clips start with VID_, so the names never match and Clear Card keeps the .lrv files too. Erase the card only once your own checksum check of the Camera01 folder ended in OK for every file, then format it in the camera. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and which file types are left out
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including date and place
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — the same routine for a GoPro card, with long recordings kept together.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — drone clips filed by camera and found by date, place or tag.
- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — the same checked-import routine for a mirrorless body shooting alongside the 360° camera.
- [How to Organize RV Trip Footage on a Mac](/guides/organize-rv-trip-footage-on-mac/) — keeping a 360° camera's clips apart from every other device on the same trip.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — keeping each camera's clips apart at an event, a 360° camera included, then lining them up with Audio Sync.
- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — what each check proves before you format a card.
- [How to Organize Livestream and VOD Recording Footage on a Mac](/guides/organize-livestream-vod-footage-on-mac/) — the same checked-import routine for a long recording instead of a 360° card.

[All guides](/guides/) — the full list.

## Organize your own Insta360 footage

Checked imports, Category and Camera folders, and search by date, place and tag are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

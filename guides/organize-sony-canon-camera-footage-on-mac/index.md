---
layout: guide
title: "How to Organize Sony and Canon Mirrorless Footage on a Mac"
description: "What's on a Sony or Canon mirrorless card, why you leave its folders alone, how to import every clip with a checked copy, and how to find the clips later."
published: "2026-12-05"
updated: "2026-12-21"
permalink: /guides/organize-sony-canon-camera-footage-on-mac/
howto_name: "How to import a Sony or Canon camera card on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the body. If it isn''t listed, click New camera… and name it, for example "a7 IV" or "R6 B-cam"'
  - 'Click Import Selected'
faq:
  - q: "Where are the videos on a Sony mirrorless card?"
    a: "Not in DCIM. Sony puts movies in PRIVATE/M4ROOT/CLIP, with an XML file beside each clip, and keeps only still photos in DCIM. MediaFlowSwift's import scans the card's subfolders, so it finds the clips there."
  - q: "Does MediaFlowSwift delete clips from a Sony card?"
    a: "No. A card with a PRIVATE/M4ROOT folder keeps the camera's own list of its clips, so Clear Card deletes nothing from it. It checks every clip's organized copy instead and tells you when the card is safe to format in the camera."
  - q: "Does MediaFlowSwift import Canon RAW video or CR3 photos?"
    a: "Not yet. CRM RAW movies and CR3 or ARW raw stills are left out of the import, and a line at the bottom of the Import sheet counts them, so you can see what to copy yourself before you format the card."
  - q: "Does MediaFlowSwift keep the timecode from a Sony clip's XML file?"
    a: "Yes, for Final Cut Pro. When you import a Sony clip from the card, its timecode is taken from the XML file beside it, and the FCPXML export starts the clip at that timecode."
---
# How to Organize Sony and Canon Mirrorless Footage on a Mac

To organize Sony or Canon mirrorless footage on a Mac, import straight from the card in MediaFlowSwift, with the Camera picker set to the camera body, then run Organize Media. The import finds the clips wherever the camera put them, checks every copy against the card, and files each clip by category and camera. Leave the card's own folders alone in Finder, and format the card in the camera only once every clip has a checked copy.

Next: what's on each maker's card, why the folders matter, how to import and file the clips, how to tag and find them later, and when the card is safe to format.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on a Sony card?

A Sony mirrorless camera, such as an a7 or FX model, splits its card in two. Sony's help guide for the α7R VI says it plainly: still images are saved in folders inside DCIM, movies are saved in the CLIP folder inside M4ROOT, and proxy movies in the SUB folder inside M4ROOT ([Sony Help Guide: Importing still images/movies to a computer](https://helpguide.sony.net/ilc/2620/v1/en/contents/252h_import_pc.html)). M4ROOT sits inside a folder called PRIVATE.

So a clip lives at a path like `PRIVATE/M4ROOT/CLIP/C0001.MP4`. Beside it the camera writes a small XML file, `C0001M01.XML`, and the folder also holds the camera's list of every clip, a file called MEDIAPRO.XML, plus thumbnails. People who look only in DCIM often think the videos are missing. They aren't. They're under PRIVATE.

## What's on a Canon card?

A Canon EOS camera keeps its photos in DCIM, in folders named with a three-digit number and five letters, such as 100EOSR5. Where the movies go depends on the body and the format. Canon's manual for the EOS R5 Mark II says MP4 movies go in REEL folders inside an XFVC folder, and RAW movies (.CRM) in REEL folders inside a CRM folder ([Canon EOS R5 Mark II manual: Folder Settings](https://cam.start.canon/en/C017/manual/html/UG-07_Set-up_0040.html)). Check your own camera's manual for its layout.

## Why leave the card's folders alone?

Both makers keep their own bookkeeping on the card, beside the clips. Sony's guide says not to delete movies on the memory card from the computer, and not to edit movie files or folders from it. The MediaFlowSwift manual explains why:

> Deleting single files from such a card on a Mac leaves that list wrong, and the camera may then ask to repair the card (Sony’s cameras offer Recover Image DB) or show clips that are gone.

The XML beside a Sony clip matters too. It holds the clip's timecode, and MediaFlowSwift reads it when you import the clip from the card. So import straight from the card rather than from loose MP4 files dragged out of CLIP. If you also want a copy of the card exactly as the camera wrote it, folders and all, copy the whole card in Finder as well. MediaFlowSwift copies and checks the clips, not a mirror of the card.

## What does MediaFlowSwift import from these cards?

Import scans the card, including its subfolders, so it finds clips in DCIM, in PRIVATE/M4ROOT/CLIP or in a Canon REEL folder. It takes video as MP4, MOV, M4V or AVI, photos as JPG, PNG, HEIC or DNG, and audio as WAV, MP3, AAC or M4A.

The camera's own files are skipped without being counted:

> Two kinds are left out without being counted: hidden files, and the small files a camera or phone writes for its own use beside the clips, because they are the card’s bookkeeping rather than footage: … the XML, BIN and index files Sony, Canon, Nikon and AVCHD cameras keep …

Some formats aren't imported yet: raw stills other than DNG (Sony's ARW, Canon's CR3 and CR2), Canon RAW movies, MXF and AVCHD recordings (MTS, M2TS). A line at the bottom of the Import sheet counts what was passed over by type, for example "12 files left out: 12 .CR3". Copy or convert those yourself before you format the card.

## How do I import the card?

Put the card in a reader, or the Mac's SD slot, and follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the body. If it isn't listed, click New camera… and name it, for example "a7 IV" or "R6 B-cam"
6. Click Import Selected

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac’s memory, and compares the two.

Importing never deletes anything from the card. If you shoot with two bodies, import each card with its own camera name, so their clips stay apart. To have a second checked copy from the start, turn on Also copy to on the Import sheet. [How to Keep Two Checked Copies of a Memory Card](/guides/two-checked-copies-of-a-card-on-a-mac/) shows how. Re-importing the same card later, say after a dailies check, doesn't double your footage either: [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) explains exactly what counts as a match.

## How do I file the clips by shoot?

After the import, MediaFlowSwift proposes a category, camera and scene for each clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge. Click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. Every clip is copied into the project's destination, and every copy is checked:

> The layout is Destination / Category / Camera / Filename.

So an interview from a client shoot ends up in a path like `Harbor Shoot/Interview/a7 IV/C0001.MP4`. The camera's file names are kept. Give each shoot its own project, with a destination folder named after the shoot, and each shoot's clips stay together on the drive.

To mark clips within a shoot, select them, open the Edit tab and type a tag such as "wide" or "day 2". With several clips selected, Add Tags adds it to all of them. Accepted scenes group clips within the shoot too.

## How do I find the clips later?

Use the toolbar search field (Cmd+F). Search chips narrow the list to exactly what you want:

- `camera:sony` finds every camera whose name holds "sony", so name your bodies with the maker in them if you search this way
- `shot:2026-10-01..2026-10-31` finds clips shot in those days
- `cat:interview`, `tag:wide` and `scene:"Scene 4"` find a whole category, tag or scene
- `rating:4` finds clips rated four stars and up

Chips of different kinds must all match, so `camera:sony cat:interview` finds only the Sony interviews.

When the shoot goes to an editor in Final Cut Pro, Export FCPXML… starts every clip at its camera's own timecode, when it recorded one, and a Sony clip imported from the card takes that timecode from its XML file. [Dailies Report and Hand-Off File](/guides/dailies-report-and-hand-off-file-for-editor/) covers the hand-off.

## When is the card safe to format?

Use Clear Card, not Finder. What it does depends on the card.

**A Sony card with PRIVATE/M4ROOT** is one MediaFlowSwift treats as laid out by the camera. Clear Card deletes nothing from it, not even the DCIM photos. It reads every clip on the card in full, compares each with the checksum recorded when the clip was organized, and reads each organized copy back too. When every clip matches, it says "Safe to format this card in the camera". Eject the card and format it from the camera's menu. Until then it says "Not safe to format yet" and lists each clip without a checked copy, with the reason. Free Up Space never lists the files on such a card either.

**A Canon card** is cleared clip by clip, but only inside DCIM:

> Only the card’s DCIM folder is scanned. Nothing else on the card is read or touched.

Clips in DCIM are deleted only when their organized copy has been read back in full and found to match. Anything outside DCIM is left alone, so if your camera keeps its movies in a folder outside DCIM, Clear Card won't delete them. For those, and for files MediaFlowSwift doesn't import, check your copies yourself before you format the card in the camera. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet and the Camera picker
- [What Is Left Out](/manual/importing-media/#what-is-left-out) — every format import takes, and what it passes over
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Cards Laid Out by the Camera](/manual/organizing-media/#cards-laid-out-by-the-camera) — how Clear Card checks a Sony card and why it deletes nothing
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip
- [Final Cut Pro (FCPXML)](/manual/reports/#final-cut-pro-fcpxml) — timecode, events and keywords in the export

## Other guides

- [How to Organize Canon EOS R and Cinema EOS Footage on a Mac](/guides/organize-canon-eos-r-footage-on-mac/) — Canon on its own, including the R5 Mark II's movie folders outside DCIM and Cinema EOS XF-AVC cards.
- [How to Organize Sony FX3 and FX30 Footage on a Mac](/guides/organize-sony-fx3-fx30-footage-on-mac/) — the same card layout, plus what a proxy file looks like in the import list when Proxy Recording is on.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second checked copy before the card goes back in the camera.
- [How to Organize Panasonic Lumix Footage on a Mac](/guides/organize-panasonic-lumix-footage-on-mac/) — a mirrorless card too, but a plain DCIM one like a Canon card, not a camera-owned card like Sony's PRIVATE/M4ROOT.
- [How to Organize Fujifilm Footage on a Mac](/guides/organize-fujifilm-footage-on-mac/) — a plain DCIM card too, the same as a Canon mirrorless body, not a camera-owned one like Sony's.
- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — the same routine for a GoPro card, with long recordings kept together.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — the same routine for a drone card, with clips found by date and place.
- [How to Organize Wedding and Event Videography Footage on a Mac](/guides/organize-wedding-event-footage-on-mac/) — importing several Sony and Canon bodies from the same day without mixing up their cards.
- [How to Organize Insta360 and 360° Camera Footage on a Mac](/guides/organize-insta360-footage-on-mac/) — the same checked-import routine for a 360° camera riding alongside a mirrorless body.
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — re-import a card without copying clips already in the project.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — a Sony or Canon body as the main camera, kept apart from a GoPro's or drone's footage, then lined up with Audio Sync.

[All guides](/guides/) — the full list.

## Organize your own Sony and Canon footage

Checked imports from the card's own folders, Category and Camera folders, and a clear answer on when the card is safe to format are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

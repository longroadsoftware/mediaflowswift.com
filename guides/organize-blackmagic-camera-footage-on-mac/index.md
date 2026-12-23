---
layout: guide
title: "How to Organize Blackmagic Camera Footage on a Mac"
description: "What a Blackmagic camera writes to its card in ProRes or Blackmagic RAW, which files MediaFlowSwift imports directly, and why Clear Card needs a closer look before you format."
published: "2026-12-19"
permalink: /guides/organize-blackmagic-camera-footage-on-mac/
howto_name: "How to import a Blackmagic ProRes card on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want. BRAW files aren''t in the list at all; they''re only counted on the line at the bottom of the sheet'
  - 'Set the Camera picker to the camera body. If it isn''t listed, click New camera… and name it, for example "Pocket 6K" or "B-cam URSA"'
  - 'Click Import Selected'
faq:
  - q: "Does MediaFlowSwift import Blackmagic RAW (.braw) footage?"
    a: "Not yet. Blackmagic RAW files are left out of the import along with MXF and R3D, and counted at the bottom of the Import sheet. The small .sidecar files that ride beside them aren't imported either. Convert BRAW to ProRes in DaVinci Resolve first, then import the ProRes files."
  - q: "Why doesn't Clear Card offer to erase my Blackmagic card?"
    a: "Clear Card only scans a card's DCIM folder, unless it finds the camera's own clip list, as on a Sony, Canon XF, Panasonic P2 or AVCHD card. Blackmagic cameras keep no such list and don't use DCIM: ProRes clips sit at the card's root and BRAW clips in folders. So Clear Card has nothing there to check, and you check your copies yourself before you format the card in the camera. If you shoot BRAW, MediaFlowSwift never copied the .braw and .sidecar files, only the ProRes you rendered from them, so copy those originals to a drive yourself and check that copy first."
  - q: "Does the A001_08151512_C001.mov filename matter for importing?"
    a: "No. Import goes by file extension, so a ProRes .mov from a Blackmagic camera comes in like any other MOV file, whatever camera index, reel number or clip number is in its name."
  - q: "Can I keep shooting Blackmagic RAW and still use MediaFlowSwift?"
    a: "Yes. Convert the BRAW files to ProRes or another format MediaFlowSwift imports, then bring in the converted files. MediaFlowSwift organizes, searches and reviews them the same as any other clip."
---
# How to Organize Blackmagic Camera Footage on a Mac

To organize Blackmagic camera footage on a Mac, shoot or convert to ProRes, then import the card in MediaFlowSwift with the Camera picker set to the camera body and run Organize Media. Every ProRes clip is copied into a folder for its category and a folder for its camera, with every copy checked against the card. Blackmagic RAW (.braw) isn't imported yet, so convert it to ProRes first, and check your own copies before formatting the card, since Clear Card doesn't look where a Blackmagic camera puts its clips.

Next: what's on a Blackmagic card in each format, what MediaFlowSwift takes from it, how to import and file the clips, and why formatting needs an extra look.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-blackmagic-camera-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on a Blackmagic card?

A Blackmagic Pocket Cinema Camera or URSA records to a CFast card, SD card or USB-C drive in one of two formats, chosen in the camera's menu: Blackmagic RAW or a ProRes QuickTime movie. Blackmagic's manual for the Pocket Cinema Camera 4K shows the filename either way is built the same way, for example `A001_08151512_C001.mov`: a camera index, a reel number, the month, day, hour and minute, then a clip number ([Blackmagic Pocket Cinema Camera 4K manual, PDF](https://documents.blackmagicdesign.com/UserManuals/BlackmagicPocketCinemaCamera4KManual.pdf)).

Where those files sit on the card depends on the format. The same manual tells you to mount the card and look: you'll see either folders holding Blackmagic RAW files, or a plain list of QuickTime movie files sitting at the top level of the card. Shoot ProRes, and your clips are `.mov` files at the card's root, not tucked inside a DCIM folder the way a Sony or Canon camera's are. Shoot BRAW, and each clip can carry its own small `.sidecar` file alongside it, holding changes such as a metadata update made after recording.

## Does MediaFlowSwift import Blackmagic RAW?

Not yet. MediaFlowSwift's import takes files by extension, and BRAW is one of the formats it passes over:

> Every other file is left out of the list, and the sheet says so … Left out are camera raw stills other than DNG (CR3, CR2, ARW, NEF, RAF and GoPro's GPR), AVCHD recordings (MTS, M2TS), Insta360 recordings (INSV, INSP), MXF, BRAW and R3D, and TIFF.

A `.braw` file's `.sidecar` companion isn't imported either, since it isn't one of the types import takes. BRAW files never show up in the Import sheet's list of files. The sheet counts them, by type, on a line at the bottom, so you can see at a glance what still needs converting. If you shoot Blackmagic RAW, open the card in DaVinci Resolve, render the clips to ProRes (422 or 422 HQ keeps the most detail), then import the rendered files into MediaFlowSwift as you would any other footage.

Shoot ProRes in the camera to begin with, and there's nothing to convert: MediaFlowSwift takes `.mov` files directly from the card.

## How do I import a Blackmagic ProRes card?

Put the card in a reader, or plug in the USB-C drive, and follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want. BRAW files aren't in the list at all; they're only counted on the line at the bottom of the sheet
5. Set the Camera picker to the camera body. If it isn't listed, click New camera… and name it, for example "Pocket 6K" or "B-cam URSA"
6. Click Import Selected

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Importing never deletes anything from the card. If you're running two bodies on the same shoot, import each card with its own camera name, so their clips stay apart. To leave with a second checked copy from the start, turn on Also copy to on the Import sheet; [How to Keep Two Checked Copies of a Memory Card](/guides/two-checked-copies-of-a-card-on-a-mac/) covers it. A card you've already imported once, say after a dailies check, won't double your footage either: see [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/).

## How do I file the clips by shoot?

After the import, MediaFlowSwift proposes a category, camera and scene for each clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge. Click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. Every clip is copied into the project's destination, and every copy is checked:

> The layout is Destination / Category / Camera / Filename.

A B-roll clip from the Pocket 6K on a commercial shoot ends up in a path like `Harbor Ad/B-roll/Pocket 6K/A001_08151512_C001.mov`. The camera's own filenames are kept, reel numbers and all. Give each shoot its own project, with a destination folder named for the shoot, and that shoot's clips stay together on the drive.

## How do I find the clips later?

Use the toolbar search field (Cmd+F). Search chips narrow the list to exactly what you want:

- `camera:pocket` finds every camera whose name holds "pocket", so name your bodies so they're easy to search for
- `shot:2026-10-01..2026-10-31` finds clips shot in those days
- `cat:broll` (it finds B-roll), `tag:wide` and `scene:"Scene 4"` find a whole category, tag or scene
- `rating:4` finds clips rated four stars and up

Chips of different kinds must all match, so `camera:pocket cat:interview` finds only the interviews shot on that camera.

## When is the card safe to format?

Clear Card can't help with a Blackmagic card, and it's worth knowing why. MediaFlowSwift treats a Sony, Canon XF, Panasonic P2 or AVCHD card specially, because those cameras keep their own list of the card's clips beside the footage, and deleting single files would leave that list wrong. Blackmagic cameras keep no such list, so a Blackmagic card isn't one of the special cases. That means Clear Card falls back to its ordinary rule:

> Only the card's DCIM folder is scanned. Nothing else on the card is read or touched.

A Blackmagic card has no DCIM folder at all. So Clear Card's review has nothing on this card to offer you, checked or not, and nothing is deleted. Formatting is your call, from the camera's own storage menu, and what you can lean on depends on what you shot.

If you shot ProRes and imported the card, check that every clip organized and checked out in MediaFlowSwift, then look over the card in Finder to be sure nothing you want was left behind.

If you shot BRAW, MediaFlowSwift has no copy of the card at all. It never copied the `.braw` originals or their `.sidecar` files, only the ProRes files you rendered from them, and its checks cover only those. Before you format, copy the card's BRAW folders to a drive yourself and check that copy. DaVinci Resolve's Clone tool can do that: it copies a card to one or more drives and checks every file with the checksum you pick (choose MD5 or stronger, not File Size).

[Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) covers what the organize-time check proves, so you know what you're relying on before you do.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and every format import takes or leaves out
- [What Is Left Out](/manual/importing-media/#what-is-left-out) — BRAW, R3D, MXF and the rest, in full
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Clear Card](/manual/organizing-media/#clear-card) — the DCIM-only rule, and which cameras get the camera-owned exception

## Other guides

- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — the same checked-import routine for a camera that does keep its own file index on the card.
- [How to Organize Panasonic Lumix Footage on a Mac](/guides/organize-panasonic-lumix-footage-on-mac/) — a card that does use DCIM, so Clear Card can clear it, in a format MediaFlowSwift imports directly.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second checked copy before the card goes back in the camera.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging the clips once they're in.
- [How to Create a Dailies Report and Hand-Off File on a Mac](/guides/dailies-report-and-hand-off-file-for-editor/) — getting a day's ProRes footage to a director or editor.

[All guides](/guides/) — the full list.

[MediaFlowSwift vs DaVinci Resolve's Clone tool](/vs/davinci-resolve-clone-tool/) — both make checked copies of a camera card; what each adds after that.

## Organize your own Blackmagic footage

Checked imports, Category and Camera folders, and a clear answer on what Clear Card can and can't reach on a given card are built into MediaFlowSwift. It comes with a 14-day free trial of the full app, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-blackmagic-camera-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

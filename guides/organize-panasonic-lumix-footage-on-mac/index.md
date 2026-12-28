---
layout: guide
title: "How to Organize Panasonic Lumix Footage on a Mac"
description: "What a Lumix GH, G9 or S body writes to its card, why it's not the same as a Panasonic P2 card, and how to import, file and clear it safely."
published: "2026-12-19"
updated: "2026-12-24"
permalink: /guides/organize-panasonic-lumix-footage-on-mac/
howto_name: "How to import a Panasonic Lumix card on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the body. If it isn''t listed, click New camera… and name it, for example "GH6" or "S5II B-cam"'
  - 'Click Import Selected'
faq:
  - q: "Is a Panasonic Lumix card the same as a Panasonic P2 card?"
    a: "No. Panasonic P2 is a professional camcorder format, which writes clips into a CONTENTS folder and keeps the camera's own list of them, like a Sony or Canon XF card. A Lumix card (GH6, GH7, S5, S5II and the like) is a mirrorless camera card: it writes clips into a plain DCIM folder, not into any of the folders Clear Card treats as a camera's own clip list. Clear Card treats the two differently, so check which one you have before you format."
  - q: "Does MediaFlowSwift import Panasonic Lumix V-Log footage?"
    a: "Yes. V-Log is a flat picture profile baked into the clip when you record it, not a separate file type. The clip is still an ordinary MOV or MP4, and MediaFlowSwift imports it the same as any other video from the card."
  - q: "Does Clear Card erase my Lumix card after import?"
    a: "It can, but only inside DCIM. Clear Card scans the card's DCIM folder and deletes a clip only once its organized copy has been read back in full and found to match. Anything outside DCIM, such as the camera's own setup folder, is left alone."
  - q: "Does the camera's file name, like P1000234.MP4, matter for importing?"
    a: "No. Import goes by file extension, so a Lumix clip comes in like any other MOV or MP4 file, whatever folder or file number the camera gave it."
---
# How to Organize Panasonic Lumix Footage on a Mac

To organize Panasonic Lumix footage on a Mac, import the card in MediaFlowSwift with the Camera picker set to the body, then run Organize Media: every clip gets copied into a folder for its category and a folder for its camera, and each copy is checked against the original as it's made. A Lumix card recording MOV or MP4 is a plain DCIM card, the same layout as a GoPro's or a phone's. That's not the Panasonic P2 format the manual also talks about, so Clear Card handles it differently from a P2 camcorder card. (If your Lumix records AVCHD, that's the exception, covered below.) Organize never deletes anything from the card. Clips come off the card only when you run Clear Card, or when you tick the card group in Free Up Space, which moves them into a Cleanup folder on your Mac. Both check each copy again first.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on a Panasonic Lumix card?

A Lumix GH6, GH7, G9, S5 or S5II writes its photos and video into a DCIM folder on the card, in a numbered folder such as 100_PANA. Video is saved as MOV or MP4 depending on the recording format you chose in the camera's menu, and V-Log, if you shot it, is just the picture profile recorded into that file, not a different one. There's no separate "not imported yet" format to watch for here, the way there is with a Blackmagic camera's raw files: a Lumix card's MOV and MP4 video is already a format MediaFlowSwift takes directly. Raw stills are another matter: Lumix RW2 files aren't imported, the same as other camera raw stills except DNG. A line at the bottom of the Import sheet counts them, and they stay on the card, so copy them yourself.

One exception: if your camera records AVCHD, those clips go into an AVCHD folder on the card. Clear Card treats a card with an AVCHD folder like a P2 card (below), and AVCHD's MTS files aren't imported yet either. Free Up Space never lists files from an AVCHD card, so format it in the camera once Clear Card says it's safe.

## Is a Panasonic Lumix card the same as a Panasonic P2 card?

No, and the shared Panasonic brand is why it's worth asking. Panasonic also made P2, a professional camcorder format that the manual mentions: it writes clips into a CONTENTS folder and keeps the camera's own list of them, so Clear Card treats a P2 card like a Sony or Canon XF card. It checks every clip on the card, deletes nothing, and tells you when it's safe to format the card in the camera.

A Lumix GH, G9 or S body isn't that. It's a mirrorless camera line, not a camcorder, and when it records MOV or MP4 its card is laid out like a GoPro's or a phone's: the clips sit in DCIM, and none of the clip-list folders Clear Card looks for are there. So Clear Card gives a Lumix card the plain DCIM rule, covered below, not the P2 one. If you shoot both a P2 camcorder and a Lumix body on the same project, don't assume they clear the same way.

## How do I import a Lumix card?

Put the card in a reader, or the Mac's SD slot, and follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the body. If it isn't listed, click New camera… and name it, for example "GH6" or "S5II B-cam"
6. Click Import Selected

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Importing never deletes anything from the card. If you're running two bodies on the same shoot, say a GH6 for B-roll and an S5II for interviews, import each card with its own camera name so their clips stay apart. To leave with a second checked copy from the start, turn on Also copy to on the Import sheet; [How to Keep Two Checked Copies of a Memory Card](/guides/two-checked-copies-of-a-card-on-a-mac/) covers it. Re-importing the same card later, say after a dailies check, won't double your footage either: see [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/).

## How do I file the clips by shoot?

After the import, MediaFlowSwift proposes a category, camera and scene for each clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge. Click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. Every clip is copied into the project's destination, and every copy is checked:

> The layout is Destination / Category / Camera / Filename.

A V-Log interview clip from the S5II on a short film ends up in a path like `Harbor Short/Interview/S5II/P1000234.MP4`. The camera's own file name is kept. Give each shoot its own project, with a destination folder named for the shoot, and that shoot's clips stay together on the drive.

## How do I find the clips later?

Use the toolbar search field (Cmd+F). Search chips narrow the list to exactly what you want:

- `camera:gh6` finds every camera whose name holds "gh6", so name your bodies so they're easy to search for
- `shot:2026-10-01..2026-10-31` finds clips shot in those days
- `cat:broll` (it finds B-roll), `tag:vlog` and `scene:"Scene 4"` find a whole category, tag or scene
- `rating:4` finds clips rated four stars and up

Chips of different kinds must all match, so `camera:s5ii cat:interview` finds only the interviews shot on that body.

## When is the card safe to format?

Use Clear Card, not Finder. Because a Lumix card recording MOV or MP4 isn't one of the cards a camera keeps its own clip list on, Clear Card falls back to its ordinary rule:

> Only the card's DCIM folder is scanned. Nothing else on the card is read or touched.

A clip in DCIM is deleted only once its organized copy has been read back in full and found to match. Anything outside DCIM, such as the camera's own setup information, is left alone, whether or not it's been checked.

You review the list of clips it found, click Delete and confirm. Clear Card reads each organized copy back once more, deletes the verified clips from DCIM, and writes a list of what it cleared to the card's MISC folder. Emptied folders such as 100_PANA stay on the card. Then you eject it.

Formatting the card in the camera after that is your call. Before you do, make sure anything Clear Card kept, such as RW2 raw stills, is copied somewhere else.

[Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) covers what the organize-time check proves, so you know what you're relying on before you do.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and every format import takes
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Clear Card](/manual/organizing-media/#clear-card) — the DCIM-only rule, and which cameras get the camera-owned exception

## Other guides

- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — a Sony mirrorless card keeps its own clip list (PRIVATE/M4ROOT) and gets Clear Card's camera-owned rule, while a Canon mirrorless card is cleared inside DCIM, like a Lumix one.
- [How to Organize Blackmagic Camera Footage on a Mac](/guides/organize-blackmagic-camera-footage-on-mac/) — a card with no DCIM folder at all, so Clear Card can't help there, and a raw format MediaFlowSwift doesn't import yet.
- [How to Organize Fujifilm Footage on a Mac](/guides/organize-fujifilm-footage-on-mac/) — another plain DCIM mirrorless card, with F-Log baked into the clip the same way V-Log is here.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second checked copy before the card goes back in the camera.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging the clips once they're in.

[All guides](/guides/) — the full list.

## Organize your own Panasonic Lumix footage

Checked imports, Category and Camera folders, and a clear answer on whether your card is a plain DCIM card or a camera-owned one are built into MediaFlowSwift. It comes with a 14-day free trial of the full app, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

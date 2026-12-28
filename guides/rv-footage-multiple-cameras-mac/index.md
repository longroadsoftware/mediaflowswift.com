---
layout: guide
title: "How to Organize RV Trip Footage from Multiple Cameras on a Mac"
description: "Import footage from a GoPro, a drone, a phone and more on the same RV trip, keep each camera's clips apart, and line up the ones that caught the same moment."
published: "2026-12-28"
permalink: /guides/rv-footage-multiple-cameras-mac/
howto_name: "How to import RV trip footage from more than one camera without mixing it up"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives'
  - 'MediaFlowSwift scans the card for video, photo and audio files, including subfolders'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the device this card came from. If it isn''t listed yet, click New camera… and name it, for example "GoPro" or "Drone"'
  - 'Click Import Selected'
faq:
  - q: "I had the GoPro and my phone both rolling at the same overlook. Do I need to line that up by eye?"
    a: "Not if they both recorded sound. Import each one under its own camera name, select the clips from that stop and run Audio Sync. It compares their sound and tells you how far apart they started, so you can set up a multicam edit in your editing app instead of eyeballing it. A drone clip from the same moment usually has no sound to compare, so Audio Sync lists it as Couldn't Be Compared, and you line that one up by eye instead."
  - q: "Do the GoPro and drone footage need their own project, or can they share one with the rest of the trip?"
    a: "One project is enough for the whole trip. Import each card with the Camera picker set to that camera's own name, such as \"GoPro\" or \"Drone\". Organize Media files every clip into a folder for its category and a folder for its camera, so the cameras never mix even though they all land in the same project."
  - q: "What about the drone? It didn't pick up any sound I can match."
    a: "Most camera drones, DJI's included, don't record sound at all, so there's nothing for Audio Sync to compare. It lists that clip as Couldn't Be Compared, and you line it up by eye instead, against a moment you can see in frame. Two clips that do have sound but don't share enough of it get the same result: Audio Sync needs at least five seconds of shared sound, or half the shorter clip if it's under ten seconds, and without that it says Couldn't find a confident match. You line those up by eye the same way."
  - q: "Can I erase all the cards once that stop's footage is organized?"
    a: "It depends on the card. A GoPro's or a drone's card has a DCIM folder, and Clear Card deletes only the clips there whose organized copy it has read back in full and matched. A camera that keeps its own list of clips, such as a Sony mirrorless body, isn't touched file by file; Clear Card checks the whole card and tells you when it's safe to format from the camera's menu."
---
# How to Organize RV Trip Footage from Multiple Cameras on a Mac

To organize footage from more than one camera running at the same time on an RV trip, import each card or phone in MediaFlowSwift under its own camera name, then run Organize Media. Every clip is copied into a folder for its category and a folder for its camera, and every copy is checked against the card. For the moments where two or three cameras were rolling at once, such as pulling into an overlook with a GoPro outside and a phone in hand, Audio Sync works out how far apart they started so you can line them up for one multicam scene. A drone usually has no sound track to match against, so its clip from that same moment gets lined up by eye instead.

Next: what's different about several cameras catching the same moment, how to import each one without mixing them up, how the folders end up laid out, how to line the cameras up for a scene, and how to find one camera's clips again later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's different about several cameras at once?

[How to Organize RV Trip Footage on a Mac](/guides/organize-rv-trip-footage-on-mac/) covers a trip spread across days and stops, told apart by date, place and tag. This is a narrower problem inside that same trip: the handful of moments where more than one camera was running at the same time, aimed at the same thing. A GoPro mounted outside the rig, a drone overhead, a dash cam through the windshield and a phone in someone's hand can all catch the same five minutes pulling into a scenic overlook or arriving at a campsite. Each one goes into MediaFlowSwift as its own camera, and the job is keeping them apart in the folders while still being able to put them back together for that one scene.

The person who makes MediaFlowSwift runs an RV channel, and his own cameras added up too: two GoPros, then a third, two iPhones and a Nikon.

## How do I import footage from each camera without mixing it up?

For a card from a GoPro, a drone or a dedicated camera, follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives
3. MediaFlowSwift scans the card for video, photo and audio files, including subfolders
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the device this card came from. If it isn't listed yet, click New camera… and name it, for example "GoPro" or "Drone"
6. Click Import Selected

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

For your phone, connect it by USB and unlock it, choose File → Import…, pick iPhone under Source, select your phone in the Device picker, tick the clips you want and click Import Selected. A phone import has no Camera picker, so once it's done, select those clips, right-click and choose Set Camera, then pick "Phone." Set Camera only offers names the project already has, so if it isn't there, add it first in Settings › Cameras. Importing never deletes anything from the card or the phone.

Keep using the same camera name for the same device for the whole trip, even across stops. That's what keeps the GoPro's footage together with the GoPro's, and the drone's with the drone's, no matter how many times the three of them happened to be running together.

## How do the folders keep the cameras apart?

After each import, MediaFlowSwift proposes a category, camera and scene for every clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge; click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, checking every copy as it goes:

> The layout is Destination / Category / Camera / Filename.

So a clip of the overlook from the drone ends up in a path like `RV Trip 2026/B-roll/Drone/DJI_0077.MP4`, and the GoPro's clip of the same few minutes lands in `RV Trip 2026/B-roll/GoPro/GOPR0040.MP4`. The destination can be an external drive, a network share or a folder on your Mac. Nothing about this layout changes because two cameras happened to be filming the same thing; each still goes to its own camera folder.

## How do I line up two or more cameras that filmed the same moment?

MediaFlowSwift doesn't build a multicam timeline, but Audio Sync works out how far apart the cameras were started, by comparing their sound:

> Use it to line up several cameras, or a sound recorder's file (a .WAV, for example) with your camera clips, before you set up a multi-camera edit in your NLE.

Select the clips you want lined up, for example the GoPro and the phone from that one overlook, then choose Workflow → Analyze… → Audio Sync. With fewer than two clips selected, it compares every clip with sound in the project instead. Each pair gets an offset, such as "GOPR0040.MP4 starts 3.412s after IMG_5521.MOV," and you carry those offsets into your editing app to set up the multicam edit.

Most camera drones, DJI's included, don't record sound, so a drone clip from the same moment has nothing to compare. Audio Sync lists it as Couldn't Be Compared, and you line that one up by eye instead, against a moment you can see in frame. The same goes for two clips that do have sound but don't share enough of it: Audio Sync needs at least five seconds of shared sound, or half the shorter clip if it's under ten seconds, and without that it says Couldn't find a confident match.

## How do I find one camera's clips again later?

Use the toolbar search field (Cmd+F). Chips of different kinds all have to match, so you can combine them:

- `camera:gopro` finds every camera whose name holds "gopro"
- `camera:drone` finds the drone's clips
- `shot:2026-06-10..2026-06-10` finds clips shot that day
- `tag:"the overlook"` finds everything you marked with that tag. Put quotes around a tag that has spaces

`camera:drone tag:"the overlook"` finds only the drone's clips from that one stop, out of a trip's worth of footage from four or five cameras.

## Can I erase the cards once that stop is organized?

Use Clear Card, not Finder, and expect it to behave differently depending on the card. Its review opens as soon as you click Done after Organize Media.

On a card with a DCIM folder, such as a GoPro's or a drone's, Clear Card deletes only the clips it has read back in full from the organized copy and found to match:

> "Verified at destination" — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

On a card where the camera keeps its own list of clips, such as a Sony mirrorless body, Clear Card deletes nothing file by file, because that would leave the camera's own list wrong. It checks every clip on the whole card instead, and once every clip has a matching organized copy, it says "Safe to format this card in the camera." [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Importing from iPhone or Camera](/manual/importing-media/#importing-from-iphone-or-camera) — the iPhone source, the Device picker and how a phone import is checked
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Audio Waveform Sync](/manual/organizing-media/#audio-waveform-sync) — lining up cameras and a sound recorder by their sound
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including camera, date and tag
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [How to Organize RV Trip Footage on a Mac](/guides/organize-rv-trip-footage-on-mac/) — the whole trip across its stops, told apart by date, place and tag.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — the same per-camera folders and Audio Sync offsets, for a wedding, concert or other event instead of the road.
- [How to Organize Boating and Fishing Trip Footage on a Mac](/guides/organize-boating-fishing-footage-on-mac/) — the same multi-camera routine for a day out on the water.
- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — importing a GoPro card on its own, with long recordings kept together as one row.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — importing a drone card on its own, with GPS Scenes and the Shoot Map in more detail.
- [How to Organize iPhone Video on a Mac](/guides/organize-iphone-video-on-mac/) — the phone part of the trip in detail: original files, dates and places, and checked copies before you delete from the phone.

[All guides](/guides/) — the full list.

## Organize your own RV trip footage

Checked imports, a folder for every camera, and Audio Sync's offsets for a multicam scene are built into MediaFlowSwift. The full app runs free for 14 days. It needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

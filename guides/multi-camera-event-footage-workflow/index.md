---
layout: guide
title: "How to Organize Multi-Camera Event Footage on a Mac"
description: "Import footage from a main camera, a GoPro and a drone at one event with every copy checked, keep each camera apart, then line them up for a multicam edit."
published: "2026-12-06"
updated: "2026-12-28"
permalink: /guides/multi-camera-event-footage-workflow/
howto_name: "How to import footage from every camera at an event without mixing them up"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives, then choose the card from the Choose Card… menu. A single connected card is picked for you; Rescan looks again'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the camera that shot this card. If it isn''t listed, click New camera… and name it for the device or its role, for example "Main A7III", "GoPro – Getting Ready" or "Drone"'
  - 'Click Import Selected'
faq:
  - q: "Do the GoPro and drone footage need their own project, or can they share one with the main camera?"
    a: "One project is enough. Import each card with the Camera picker set to that camera's own name, such as \"Main A7III\", \"GoPro\" or \"Drone\". Organize Media then files every clip into a folder for its category and a folder for its camera, so the three sources never mix even though they all land in the same project."
  - q: "Can MediaFlowSwift put the main camera, the GoPro and the drone on one timeline?"
    a: "It doesn't build a multicam timeline, but Audio Sync works out how far apart the cameras were started by comparing their sound, including a GoPro's audio or a separate sound recorder's file. Use the offsets it gives you to set up the multicam edit in your editing app."
  - q: "Can I see where the drone's shots were filmed once everything is mixed into one project?"
    a: "Yes, for clips that carry GPS data. The Shoot Map (Cmd+Opt+M) pins them by location once you turn on Maps in Settings › Privacy. The map shows every clip with GPS data and filters only by category or rating; click a pin to select its clips in the media list, where the table's Camera column shows which camera shot each one."
  - q: "Can I erase all the cards once the event's footage is organized?"
    a: "It depends on the card. A GoPro's or a drone's card has a DCIM folder, and Clear Card deletes only the clips there whose organized copy it has read back in full and matched. A camera that keeps its own list of clips, such as a Sony or Canon body, isn't touched file by file; Clear Card checks the whole card and tells you when it's safe to format from the camera's menu."
---
# How to Organize Multi-Camera Event Footage on a Mac

To organize footage from a multi-camera event on a Mac, import every card with the Camera picker set to the camera that shot it, by name and by role, then run Organize Media. Each camera's clips are copied into a folder for their category and a folder for their camera, and every copy is checked against the card, so the main camera's footage never lands in the same folder as a GoPro's POV clips or a drone's venue shots. Audio Sync then works out how far apart the cameras started, so you can line them up afterward.

Next: what a multi-camera event actually is, how to import several cameras without mixing them up, how the folders end up laid out, how to line the cameras up for an edit, and how to find one camera's or one moment's clips again later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What counts as a multi-camera event shoot?

A wedding is the clearest example, but the same pattern shows up at a concert, a conference, a corporate event or a sports day: a main camera covering the room, a GoPro for a point-of-view or behind-the-scenes angle, and a drone for the venue from above, sometimes with a second shooter's camera as well. Each one goes home with its own card, shot on its own camera, often with its own file-naming scheme. [How to Organize Wedding and Event Videography Footage on a Mac](/guides/organize-wedding-event-footage-on-mac/) covers keeping the parts of a wedding day apart; this guide is about the cameras themselves, whatever the event.

## How do I import footage from every camera without mixing them up?

Put each card in a reader, or the Mac's SD slot, and import it on its own. For each card, follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives, then choose the card from the Choose Card… menu. A single connected card is picked for you; Rescan looks again
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the camera that shot this card. If it isn't listed, click New camera… and name it for the device or its role, for example "Main A7III", "GoPro – Getting Ready" or "Drone"
6. Click Import Selected

The camera name you pick becomes the camera folder later, so import each card under its own name rather than one generic "Camera" for the whole event. Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Importing never deletes anything from the card, so a GoPro or a second shooter's card can be handed back the moment its import finishes. A GoPro's own small bookkeeping files, its LRV and THM, are left out of the import quietly, the same as a DJI drone's LRF and SRT; neither is footage, so neither is counted as left out. [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) and [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) cover what each camera's card holds in full.

## How do the folders keep the cameras apart?

Once clips are categorized, choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, checking every copy as it goes:

> The layout is Destination / Category / Camera / Filename.

So a wide shot from the main camera ends up in a path like `Downtown Gala/A-roll/Main A7III/C0042.MP4`, a POV clip from the GoPro lands in `Downtown Gala/B-roll/GoPro/GX012324.MP4`, and a venue shot from the drone lands in `Downtown Gala/B-roll/Drone/DJI_0012.MP4`. The destination can be an external drive, a network share or a folder on the Mac. A GoPro recording that the camera split into chapter files stays together as one row while you work, but each chapter still files under the GoPro's own camera folder once organized.

## How do I line up the cameras for one scene?

MediaFlowSwift doesn't build a multicam timeline, but Audio Sync works out how far apart the cameras were started, by comparing their sound:

> Use it to line up several cameras, or a sound recorder's file (a .WAV, for example) with your camera clips, before you set up a multi-camera edit in your NLE.

Select the clips you want lined up, whether that's the main camera and the GoPro for one angle, or every camera that was running during a speech or a first dance, then choose Workflow → Analyze… → Audio Sync. With fewer than two clips selected, it compares every clip with sound in the project. Each pair gets an offset, such as "GX012324.MP4 starts 8.112s after C0042.MP4", and you carry those offsets into your editing app to set up the multicam edit. Clips need to share at least five seconds of sound, or half the shorter clip if it is under ten seconds; where they don't, Audio Sync says "Couldn't find a confident match" and gives no offset, so line up a clip without shared sound, such as a drone shot, by eye by a shared moment in frame instead.

## How do I find one camera's or one moment's clips later?

Use the toolbar search field (Cmd+F). Chips of different kinds all have to match, so you can combine them:

- `camera:gopro` finds every camera whose name holds "gopro"
- `camera:drone` finds the drone's clips
- `cat:toasts` or `cat:ceremony`, or whatever categories you set up for the event, finds one part of the day
- `tag:speech` finds clips you tagged by hand for a moment that doesn't map to a category

So `camera:gopro tag:speech` finds only the GoPro's clips from the speech, out of an event's worth of footage from three or four cameras. For the drone's shots, the Shoot Map (Cmd+Opt+M) pins every clip that carries GPS data once Maps is turned on in Settings › Privacy, and its own filters are category and rating. If the main camera or the GoPro also recorded GPS data, click a pin to select its clips in the media list and check the Camera column to see which camera shot each one.

## Can I erase the cards once the event's footage is organized?

Use Clear Card, not Finder, and expect it to behave differently depending on the card. When the clips came from a card, Clear Card's review opens as soon as you click Done after Organize Media.

On a card with a DCIM folder, such as a GoPro's or a drone's, Clear Card deletes only the clips it has read back in full from the organized copy and found to match:

> "Verified at destination" — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

On a card where the camera keeps its own list of clips, such as a Sony or Canon body, Clear Card deletes nothing file by file, because that would leave the camera's own list wrong. It checks every clip on the whole card instead, and once every clip has a matching organized copy, it says "Safe to format this card in the camera." [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Audio Waveform Sync](/manual/organizing-media/#audio-waveform-sync) — lining up cameras and a sound recorder by their sound
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including camera, category and tag
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — importing a GoPro card on its own, with long recordings kept together as one row.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — importing a drone card on its own, with GPS Scenes and the Shoot Map in more detail.
- [How to Organize Wedding and Event Videography Footage on a Mac](/guides/organize-wedding-event-footage-on-mac/) — keeping ceremony, reception and toasts apart on top of the camera folders this guide covers.
- [How to Keep Two Weddings Shot the Same Day Apart on a Mac](/guides/keep-two-weddings-same-day-apart-mac/) — for a studio booking two couples on the same Saturday, since the date search alone can't tell them apart.
- [How to Organize Documentary Interview Footage on a Mac](/guides/organize-documentary-interview-footage-on-mac/) — keeping each interview apart from B-roll, and finding any quote later.
- [How to Organize Podcast Video Footage on a Mac](/guides/organize-podcast-video-footage-on-mac/) — lining up a host and a guest camera with Audio Sync the same way, episode after episode.
- [How to Keep a Digital Shot List and Scene Log on a Mac](/guides/digital-shot-list-and-scene-log-on-mac/) — logging each camera's angle as you shoot, and a Continuity pass to check every camera got its coverage.
- [How to Put Family Holiday Videos from Several Phones onto One Mac](/guides/family-holiday-videos-from-several-phones-on-mac/) — the same several-cameras-at-once problem, with phones instead of production cameras.
- [How to Organize RV Trip Footage from Multiple Cameras on a Mac](/guides/rv-footage-multiple-cameras-mac/) — the same per-camera folders and Audio Sync offsets, for an RV trip instead of an event.

[All guides](/guides/) — the full list.

## Organize your own multi-camera event footage

Checked imports, per-camera folders and Audio Sync's offsets for a multicam edit are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

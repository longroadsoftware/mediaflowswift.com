---
layout: guide
title: "How to Organize DJI Drone Footage on a Mac"
description: "Import a DJI or other drone card with every copy checked, file the clips by category and camera, and find them later by date, place or tag."
published: "2026-12-05"
updated: "2026-12-27"
permalink: /guides/organize-drone-footage-on-mac/
howto_name: "How to import a drone card on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the drone. If it isn''t listed, click New camera… and name it, for example "Drone" or "Mavic 3"'
  - 'Click Import Selected'
faq:
  - q: "What's on a DJI drone card?"
    a: "A DJI drone keeps its footage in the card's DCIM folder, in a subfolder such as 100MEDIA or DJI_001, with file names starting with DJI_. Beside each video it usually writes an .LRF low-resolution preview and an .SRT flight log, which MediaFlowSwift's import leaves out without counting them, since they're the drone's own bookkeeping, not footage. So the list you review is just your .MP4 or .MOV clips and JPG or DNG photos."
  - q: "Does MediaFlowSwift keep the .SRT file paired with its clip?"
    a: "No. The .SRT beside a DJI clip is a subtitle-style log of GPS coordinates, altitude and speed for that flight. MediaFlowSwift leaves it on the card the same way it leaves the .LRF preview file, and nothing in MediaFlowSwift pairs an .SRT with its clip afterward. If you want the flight log, copy the .SRT file yourself from the card before you clear it."
  - q: "How do I import a drone card?"
    a: "Put the card in a reader or the Mac's SD slot, choose File → Import…, pick Cards & drives under Source, review the file list, set the Camera picker to your drone (or add a new camera name), then click Import Selected. Each file is checked as it's copied: MediaFlowSwift computes its SHA-256 checksum from the card, writes the copy, then reads the whole copy back and compares the two. A file already in the project with the same name and size is marked Duplicate and skipped, so re-importing a card after another flight doesn't copy the first flight twice."
  - q: "How do I sort the drone clips into folders?"
    a: "After import, MediaFlowSwift proposes a category, camera and scene for each clip and you click a cell to accept the proposal. Then choose Workflow → Organize Media… and confirm: each clip is copied into Destination / Category / Camera / Filename, and every copy is checked. MediaFlowSwift keeps the drone's own file names; it doesn't rename clips by date or place."
  - q: "How do I tag drone clips by place and date?"
    a: "Turn on Place names in Settings › Privacy, then choose Workflow → Analyze… → Place names to give each clip a readable place name; this sends each clip's coordinates, rounded to about 110 m, to Apple. Workflow → Analyze… → GPS Scenes groups clips shot near the same spot into suggested scenes you can accept, rename or reject. You can also select clips and add a tag, such as sunset or lake, from the Edit tab. The shot date comes from the file itself, so there's nothing to type for it."
  - q: "How do I find the drone clips again later?"
    a: "Use the toolbar search field (Cmd+F) with chips such as camera:drone, a shot date range, a place name or a tag. Chips of different kinds must all match, so camera:drone with a place chip finds only the drone clips from that place. The Shoot Map (Cmd+Opt+M) pins clips with GPS data by location once Maps is turned on in Settings › Privacy."
  - q: "Can I erase the drone card once the clips are organized?"
    a: "Use Clear Card, not Finder. It looks only in the card's DCIM folder and deletes only the clips whose organized copy it has read back in full and found to match. A file no project imported is kept."
---
# How to Organize DJI Drone Footage on a Mac

To organize DJI drone footage on a Mac, import the card in MediaFlowSwift with the Camera picker set to your drone, then run Organize Media. Every clip is copied into a folder for its category and a folder for its camera, and every copy is checked against the card. Later, you find a flight's clips by the date they were shot, the place they were shot, or a tag you gave them. The same steps work for other drones that record MP4 or MOV.

Next: what's on a drone card and what MediaFlowSwift takes from it, how to import and file the clips, how to tag and find them later, and how to clear the card safely.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on a DJI drone card?

A DJI drone keeps its footage in the card's DCIM folder, in a subfolder such as 100MEDIA or DJI_001, with file names that start with DJI_. Beside each video it usually writes two small files for its own use: an .LRF, a low-resolution copy for the app's preview, and an .SRT, a subtitle-style log of the flight. MediaFlowSwift's import skips those quietly:

> Two kinds are left out without being counted: hidden files, and the small files a camera or phone writes for its own use beside the clips, because they are the card’s bookkeeping rather than footage: a GoPro’s LRV and THM, a DJI drone’s LRF and SRT, …

So the list you review is just your footage: the .MP4 or .MOV clips and the JPG or DNG photos. If you want the flight log in an SRT file, copy it yourself before you clear the card. Raw stills in other formats are counted on a line at the bottom of the sheet, so you can see what was left out.

## Does MediaFlowSwift keep the .SRT file paired with its clip?

No. The .SRT beside a DJI clip is a subtitle-style log of GPS coordinates, altitude and speed for that flight, frame by frame. MediaFlowSwift leaves it on the card the same way it leaves the .LRF preview file: both are the drone's own bookkeeping, not footage, so import never copies either one, and nothing in MediaFlowSwift pairs an .SRT with its clip after that. If you want the flight log, copy the .SRT file yourself, by hand, from the card before you clear it.

## How do I import a drone card?

Put the card in a reader, or the Mac's SD slot, and follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the drone. If it isn't listed, click New camera… and name it, for example "Drone" or "Mavic 3"
6. Click Import Selected

The camera name you pick becomes the camera folder later. If you fly two drones, import each card with its own name, so their clips stay apart.

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac’s memory, and compares the two.

Importing never deletes anything from the card. A file already in the project, with the same name and exactly the same size, is marked Duplicate and skipped, so you can import the same card again after another flight without copying the first flight twice. [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) explains exactly what counts as a match.

## How do I sort the drone clips into folders?

After the import, MediaFlowSwift proposes a category, camera and scene for each clip from facts in the file, such as its frame rate and camera make. A proposal shows in italics with a confidence badge. Click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, and checks every copy:

> The layout is Destination / Category / Camera / Filename.

So an aerial clip from a Smoky Mountains trip ends up in a path like `Smokies Trip/B-roll/Drone/DJI_0042.MP4`. The destination can be an external drive, a network share or a folder on your Mac. MediaFlowSwift keeps the drone's file names. It doesn't rename clips by date or place; those come from the clip's own data, and the next section shows how to use them.

## How do I tag drone clips by place and date?

Drone footage often carries GPS data in the file. Select a clip and open the Full Metadata tab to see it, with the drone's own data, when the clip has them. With that data, three things help.

To get readable place names, turn on Place names in Settings › Privacy, then choose Workflow → Analyze… → Place names. Each clip then shows a place instead of coordinates. This sends each clip's coordinates, or the middle of a group shot close together, rounded to about 110 m, to Apple, and nothing else about the clip.

To group clips by where you flew, choose Workflow → Analyze… → GPS Scenes and click Run. Clips shot near the same spot are grouped into suggested scenes. Accept, rename or reject each one, then click Apply. A time gap setting splits a morning flight and an afternoon flight at the same spot into separate scenes.

To tag clips yourself, select them, open the Edit tab and type a tag such as "sunset" or "lake". With several clips selected, Add Tags adds it to all of them.

The date a clip was shot comes from the file, so there's nothing to type for it.

## How do I find the drone clips again later?

Use the toolbar search field (Cmd+F). Search chips narrow the list to exactly what you want:

- `camera:drone` finds every camera whose name holds "drone"
- `shot:2026-10-01..2026-10-31` finds clips shot in those days
- `place:gatlinburg` finds clips whose place name holds that word
- `tag:sunset` and `scene:"Scene 4"` find a whole tag or scene

Chips of different kinds must all match, so `camera:drone place:gatlinburg` finds only the drone clips from Gatlinburg.

To see the flights on a map, open the Shoot Map with Cmd+Opt+M, or choose Workflow → Plan & Deliver → Shoot Map. Clips shot within 50 m of each other share one numbered pin. Click a pin to see its clips and select them in the list. The map is off until you turn on Maps in Settings › Privacy, because showing a map sends the area you are looking at to Apple. [Find Where a Video Clip Was Filmed on Mac (Shoot Map)](/guides/find-where-footage-was-filmed-shoot-map/) covers the map in full.

## Can I erase the drone card once the clips are organized?

Use Clear Card, not Finder. When the clips came from a card, Clear Card's review opens as soon as you click Done after Organize Media. It looks only in the card's DCIM folder, and it deletes only the clips whose organized copy it has read back in full and found to match:

> “Verified at destination” — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

A file no project imported reads "Not imported" and is kept. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [GPS Scene Detection](/manual/organizing-media/#gps-scene-detection) — grouping clips into scenes by where they were shot
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including date and place
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps
- [Privacy: What Leaves This Mac](/manual/setup-network/#privacy-what-leaves-this-mac) — what place names and maps send to Apple

## Other guides

- [How to Organize DJI Osmo Pocket and Osmo Action Footage on a Mac](/guides/organize-dji-osmo-pocket-action-footage-on-mac/) — the same DJI brand, but the handheld gimbal and action camera line, not a drone.
- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — the same routine for a GoPro card, with long recordings kept together.
- [How to Automate Video File Organization on Your Mac](/guides/automate-video-file-organization-on-mac/) — Category and Camera folders for every camera, and templates that chain the routine.
- [How to Back Up Drone Footage Without Cloud Storage on a Mac](/guides/back-up-drone-footage-without-cloud-storage/) — once a flight is imported and filed, two checked copies on drives you already own, with no cloud upload.
- [How to Organize RV Trip Footage on a Mac](/guides/organize-rv-trip-footage-on-mac/) — the same drone-import routine as part of a whole road trip's footage.
- [How to Organize Boating and Fishing Trip Footage on a Mac](/guides/organize-boating-fishing-footage-on-mac/) — the same drone-import routine as part of a day out on the water.
- [How to Organize Wedding and Event Videography Footage on a Mac](/guides/organize-wedding-event-footage-on-mac/) — keeping a venue drone's clips apart from the ceremony and reception cameras.
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — exactly what counts as a match when you re-import a card after another flight.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — keeping a drone's clips apart from a main camera and a GoPro, then lining them up for an edit.

[All guides](/guides/) — the full list.

## Organize your own drone footage

Checked imports, Category and Camera folders, and search by date and place are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

---
layout: guide
title: "How to Organize Wedding and Event Footage on a Mac"
description: "Import footage from several cameras at a wedding or event with every copy checked, keep each camera and part of the day apart, and get clips ready fast."
published: "2026-12-05"
updated: "2026-12-28"
permalink: /guides/organize-wedding-event-footage-on-mac/
howto_name: "How to import wedding footage from several cameras on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the camera that shot this card. If it isn''t listed, click New camera… and name it for the shooter or the role, for example "Ceremony A7III", "Reception FX3", "Drone" or "GoPro – Getting Ready"'
  - 'Click Import Selected'
faq:
  - q: "Can I keep the ceremony camera, the reception camera and a drone apart in the same project?"
    a: "Yes. Import each card with the Camera picker set to that camera's own name, such as \"Ceremony A7III\" or \"Reception FX3\". Organize Media then copies each clip into a folder named for its category and a folder named for its camera, so the cameras never mix."
  - q: "Does MediaFlowSwift sync footage from several wedding cameras onto one timeline?"
    a: "It doesn't build a multicam timeline, but it finds the offsets for you. Audio Sync (Workflow → Analyze… → Audio Sync) compares the sound in each camera's clips and a sound recorder's files, and gives the time offset between each pair. Use those offsets to set up the multicam edit in your editing app."
  - q: "Can I see which ceremony or toast clips have bad audio before I send dailies?"
    a: "Yes. Run the Audio pass in Workflow → Analyze…, then search audio:issues or audio:silent to find the clips the pass flagged as low, clipping or silent, so you catch a bad lav mic before it goes out in a recap."
  - q: "Can I erase a wedding's cards once the footage is organized?"
    a: "Use Clear Card. On a card with a DCIM folder, such as a GoPro's or a drone's, it deletes only clips whose organized copy it has read back in full and found to match. On a card where the camera keeps its own list of clips, such as a Sony A7III's or FX3's, it deletes nothing: it checks every clip, and when all of them have a matching organized copy it says \"Safe to format this card in the camera\"."
---
# How to Organize Wedding and Event Footage on a Mac

To organize wedding or event footage on a Mac, import every card from the day in MediaFlowSwift with the Camera picker set to the camera that shot it, then run Organize Media. Each camera's clips are copied into a folder for their category and a folder for their camera, and every copy is checked against the card, so the ceremony camera's footage never lands in the same folder as the reception camera's, the drone's, or a second shooter's.

Next: what's on a wedding or event shoot's cards, how to import several cameras without mixing them up, how to tell the parts of the day apart, how to line the cameras up for a multicam edit, and how to clear the cards safely once the clips are filed.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on a wedding or event shoot's cards?

A wedding or event shoot usually comes home with cards from more than one source: a ceremony camera, a reception camera, a second shooter, a drone for the venue, maybe a GoPro for getting-ready shots. Each camera writes its own small bookkeeping files beside the clips, and MediaFlowSwift's import leaves those out quietly:

> Two kinds are left out without being counted: hidden files, and the small files a camera or phone writes for its own use beside the clips, because they are the card's bookkeeping rather than footage: a GoPro's LRV and THM, a DJI drone's LRF and SRT, …

So the list you review on each card is the footage: the video clips, any JPG or DNG photos the camera also shot that day, and audio files such as a recorder's WAVs. Some formats are left out and counted, and the sheet names them at the bottom of the list, for example raw stills such as ARW, CR3 or NEF, AVCHD's MTS, MXF and BRAW. Check the card in Finder before you clear it, and copy or convert anything you need yourself.

## How do I import footage from several cameras?

Put each card in a reader, or the Mac's SD slot, and import it on its own. For each card, follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the camera that shot this card. If it isn't listed, click New camera… and name it for the shooter or the role, for example "Ceremony A7III", "Reception FX3", "Drone" or "GoPro – Getting Ready"
6. Click Import Selected

The camera name you pick becomes the camera folder later, so import each card under its own name rather than one generic "Camera" for the whole day. Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Importing never deletes anything from the card, so a second shooter's card can be handed back the moment its import finishes. Just don't let anyone format it until Clear Card says it is safe (see below). Running a card's import twice by mistake doesn't double your footage either: [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) explains what MediaFlowSwift matches on.

## How do I keep ceremony, reception and toasts apart?

MediaFlowSwift's built-in categories, such as A-roll, B-roll and Interview, don't know the parts of a wedding day. The category list belongs to the project, so add your own:

> The category list belongs to the project. It is stored in the project file and can differ from shoot to shoot.

Open Settings › Categories and add the parts of your day: Getting Ready, Ceremony, Cocktail Hour, Reception, Toasts, First Dance. Click Also use for new projects once, and every event you start after that begins with the same list, so you're not retyping it per wedding. Then select clips and set their category with Apply Category in the Edit tab, or Set Category in the bar under the selected clips.

## How do I line up several cameras for a multicam edit?

MediaFlowSwift doesn't build a multicam timeline, but Audio Sync works out how far apart the cameras were started, by comparing their sound:

> Use it to line up several cameras, or a sound recorder's file (a .WAV, for example) with your camera clips, before you set up a multi-camera edit in your NLE.

Select the clips from the ceremony cameras and the recorder (or select nothing to compare every clip with sound), then choose Workflow → Analyze… → Audio Sync. Each pair gets an offset, such as "C0001.MOV starts 12.345s after ZOOM0001.WAV", and you use those offsets when you set up the multicam edit in your editing app. Audio Sync only shows offsets; it changes nothing in your project. For the camera-by-camera import routine at any event, see how to [organize multi-camera event footage](/guides/multi-camera-event-footage-workflow/).

## How do I sort the clips into folders?

Once clips are categorized, choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, checking every copy as it goes:

> The layout is Destination / Category / Camera / Filename.

So a ceremony clip from the main camera ends up in a path like `Smith Wedding/Ceremony/Ceremony A7III/C0042.MP4`, and a drone shot of the venue lands in `Smith Wedding/B-roll/Drone/DJI_0012.MP4`. The destination can be an external drive, a network share or a folder on the Mac. A second shooter's card stays apart automatically, because it was imported under its own camera name. [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) covers the venue drone's own card in more detail.

## How do I find the best vows and toast clips fast?

Rate clips with stars, or mark them Hero, Maybe or Reject, while reviewing, the same way for every camera in the project. The toolbar search field (Cmd+F) and its chips then narrow the list to exactly what a recap or a rough cut needs:

- `cat:toasts` or `cat:ceremony` finds one part of the day
- `camera:drone` finds one camera's clips
- `select:hero` finds only the clips marked Hero
- `audio:issues` finds clips the Audio pass flagged as low or clipping, useful for catching a bad lav mic on a toast before it goes into a recap

Chips of different kinds must all match, so `cat:toasts select:hero` finds only the best toast clips.

## Can I erase the cards once the footage is organized?

Use Clear Card, not Finder. When the clips came from a card, Clear Card's review opens as soon as you click Done after Organize Media. What it does next depends on the card.

On a card where the camera keeps its own list of clips (Sony XAVC cameras such as the A7III and FX3, Canon XF, Panasonic P2, AVCHD and the like), Clear Card deletes nothing, because deleting single files would leave the camera's list wrong:

> Clear Card checks every clip on the whole card instead and deletes nothing.

When every clip has an organized copy that matches, it says "Safe to format this card in the camera": eject the card and format it from the camera's menu. Until then it says "Not safe to format yet" and lists each clip without a verified copy. [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) covers these cards and their own folders in full.

On a card with a DCIM folder, such as a GoPro's or a drone's, Clear Card scans only that folder and deletes only the clips whose organized copy it has read back in full and found to match:

> "Verified at destination" — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

Any file no project imported, such as a clip you left out of the import, reads "Not imported" and is kept. Without the shared database, only the open project is searched, so clips imported into a different project read "Not imported" too. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Working with Categories](/manual/tags-categories/#working-with-categories) — adding, saving and reusing a project's category list
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including category, camera, select status and audio
- [Audio Waveform Sync](/manual/organizing-media/#audio-waveform-sync) — lining up cameras and a sound recorder by their sound
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [How to Create a Dailies Report and Hand-Off File on a Mac](/guides/dailies-report-and-hand-off-file-for-editor/) — a by-day report for a director or planner, and a separate export for your editor's software.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging the clips once they're in, in quality order.
- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — what's on the camera bodies' own cards, and why Clear Card treats them differently.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — the same import and folder routine for the venue drone's card.
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — re-import a second shooter's card without doubling up on clips already in the project.
- [How to Organize Documentary Interview Footage on a Mac](/guides/organize-documentary-interview-footage-on-mac/) — the same category-and-tag routine for interviews and B-roll, plus finding any answer by what was said.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — the camera-by-camera import and folder routine for any multi-camera event, not just weddings.
- [How to Keep Two Weddings Shot the Same Day Apart on a Mac](/guides/keep-two-weddings-same-day-apart-mac/) — for a studio booking two couples on the same Saturday, since the date search alone can't tell them apart.

[All guides](/guides/) — the full list.

## Organize your own wedding and event footage

Checked imports, per-camera folders and project categories you can reuse from one event to the next are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

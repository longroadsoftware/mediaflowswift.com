---
layout: guide
title: "How to Organize Real Estate and Airbnb Footage on a Mac"
description: "Import drone, gimbal and phone footage from a listing shoot with every copy checked, keep each room and property apart, and get a walkthrough ready to cut fast."
published: "2026-12-06"
updated: "2026-12-20"
permalink: /guides/organize-real-estate-airbnb-listing-footage-on-mac/
howto_name: "How to import footage from several cameras on one real estate or Airbnb listing"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the camera that shot this card. If it isn''t listed, click New camera… and name it for the gear or the role, for example "Drone", "Gimbal", "Walkthrough Camera" or "Audio Recorder"'
  - 'Click Import Selected'
faq:
  - q: "Can I keep the drone exteriors, the gimbal walkthrough and an audio recorder apart in the same project?"
    a: "Yes. Import each card with the Camera picker set to that gear's own name, such as \"Drone\", \"Gimbal\" or \"Audio Recorder\". Organize Media then copies each clip into a folder named for its category and a folder named for its camera, so the drone's footage never mixes with the gimbal's or a second agent's phone clips."
  - q: "Does MediaFlowSwift line up audio from a separate recorder with the walkthrough footage?"
    a: "Only when the recorder was running at the same time as the camera. Audio Sync (Workflow → Analyze… → Audio Sync) compares the sound in your walkthrough clips with a sound recorder's file, such as the WAV from an agent's lav mic while the camera's own mic also recorded, and gives the time offset between them. The clips need to share at least five seconds of the same sound. A voiceover recorded later shares no sound with the footage, so Audio Sync can't line it up; place it by ear in your editing app."
  - q: "Can I see which walkthrough clips have bad audio before I cut the listing video?"
    a: "Yes. Run the Audio pass in Workflow → Analyze…, then search audio:issues or audio:silent to find the clips the pass flagged as low, clipping or silent, so a dead lav mic or audio recorded too hot doesn't end up in the finished tour."
  - q: "Can I erase a listing's cards once the footage is organized?"
    a: "Use Clear Card. On a card with a DCIM folder, such as a drone's or an action camera's, it deletes only clips whose organized copy it has read back in full and found to match. On a card where the camera keeps its own list of clips, such as a Sony XAVC camera's card with a PRIVATE/M4ROOT folder, it deletes nothing: it checks every clip, and when all of them have a matching organized copy it says \"Safe to format this card in the camera\"."
---
# How to Organize Real Estate and Airbnb Footage on a Mac

To organize real estate or Airbnb listing footage on a Mac, import every card from the shoot in MediaFlowSwift with the Camera picker set to the gear that shot it, then run Organize Media. Each camera's clips are copied into a folder for their category and a folder for their camera, and every copy is checked against the card, so a drone's exteriors never land in the same folder as the gimbal's interior walkthrough, a phone's quick b-roll, or a second listing shot the same day.

Next: what's on a listing shoot's cards, how to import several cameras without mixing them up, how to tell rooms and listings apart, how to line up a separate audio recorder, how to sort clips into folders, how to find the best room or exterior clips fast, and how to clear the cards safely once the clips are filed.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-real-estate-airbnb-listing-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on a real estate or Airbnb listing shoot's cards?

A listing shoot usually comes home with cards from more than one source: a drone for the exterior and the neighborhood, a gimbal or handheld camera for the interior walkthrough, a phone for quick amenity shots, maybe a second camera for twilight stills. Each camera writes its own small bookkeeping files beside the clips, and MediaFlowSwift's import leaves those out quietly:

> Two kinds are left out without being counted: hidden files, and the small files a camera or phone writes for its own use beside the clips, because they are the card's bookkeeping rather than footage: a GoPro's LRV and THM, a DJI drone's LRF and SRT, the XML, BIN and index files Sony, Canon, Nikon and AVCHD cameras keep, and an iPhone's AAE edit files.

So the list you review on each card is the footage: the video clips, any JPG, HEIC or DNG photos the camera also shot for listing stills, and audio files such as a sound recorder's WAVs. Some formats are left out and counted, and the sheet names them at the bottom of the list, for example raw stills such as CR3, ARW or NEF. Check the card in Finder before you clear it, and convert anything you need yourself.

## How do I import footage from several cameras on one listing?

Put each card in a reader, or the Mac's SD slot, and import it on its own. For each card, follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the camera that shot this card. If it isn't listed, click New camera… and name it for the gear or the role, for example "Drone", "Gimbal", "Walkthrough Camera" or "Audio Recorder"
6. Click Import Selected

The camera name you pick becomes the camera folder later, so import each card under its own name rather than one generic "Camera" for the whole shoot. Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Importing never deletes anything from the card, so a drone pilot's or a second agent's card can be handed back the moment its import finishes. Just don't let anyone format it until Clear Card says it is safe (see below).

## How do I keep each room, and each listing, apart?

MediaFlowSwift's built-in categories, such as A-roll, B-roll and Interview, don't know your rooms. The category list belongs to the project, so add your own:

> The category list belongs to the project. It is stored in the project file and can differ from shoot to shoot.

Open Settings › Categories and add the rooms and shots you cover: Exterior, Aerial, Living Room, Kitchen, Primary Bedroom, Bathroom, Amenities, Twilight. Click Also use for new projects once, and every listing you start after that begins with the same list, so you're not retyping it per property. Then select clips and set their category with Apply Category in the Edit tab, or Set Category in the bar under the selected clips.

A separate project for each listing keeps two properties shot the same day from mixing in the first place, the same way a project keeps any job's footage apart. If a card does hold more than one listing, import it once into each listing's own project, ticking only that property's files each time; importing never deletes from the card, so nothing is lost. When clips do carry GPS data, such as from a phone or drone, the Places section in the sidebar groups them by where they were shot, and the Shoot Map (Workflow → Plan & Deliver → Shoot Map) shows clips shot at the same place under one pin, so you can check which clips belong to which property.

## How do I sync a separate audio recorder with the walkthrough?

MediaFlowSwift doesn't build a timeline for you, but Audio Sync works out how far apart a separate audio recorder and your walkthrough footage started, by comparing their sound. That only works for sound recorded at the same time, for example an agent wearing a lav mic into a separate recorder while the camera's own mic also records the room:

> They need to share at least five seconds of sound, or half the shorter clip if it is under ten seconds.

Select your walkthrough clips and the recorder's file, then choose Workflow → Analyze… → Audio Sync. You get an offset, such as "C0001.MOV starts 8.210s after ZOOM0001.WAV", and you use that offset to place the recorder's audio in your editing app. Audio Sync only shows offsets; it changes nothing in your project.

A voiceover recorded later, after the shoot, shares no sound with the footage. Audio Sync then says "Couldn't find a confident match" and gives no offset, so place a later voiceover by ear in your editing app.

## How do I sort the clips into folders?

Once clips are categorized, choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, checking every copy as it goes:

> The layout is Destination / Category / Camera / Filename.

Name each listing's project after the property, such as 123 Main St, and use a destination folder with that name; if you pick a parent folder instead, such as Listings › 2026, Organize Media offers to make the 123 Main St folder inside it. So a kitchen clip from the walkthrough camera ends up in a path like `123 Main St/Kitchen/Gimbal/C0042.MP4`, and a drone shot of the backyard lands in `123 Main St/Exterior/Drone/DJI_0012.MP4`. The destination can be an external drive, a network share or a folder on the Mac. A second shooter's card stays apart automatically, because it was imported under its own camera name.

## How do I find the best kitchen, exterior or twilight clips fast?

Rate clips with stars, or mark them Hero, Maybe or Reject, while reviewing, the same way for every camera in the project. The toolbar search field (Cmd+F) and its chips then narrow the list to exactly what a listing video needs:

- `cat:kitchen` or `cat:exterior` finds one room or shot type
- `camera:drone` finds one camera's clips
- `select:hero` finds only the clips marked Hero
- `audio:issues` finds clips the Audio pass flagged as low or clipping, and `audio:silent` the silent ones, useful for catching a dead lav mic or audio recorded too hot before it goes into the tour

Chips of different kinds must all match, so `cat:kitchen select:hero` finds only the best kitchen clips.

## Can I erase the cards once the footage is organized?

Use Clear Card, not Finder. When the clips came from a card, Clear Card's review opens as soon as you click Done after Organize Media. What it does next depends on the card.

On a card where the camera keeps its own list of clips, Clear Card deletes nothing, because deleting single files would leave the camera's list wrong:

> Clear Card checks every clip on the whole card instead and deletes nothing.

When every clip has an organized copy that matches, it says "Safe to format this card in the camera": eject the card and format it from the camera's menu. Until then it says "Not safe to format yet" and lists each clip without a verified copy.

On a card with a DCIM folder, such as a drone's or an action camera's, Clear Card scans only that folder and deletes only the clips whose organized copy it has read back in full and found to match:

> "Verified at destination" — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

Any file no project imported, such as a clip you left out of the import, reads "Not imported" and is kept. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Working with Categories](/manual/tags-categories/#working-with-categories) — adding, saving and reusing a project's category list
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including category, camera, select status, audio and place
- [Audio Waveform Sync](/manual/organizing-media/#audio-waveform-sync) — lining up a camera and a sound recorder by their sound
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [How to Find Where Each Clip in Your Project Was Filmed](/guides/find-where-footage-was-filmed-shoot-map/) — the Shoot Map pins clips by location, handy for telling two listings shot the same day apart.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging the clips once they're in, in quality order.
- [How to Sync an Audio Recorder with Camera Footage on a Mac](/guides/sync-audio-recorder-with-camera-footage-mac/) — Audio Sync's offsets, confidence bands and what to do when it can't find a match, in full.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — the same checked-import routine for the exterior drone's own card.
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — re-import a card from a second visit without copying the same clips twice.

[All guides](/guides/) — the full list.

## Organize your own listing footage

Checked imports, per-room and per-camera folders, and project categories you can reuse from one listing to the next are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-real-estate-airbnb-listing-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

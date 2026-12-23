---
layout: guide
title: "How to Sync an Audio Recorder with Camera Footage on a Mac"
description: "Line up a Zoom, Tascam or other field recorder's file with your camera clips by sound, not timecode, using MediaFlowSwift's Audio Sync."
published: "2026-12-13"
updated: "2026-12-20"
permalink: /guides/sync-audio-recorder-with-camera-footage-mac/
howto_name: "How to find the offset between an audio recorder and the camera"
howto_steps:
  - 'Select the clips you want lined up (optional — with fewer than two selected, it compares every clip with sound in the project)'
  - 'Choose Workflow → Analyze… → Audio Sync'
  - 'Watch its progress in the panel at the bottom-right; click Cancel there to stop it at any time'
  - 'Review each pair, for example "C0001.MOV starts 12.345s after ZOOM0001.WAV"'
  - 'Carry the offset into your editing app when you line up the recorder''s track with the camera'
faq:
  - q: "Do I need timecode or a clapperboard to sync a recorder with my camera?"
    a: "No. Audio Sync compares the sound each file actually recorded, not a timecode track or a clap. A clap or a slate still helps, because it gives Audio Sync something sharp to line up, but it isn't required."
  - q: "How much shared sound does Audio Sync need?"
    a: "At least five seconds of sound the recorder and the camera both picked up, or half the shorter file's length when it runs under ten seconds. A recorder left running in the same room as the camera almost always clears that easily."
  - q: "Can I sync more than one camera against the recorder at once?"
    a: "Yes. Select every camera clip and the recorder's file together and run Audio Sync once. With fewer than two items selected, it compares every clip with sound in the project."
  - q: "Does Audio Sync move, trim or change my files?"
    a: "No. It only reports how far apart two files started, for example an offset in seconds. Nothing about the clip or the recorder's file changes; you carry the offset into your editing app yourself."
---
# How to Sync an Audio Recorder with Camera Footage on a Mac

Audio Sync lines up a separate recorder with your camera by sound, with no timecode or clapperboard: import the recorder's file into MediaFlowSwift alongside your camera clips, select them together, then choose Workflow → Analyze… → Audio Sync. MediaFlowSwift compares the sound in each file and reports how far apart they started, down to a fraction of a millisecond.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-sync-audio-recorder-with-camera-footage-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Why does a recorder go out of sync with the camera?

A boom mic, a lav on a subject, or a shotgun on a stand into a field recorder such as a Zoom H5 or H6 almost always sounds cleaner than a camera's built-in mic. The trade-off is that the recorder and the camera are two separate devices, started by hand a second or two apart, often more than once a day. Nothing lines them up for you unless you add a system that does, such as timecode gear or a clapperboard at the head of every take. Audio Sync is MediaFlowSwift's way of skipping that gear: it works out the gap after the fact, from the sound both devices happened to pick up.

## How do I get the recorder's file into the project?

A field recorder isn't a camera card, so bring its file in with the Folder source:

1. Choose File → Import…
2. Under Source, pick Folder, then click Choose Folder… and browse to the recorder's SD card or the folder you copied its files to
3. Check the recorder's file in the list (MediaFlowSwift takes WAV, MP3, AAC and M4A)
4. Set the Camera picker to a name for the recorder, such as "Zoom H6" or "Boom", so it gets its own folder and its own name in the project. Click New camera… if it isn't listed yet
5. Click Import Selected

The import is checked the same way as a camera card's. In the manual's words:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

With a recorder, its SD card or the folder you copied its files to stands in for the camera card.

Import your camera cards the same way you always do, each under its own camera name. By the time every source is in the project, the recorder's file sits beside the camera clips it needs to line up with, each one checked against its original the moment it was copied.

## How do I get the offset between the recorder and the camera?

Select the recorder's file together with the camera clips from the same take, or the same day, then run Audio Sync:

> Audio Sync finds how far apart in time your clips were started by comparing their sound. Use it to line up several cameras, or a sound recorder's file (a .WAV, for example) with your camera clips, before you set up a multi-camera edit in your NLE.

1. Select the clips you want lined up (optional — with fewer than two selected, it compares every clip with sound in the project)
2. Choose Workflow → Analyze… → Audio Sync
3. Watch its progress in the panel at the bottom-right; click Cancel there to stop it at any time
4. Review each pair, for example "C0001.MOV starts 12.345s after ZOOM0001.WAV"
5. Carry the offset into your editing app when you line up the recorder's track with the camera

Audio Sync reads each file's sound once, boiled down to how its loudness rises and falls a hundred times a second, then tries every possible offset between the two at once. A confident match is refined further, to an eighth of a millisecond, from twenty seconds of each file. None of that holds a whole file in memory — about a third of a megabyte per hour of sound — so it works just as well on a feature-length recorder file as on a short clip.

## How confident can I be in the offset?

Each pair gets a confidence rating, so you know whether to trust the number or check it by eye:

- Excellent (above 80%) — the best match is more than five times as good as any other
- Good (above 50%) — more than twice as good; worth a quick check in your NLE
- No match — no offset is given

Audio Sync only gives an offset when the best match clearly beats the next best. For a recording whose sound repeats, such as a steady beat, or two files that share no sound at all, it says "Couldn't find a confident match" rather than a number you might trust by mistake.

> **Tip:** For best results, have every camera record sound too, even one you won't use the sound from. A clap or a slate at the start of each take gives Audio Sync something sharp to line up.

## What if the recorder and the camera don't share enough sound?

Sync needs at least five seconds of shared sound, or half the length of the shorter file when it runs under ten seconds. A recorder started well before or stopped well after the camera almost always clears that on its own, since both devices pick up the same room tone or ambient sound while they overlap. A file with no sound track, or sound MediaFlowSwift can't read, is listed under Couldn't Be Compared with the reason, and the rest of the selection is still compared. Where sync genuinely can't find a match, line the recorder up by eye instead, using a visible cue in frame, such as a hand clap, as the shared reference point.

## Read more

- [Audio Waveform Sync](/manual/organizing-media/#audio-waveform-sync) — which clips it compares, confidence bands and how the match is refined, in full
- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Folder source and the Camera picker used above
- [NLE Template Export](/manual/reports/#nle-template-export) — carrying your project, with its camera names, into an editor once the cameras are lined up

## Other guides

- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — lining up a main camera, a GoPro and a drone the same way, at one event.
- [How to Organize Podcast Video Footage on a Mac](/guides/organize-podcast-video-footage-on-mac/) — Audio Sync for a host camera, a guest camera and a screen share, episode after episode.
- [How to Organize Documentary Interview Footage on a Mac](/guides/organize-documentary-interview-footage-on-mac/) — keeping a boom-mic'd interview's clips apart from B-roll, and finding any answer later by what was said.
- [How to Create a Dailies Report and Hand-Off File on a Mac](/guides/dailies-report-and-hand-off-file-for-editor/) — handing an editor a file once your sources are organized and lined up.
- [How to Organize Wedding and Event Footage on a Mac](/guides/organize-wedding-event-footage-on-mac/) — lining up a ceremony camera, a reception camera and a recorder the same way.
- [How to Organize Real Estate and Airbnb Footage on a Mac](/guides/organize-real-estate-airbnb-listing-footage-on-mac/) — lining up a walkthrough camera with a separate lav recorder on a listing shoot.

[All guides](/guides/) — the full list.

## Sync your own camera and recorder footage

Audio Sync, and the checked import a recorder's file goes through to get there, are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-sync-audio-recorder-with-camera-footage-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

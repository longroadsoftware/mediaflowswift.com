---
layout: guide
title: "How to Organize Livestream and VOD Recording Footage on a Mac"
description: "Pull the few minutes worth clipping out of a multi-hour stream recording, check the recording's sound level, and keep one session apart from the next."
published: "2026-12-24"
updated: "2026-12-24"
permalink: /guides/organize-livestream-vod-footage-on-mac/
howto_name: "How to find and pull a highlight clip out of a long stream or VOD recording"
howto_steps:
  - 'Import the recording as a Folder source, since a stream usually saves straight to a folder on your Mac rather than onto a card. It has to be an MP4, MOV, M4V or AVI file, so convert an MKV or FLV first'
  - 'Transcribe it: Workflow → Analyze… → Transcribe for the whole project, or Transcribe This Clip on its Transcript tab for one file'
  - 'Open the Workflow Tools tab and check under Shorts for moments it found on its own, or type a said:"phrase" chip into the toolbar search (Cmd+F) to find a specific line'
  - 'Click a moment''s times, or mark In and Out by hand, to set the range'
  - 'Click Create Subclip (or Workflow → Create Subclip…, Cmd+U), then choose Add to This Project to keep it with the recording, or Save to a Folder… to export it on its own'
faq:
  - q: "Does MediaFlowSwift cut my highlight reel for me?"
    a: "No. Shorts Finder suggests moments in a long recording that could stand on their own, and Create Subclip pulls one out as its own file. Putting several of those moments together into a highlight reel or a montage still happens in your editor; MediaFlowSwift gets you to the raw material faster, it doesn't build the edit."
  - q: "How do I import a stream recording that was never on a card?"
    a: "Choose File → Import…, and under Source pick Folder instead of Cards & drives. Point it at the folder your streaming software (OBS or similar) saved the recording to, review the file list, and set the Camera picker to the source, for example \"Webcam\" or \"Game Capture\" if you recorded more than one. The recording has to be MP4, MOV, M4V or AVI; an MKV or FLV is left out of the list, so convert it to MP4 first (in OBS, File → Remux Recordings). The copy is checksummed the same way a card import is."
  - q: "How do I find one moment in a four-hour VOD without scrubbing through all of it?"
    a: "Transcribe the recording, then type a said:\"the phrase\" chip into the toolbar search field (Cmd+F). It narrows the list to clips whose transcript has those words in that order. Clicking a line's time in the Transcript tab's Read view jumps the preview straight to that line, so you're not scrubbing a multi-hour file by eye."
  - q: "Can I tell if my mic cut out partway through a long session?"
    a: "Not reliably. The Audio pass in Workflow → Analyze… gives the whole recording one flag, and Silent and Low go by its average level. It can tell you the mic was dead or too quiet for nearly the whole session, or that the sound clipped. A short dropout in a long recording can still be flagged Good, so listen through the parts you plan to use."
  - q: "What does Shorts Finder actually look at to suggest a moment?"
    a: "Only what MediaFlowSwift already knows about the clip: HiLights marked on a GoPro while filming, the transcript (laughter, a reaction like \"wow\" or \"no way\", a line ending in an exclamation mark, or a question), five-letter-or-longer words from your own notes said in the clip, and any clip you've already marked Hero, circle take, or four or five stars. Nothing new is read from the file and nothing leaves your Mac to make the suggestion."
---
# How to Organize Livestream and VOD Recording Footage on a Mac

To organize a livestream or VOD recording on a Mac, import it in MediaFlowSwift as a Folder source rather than a card, since streaming software saves straight to disk. It needs to be an MP4, MOV, M4V or AVI file, so convert an MKV or FLV first. Transcribe it, then either search the transcript with a said: chip or open the Workflow Tools tab's Shorts Finder for moments worth a second look. Mark the range and click Create Subclip to pull it out as a file of its own, ready to cut into a highlight reel.

Next: what makes a stream recording different from a camera's footage, importing it, finding the good minutes inside hours of recording, catching a mic problem before you build around it, and keeping one session apart from the next.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## How do I get a highlight clip out of a long recording, start to finish?

1. Import the recording as a Folder source, since a stream usually saves straight to a folder on your Mac rather than onto a card. It has to be an MP4, MOV, M4V or AVI file, so convert an MKV or FLV first
2. Transcribe it: Workflow → Analyze… → Transcribe for the whole project, or Transcribe This Clip on its Transcript tab for one file
3. Open the Workflow Tools tab and check under Shorts for moments it found on its own, or type a said:"phrase" chip into the toolbar search (Cmd+F) to find a specific line
4. Click a moment's times, or mark In and Out by hand, to set the range
5. Click Create Subclip (or Workflow → Create Subclip…, Cmd+U), then choose Add to This Project to keep it with the recording, or Save to a Folder… to export it on its own

The rest of this guide takes those one at a time.

## What's different about a stream or VOD recording?

A camera shoot gives you many short clips. A stream gives you one long one, often several hours, and it usually never touched a card: OBS, or whatever you record with, writes it straight to a folder on your Mac or an attached drive. If you record a second source, such as a webcam alongside your game or screen capture, that's a second long file starting at roughly the same moment, not a second angle of the same clip.

The job afterward is different too. With a camera shoot you're usually picking your best takes from many options. With a stream, the session already happened once, live, so the question isn't which take is best, it's where in the hours of recording the good minutes are, so you can clip them for a highlights video or VOD archive without re-watching the whole thing.

## How do I import a recording that didn't come off a card?

Check the file type first. Import takes MP4, MOV, M4V and AVI video. OBS can also record to MKV or FLV, and those are left out of the list, with a line at the bottom of the Import sheet counting what was passed over. If yours is an MKV or FLV, choose File → Remux Recordings in OBS to make an MP4 from it, then import the MP4. For next time, you can set OBS to record to MP4 or MOV in its Output settings. The manual has the full list of [what Import leaves out](/manual/importing-media/#what-is-left-out).

1. Choose File → Import…
2. Under Source, pick Folder instead of Cards & drives
3. Point it at the folder your streaming software saved the recording to, review the file list, and untick anything you don't need
4. Set the Camera picker to the source that recorded it. For one source this can just be your name or the show's; for more than one, name each for its role, such as "Webcam" or "Game Capture"
5. Click Import Selected

The file is [checked the same way](/manual/importing-media/#every-copy-is-checked) a card's would be. MediaFlowSwift computes a SHA-256 checksum from the original in your folder, writes the copy, then reads the whole copy back from the drive and compares the two.

A multi-hour recording is often a large file. Give it a Category once it's imported, the same way you would a camera clip, so Organize Media knows which folder it belongs in; open Settings › Categories first if "Full Stream" or "VOD" isn't one of your categories yet.

## How do I find the good minutes inside hours of recording?

Two ways, and they work together:

**Search for something you remember being said.** Transcribe the recording, either the whole project with Workflow → Analyze… → Transcribe or the one file from its Transcript tab, then type a `said:"the phrase"` chip into the toolbar search field (Cmd+F). It narrows the list to clips whose transcript has those words in that order; clicking the matching line's time in the Transcript tab's Read view jumps the preview straight there, so you're not scrubbing a four-hour file by eye.

**Let Shorts Finder suggest moments you didn't think to search for.** Select the recording and open the Workflow Tools tab. Under Shorts, MediaFlowSwift lists up to ten moments, 15 to 60 seconds long, that could stand on their own, strongest first, each with a reason.

The reasons come from what MediaFlowSwift already knows about the clip: GoPro HiLights, the transcript (laughter, a reaction such as "wow" or "no way", a line that ends in an exclamation mark, or a question), words from your own notes that were said in the clip, and whether you've marked it Hero, circle take, or four or five stars. It doesn't read anything new from the file, and nothing is sent anywhere.

A recording with no transcript only gets suggestions from HiLights, so transcribe it first if you want the rest. Clicking a moment's times sets In and Out to it and moves the playhead there, so Play plays just that part before you commit to clipping it.

## How do I pull a moment out as a clip of its own?

Once In and Out are set, either from a Shorts Finder moment or marked by hand with Mark In (I) and Mark Out (O):

> Makes part of a video a clip of its own. Mark in and out points to choose the part, then click Create Subclip in the Workflow Tools tab, or choose Workflow → Create Subclip… (Cmd+U) with one video selected.

MediaFlowSwift then asks what to do with it: Add to This Project keeps it alongside the recording it was cut from, analyzed and organized the same way any clip is, so a later Organize Media files it beside the full recording. Save to a Folder… exports it on its own instead, if you're handing it straight to an editor or another app without adding it to the project. Either way, the picture and sound are usually copied as they are, so there's no loss of quality and it's quick. If that isn't possible for a file, the part is encoded afresh at high quality and the notice tells you. A subclip you add to the project takes the recording's category, camera and tags, but not its rating or Select mark: you judge the clip on its own.

## How do I catch a mic problem before I build a highlight reel around it?

A mic that was off, too quiet or clipping is easy to miss until you're already cutting around it. Choose Workflow → Analyze… and click Run on the Audio row, then search `audio:issues` or `audio:silent` in the toolbar search field.

The pass gives each recording [one flag](/manual/organizing-media/#audio-levels) for the whole file. Silent and Low go by its average level, so they catch a mic that was dead or too quiet for nearly the whole session. Clipping means more than ten samples hit full scale or came close to it, wherever they are in the file.

What it won't do is find a gap inside a recording that's otherwise fine. If your mic dropped out for two minutes of a three-hour stream, the average barely moves and the file can still be flagged Good. Listen through any moment you plan to clip before you build around it.

## How do I keep one session apart from the next?

A regular stream repeats on a schedule, so whatever keeps Tuesday's session apart from last Tuesday's has to hold up week after week:

- You can give each session its own project. Name it for the date or episode, such as "Stream — Dec 23". Nothing from one session ends up in the same project as another, so there's no tag to remember
- Or you can keep one library across sessions, with a [shared database](/manual/shared-database/). Tag every file from a session right after import, for example `dec23`. A `tag:"dec23"` chip in the toolbar search field (Cmd+F) then brings together that session's sources in the open project; across every project, use Edit → Search All Projects… (Cmd+Shift+F) or choose All Projects under the search field with the same tag

Either way, subclips you add to the project stay linked to the recording they came from and keep its tag, so a highlight clipped from Tuesday's stream is still findable as part of Tuesday's stream.

## What happens to the full recording once I've clipped it?

That depends on what else you're doing with it. If the whole session is going up as a VOD, the organized copy is what you'd archive. If you've already pulled the clips you need and the full recording has no further use, [Is It Safe to Delete Raw Video Footage on a Mac?](/guides/safe-to-delete-raw-footage-mac/) covers exactly which copy is safe to clear and when, including the archive step that has to happen first for anything you'd regret losing.

## What about publishing the clip?

Once a highlight clip is cut and exported from your editor, [How to Write Your YouTube Title, Chapters and Tags](/guides/write-youtube-title-description-chapters-tags/) covers turning its transcript into a title, description, chapters and tags you edit and publish yourself.

## Read more

- [Extracting Thumbnails and Subclips](/manual/video-preview-playback/#extracting-thumbnails-and-subclips) — marking in and out points and pulling out a subclip, in full
- [Shorts Finder](/manual/video-preview-playback/#shorts-finder) — every reason a moment gets suggested, and marking one as a select
- [Speech Transcription](/manual/organizing-media/#speech-transcription) — transcribing, correcting and exporting a transcript
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including said, audio and tag

## Other guides

- [How to Organize Podcast Video Footage on a Mac](/guides/organize-podcast-video-footage-on-mac/) — several sources recorded apart and lined up with Audio Sync, rather than one long file.
- [How to Find a Clip by What Was Said in It on a Mac](/guides/search-video-by-what-was-said/) — the said: search this guide uses, covered in full.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — marking Hero and star ratings, which Shorts Finder also reads as a signal.
- [Is It Safe to Delete Raw Video Footage on a Mac?](/guides/safe-to-delete-raw-footage-mac/) — what to keep and what to clear once a session's clips are made.
- [How to Write Your YouTube Title, Chapters and Tags](/guides/write-youtube-title-description-chapters-tags/) — turning a finished clip's transcript into a title, description, chapters and tags.

[All guides](/guides/) — the full list.

## Organize your own stream recordings

Checked folder imports, Shorts Finder's suggestions and said: search across a whole transcript are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

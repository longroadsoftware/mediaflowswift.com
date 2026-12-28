---
layout: guide
title: "How to Organize Podcast Video Footage on a Mac"
description: "Keep host, guest and screen-share recordings apart across episodes, line up cameras that weren't synced on set, and find a quote for a highlight clip fast."
published: "2026-12-12"
updated: "2026-12-27"
permalink: /guides/organize-podcast-video-footage-on-mac/
howto_name: "How to import a podcast's video and audio sources without mixing them up"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives for a camera''s card, or Folder for a recording a call or screen-capture app already saved to disk'
  - 'Review the file list and untick anything you don''t need'
  - 'Set the Camera picker to the source that recorded it. If it isn''t listed, click New camera… and name it for the role, for example "Host Cam", "Guest Cam" or "Screen Share"'
  - 'Click Import Selected'
faq:
  - q: "Does MediaFlowSwift sync a host camera and a guest camera that were started separately?"
    a: "It doesn't build a multicam timeline, but Audio Sync works out how far apart they started by comparing their sound. Select the clips (or select none to compare every clip with sound in the project), choose Workflow → Analyze… → Audio Sync, and carry the offset it gives into your editing app. Clips need to share at least five seconds of sound, or half the shorter clip if it's under ten seconds, or Audio Sync says it couldn't find a confident match rather than guess."
  - q: "Can I import a recording that was never on a card, like a Zoom download or a screen capture saved straight to my Mac?"
    a: "Yes. File → Import… offers Folder as a source, not just Cards & drives. Point it at the folder your call-recording or screen-capture app saved into, review the file list, set the Camera picker to the source (such as \"Screen Share\"), and the files are still checksummed: copied, read back from the drive, and compared, the same as a card import."
  - q: "How do I find the exact clip where a guest said something, to cut a highlight?"
    a: "Transcribe the episode's clips, either the whole project with Workflow → Analyze… → Transcribe or one clip at a time from its Transcript tab, then type a said:\"the phrase\" chip into the toolbar search field (Cmd+F). It searches every transcript in the open project for those words in that order and lists only the clips that match."
  - q: "Can I tell if a guest's mic had a problem before I start cutting the episode?"
    a: "Run the Audio pass in Workflow → Analyze…, then search audio:issues or audio:silent in the toolbar search field. It lists the clips that pass flagged as low, clipping or silent, so a bad lav mic turns up before you build the episode around it."
---
# How to Organize Podcast Video Footage on a Mac

To organize podcast video footage on a Mac, import each episode's sources (host camera, guest camera, screen share, backup audio) into MediaFlowSwift with the Camera picker set to that source's own name, give each clip a category, then run Organize Media. Each source's clips are copied into a folder for their category and a folder for their camera, every copy checked as it's made, and a tag or a project per episode keeps one week's recording apart from the next. Audio Sync then works out how far apart sources that weren't started together are, since a podcast is rarely one multicam rig.

Next: what makes podcast footage different, importing several sources without mixing them up, keeping episodes apart, lining up a host and a guest, catching bad audio early, and finding a quote fast.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's different about podcast footage?

A podcast episode is rarely one camera's footage. A typical episode has a host camera, one or more guest cameras (in person or over a call), a screen-share recording when someone pulls up a slide or a site, and sometimes a separate audio recorder for cleaner sound than either camera's mic. None of it is guaranteed to start at the same moment, and none of it is guaranteed to come off a card: a guest joining by video call hands you a downloaded recording, not a card to import.

On top of that, a podcast repeats. Next week brings the same roles (host, guest, screen share) and a new episode number, so whatever keeps this week's clips apart from last week's has to hold up episode after episode, not just for one shoot.

## How do I import several sources without mixing them up?

Import each source on its own, the same way whether it came off a card or was saved straight to a folder on your Mac:

1. Choose File → Import…
2. Under Source, pick Cards & drives for a camera's card, or Folder for a recording a call or screen-capture app already saved to disk
3. Review the file list and untick anything you don't need
4. Set the Camera picker to the source that recorded it. If it isn't listed, click New camera… and name it for the role, for example "Host Cam", "Guest Cam" or "Screen Share"
5. Click Import Selected

Whichever source, each file is checked the same way:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

For a Folder source, the checksum is taken from the file in the source folder instead of a card, then the copy is read back from the destination drive and compared the same way.

The Import sheet sets each clip's camera, not its category, so give clips their category after the import. When a source doesn't fit MediaFlowSwift's built-in categories, such as a screen-share recording, add a category for it first: open Settings › Categories, type a name such as "Screen Share" into the New category field and click Add. Then select those clips, choose the category from the Category picker in the Edit tab and click Apply Category. The category becomes a folder once you organize media, alongside the built-in A-roll, B-roll, Interview and the rest.

## How do I keep one episode apart from the next?

Camera folders keep the host, the guest and the screen share apart within an episode. Keeping episode 42 apart from episode 43 is a separate question, and the answer depends on how you work.

One option is one project per episode: name the project for the episode, such as "Ep042 — Guest Name". Nothing from one episode is ever in the same project as another, so there's no tag to remember.

The other is one library across episodes, with a shared database: tag every clip from an episode with its number, for example `ep042`, right after import. A `tag:"ep042"` chip in the toolbar search field (Cmd+F) then brings together that episode's host, guest and screen-share clips in the open project. To find them in every project connected to the same database, choose Edit → Search All Projects… (Cmd+Shift+F), or choose All Projects under the search field, and add the same `tag:"ep042"` filter.

Either way, Organize Media's folders stay Destination / Category / Camera / Filename: the episode number doesn't become a folder on its own unless your project naming puts it there.

## How do I line up a host camera and a guest camera that weren't synced on set?

A remote guest's camera, or a second camera a host started by hand, rarely starts at the same instant as the others. MediaFlowSwift doesn't build a multicam timeline, but Audio Sync works out the gap by comparing sound, not timecode:

> Audio Sync finds how far apart in time your clips were started by comparing their sound. Use it to line up several cameras, or a sound recorder's file (a .WAV, for example) with your camera clips, before you set up a multi-camera edit in your NLE.

Select the host and guest clips you want lined up (or select fewer than two clips to compare every clip with sound in the project), then choose Workflow → Analyze… → Audio Sync. Each pair gets an offset, such as "GuestCam.MP4 starts 3.4s after HostCam.MP4", for you to carry into your editing app. Clips need to share at least five seconds of sound, or half the shorter clip if it's under ten seconds; a screen-share recording with no mic of its own won't have anything to match against, so line that one up by eye on a shared moment instead. The same approach works for any shoot with several cameras; see how to [organize multi-camera event footage](/guides/multi-camera-event-footage-workflow/).

## How do I catch a bad guest mic before I build the episode?

A guest's lav mic or a laptop's built-in mic is the most common point of failure in a podcast, and it's cheaper to catch before you've cut around it. Run Workflow → Analyze…, choose the Audio pass, then search the toolbar for `audio:issues` or `audio:silent`. The pass flags clips it found low, clipping or silent, so a guest segment with a dead mic turns up in the list rather than partway through your edit.

## How do I find a quote fast, for a highlight clip or show notes?

Transcribe the episode's clips, either the whole project with Workflow → Analyze… → Transcribe or one clip at a time from its Transcript tab:

> Speech is recognized on this Mac. Apple's online recognition is used only if you turn it on in Settings › Privacy, and only for a language this Mac has no on-device model for.

Once an episode is transcribed, the toolbar search field (Cmd+F) answers the question a clip's filename can't: a `said:"the phrase"` chip finds the clips whose transcript has those words in that order, across the whole open project. Spoken words are searched in This Project only, even with All Projects chosen in a shared database. Combine it with a camera or tag chip to narrow it further, for example `camera:"guest cam" said:"the first time I"` for one guest's answer. That's the clip you clip out for a highlight reel, or the line you quote in the episode's description.

## How do I hand an episode off to my editor?

NLE Template Export (Workflow → Plan & Deliver → NLE Template Export) carries your organization with the clips. For Final Cut Pro, tags and star ratings travel as keywords, and you choose which fields become events and keyword collections, so a `tag:"ep042"` or a camera name is still there to filter by once the footage is inside Final Cut. For DaVinci Resolve, use the Final Cut Pro target's FCPXML with Create timeline of all clips left on: Resolve's File → Import → Timeline brings in a timeline with every clip, linked to its file. The other choice is the DaVinci Resolve target's EDL. An EDL has no file paths, so your editor must already have the clips, and it carries no tags, select status or audio flags; its rating and notes lines are comments that don't import. When the episode's tags need to travel with the clips, use the Final Cut Pro target (or Report → FCPXML), not the EDL.

## What about publishing?

Once an episode is cut and exported, [How to Write Your YouTube Title, Chapters and Tags](/guides/write-youtube-title-description-chapters-tags/) covers turning a transcript of the finished video into a title, description, chapters and tags you edit and publish yourself.

## Read more

- [Audio Waveform Sync](/manual/organizing-media/#audio-waveform-sync) — lining up cameras, or a sound recorder's file, by their sound
- [Speech Transcription](/manual/organizing-media/#speech-transcription) — transcribing, correcting and exporting a transcript, in full
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including said and tag
- [Choosing an Export for Your Editor](/manual/reports/#choosing-an-export-for-your-editor) — what each hand-off format carries, in full

## Other guides

- [How to Organize Documentary Interview Footage on a Mac](/guides/organize-documentary-interview-footage-on-mac/) — tagging by subject and finding any answer later by what was said, the same way.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — lining up cameras that weren't started together with Audio Sync, in more detail.
- [How to Organize Livestream and VOD Recording Footage on a Mac](/guides/organize-livestream-vod-footage-on-mac/) — one long recording instead of several short sources, with Shorts Finder suggesting moments worth clipping.
- [How to Find a Clip by What Was Said in It on a Mac](/guides/search-video-by-what-was-said/) — searching every clip's transcript from the Transcript tab.
- [How to Write Your YouTube Title, Chapters and Tags](/guides/write-youtube-title-description-chapters-tags/) — turning a finished episode's transcript into a title, description, chapters and tags.

[All guides](/guides/) — the full list.

## Organize your own podcast footage

Checked imports, Audio Sync's offsets and search across every transcript are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

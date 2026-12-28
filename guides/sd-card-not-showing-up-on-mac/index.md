---
layout: guide
title: "SD Card Not Showing Up on Mac? Here's the Fix"
description: "Your SD card or camera card won't mount or show up in Finder. Here's what to check before you risk reformatting a card that still has footage on it."
published: "2026-12-08"
updated: "2026-12-21"
permalink: /guides/sd-card-not-showing-up-on-mac/
howto_name: "How to tell whether an SD card problem is the reader or the card"
howto_steps:
  - 'Unplug the reader and plug it straight into a port on the Mac, not a hub, dock or monitor.'
  - 'Try a different port on the Mac.'
  - 'Try a different reader, or the Mac''s own SD slot if it has one.'
  - 'Put a card you know is good into the same reader.'
faq:
  - q: "Why does my SD card show up in Disk Utility but not in Finder?"
    a: "Disk Utility lists the card itself; Finder only shows a card once its volume is mounted. If the volume is grayed out in Disk Utility, select it and click Mount. Also check Finder → Settings, where External disks can be turned off for the sidebar and the desktop. If Mount fails, the Mac can reach the card but can't read what's on it, and that is a card problem, not a reader problem."
  - q: "Is it safe to reformat a card that won't mount?"
    a: "Not if it still has footage you don't have anywhere else. Formatting starts a new, empty card. When the Mac says the disk you inserted was not readable, click Ignore or Eject, not Initialize. Try the card in the camera that shot it and in another reader first, and if it still won't read, ask a data-recovery service before anything writes to the card."
  - q: "Could the card reader or cable be the problem, not the card?"
    a: "Often, yes. Readers, adapters, hubs and cables fail more often than cards do. Try another port, plugged straight into the Mac, then another reader, then a card you know is good in the same reader. If the good card doesn't show up either, the reader or port is the problem and your card is probably fine."
  - q: "What if the card mounts but Finder shows it as empty?"
    a: "Look before you assume it's empty. Camera clips are often in folders such as DCIM or PRIVATE, and Get Info on the card shows how much of it is used. If Get Info shows space used but you can't see any files, don't format it and don't record on it; copy what you can, or take it to a recovery service."
---
# SD Card Not Showing Up on Mac? Here's the Fix

When an SD card doesn't show up on a Mac, it's usually one of two different problems: the Mac can't reach the card at all (a port, reader or cable problem), or it can reach the card but can't read it (a card problem). Work out which one you have before you try fixes. A card that still has footage on it should never be reformatted just to make it show up, because that is how footage gets lost.

The steps below need nothing but your Mac. MediaFlowSwift comes in once the card shows up, to get a checked copy off it before anything else happens to it.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Why is my SD card not showing up on my Mac at all?

Either the Mac can't reach the card (port, reader or cable), or it reaches it but can't read it (the card). Step 1 rules out the first. Step 2 tells you which one you have.

## Before you try anything: don't reformat the card

If a window says "The disk you inserted was not readable by this computer", click **Ignore** or **Eject**. Don't click **Initialize**. Initialize opens Disk Utility so you can erase the card, and erasing starts a new, empty card.

The same goes for the camera's own Format menu, and for First Aid in Disk Utility on a card whose footage you have nowhere else. First Aid tries to repair the card by writing to it. That often works, but if it doesn't, a recovery service would rather have had the card untouched.

## Step 1: Rule out the port, the reader and the cable

Readers, adapters, hubs and cables fail far more often than cards do. Change one thing at a time:

1. Unplug the reader and plug it straight into a port on the Mac, not a hub, dock or monitor.
2. Try a different port on the Mac.
3. Try a different reader, or the Mac's own SD slot if it has one.
4. Put a card you know is good into the same reader.

If the good card doesn't show up either, the reader or the port is the problem, and your card is probably fine. If the good card shows up and yours doesn't, carry on to Step 2.

Also check that the card is pushed all the way in, and that a microSD card is seated in its adapter.

## Step 2: Check whether the Mac sees the card at all

Open Disk Utility (in Applications → Utilities) and choose View → Show All Devices. You're looking for the card in the list on the left.

- The card is listed, grayed out: the Mac sees the card, but its volume isn't mounted. Select it and click **Mount**. [Apple's Disk Utility guide](https://support.apple.com/guide/disk-utility/mount-a-volume-thats-been-ejected-dskutl1027/mac) explains this step.
- The card is listed, but Mount fails: the Mac can reach the card, but can't read what's on it. That's a card problem. Try it in the camera that shot it: if the camera can still play the clips, the card isn't empty, and the steps below still apply.
- The card isn't listed at all: the Mac can't reach the card. If Step 1 already ruled out the reader and port, the card itself may have failed.

If the card is mounted in Disk Utility but you can't see it in Finder, check Finder → Settings. In General and Sidebar, External disks may be turned off. [Where Does My SD Card Show Up on a Mac?](/guides/where-does-my-sd-card-show-up-on-a-mac/) covers where else to look, once it's mounted, besides the Finder sidebar.

## Step 3: Once it shows up, copy everything off it first

A card that took some coaxing to show up may not show up next time. As soon as it's mounted, copy the footage off before you do anything else: before you film on it again, before you try First Aid, and well before you format it.

You can do this in Finder by dragging the card's folders to a drive. MediaFlowSwift does the same copy and checks it as it goes. In the Import sheet, the card appears under Cards & drives; if it isn't there, check that it shows in Finder and click Rescan. Then, in the manual's words:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac’s memory, and compares the two. A copy that doesn’t match is made once more; if it fails again, the import stops and names the file. Importing never deletes anything from the card.

That last point matters for a card in trouble. If a clip won't copy cleanly, the import stops and tells you which one, instead of handing you a copy that looks fine but isn't. And nothing on the card changes, so you can still take it to a recovery service afterwards.

When you do want to clear the card, Clear Card deletes only clips whose organized copy it has read back in full and found to match. Anything it can't prove stays on the card. [Is It Safe to Erase Your Card?](/guides/verify-footage-copied-before-erasing-card/) covers that step.

What MediaFlowSwift can't do: it can only read a card that macOS has mounted. If the card never shows up in Finder, the app can't see it either, and it doesn't repair or recover cards.

## Step 4: When to stop and ask a recovery service

Stop trying fixes and talk to a data-recovery service when:

- The card isn't listed in Disk Utility on two different readers
- Disk Utility lists it, but it won't mount on any reader, and the footage matters
- The card is cracked, bent, or got wet
- It mounts but shows no files, while Get Info says space is used

Until then, don't format it, don't run repair tools on it, and don't put it back in a camera to record. Each of those writes to the card, and the more that's written, the less a recovery service can get back.

A card that mounts and reads, but has shown other warning signs such as recording errors or playback glitches, is a different case; see [How to Tell If a Memory Card Is Failing on a Mac](/guides/is-your-memory-card-failing/).

## Why does my SD card show up in Disk Utility but not in Finder?

Disk Utility lists the card itself. Finder only shows a card once its volume is mounted. If the volume is grayed out in Disk Utility, select it and click Mount.

If it's mounted and still missing from Finder, check Finder → Settings. External disks can be turned off for the sidebar and for the desktop. If Mount fails, the Mac can reach the card but can't read what's on it. That is a card problem, not a reader problem.

## Is it safe to reformat a card that won't mount?

Not if it still has footage you don't have anywhere else. Formatting starts a new, empty card. When the Mac says the disk you inserted was not readable, click Ignore or Eject, not Initialize.

First try the card in the camera that shot it, and in another reader. If it still won't read, ask a data-recovery service before anything writes to the card. Format it only once you have the footage, or you've decided you don't need it.

## Could the card reader or cable be the problem, not the card?

Often, yes. Readers, adapters, hubs and cables fail more often than cards do. Try another port, plugged straight into the Mac, then another reader, then a card you know is good in the same reader. If the good card doesn't show up either, the reader or port is the problem and your card is probably fine.

## What if the card mounts but Finder shows it as empty?

Look before you assume it's empty. Camera clips are often a few folders down, such as DCIM, or PRIVATE on a Sony card. Select the card in Finder and choose File → Get Info to see how much of it is used.

If Get Info shows space used but you can't find any files, don't format the card and don't record on it. Copy what you can, or take it to a recovery service. If the card mounts and files are clearly there, but you just can't find your clips, see [where cameras hide video files on an SD card](/blog/2026/10/cant-find-video-files-on-sd-card/) for the folder each camera brand uses.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, Cards & drives, and how each copy is checked
- [Import Not Detecting Files](/manual/troubleshooting/#import-not-detecting-files) — what to check when the Import sheet shows no card or no files
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [Where Does My SD Card Show Up on a Mac?](/guides/where-does-my-sd-card-show-up-on-a-mac/) — once it does mount, where to actually look for it in Finder, Photos and Disk Utility.
- [How to Copy Video from an SD Card to a Mac (and Check It All Came Across)](/guides/copy-video-from-sd-card-to-mac/) — once the card mounts, how to copy it and know every file came across.
- [How to Tell If a Memory Card Is Failing on a Mac](/guides/is-your-memory-card-failing/) — warning signs to watch for once a card mounts and reads, but still isn't acting right.
- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — how to know a copy is good before the card is cleared.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second copy before the card goes back in the camera.
- [Footage Missing on a Mac After Moving to an External Drive?](/guides/footage-missing-after-moving-to-external-drive/) — when the drive shows up fine, but your projects can't find the clips.
- [How to Empty Memory Cards and Archive the Year on a Mac](/guides/empty-memory-cards-and-archive-the-year-mac/) — clearing a card safely once it's showing up again.
- [The 3-2-1 Backup Rule for Video Footage: What It Means on a Mac](/guides/321-backup-rule-for-video-footage/) — once the card's footage is copied, what a real second and third copy look like.

[All guides](/guides/) — the full list.

## Get a checked copy off your next card

MediaFlowSwift copies a card and checks every file against it, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

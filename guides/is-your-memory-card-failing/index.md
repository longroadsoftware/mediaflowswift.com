---
layout: guide
title: "How to Tell If a Memory Card Is Failing on a Mac"
description: "Slow recording, playback glitches, repeated disconnects: the warning signs a camera card is starting to fail, what to do the moment you see one, and when to stop using the card for good."
published: "2026-12-12"
updated: "2026-12-28"
permalink: /guides/is-your-memory-card-failing/
faq:
  - q: "What are the warning signs that a memory card is failing?"
    a: "The camera reports a write or record error, or slows down mid-record. A clip plays with glitches, green blocks, or frozen frames. The card disconnects or needs to be reseated during a copy. macOS says a disk wasn't ejected properly, more than once, with the same card. Any one of these on its own could be a one-off. The same card doing it twice is a warning worth acting on."
  - q: "Should I keep using a card that's shown a warning sign?"
    a: "Not for recording. Copy everything off it first, on the next break you get, then decide. A card that has shown one of these signs can still read back fine that day and fail the next, so the safest plan is to treat the warning as the card's last useful day, not a maybe."
  - q: "Can formatting or running First Aid fix a failing card?"
    a: "Neither is a fix, and both write to the card. Formatting starts a new, empty card. First Aid in Disk Utility tries to repair the card by writing to it, which can make an unreadable file worse, not better. If the card still has footage you don't have anywhere else, copy it off first. Only format or run First Aid on a card once the footage is safely somewhere else, or you've decided you don't need it."
  - q: "How do I tell a failing card from a bad reader or cable?"
    a: "Swap one thing at a time. Put a card you know is good into the same reader and port. If the good card also disconnects or won't read, the reader, cable, or port is the problem, not your card. If the good card works fine and only the questionable one keeps acting up, the card is the one to stop using."
---
# How to Tell If a Memory Card Is Failing on a Mac

The warning signs that a memory card is failing are a write or record error from the camera, a clip that plays back with glitches or frozen frames, or a card that disconnects during a copy, especially if the same card does it more than once. One of those on its own could be a one-off. The same card doing it twice is the moment to stop recording on it and get the footage off, before a bad day turns into a lost one.

A card doesn't usually fail all at once; it fails by degrees, a slow write here, a glitchy clip there. The checks below need nothing but your Mac and the card. MediaFlowSwift comes in once the card still mounts, to get a checked copy off it while that's still possible.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## The warning signs

Watch for any of these, especially if the same card does it more than once:

- The camera itself complains: a write error, a record error, or recording that stops on its own partway through a clip.
- Recording slows down: a camera that drops frames or can't keep up with a high bitrate it handled fine before, on the same settings.
- A clip plays back wrong: green or pink blocks, frozen frames, or a clip that stops short of where the camera said it ended.
- The card disconnects mid-copy: it needs to be unplugged and reseated, or macOS says a disk "was not ejected properly" for a card that was never manually ejected.
- Files that should be there aren't: a folder that's missing clips the camera's own counter says should exist.

One glitchy clip from a long day of shooting isn't a verdict. The same card showing two of these signs, or one of them twice, is.

## The moment you see a sign, stop recording on it

Switch to a different card for anything left to shoot. Then, at the next break, copy everything off the questionable card before you do anything else to it: before you record on it again, before you run First Aid, and before you format it.

You can do this by dragging the card's folders to a drive in Finder. If a card is already struggling, though, a plain copy can finish without telling you that a file came across damaged. That's the part worth checking before you trust the copy.

## Why a checked copy catches a failing card earlier than playback does

A corrupted file doesn't always look corrupted. Some play back fine for a few seconds and glitch later; others look fine scrubbing through but fail to open in an editor. Watching every clip back isn't a reliable way to catch a bad copy, and it doesn't scale past a handful of files.

MediaFlowSwift checks each file instead of trusting that the copy worked. In the manual's words:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two. A copy that doesn't match is made once more; if it fails again, the import stops and names the file. Importing never deletes anything from the card.

That last point is what matters for a card you suspect is failing. If a file won't copy cleanly off it, you find out which file, right then, while the original is still on the card and still readable. The import stopping on a named file is a more useful signal than a clip that happened to play back fine.

When you're ready to clear the card, Clear Card deletes only clips whose organized copy it has read back in full and found to match. Anything it can't prove stays on the card, so a card with a copy problem doesn't get cleared on the strength of a copy that was never actually checked.

What MediaFlowSwift can't do: it doesn't test a card's health the way a manufacturer's diagnostic tool might, and it can't predict whether a card that reads fine today will fail tomorrow. It can only tell you, file by file, whether the copy it just made matches what's on the card.

## Rule out the reader and cable before you blame the card

Readers, adapters, and cables can fail too, and a failing reader can look exactly like a failing card: slow copies, disconnects, files that won't read. Before you retire a card, put a card you trust into the same reader and port.

- If the good card also struggles, the reader, cable, or port is the problem.
- If the good card copies cleanly and only the questionable one still gives trouble, the card is the one to set aside.

[SD Card Not Showing Up on Your Mac?](/guides/sd-card-not-showing-up-on-mac/) walks through this same reader-versus-card check in more detail, for a card that won't mount at all.

## When to retire a card for good

Retire a card once it's shown a warning sign on more than one shoot, even if it reads fine in between. Cards don't heal between uses. A card that disconnected once last month and is doing it again this month is telling you the same thing twice.

There's no fixed number of uses or a fixed age where a card should be retired on schedule. Watch the card's own behavior, not the calendar.

## When to stop and ask a recovery service

Stop trying anything else and talk to a data-recovery service when:

- The card won't mount on two different readers
- It mounts but Get Info shows space used, with files you can't see or open
- It's cracked, bent, or got wet

Until then, don't format it, don't run First Aid on it, and don't put it back in a camera to record. Each of those writes to the card, and the more that's written, the less a recovery service can get back.

## What are the warning signs that a memory card is failing?

The camera reports a write or record error, or slows down mid-record. A clip plays with glitches, green blocks, or frozen frames. The card disconnects or needs to be reseated during a copy. macOS says a disk wasn't ejected properly, more than once, with the same card. Any one of these on its own could be a one-off. The same card doing it twice is a warning worth acting on.

## Should I keep using a card that's shown a warning sign?

Not for recording. Copy everything off it first, on the next break you get, then decide. A card that has shown one of these signs can still read back fine that day and fail the next, so the safest plan is to treat the warning as the card's last useful day, not a maybe.

## Can formatting or running First Aid fix a failing card?

Neither is a fix, and both write to the card. Formatting starts a new, empty card. First Aid in Disk Utility tries to repair the card by writing to it, which can make an unreadable file worse, not better. If the card still has footage you don't have anywhere else, copy it off first. Only format or run First Aid on a card once the footage is safely somewhere else, or you've decided you don't need it.

## How do I tell a failing card from a bad reader or cable?

Swap one thing at a time. Put a card you know is good into the same reader and port. If the good card also disconnects or won't read, the reader, cable, or port is the problem, not your card. If the good card works fine and only the questionable one keeps acting up, the card is the one to stop using.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, and how each copy is checked
- [Import Not Detecting Files](/manual/troubleshooting/#import-not-detecting-files) — what to check when the Import sheet shows no card or no files
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [SD Card Not Showing Up on Your Mac?](/guides/sd-card-not-showing-up-on-mac/) — tell a reader problem from a card problem, and copy footage off the moment it mounts.
- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — how to know a copy is good before the card is cleared.
- [How to Recover Deleted Video Footage from an SD Card on Mac](/guides/recover-deleted-video-footage-from-sd-card-mac/) — what to do once footage is already gone, not just at risk.

[All guides](/guides/) — the full list.

## Get a checked copy off a card you're not sure about

MediaFlowSwift copies a card and checks every file against it, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

---
layout: guide
title: "Is Time Machine Enough to Back Up Your Video Footage on a Mac?"
description: "On its own, no. What Time Machine actually covers by default, why it thins out old backups instead of keeping them, and where it fits next to a real footage backup."
published: "2026-12-28"
permalink: /guides/time-machine-backup-video-footage-mac/
faq:
  - q: "Does Time Machine back up an external footage drive automatically?"
    a: "Usually not. macOS normally puts external drives on Time Machine's exclude list, and they stay there until you take them off in System Settings › General › Time Machine › Options. Check that list on your own Mac before you count on it."
  - q: "Will Time Machine delete old backups of my footage?"
    a: "Yes, once the backup disk runs low on space. Time Machine keeps hourly backups for a day, daily backups for a month, then thins to weekly backups and deletes the oldest one when the disk is full. Footage that's still on your drive stays in the newest backup. Footage you've deleted from the drive goes for good once the last backup holding it is cleared out."
  - q: "Is it fine to use Time Machine as one of my backup copies?"
    a: "For your Mac itself, yes: your system, apps, and the MediaFlowSwift database file are exactly what Time Machine is for. For camera originals you want to keep for years, treat it as a bonus, not one of your real copies, since anything you've cleared off your working drive only lasts until the old backups are deleted to make room."
  - q: "What should I use instead for footage I don't want to lose?"
    a: "A second drive you checked at the time of copying, kept separate from your working drive, plus a copy somewhere off-site. MediaFlowSwift checks each copy by reading it back and comparing it to the original, so you know at the moment of copying whether it's safe, rather than finding out years later when you go looking for a clip."
---
# Is Time Machine Enough to Back Up Your Video Footage on a Mac?

On its own, no. Time Machine is built to get your Mac back to where it was yesterday if something goes wrong, not to hold onto footage you want to keep for years.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Your footage drive might not even be in it

Plugging in a drive and turning on Time Machine doesn't mean everything connected to your Mac gets backed up. macOS normally puts external drives on the exclude list, so a drive full of camera footage sits right next to the drives Time Machine is quietly skipping, unless you go into System Settings › General › Time Machine › Options and take it off that list yourself.

It's an easy thing to assume is covered and never check. If your footage lives on an external drive, open Options and look. If the drive is on the exclude list, Time Machine is skipping it.

## Even turned on, it isn't built to keep forever

Say you do add your footage drive to Time Machine. It still isn't an archive. Time Machine keeps hourly backups for the past day, daily backups for the past month, then thins down to weekly backups after that. Once the backup disk runs low on room, it deletes the oldest backup to make space for the next one. For your system and documents that's fine: you want yesterday's version, not one from three years ago.

Footage that's still on your drive stays in the newest backup, so it's covered for now. The trouble starts when you clear an old shoot off the drive to free up space. From then on, the only copies are in the older backups, and those are the ones Time Machine deletes first when the disk gets tight. If you were counting on it as your archive, that's how a shoot disappears.

## What it's genuinely good for in a footage workflow

Time Machine is worth having on for your Mac itself: the system, your apps, and files like the MediaFlowSwift database that tracks your projects and archive drives (Settings › Storage shows where that file lives). If your Mac's drive dies, that's what gets you back up and running fast.

Camera originals you can't reshoot are a different problem, and they need a copy you made and checked on purpose, not a side effect of a backup built for something else.

## Where a checked copy does the part Time Machine skips

MediaFlowSwift doesn't back up your whole Mac. It checks footage the moment it's copied, before a card ever gets erased. From the manual:

> As each file copies, MediaFlowSwift computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive and compares the two. A copy that doesn't match is made once more; if it fails again, the import stops and names the file. Nothing is ever deleted from the card during an import.

That's the difference: you find out at the time of copying whether a file is safe, not years later when you go looking for it.

## Fitting Time Machine into a real plan

Keep Time Machine running for your Mac. For the footage itself, follow [the 3-2-1 rule](/guides/321-backup-rule-for-video-footage/): a checked second copy on a separate drive, plus a third copy kept off-site. [Only One Copy](/guides/is-my-footage-backed-up-only-one-drive-mac/) shows you any project that's still down to one copy, so you're not relying on Time Machine's rolling window to notice for you.

## Does Time Machine back up an external footage drive automatically?

Usually not. macOS normally puts external drives on Time Machine's exclude list, and they stay there until you take them off in System Settings › General › Time Machine › Options. Check that list on your own Mac before you count on it.

## Will Time Machine delete old backups of my footage?

Yes, once the backup disk runs low on space. Time Machine keeps hourly backups for a day, daily backups for a month, then thins to weekly backups and deletes the oldest one when the disk is full. Footage that's still on your drive stays in the newest backup. Footage you've deleted from the drive goes for good once the last backup holding it is cleared out.

## Is it fine to use Time Machine as one of my backup copies?

For your Mac itself, yes: your system, apps, and the MediaFlowSwift database file are exactly what Time Machine is for. For camera originals you want to keep for years, treat it as a bonus, not one of your real copies, since anything you've cleared off your working drive only lasts until the old backups are deleted to make room.

## What should I use instead for footage I don't want to lose?

A second drive you checked at the time of copying, kept separate from your working drive, plus a copy somewhere off-site. MediaFlowSwift checks each copy by reading it back and comparing it to the original, so you know at the moment of copying whether it's safe, rather than finding out years later when you go looking for a clip.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — what gets checksummed and read back at import
- [Archiving a Project to USB](/manual/project-management/#archiving-a-project-to-usb) — copying a finished project to a numbered shelf drive, checked
- [Checking Your Archive Drives (Drive Checkup)](/manual/project-management/#checking-your-archive-drives-drive-checkup) — reading a shelf drive's files again to confirm they still match
- [Storage](/manual/settings-preferences/#storage) — where the MediaFlowSwift database file lives on your Mac

## Other guides

- [The 3-2-1 Backup Rule for Video Footage](/guides/321-backup-rule-for-video-footage/) — three copies, two kinds of storage, one off-site, and the leg that's still on you.
- [Is My Footage Backed Up? How to Find Video That Lives on Only One Drive](/guides/is-my-footage-backed-up-only-one-drive-mac/) — see every project with clips in one place only.
- [How to Get an Off-Site Backup of Your Video Footage on a Mac](/guides/off-site-backup-for-video-footage-mac/) — a drive you carry or mail, or your own cloud account, for the one copy nothing local can replace.
- [Do Archive Drives Go Bad Sitting on a Shelf?](/guides/do-archive-drives-go-bad-on-a-shelf/) — why a shelf drive needs checking too, not just a backup app.
- [MediaFlowSwift vs Time Machine](/vs/time-machine/) — the two side by side, and why plenty of people run both.

[All guides](/guides/) — the full list.

## Get a checked copy, not just a hopeful one

MediaFlowSwift copies a card or a drive and checks every file against it, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

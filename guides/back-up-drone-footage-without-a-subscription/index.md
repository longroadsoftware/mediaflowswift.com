---
layout: guide
title: "How to Back Up Drone Footage Without Cloud Storage on a Mac"
description: "Two checked copies of your drone footage, made on drives you already own, with no cloud upload and no account. The one copy still on you, and why."
published: "2026-12-27"
updated: "2026-12-27"
permalink: /guides/back-up-drone-footage-without-cloud-storage/
howto_name: "How to back up drone footage without cloud storage"
howto_steps:
  - 'Choose File → Import…, pick Cards & drives under Source, and set the Camera picker to your drone.'
  - 'Turn on Also copy to and point it at a second drive, so the flight gets two checked copies from one import.'
  - 'After a day of flying, choose Workflow → Only One Copy…, then open any project it lists and use Make a Second Copy….'
  - 'Copy the footage yourself to a drive you keep somewhere else, or to your own cloud storage, for the off-site copy MediaFlowSwift doesn''t make for you.'
faq:
  - q: "Do I need cloud storage to back up drone footage?"
    a: "No. MediaFlowSwift makes and checks two copies of your drone footage on drives you already own, so nothing has to be uploaded. There's no account to create. MediaFlowSwift is a paid app after its 14-day trial, but there's no separate cloud plan to buy."
  - q: "Why do some drone apps charge for cloud backup?"
    a: "Some apps offer to upload footage to their own cloud for a fee. That's a fair trade if you're already paying for cloud storage and want the upload automatic. It isn't the only way to get two safe copies of a flight, though. MediaFlowSwift makes and checks two copies on drives you already own, with no upload."
  - q: "How does MediaFlowSwift check that my drone footage actually copied?"
    a: "As each file is copied, MediaFlowSwift computes its SHA-256 checksum from the card, writes the copy, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two. With Also copy to on, the card is read once, and each of the two copies is read back from its own drive and checked against the card's checksum."
  - q: "Can I back up drone footage with no internet connection?"
    a: "Yes. Import, the checksum check, Organize Media and Also copy to all run on your Mac itself; none of them need a connection. That matters on a flying trip where the nearest signal is a long drive away."
  - q: "Do I still need the cloud for the off-site copy?"
    a: "No. Cloud storage is one way to keep a copy somewhere other than where you fly and edit, but it isn't the only way. A drive you carry to another location, or leave at a second site, counts just as well. MediaFlowSwift doesn't make or check this copy for you either way; it's a step you do yourself."
  - q: "Can I erase the drone card once it's backed up?"
    a: "Use Clear Card, not Finder. It looks only in the card's DCIM folder and deletes only the clips whose organized copy it has read back in full and found to match. A file no project imported is kept."
---
# How to Back Up Drone Footage Without Cloud Storage on a Mac

To back up drone footage without cloud storage, import the card into MediaFlowSwift with Also copy to turned on. That writes and checks two copies on drives you already own, in one pass, with no upload and no account. The one copy still on you afterward is an off-site third copy, on a drive you keep somewhere else or in your own cloud storage.

Next: why some drone apps charge for cloud backup, how MediaFlowSwift makes two local copies instead, checking the footage actually arrived, and the one copy that's still yours to make.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Do I need cloud storage to back up drone footage?

No. MediaFlowSwift makes and checks two copies of your drone footage on drives you already own, so nothing has to be uploaded. There's no account to create. MediaFlowSwift is a paid app after its 14-day trial, but there's no separate cloud plan to buy. Outside services, such as place names for a shoot map, are each off until you turn them on, and Settings › Privacy lists them. None of them are involved in backing footage up.

## Why do some drone apps charge for cloud backup?

Some apps offer to upload footage to their own cloud for a fee. That's a fair trade if you're already paying for cloud storage and want the upload to happen automatically. It isn't the only way to get two safe copies of a flight, though. MediaFlowSwift makes and checks two copies on drives you already own, with no upload to wait on over a weak signal at the flying field.

## How does MediaFlowSwift check that my drone footage actually copied?

Copying a file isn't the same as proving it copied. MediaFlowSwift proves it with a checksum:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

With Also copy to on, the card is read once, and each of the two copies is read back from its own drive and checked against the card's checksum, not just the first one.

## How do I get two backup copies from one card?

1. Choose File → Import…, pick Cards & drives under Source, and set the Camera picker to your drone.
2. Turn on Also copy to and point it at a second drive, so the flight gets two checked copies from one import.
3. After a day of flying, choose Workflow → Only One Copy…, then open any project it lists and use Make a Second Copy….
4. Copy the footage yourself to a drive you keep somewhere else, or to your own cloud storage, for the off-site copy MediaFlowSwift doesn't make for you.

If a drive filled up or came unplugged partway through an import, Workflow → Finish Second Copy makes the missing copies afterward, so one bad connection on a windy day doesn't leave a flight with only one copy for good.

## Can I back up drone footage with no internet connection?

Yes. Import, the checksum check, Organize Media and Also copy to all run on your Mac itself; none of them need a connection. That matters on a flying trip where the nearest signal is a long drive away. [How to Organize Footage While Traveling With Slow or No Internet](/guides/organize-footage-traveling-no-internet-mac/) covers the few features that do want a connection, and what to do about them.

## Do I still need the cloud for the off-site copy?

No. Cloud storage is one way to keep a copy somewhere other than where you fly and edit, but it isn't the only way. A drive you carry to another location, or leave at a second site, counts just as well. MediaFlowSwift doesn't make or check this copy for you either way; it's a step you do yourself, the same as the third leg of 3-2-1 backup for any footage. [The 3-2-1 Backup Rule for Video Footage](/guides/321-backup-rule-for-video-footage/) covers that third copy in full, and [How to Get an Off-Site Backup of Your Video Footage on a Mac](/guides/off-site-backup-for-video-footage-mac/) covers the ways to actually get a drive there.

## Can I erase the drone card once it's backed up?

Use Clear Card, not Finder. It looks only in the card's DCIM folder and deletes only the clips whose organized copy it has read back in full and found to match. A file no project imported is kept. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet and the Camera picker
- [Where Imports Go](/manual/importing-media/#where-imports-go) — Also copy to and Finish Second Copy
- [Only One Copy](/manual/importing-media/#only-one-copy) — the list, and Make a Second Copy…
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — importing and filing a drone card, before you worry about the second copy.
- [The 3-2-1 Backup Rule for Video Footage](/guides/321-backup-rule-for-video-footage/) — three copies, two media types, one off-site, and the one leg that's still on you.
- [How to Get an Off-Site Backup of Your Video Footage on a Mac](/guides/off-site-backup-for-video-footage-mac/) — a drive you carry or mail, a second location, or your own cloud account.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — Also copy to in full, or a second copy made later.
- [Is My Footage Backed Up? How to Find Video That Lives on Only One Drive](/guides/is-my-footage-backed-up-only-one-drive-mac/) — the list that shows which projects still need a second copy.
- [How to Organize Footage While Traveling With Slow or No Internet](/guides/organize-footage-traveling-no-internet-mac/) — what works with no signal at all, and what doesn't.
- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — what Clear Card checks before it deletes anything.

[All guides](/guides/) — the full list.

## Back up your drone footage without cloud storage

MediaFlowSwift makes two checked copies on drives you already own, with no upload and no account. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

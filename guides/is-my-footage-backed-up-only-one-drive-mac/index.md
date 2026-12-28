---
layout: guide
title: "Is My Footage Backed Up? How to Find Video That Lives on Only One Drive"
description: "Find out which of your video projects sit on a single drive, where that one copy is, and make a checked second copy on another drive before a drive fails."
published: "2026-12-19"
updated: "2026-12-26"
permalink: /guides/is-my-footage-backed-up-only-one-drive-mac/
howto_name: "How to make a second checked copy of a project with only one copy on a Mac"
howto_steps:
  - 'Choose Workflow → Only One Copy…'
  - 'Click Make a Second Copy… on the project''s row'
  - 'Choose a folder on a different drive from the one the footage is on'
faq:
  - q: "How do I know if my video footage is backed up?"
    a: "In MediaFlowSwift 1.13 or later, choose Workflow → Only One Copy…. It lists every project with clips that MediaFlowSwift knows of in one place only, the most footage first, with how many clips, how much footage, and where that one copy is. Clips still only on their memory card, and clips whose file can't be found, aren't on the list, so a project missing from it isn't proof that everything is backed up."
  - q: "What counts as a second copy?"
    a: "A copy that was read back and matched: one made by Also copy to during an import, by Finish Second Copy, or by Make a Second Copy…. A copy Catalog Archive Drive found on a drive other than the one on record for the clip counts too. If no drive is on record, it has to find the clip on two different drives. A copy that was never checked, another folder on the same drive, and a project folder you kept after archiving don't count."
  - q: "How do I fix a project that has only one copy?"
    a: "Open the project, choose Workflow → Only One Copy…, and click Make a Second Copy… on its row. Pick a folder on a different drive. Each clip is copied, read back and checked against its first copy, and once every clip has its copy a Proof Copy receipt is written in the new folder."
  - q: "Does Only One Copy change or move my files?"
    a: "No. The list only reads what MediaFlowSwift already knows. Nothing is copied, moved or changed unless you choose Make a Second Copy…, and even then the first copies are only read."
  - q: "Does MediaFlowSwift back up to the cloud?"
    a: "No. The second copy goes to a folder or drive you choose, such as a USB drive, a second SSD or a network share."
---
# Is My Footage Backed Up? How to Find Video That Lives on Only One Drive

To see which of your footage is on just one drive, choose Workflow → Only One Copy… in MediaFlowSwift 1.13 or later. It lists every project with clips that exist in one place only, the most footage first, and says where that one copy sits. To fix one, open the project and click Make a Second Copy… on its row. Every clip gets a checked copy on another drive.

Next: why footage so often looks backed up when it isn't, what the list counts, and how to make the second copy.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Why does footage look backed up when it isn't?

Mike, who makes MediaFlowSwift, used to keep his footage on numbered USB sticks and track them in a notepad. A notepad can tell you which stick a clip is on. It can't tell you whether that stick is the only place the clip lives.

That's the usual story. You copy a card to a drive, then later copy some of it somewhere else, and a year on you can't say which projects made it to the second drive and which didn't. A folder copied to another folder on the same drive feels like a backup too. It isn't: if that drive fails, both copies go with it.

So the useful question isn't "do I have backups?" It's "which projects would I lose if this one drive died?"

## How do I find projects on only one drive?

Choose Workflow → Only One Copy…. The list shows every project with footage MediaFlowSwift knows of in one place only, with the most footage first. For each one you see:

- how many clips have only one copy
- how much footage that is
- where the one copy is: an archive drive, the project's destination, where the import put it, or where a clip was found if it stays where it was (Referenced)

A copy at the destination that's the wrong size, and a clip with no place on record, are each called out in their own words. Clips that aren't in any project are listed together.

The list only reads what MediaFlowSwift already knows. Click Refresh after an import or an archive to count again.

A few things aren't on the list: clips whose file can't be found, clips still only on their memory card, and Brand Kit files. So import your cards first, and don't read a project's absence from the list as proof that all of it is backed up.

## What counts as a second copy?

This is stricter than you might expect, on purpose. A second copy MediaFlowSwift made counts only when it was read back and matched. That can happen during an import, with Also copy to turned on. If the second drive was unplugged that day, Finish Second Copy makes the missing copies later. Or you can use the Make a Second Copy… button on the Only One Copy list, which is covered below.

A copy that Catalog Archive Drive found on a drive other than the one MediaFlowSwift has on record for the clip counts as well. It goes by checksum when both copies have one, and otherwise by name, size and date. MediaFlowSwift only keeps a drive on record for clips on an archive drive. A clip with no drive on record, such as one at the project's destination, stays on the list until the catalog has found it on two different drives. MediaFlowSwift tells drives apart by the drive itself, not by its name, so a backup drive renamed to match one that failed isn't taken for it.

These don't count, because nothing proves they still hold every file: a second copy that was never checked, another folder on the same drive, and a project folder you kept after archiving.

## How do I make a second copy of a project?

Open the project first. The button only appears on the row of the project that's open. Then:

1. Choose Workflow → Only One Copy…
2. Click Make a Second Copy… on the project's row
3. Choose a folder on a different drive from the one the footage is on

MediaFlowSwift makes a new folder there with the project's name and copies each listed clip into it from the clip's own file. Each copy is read back from the new drive and checked against that first copy before it counts. When every clip in the new folder has its copy, a Proof Copy receipt is written there, so the folder can be checked again later.

The summary at the end tells you what happened, including any clip it left out and why. A clip is left out when it's on the same drive as the folder you chose (one failed drive would take both copies), when MediaFlowSwift can't tell which drive it's on, when its file is missing or only a placeholder for a file in the cloud, when the file is a different size from the one on record, or when it can't be read.

If you cancel, or the drive drops out partway, that's fine. The clips not copied yet are marked as missing their second copy, and Workflow → Finish Second Copy makes them later. Your first copies are only ever read. Nothing is moved or deleted.

Archived projects and clips that aren't in any project don't get the button. To give another project its second copy, open that project and come back to the list.

## How do I stop it happening again?

The easiest second copy is the one made while the card is still in the reader. Tick Also copy to on the Import sheet and pick a second drive, and every import writes and checks both copies at once. [Two Checked Copies of a Card](/guides/two-checked-copies-of-a-card-on-a-mac/) shows how.

For drives you've already got on a shelf, [Label and Catalog Archive Drives](/guides/label-and-catalog-archive-drives-for-video/) shows how to catalog them, so MediaFlowSwift knows what's on each one and the Only One Copy list can count those copies.

## Read more

- [Only One Copy](/manual/importing-media/#only-one-copy): the list, what counts as a second copy, and Make a Second Copy…
- [Where Imports Go](/manual/importing-media/#where-imports-go): Also copy to and Finish Second Copy

## Other guides

- [The 3-2-1 Backup Rule for Video Footage](/guides/321-backup-rule-for-video-footage/): where this list fits in the bigger backup picture.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/): two checked copies in one import, or a second one later.
- [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/): know what's on every drive on the shelf.
- [How to Empty Your Memory Cards and Archive the Year's Footage on a Mac](/guides/empty-memory-cards-and-archive-the-year-mac/): the year-end routine, card by card.
- [How to Back Up Drone Footage Without Cloud Storage on a Mac](/guides/back-up-drone-footage-without-cloud-storage/): making the second copy as the card comes off a flight, instead of catching it later on this list.

[All guides](/guides/): the full list.

## Find the footage with nowhere else to go

The Only One Copy list and checked second copies are built into MediaFlowSwift 1.13. The full app runs free for 14 days, no card required (or numbered USB sticks), and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

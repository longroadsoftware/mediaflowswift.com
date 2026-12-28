---
layout: guide
title: "Do Archive Drives Go Bad Sitting on a Shelf? How to Check Yours"
description: "A drive on a shelf can lose files and never tell you. How to check an archive drive once a year on a Mac, and what to do if a file comes back damaged."
published: "2026-12-21"
updated: "2026-12-26"
permalink: /guides/do-archive-drives-go-bad-on-a-shelf/
howto_name: "How to check an archive drive on a Mac with Drive Checkup"
howto_steps:
  - 'Connect the drive and choose File → Manage Archive Volumes…. The Last checked column shows when each drive was last checked. A drive that is due says Due.'
  - 'Select the drive and click Check This Drive…. If MediaFlowSwift can''t recognize the drive by its marker, for example a drive you cataloged without one, it asks you to choose the drive.'
  - 'Let it confirm it''s the right drive. MediaFlowSwift checks the drive by its marker, its own ID and its size, or, for a drive cataloged without a marker, by its ID or a few of its files. A different drive with the same name is not checked.'
  - 'Wait while it reads. A big drive takes about as long to read as it would to copy. You can click Stop, or even pull the drive, and the next Check This Drive picks up where it stopped.'
  - 'Read the result. It says whether every file is still perfect, or lists the files that are damaged, missing or couldn''t be read, with where else each one is kept.'
faq:
  - q: "Can a drive really lose files just sitting on a shelf?"
    a: "Yes. A drive in a drawer can lose files and nothing tells you until you go to open one. That's why the Library of Congress, in its advice on keeping personal digital video, suggests checking your saved video files at least once a year to make sure they still read."
  - q: "What does Drive Checkup actually check?"
    a: "It reads every file MediaFlowSwift has on record for an archive drive and compares each one with the checksum recorded for it, a fingerprint of its contents. That covers the clips of projects archived or cataloged on the drive, copies Catalog Archive Drive found there of clips kept elsewhere, and the files listed in any Proof Copy receipts on the drive."
  - q: "Does Drive Checkup change anything on the drive?"
    a: "No. It only reads. Nothing on the drive is moved, renamed, changed or deleted, whatever it finds."
  - q: "How often should I check an archive drive?"
    a: "Once a year is the starting point. MediaFlowSwift marks a drive as due 12 months after it was last checked, or after it was registered if it was never checked, and shows Checkup Due in the toolbar. You can change the number of months in Settings › Storage › Archive Drives."
  - q: "What should I do if a file comes back damaged?"
    a: "Copy the files that are still good onto a new drive soon, because a drive that has started losing files can lose more. Then restore each damaged or missing file from the other copy the result lists beside it. Keep the old drive until the new one has been checked."
  - q: "When should I replace an archive drive?"
    a: "Drives fail more often as they get older. Once a drive was registered in MediaFlowSwift five years ago or more, the app suggests replacing it. It counts from the day the drive was registered, so a drive you owned before that is older than it says."
---
# Do Archive Drives Go Bad Sitting on a Shelf? How to Check Yours

They can. A drive that sits in a drawer for a few years can lose files, and it doesn't tell you. You find out the day you plug it in for one old clip and that clip won't open. The fix is boring and it works: plug each archive drive in about once a year and read every file on it again, while you still have another copy of anything that went wrong.

Drive Checkup in MediaFlowSwift 1.13 does that read for you. It checks every file it has on record against the fingerprint taken when the file was archived, then tells you in plain words what changed. It only reads the drive and never changes anything on it.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Can a drive really lose files just sitting there?

Yes. A file can look fine in Finder, with the right name and the right size, and still be damaged inside. Finder has no way to tell you, because it doesn't know what the file looked like when you saved it. (A drive also doesn't send you a note when it starts to go. That's most of the problem.)

The Library of Congress gives the same advice for personal video. Its [Keeping Personal Digital Video](https://digitalpreservation.gov/personalarchiving/video.html) page suggests checking your saved video files at least once a year to make sure they still read.

Opening a few clips at random isn't really a check. It only tells you about the clips you opened, and a damaged file can still play for a while before it stutters or goes black. A real check reads every file and compares it with a checksum, a fingerprint of the file's contents recorded when the copy was made. If the fingerprint still matches, the file is the same as the day it was archived.

## How do I check an archive drive on a Mac?

In MediaFlowSwift, the check lives in the same window as your list of archive drives:

1. Connect the drive and choose File → Manage Archive Volumes…. The Last checked column shows when each drive was last checked. A drive that is due says Due.
2. Select the drive and click Check This Drive…. If MediaFlowSwift can't recognize the drive by its marker, for example a drive you cataloged without one, it asks you to choose the drive.
3. Let it confirm it's the right drive. MediaFlowSwift checks the drive by its marker, its own ID and its size, or, for a drive cataloged without a marker, by its ID or a few of its files. A different drive with the same name is not checked.
4. Wait while it reads. A big drive takes about as long to read as it would to copy. You can click Stop, or even pull the drive, and the next Check This Drive picks up where it stopped.
5. Read the result. It says whether every file is still perfect, or lists the files that are damaged, missing or couldn't be read, with where else each one is kept.

The files it reads are the clips of projects you archived or cataloged on that drive, the copies [Catalog Archive Drive](/guides/bring-existing-archive-drives-into-mediaflow/) found there of clips kept somewhere else, and the files listed in any Proof Copy receipts on the drive.

## What the result means

Each file ends up in one of four states:

- Perfect: it's there, it's the size on record, and its checksum matches.
- Damaged: its size or its checksum is different from what was recorded.
- Missing: it isn't where it should be on the drive.
- Couldn't be read: the drive didn't give back all of it.

If you cataloged a drive with Take checksums now turned off, there's no fingerprint on record yet. The first checkup reads each file, keeps the checksum it got, and says so. Every checkup after that compares against it. That first one can't tell you whether a file was already damaged before it, so check a drive like that soon after you catalog it.

## What to do if a file comes back damaged

Don't panic, and don't throw the drive out yet. Beside each problem file, the result lists where else MediaFlowSwift knows a copy is kept: another archive drive, the project's destination, a second copy from an import with Also copy to, or the original folder if you archived with Keep Original. During the checkup it doesn't open those other copies, so look at the one you plan to use before you rely on it.

Then, in this order:

- Copy the files that are still good onto a new drive soon. A drive that has started losing files can lose more. Copy the drive's folders over in Finder, then choose File › Catalog Archive Drive… to catalog the new drive.
- Restore each damaged or missing file from the other copy listed beside it, into the same folder on the new drive.
- A file with no other copy MediaFlowSwift knows of might still have one somewhere it doesn't know about. Keep the old drive until the new one has been checked.
- A missing file may only have been moved or renamed. If you did that, put it back where it was and check the drive again.
- A file that couldn't be read may read on another try. Connect the drive straight to the Mac, not through a hub, and check it again.

This is also why one copy on one drive is never quite enough for footage you can't shoot again. A yearly check finds the problem. The second copy is what lets you fix it. [How to keep two checked copies](/guides/two-checked-copies-of-a-card-on-a-mac/) covers getting one.

## How often, and when to replace a drive

Once a year is the starting point. A drive becomes due 12 months after it was last checked, or after it was registered if it has never been checked. When any drive is due, Checkup Due shows in the toolbar. Click it to see which drives, and Not Now hides it for a week. You can change the number of months in Settings › Storage › Archive Drives.

Drives also fail more often as they age. When a drive was registered in MediaFlowSwift five years ago or more, Manage Archive Volumes and the checkup result suggest replacing it: copy its folders to a new drive, catalog the new drive, and check it. The age counts from the day the drive was registered in MediaFlowSwift, so a drive you've owned longer is older than it says. That five years is a setting too, in the same place.

If you use a shared database, every Mac on it sees when each drive was last checked. The two settings belong to each Mac.

One small habit makes every later checkup more useful: check a drive right after you catalog it. From then on a checkup can say for sure whether anything on it has changed.

## Read more

- [Managing Archive Volumes](/manual/project-management/#managing-archive-volumes) — the list of drives Drive Checkup works from: numbers, labels and what's on each one.
- [Bringing Your Existing Archive Drives into MediaFlow](/manual/project-management/#bringing-your-existing-archive-drives-into-mediaflow) — how a drive you filled by hand gets a record to check against.

## Other guides

- [The 3-2-1 Backup Rule for Video Footage](/guides/321-backup-rule-for-video-footage/) — where a checked archive copy fits in the bigger backup picture.
- [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/) — every archive drive gets a number and a record of what's on it, which is what a checkup reads against.
- [Bring Existing Archive Drives into MediaFlowSwift on a Mac](/guides/bring-existing-archive-drives-into-mediaflow/) — catalog drives you filled by hand, so they can be checked too.
- [How to Empty Your Memory Cards and Archive the Year's Footage on a Mac](/guides/empty-memory-cards-and-archive-the-year-mac/) — getting the year onto numbered drives in the first place.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — the second copy that lets you restore a file a checkup finds damaged.
- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — how a checksum proves a copy, from the card onward.
- [Is It Safe to Delete Raw Video Footage on a Mac?](/guides/safe-to-delete-raw-footage-mac/) — the organized copy stays until it's archived; a checkup is what proves that archive copy still holds every file.

[All guides](/guides/) — the full list.

## Check your own drives

Drive Checkup is part of MediaFlowSwift 1.13. [Download it](/download.html) and run the full app for 14 days, no card required, on macOS 13 or later on an Apple silicon or Intel Mac.

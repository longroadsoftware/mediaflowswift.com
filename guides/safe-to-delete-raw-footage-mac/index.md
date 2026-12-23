---
layout: guide
title: "Is It Safe to Delete Raw Video Footage on a Mac?"
description: "Free Up Space only removes a copy once another checked copy proves it's safe. What that covers, what it doesn't, and when it's safe to delete the last copy."
published: "2026-12-21"
updated: "2026-12-21"
permalink: /guides/safe-to-delete-raw-footage-mac/
faq:
  - q: "What's actually safe to delete once footage is organized?"
    a: "The extra copies, not the organized copy itself. Once a clip has an organized copy MediaFlowSwift can check against, Free Up Space can remove the imported copy still sitting in your Imports folder, and the original still on the card or in the source folder. If the clip was imported with Also copy to on, the card original also waits until that second copy has been read back and matches the card's checksum. The organized copy, the one at your project's destination, stays. That's the copy everything else is checked against, so it's the one copy Free Up Space never touches."
  - q: "Does Free Up Space delete footage for good right away?"
    a: "No. It moves files into a Cleanup folder first, and only deletes them later, when you choose to and confirm a second time. Files sitting in Cleanup can still be brought back with Restore from Cleanup. Once you confirm the delete step, though, they're gone. They aren't moved to the Trash."
  - q: "When can I delete the organized copy, not just the extra copies?"
    a: "Only after it's archived. Archive to USB copies the finished project to a numbered drive and checks every file. Once that's done, the Archive Complete screen offers Delete Original…, which removes the original project folder after checking again that every archived file is still on the drive at the same size. It's only offered when every clip was inside the project folder when it was archived, and it stays off until the database has recorded the archive. Until a project is archived, don't count on any other copy existing."
  - q: "What if I only have one archive drive?"
    a: "MediaFlowSwift will still let you delete the original, but a single drive can still fail on a shelf. For footage you can't reshoot, archive to a second drive as well before you delete the original. The user guide's Archiving a Project to USB section warns about exactly this."
  - q: "How long should I keep raw footage before deleting it?"
    a: "Until it's on at least one checked copy you're not about to delete. For the card original and the import copy, that's as soon as the organized copy exists and Free Up Space's checks pass. For the organized copy itself, that's not until it's archived. For anything you can't reshoot, it's not until it's on a second archive drive too."
---
# Is It Safe to Delete Raw Video Footage on a Mac?

It depends which copy you mean. The card original and the loose import copy are safe to delete as soon as Free Up Space can check them against an organized copy and confirm they match its checksum. If you imported with Also copy to on, the card original also waits for that second copy to pass the same read-back. The organized copy itself, the one at your project's destination, is a different question: it's safe to delete only once it's been copied to an archive drive and checked there too.

People usually ask this with a full drive in front of them, wanting to know what they can clear out right now without losing anything. Here's what MediaFlowSwift checks before it calls any of that safe, at each stage.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-safe-to-delete-raw-footage-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## The short answer

There isn't one pile of "raw footage." By the time you're asking what's safe to delete, a clip can exist in up to three places: the card or source folder it came from, an import copy on your Mac, and an organized copy at your project's destination. Free Up Space clears the first two, once the third proves they're no longer needed. Nothing clears the third until it's archived somewhere else first.

## What Free Up Space actually deletes

Workflow → Free Up Space… scans the open project and lists three groups, each with a file count, a total size, and the exact files it would touch:

> "Local import copies that have an organized copy" — the imported copies of clips that have been organized, in whichever import folder they landed. Checked by default. Moved to Cleanup.
>
> "Files still on the card or source folder" — the originals on the card or in the import folder. Unchecked by default. Moved to Cleanup on this Mac.
>
> "Staged in Cleanup" — files an earlier run already moved into Cleanup. This is the only group that deletes anything.

Notice what's missing from that list: the organized copy. Free Up Space only ever clears the copies that exist *because* an organized copy already does. It never offers to remove the organized copy itself.

One exception worth knowing: a card the camera laid out itself, such as a Sony XAVC (PRIVATE/M4ROOT), XDCAM, Canon XF, Panasonic P2 or AVCHD card, never shows up in the second group. Taking single files off a card like that leaves the camera's own list of its clips wrong, so MediaFlowSwift leaves it alone and tells you how many files were left out. Format that card in the camera instead, once Clear Card says it's safe. The same card-layout guidance applies to clearing a card as it does here; see [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) for the checks that run at that step specifically.

## What's checked before anything is removed

Two checks, at two different moments:

> To be listed, a file needs an organized copy at the destination that is exactly the same size.
>
> Before a listed file is moved, MediaFlow reads it in full and compares its SHA-256 with the organized copy's. They must match each other, and match the checksum recorded when the clip was organized, if there is one.

The copy being removed is always read in full, even if you choose Use the Earlier Check. That option only skips reading the organized copy again, as long as it's still in the same place, the same size and the same date as when it was checked at organize time. Something always gets compared before a file moves. A file that doesn't match, or can't be reached, stays exactly where it was, and the summary says why.

## Staged first, deleted only when you say so

Free Up Space works in two stages, not one. First it moves files into a Cleanup folder on this Mac. Deleting them is a separate step, and only happens when you choose it.

The first two groups above only ever move files into a Cleanup folder. Moving a copy into Cleanup on the same disk doesn't free any space by itself. The space comes back once you delete the staged files, which is the third group, in the same run or a later one. If you change your mind, Workflow → Restore from Cleanup puts staged files back where they came from.

Deleting the staged group is the one irreversible step:

> Deleting the staged group removes the files permanently. They are not moved to the Trash.

Confirming it asks you to tick a box first, and restates the file count, the total size, and a warning if the drive has no Trash to fall back on anyway.

## When you can delete the organized copy itself

The organized copy is the one copy none of the above touches, because it's what everything else gets checked against. Deleting it is a separate, later decision, tied to archiving rather than to Free Up Space:

> "Keep Original" closes the Archive Complete screen and leaves both copies in place. "Delete Original…" removes the original project folder, wherever it is stored. Before it offers, and again at the moment of deleting, MediaFlow checks the folder against what this archive copied.

So the organized copy becomes safe to delete only once Archive to USB has copied the whole project folder to a numbered drive and verified every file there by checksum. Right before deleting, MediaFlowSwift looks at the drive again: every file the archive copied must still be there, the same size. The files aren't read again then; the full checksum check is the one made as each file was archived. If a file was added to or changed in the project folder, a file is missing from the drive or has changed size, or the drive isn't connected, the original folder is kept and MediaFlowSwift says why.

Delete Original… isn't offered at all if any clip of the project was outside its project folder when it was archived, for example organized to a destination outside it, because the drive doesn't hold the whole project. Those clips stay where they are either way. It's also turned off when the database update was queued instead of saved, so keep the original until the database has recorded the archive.

> **Warning:** Deleting the original leaves the USB drive as the only copy of the project. Every file on it was compared with its original by checksum, but a single drive can still fail on the shelf; for footage you cannot replace, archive to a second drive as well before you delete.

That's the real answer to "how long should I keep raw footage before deleting it": until it's on a copy you're not about to delete next. [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/) covers how those archive drives get numbered and tracked, so you always know which shelf drive to pull back down if you ever need to restore one.

## Read more

- [Freeing Up Space](/manual/organizing-media/#freeing-up-space) — the full Free Up Space workflow, including the earlier-check option and what each group covers.
- [How MediaFlow Verifies Copies](/manual/organizing-media/#how-mediaflow-verifies-copies) — what each checksum check proves, and when it runs.
- [Archiving a Project to USB](/manual/project-management/#archiving-a-project-to-usb) — the full archiving workflow, including Delete Original and what it checks beforehand.
- [How MediaFlowSwift Proves Every Copy](/proof/) — every check in one place: at import, at organize, and before anything is deleted.

## Other guides

- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — the same checksum-before-delete approach, for the card rather than your Mac's storage.
- [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/) — how archive drives are numbered and tracked once a project is archived to one.
- [How to Back Up RV Trip Footage Without Losing Your Mac's Storage](/guides/back-up-rv-footage-without-losing-mac-storage/) — clearing space on the road, with the same two-checked-copies rule.
- [How to Empty Your Memory Cards and Archive the Year's Footage on a Mac](/guides/empty-memory-cards-and-archive-the-year-mac/) — a year-end routine that puts this same question to practical use, card by card.

[All guides](/guides/) — the full list.

## Clear space with the same checks built in

Free Up Space and Archive to USB are both part of MediaFlowSwift, the app this guide describes. [Download it](/download.html?src=guide-safe-to-delete-raw-footage-mac&med=guide) to try the complete app for 14 days. No card up front, on an Apple silicon or Intel Mac running macOS 13 or later.

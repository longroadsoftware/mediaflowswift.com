---
layout: guide
title: "How to Avoid Importing the Same Footage Twice on a Mac"
description: "MediaFlowSwift marks a card file Duplicate when it matches a clip already in the project by name and size, then skips it automatically."
published: "2026-11-27"
updated: "2026-12-20"
permalink: /guides/avoid-importing-duplicate-footage-twice-mac/
faq:
  - q: "What makes MediaFlowSwift mark a file as a duplicate?"
    a: "A clip already in the project with the same name as the card file and exactly the same size. A clip imported without a recorded size is compared by name alone. Duplicates are skipped automatically, and nothing on the card is touched."
  - q: "What if the same clip belongs in two projects?"
    a: "It's marked with the other project's name, such as In Beach Day, but it isn't skipped, because a clip can belong to two projects on purpose. Leave it ticked to bring it in here too, or untick it to skip it."
  - q: "Does importing from an iPhone check for duplicates the same way?"
    a: "Mostly, with one more thing checked. An iPhone item already in the project is matched by name, size and the date the phone reports for it, which makes an accidental false match less likely than with a card."
  - q: "How do I know if a card is fully imported?"
    a: "Import the card again. A duplicate count close to the card's full file count means the first import already got everything. To confirm one clip has a verified copy rather than just a recognized file, check the Where column instead."
---
# How to Avoid Importing the Same Footage Twice on a Mac

If you import a card twice, by mistake or on purpose, MediaFlowSwift marks the files already in the project Duplicate and leaves them out. You don't have to spot the repeats yourself or compare folders by hand. The match is made on the file's name and size, not when you imported it, so it works whether the second import is minutes later or from the same card weeks on.

This only applies to files you bring in with File → Import…. It doesn't scan a drive for files you copied in some other way, and it can't tell two different clips apart if a camera happened to give them the same name and the same size.

This comes up most on a trip or a shoot with more than one import session: a multi-stop [RV trip](/guides/organize-rv-trip-footage-on-mac/) where you import along the way, a [DJI drone card](/guides/organize-drone-footage-on-mac/) you bring back in after another flight, or a [wedding or event](/guides/organize-wedding-event-footage-on-mac/) where a second shooter's card gets handed over more than once.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-avoid-importing-duplicate-footage-twice-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What makes MediaFlowSwift mark a file as a duplicate?

A clip already in the project with the same name as the card file and exactly the same size is what gets a card file marked Duplicate. Here's the exact rule, from the manual:

> Files that are already in the project are marked Duplicate in the list. A file counts as already in the project when a clip there has the same name as the card file and exactly the same size, so a different clip that only shares its name, such as C0001.MP4 from a second card, is not marked. Two different clips that have the same name and exactly the same size, from two cards, are still marked Duplicate. A clip imported without a recorded size is still compared by name alone. A line at the bottom of the sheet says how many duplicates were detected, and they are skipped when you import.

So name and size both have to match. A camera that restarts its numbering on each card can hand you two different clips both called C0001.MP4. If they happen to be the same size too, MediaFlowSwift treats the second one as the same file and skips it. That's rare, but it's why the check isn't foolproof: it's a name-and-size match, not a byte-for-byte one.

Duplicates are skipped automatically. You don't untick anything, and nothing on the card is touched: Importing never deletes or changes files on the card. The Import sheet tells you the count, so you can see at a glance that your re-import of a card only brought in what was new.

## What if the same clip belongs in two projects?

It's marked with the other project's name rather than skipped, because MediaFlowSwift leaves the choice to you — a clip can belong to two projects on purpose. Here's the exact rule, from the manual:

> A file already imported into another project is marked with that project's name, such as In Beach Day, or In Beach Day + 2 more when several projects have it; point at it to see them all. It is not skipped, because a clip can belong to two projects on purpose: untick it if you don't want it in this project too. A card, drive or folder file counts when a clip in the other project has its name and exactly its size, and an iPhone item when one has its name, size and the date the phone reports. With a shared database, every project in the database is looked at; without one, the projects in this Mac's projects list.

A clip belonging to two projects on purpose covers things like b-roll you shot once and want in both a short cut and the full documentary. MediaFlowSwift tells you it's already elsewhere, but leaves the choice to you: leave it ticked to bring it into this project too, or untick it to skip it here. Either way, nothing about the other project changes.

With a shared database, this check looks at every project in the database, not just projects on the Mac you're importing on. That can be a database file, which works with any plan and is used by one Mac at a time, or a database server on Studio Pro, which several Macs use at once. Without a shared database, it only knows about the projects already in this Mac's own projects list.

## Does importing from an iPhone check for duplicates the same way?

Mostly, with one more thing checked. From the manual's iPhone import steps:

> An item already in the project is marked Duplicate and is skipped, matched by name, size and the date the phone reports for it; an item imported before this matching was added, or a card, drive or folder clip that happens to share its name, is still compared by name alone.

An iPhone match adds the date the phone reports for the item, on top of name and size, which makes an accidental false match less likely than with a card. MediaFlowSwift talks to the phone through Apple's Image Capture, which is also why a locked iPhone has to be unlocked and trusted before an import can see what's on it.

## How do I know if a card is fully imported?

Import the card again. The duplicate count at the bottom of the Import sheet is the quickest check: a number close to the card's full file count tells you the first import already got everything. If you want to confirm a specific clip made it into the project with a verified copy, not just that MediaFlowSwift recognized the file, that's a separate question answered by the Where column. See [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) for what each badge there means.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the full import walkthrough, including the Duplicates section quoted above
- [Importing from iPhone or Camera](/manual/importing-media/#importing-from-iphone-or-camera) — how the phone's reported date factors into the match
- [Where Imports Go](/manual/importing-media/#where-imports-go) — where a duplicate check looks, and how Also copy to interacts with it

## Other guides

- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second copy as you import, or archived to a second drive later.
- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — what gets checked before Clear Card will touch a card.
- [How to Organize DJI Drone Footage on a Mac](/guides/organize-drone-footage-on-mac/) — re-importing the same drone card after another flight without copying the first one twice.
- [How to Organize RV Trip Footage on a Mac](/guides/organize-rv-trip-footage-on-mac/) — importing along a multi-week road trip without doubling up on a card you already brought in.
- [How to Organize Wedding and Event Videography Footage on a Mac](/guides/organize-wedding-event-footage-on-mac/) — a second shooter's card imported without duplicating clips already in the project.

[All guides](/guides/) — the full list.

## Check your own cards for duplicates

Duplicate detection on import ships in MediaFlowSwift, the app this guide is about. [Download it](/download.html?src=guide-avoid-importing-duplicate-footage-twice-mac&med=guide); the full app runs 14 days with no card asked for, on an Apple silicon or Intel Mac with macOS 13 or later. [See plans and pricing](/#plans).

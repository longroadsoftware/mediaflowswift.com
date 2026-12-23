---
layout: guide
title: "How to Empty Memory Cards and Archive the Year on a Mac"
description: "A year-end routine for a Mac: import what's still on your cards, keep two checked copies, clear each card safely, then archive the year to a numbered drive."
published: "2026-12-13"
updated: "2026-12-20"
permalink: /guides/empty-memory-cards-and-archive-the-year-mac/
howto_name: "How to empty memory cards and archive the year on a Mac"
howto_steps:
  - 'Find out what each card still holds. Put a card in and choose File → Clear Card…. You get a list of every clip in the card''s DCIM folder, each in one of five states. "Not imported" means no project knows about that file. "Imported only" means it''s in a project but not organized yet. Nothing is deleted at this point; it''s just a list. If you use the shared database, the card is matched against every project. Without it, only the open project is searched, so open the project the card belongs to first, or its clips will read "Not imported" and stay put.'
  - 'Import what''s left, with a second copy. Choose File → Import…, pick the card, and turn on Also copy to with a second folder or drive, such as a USB drive or a network share. The card is read once, each clip is written to both places, and each copy is read back from its own drive and compared with the SHA-256 checksum taken from the card. Importing never deletes anything from the card. Keep an eye on the line at the bottom of the sheet. Import takes common video, photo and audio formats, and it counts what it passed over, for example "15 files left out: 12 .CR3, 3 .INSV". Those files aren''t copied, so copy or convert them yourself before the card is cleared.'
  - 'Organize. Choose Workflow → Organize Media…. Each clip is copied into a Category and Camera folder at the project''s destination and checked against the checksum from the card. When it''s done, each clip reads "At destination" with a green check. If the clips came from a card, the Clear Card review opens as soon as you click Done.'
  - 'Clear the card. Only clips marked "Verified at destination" can be deleted. Every other row is locked, with the reason next to it, and there''s no select-all or override. When you click Delete and tick the confirmation, Clear Card first reads each organized copy back in full, and the second copy too, and deletes a card file only when they match. If the drive with the second copy isn''t connected, the clip stays on the card and the sheet tells you why. A list of what was removed is written to the card''s MISC folder, and emptied folders such as 100GOPRO are left on the card on purpose, so a cleared card still looks a little lived-in. Some cameras keep their own index of the card, Sony XAVC and Canon XF among them. On a card like that, Clear Card deletes nothing and tells you instead when it''s "Safe to format this card in the camera". Format it from the camera''s menu.'
  - 'Free up space on your Mac, if you need it. Imports that landed on your Mac are still there after Organize. Workflow → Free Up Space… lists the exact files first and checks each one against its organized copy before moving it to a Cleanup folder. Nothing is deleted until you tick the Staged in Cleanup group and confirm.'
  - 'Archive each finished project to a numbered drive. Plug in a drive and choose Workflow → Archive to USB…. A new drive gets set up once, with the next number (USB #0001, USB #0002 and so on) and a label if you want one, like "Interviews 2026". Archive copies the whole project folder, reads every file back and compares it by checksum, and records which drive it went to. Only the project folder is copied. If some clips were organized to a destination outside it, the sheet says how many and how much before you start, so you can bring them in first. Archive to USB needs a database to keep that record; on a Mac with none, it offers to make a database file in one click.'
  - 'Decide about the original. The Archive Complete screen offers Keep Original or Delete Original…. Deleting leaves the archive drive as the only copy of the project. Every file on it was checked, but a single drive can still fail on a shelf, so for footage you can't shoot again, archive to a second drive as well before you delete anything.'
  - 'Label the shelf. In the project browser the row now reads, for example, "Archived → USB #0007". Write the same number on the drive itself, and next year you''ll know which one to plug in.'
faq:
  - q: "What happens to clips in formats MediaFlowSwift can't import, like .CR3 or .INSV?"
    a: "Import leaves them on the card and tells you how many, for example \"15 files left out: 12 .CR3, 3 .INSV\". Nothing happens to them until you copy or convert them yourself. Clear Card won't touch them either, since it only deletes clips it has verified at the destination."
  - q: "Does Clear Card ever format the card for me?"
    a: "No. Some cameras, including Sony XAVC and Canon XF, keep their own index of the card, and Clear Card doesn't delete files one by one on those. It checks the whole card instead and tells you when it's safe to format in the camera's own menu. You do that step yourself, from the camera."
  - q: "What if the drive holding my second copy isn't connected when I try to clear a card?"
    a: "The clip stays on the card. Clear Card reads back both the organized copy and the second copy before it deletes anything, and if it can't reach the second copy, it says so next to that clip instead of deleting it anyway."
  - q: "Do I need to clear every card before I archive the project?"
    a: "No, they're separate steps. Archive to USB copies the finished project folder, whatever is on the cards by then. Clearing cards is about freeing them to reuse. Do them in whichever order suits you, as long as each clip reads \"Verified at destination\" before its card is cleared. Just clear the cards before you choose Delete Original after archiving. Clear Card checks each clip against the organized copy in the project folder, so once that folder is gone the clips read \"Organized, unverifiable\" and stay on the card."
  - q: "Is one archive drive enough for footage I can't reshoot?"
    a: "MediaFlowSwift checks every file on the archive drive against the project, but a single drive can still fail sitting on a shelf. For anything you can't shoot again, archive to a second drive too before you delete the original."
---
# How to Empty Memory Cards and Archive the Year on a Mac

To close out the year, go card by card: find what isn't imported yet, import it with a second copy, organize it, and let Clear Card delete only the clips it can prove are safe. Then archive each finished project to a numbered drive and put that drive on the shelf. In MediaFlowSwift every step reads the copy back and checks it before the next step relies on it, so no card gets erased while it still holds the only copy of something.

Here's the order, with what MediaFlowSwift does at each step and where it stops.

1. **Find out what each card still holds.** Put a card in and choose File → Clear Card…. You get a list of every clip in the card's DCIM folder, each in one of five states. "Not imported" means no project knows about that file. "Imported only" means it's in a project but not organized yet. Nothing is deleted at this point; it's just a list. If you use the shared database, the card is matched against every project. Without it, only the open project is searched, so open the project the card belongs to first, or its clips will read "Not imported" and stay put.

2. **Import what's left, with a second copy.** Choose File → Import…, pick the card, and turn on Also copy to with a second folder or drive, such as a USB drive or a network share. The card is read once, each clip is written to both places, and each copy is read back from its own drive and compared with the SHA-256 checksum taken from the card. Importing never deletes anything from the card. Keep an eye on the line at the bottom of the sheet. Import takes common video, photo and audio formats, and it counts what it passed over, for example "15 files left out: 12 .CR3, 3 .INSV". Those files aren't copied, so copy or convert them yourself before the card is cleared.

3. **Organize.** Choose Workflow → Organize Media…. Each clip is copied into a Category and Camera folder at the project's destination and checked against the checksum from the card. When it's done, each clip reads "At destination" with a green check. If the clips came from a card, the Clear Card review opens as soon as you click Done.

4. **Clear the card.** Only clips marked "Verified at destination" can be deleted. Every other row is locked, with the reason next to it, and there's no select-all or override. When you click Delete and tick the confirmation, Clear Card first reads each organized copy back in full, and the second copy too, and deletes a card file only when they match. If the drive with the second copy isn't connected, the clip stays on the card and the sheet tells you why. A list of what was removed is written to the card's MISC folder, and emptied folders such as 100GOPRO are left on the card on purpose, so a cleared card still looks a little lived-in. Some cameras keep their own index of the card, Sony XAVC and Canon XF among them. On a card like that, Clear Card deletes nothing and tells you instead when it's "Safe to format this card in the camera". Format it from the camera's menu.

5. **Free up space on your Mac, if you need it.** Imports that landed on your Mac are still there after Organize. Workflow → Free Up Space… lists the exact files first and checks each one against its organized copy before moving it to a Cleanup folder. Nothing is deleted until you tick the Staged in Cleanup group and confirm.

6. **Archive each finished project to a numbered drive.** Plug in a drive and choose Workflow → Archive to USB…. A new drive gets set up once, with the next number (USB #0001, USB #0002 and so on) and a label if you want one, like "Interviews 2026". Archive copies the whole project folder, reads every file back and compares it by checksum, and records which drive it went to. Only the project folder is copied. If some clips were organized to a destination outside it, the sheet says how many and how much before you start, so you can bring them in first. Archive to USB needs a database to keep that record; on a Mac with none, it offers to make a database file in one click.

7. **Decide about the original.** The Archive Complete screen offers Keep Original or Delete Original…. Deleting leaves the archive drive as the only copy of the project. Every file on it was checked, but a single drive can still fail on a shelf, so for footage you can't shoot again, archive to a second drive as well before you delete anything.

8. **Label the shelf.** In the project browser the row now reads, for example, "Archived → USB #0007". Write the same number on the drive itself, and next year you'll know which one to plug in.

A memory card has no Trash. Files cleared from a card are gone at once, which is why Clear Card checks again at the moment of deleting, and why it's worth letting it do the deciding.

For the details behind each step, the manual has them:

- [Clear Card](/manual/organizing-media/#clear-card): the five states and what "verified" proves
- [Also Copy To](/manual/importing-media/#also-copy-to): two checked copies in one import
- [What Is Left Out](/manual/importing-media/#what-is-left-out): the file types Import passes over
- [Freeing Up Space](/manual/organizing-media/#freeing-up-space): what is checked before a file is moved
- [Archiving a Project to USB](/manual/project-management/#archiving-a-project-to-usb): numbered drives, and when the original can go

And four guides that go deeper on parts of this: [Two Checked Copies of a Card](/guides/two-checked-copies-of-a-card-on-a-mac/), [Is It Safe to Erase Your Card?](/guides/verify-footage-copied-before-erasing-card/), [Label and Catalog Archive Drives](/guides/label-and-catalog-archive-drives-for-video/) and [Bring Existing Archive Drives into MediaFlowSwift on a Mac](/guides/bring-existing-archive-drives-into-mediaflow/), for drives you filled before you had MediaFlowSwift. If a card won't show up at all, start with [SD Card Not Showing Up on Mac? Here's the Fix](/guides/sd-card-not-showing-up-on-mac/). The rest are on the [guides page](/guides/).

If you'd like to run your own cards through this before the year is out, you can try the full app for 14 days, with no card asked for.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-empty-memory-cards-and-archive-the-year-mac&med=guide">Download the 14-day trial <span aria-hidden="true">&rarr;</span></a>
</div>

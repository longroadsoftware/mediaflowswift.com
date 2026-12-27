---
layout: guide
title: "The 3-2-1 Backup Rule for Video Footage: What It Means on a Mac"
description: "What 3-2-1 backup means for video footage, how MediaFlowSwift gets you two checked local copies, and the one leg -- getting a copy off-site -- that's still on you."
published: "2026-12-26"
updated: "2026-12-26"
permalink: /guides/321-backup-rule-for-video-footage/
howto_name: "How to set up 3-2-1 backup for video footage on a Mac"
howto_steps:
  - 'Turn on Also copy to during import and point it at a second drive, so every card makes two checked copies from the start.'
  - 'After an import, choose Workflow → Only One Copy… to see any project that still has only one checked copy, and click Make a Second Copy… on its row to fix it.'
  - 'Take one of your two drives to a second location yourself, or copy the footage there to your own cloud or off-site storage. This last leg is on you; MediaFlowSwift doesn''t do it.'
faq:
  - q: "Does a cloud backup count as my off-site copy?"
    a: "Yes, as long as it's a copy you trust and it actually sits somewhere other than where your first two copies are. MediaFlowSwift doesn't send anything to the cloud itself; it only makes and checks the two local copies. The third, off-site copy, cloud or otherwise, is up to you."
  - q: "Does the camera card count as one of my three copies?"
    a: "Only while it's still on the card. Clear Card checks that a clip has a copy it can prove, by checksum, right before it deletes anything, so the card is a real copy up to that point, not just a hope. Once the card is cleared or reused, that copy is gone, so have your other two copies made before you clear it."
  - q: "What if my second drive fails before I make the off-site copy?"
    a: "Then you're down to one copy until you make a new second copy, and that's exactly the gap 3-2-1 is meant to catch early. Workflow → Only One Copy… lists every project missing a checked second copy, so you see the gap instead of finding out the day you need the footage."
  - q: "Does MediaFlowSwift back up to the cloud for me?"
    a: "No. It makes and checks copies on drives you choose. Getting a copy off-site, by cloud or any other way, is a step you do yourself."
---
# The 3-2-1 Backup Rule for Video Footage: What It Means on a Mac

3-2-1 means three copies of your footage, on two different kinds of storage, with one of those copies kept somewhere other than where you shoot and edit. A copy only counts once something has actually checked it against the original. A folder you copied once and never looked at again doesn't count, even if it's been sitting there for years.

Next: why "it's on two drives" isn't the same thing, what each of the three copies is for video, and the one leg MediaFlowSwift doesn't do for you.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Why isn't "I have it on two drives" enough?

Mike, who makes MediaFlowSwift, used to keep his footage on numbered USB sticks and track them in a notepad. A notepad can tell you which stick a clip is on. It can't tell you whether losing that one stick would lose the clip for good.

Two drives have the same problem if they're not really separate. A folder copied to another folder on the same drive isn't a second copy; the drive is the thing that can fail. Two drives sitting in the same bag are closer to one copy than two, if the bag is what gets left on a train or taken in a break-in. 3-2-1 is just a way of asking, plainly, what has to go wrong for you to lose this footage, and making sure the answer is "more than one thing."

## The three copies

For a day's shoot, the three copies are usually:

1. **The camera card**, until it's cleared.
2. **The import destination** -- the drive you imported to.
3. **An archive or second copy** -- a copy on another drive, made on purpose.

MediaFlowSwift's part in this is making copies two and three, and checking them. Turn on Also copy to during import and it writes and checks both copies from the card in one pass. If you add the second drive later, Workflow → Finish Second Copy catches it up, or Make a Second Copy… does it for a whole project at once. [Catalog Archive Drive](/manual/project-management/#bringing-your-existing-archive-drives-into-mediaflow) can also credit a drive you filled by hand as one of the three, once it finds the same clip there by checksum.

## The two media types

"Two media types" just means don't let both copies depend on the same kind of failure. An SD card and an external drive are already two types. Two external drives of different ages and brands is close enough; the same two-pack of drives bought together, used the same way, is the weaker version of this. MediaFlowSwift doesn't care what kind of drive either copy is on, only that Also copy to or Make a Second Copy… ran and was checked.

## The one off-site copy: what MediaFlowSwift doesn't do

Here's the honest part. MediaFlowSwift doesn't do the "1 off-site" leg. There's no cloud upload and no remote sync in the app. What it proves is two checked copies on two local drives.

Getting one of those drives, or a copy of the footage, somewhere else is on you: carry a drive to a second location, mail one, or use your own cloud or off-site service for that last copy. MediaFlowSwift doesn't send anything there and doesn't check what arrives. If that matters for a shoot, plan for it the way you'd plan a drive or a card -- before the day, not after.

## How do I set up 3-2-1 with MediaFlowSwift?

1. Turn on Also copy to during import and point it at a second drive, so every card makes two checked copies from the start.
2. After an import, choose Workflow → Only One Copy… to see any project that still has only one checked copy, and click Make a Second Copy… on its row to fix it.
3. Take one of your two drives to a second location yourself, or copy the footage there to your own cloud or off-site storage. This last leg is on you; MediaFlowSwift doesn't do it.

## How do I check I actually have 3-2-1, not just three folders?

Choose Workflow → Only One Copy… It lists every project with footage that MediaFlowSwift knows of in one place only, so you can see the gap instead of guessing. [Is My Footage Backed Up?](/guides/is-my-footage-backed-up-only-one-drive-mac/) covers that list and Make a Second Copy… in full. Once that list is empty, you have your two local copies; the off-site leg is still a decision you make yourself.

For drives that sit on a shelf once they're full, a yearly check matters too -- a drive can lose files silently, and 3-2-1 doesn't help if nobody ever reads the second or third copy back. [Do Archive Drives Go Bad on a Shelf?](/guides/do-archive-drives-go-bad-on-a-shelf/) covers that check.

## Read more

- [Where Imports Go](/manual/importing-media/#where-imports-go): Also copy to and Finish Second Copy
- [Only One Copy](/manual/importing-media/#only-one-copy): the list, what counts as a second copy, and Make a Second Copy…
- [Bringing Your Existing Archive Drives into MediaFlow](/manual/project-management/#bringing-your-existing-archive-drives-into-mediaflow): crediting a drive you filled by hand

## Other guides

- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/): two checked copies in one import, or a second one later.
- [Is My Footage Backed Up? How to Find Video That Lives on Only One Drive](/guides/is-my-footage-backed-up-only-one-drive-mac/): the list that shows which projects still need a second copy.
- [Do Archive Drives Go Bad Sitting on a Shelf? How to Check Yours](/guides/do-archive-drives-go-bad-on-a-shelf/): why a second or third copy still needs a yearly read-back.

[All guides](/guides/): the full list.

## Get your first two copies right

The checked second copy that 3-2-1 needs is built into MediaFlowSwift 1.13. The full app runs free for 14 days, no card required (or numbered USB sticks), and it needs an Apple silicon or Intel Mac on macOS 13 or later. The third copy, off-site, is still yours to make.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

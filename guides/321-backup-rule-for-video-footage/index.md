---
layout: guide
title: "The 3-2-1 Backup Rule for Video Footage: What It Means on a Mac"
description: "What 3-2-1 backup means for video footage, how MediaFlowSwift gets you two checked local copies, and the off-site copy that's still on you."
published: "2026-12-26"
updated: "2026-12-27"
permalink: /guides/321-backup-rule-for-video-footage/
howto_name: "How to set up 3-2-1 backup for video footage on a Mac"
howto_steps:
  - 'Turn on Also copy to during import and point it at a second drive, so every card makes two checked copies from the start.'
  - 'After an import, choose Workflow → Only One Copy… to see any project that still has only one checked copy. Open that project and click Make a Second Copy… on its row to fix it.'
  - 'Make a third copy yourself, on another drive you keep somewhere else or in your own cloud storage. This last leg is on you; MediaFlowSwift doesn''t do it.'
faq:
  - q: "Does a cloud backup count as my off-site copy?"
    a: "Yes, as long as it's a copy you trust and it actually sits somewhere other than where your first two copies are. MediaFlowSwift doesn't back your footage up to the cloud; it makes and checks the two local copies. (If you import into a folder that iCloud or Dropbox syncs, that service does its own uploading.) The third, off-site copy, cloud or otherwise, is up to you."
  - q: "Does the camera card count as one of my three copies?"
    a: "Only while it's still on the card. Clear Card checks that a clip has a copy it can prove, by checksum, right before it deletes anything, so the card is a real copy up to that point, not just a hope. Once the card is cleared or reused, that copy is gone, so have your other two copies made before you clear it."
  - q: "What if my second drive fails before I make the off-site copy?"
    a: "Then you're down to one copy until you make a new second copy, and MediaFlowSwift may not know it. Workflow → Only One Copy… works from the app's own records. It doesn't go back and look at the second drive, so a copy that was checked when it was made still counts after the drive dies. For your registered archive drives, Drive Checkup reads every file it has on record again and tells you which ones are damaged or missing. For any other drive, plug it in now and then and check that your files still open."
  - q: "Does MediaFlowSwift back up to the cloud for me?"
    a: "No. It makes and checks copies on drives you choose. Getting a copy off-site, by cloud or any other way, is a step you do yourself."
---
# The 3-2-1 Backup Rule for Video Footage: What It Means on a Mac

3-2-1 means three copies of your footage, on two different kinds of storage, with one of those copies kept somewhere other than where you shoot and edit. A copy only counts once something has actually checked it against the original.

Next: why "it's on two drives" isn't the same thing, what each of the three copies is for video, and the one leg MediaFlowSwift doesn't do for you.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Why isn't "I have it on two drives" enough?

Mike, who makes MediaFlowSwift, used to keep his footage on numbered USB sticks and track them in a notepad. A notepad can tell you which stick a clip is on. It can't tell you whether losing that one stick would lose the clip for good. A folder you copied once and never looked at again isn't a real copy either, even if it's been sitting there for years, because nothing has checked it.

Two drives have the same problem if they're not really separate. A folder copied to another folder on the same drive isn't a second copy; the drive is the thing that can fail. Two drives sitting in the same bag are closer to one copy than two, if the bag is what gets left on a train or taken in a break-in. 3-2-1 is just a way of asking, plainly, what has to go wrong for you to lose this footage, and making sure the answer is "more than one thing."

## The three copies

For a day's shoot, the three copies are usually:

1. The camera card, until it's cleared.
2. The import destination, which is the drive you imported to.
3. A second copy on another drive, made on purpose.

Once you clear the card you're down to two, so the off-site copy becomes your third.

MediaFlowSwift's part is making the import copy and the second copy, and checking them. Turn on Also copy to during import and it writes and checks both copies from the card in one pass. (Importing from an iPhone only makes one copy, so that footage still needs its second one.) If the second drive filled up or came unplugged during that import, Workflow → Finish Second Copy makes the missing copies later. For footage you imported without Also copy to, Make a Second Copy… does a whole project at once. [Catalog Archive Drive](/manual/project-management/#bringing-your-existing-archive-drives-into-mediaflow) can also count a drive you filled by hand as a second copy. If MediaFlowSwift already has the clip on record on an archive drive, finding the same clip on one other drive is enough. If it doesn't, and that includes any clip still at the import destination, it has to find the clip on two different drives, because a copy found on one drive may be the clip's own file. It matches by checksum when both copies have one, and otherwise by name, size and date.

## The two media types

"Two media types" just means don't let both copies depend on the same kind of failure. An SD card and an external drive are already two types. Two external drives of different ages and brands is close enough; the same two-pack of drives bought together, used the same way, is the weaker version of this. MediaFlowSwift doesn't care what kind of drive either copy is on, only that the second copy was made and checked.

## The one off-site copy: what MediaFlowSwift doesn't do

MediaFlowSwift doesn't do the "1 off-site" leg. It has no cloud backup, and it doesn't sync your footage to another place. What it gives you is two copies, each checked when it was made, on two drives you choose. Also copy to can write to a network share as well as a drive, but MediaFlowSwift has no idea whether that share is across the room or across town, so it won't tell you that you're covered off-site.

Getting a third copy somewhere else is on you: carry a drive to a second location, mail one, or use your own cloud service. MediaFlowSwift doesn't make that copy for you and doesn't check what arrives. If that matters for a shoot, plan for it before the day, the way you'd plan a drive or a card. [How to Get an Off-Site Backup of Your Video Footage on a Mac](/guides/off-site-backup-for-video-footage-mac/) walks through the choices for that third copy and how to trust a drive again once it's travelled. [How to Back Up Drone Footage Without Cloud Storage on a Mac](/guides/back-up-drone-footage-without-cloud-storage/) covers this same gap for a day of flights, and why cloud storage isn't the only way to close it.

## How do I set up 3-2-1 with MediaFlowSwift?

1. Turn on Also copy to during import and point it at a second drive, so every card makes two checked copies from the start.
2. After an import, choose Workflow → Only One Copy… to see any project that still has only one checked copy. Open that project and click Make a Second Copy… on its row to fix it.
3. Make a third copy yourself, on another drive you keep somewhere else or in your own cloud storage. This last leg is on you; MediaFlowSwift doesn't do it.

## How do I check I actually have 3-2-1, not just three folders?

Choose Workflow → Only One Copy… It lists every project with footage that MediaFlowSwift knows of in one place only, going by its own records. [Is My Footage Backed Up?](/guides/is-my-footage-backed-up-only-one-drive-mac/) covers that list and Make a Second Copy… in full. When a project's clips drop off that list, a second copy is on record for them. That doesn't tell you the second drive still works today, because the list never goes back to look at it. It also skips clips whose file can't be found and clips that are still only on their card. The off-site copy is yours to keep track of.

To find out whether an archive drive still holds its files, use Drive Checkup. It reads every file MediaFlowSwift has on record for that drive again and lists any that are damaged or missing. Once a year is a good habit, because a drive on a shelf can lose files without anyone noticing. [Do Archive Drives Go Bad on a Shelf?](/guides/do-archive-drives-go-bad-on-a-shelf/) covers that check.

## Read more

- [Where Imports Go](/manual/importing-media/#where-imports-go): Also copy to and Finish Second Copy
- [Only One Copy](/manual/importing-media/#only-one-copy): the list, what counts as a second copy, and Make a Second Copy…
- [Bringing Your Existing Archive Drives into MediaFlow](/manual/project-management/#bringing-your-existing-archive-drives-into-mediaflow): crediting a drive you filled by hand

## Other guides

- [How to Get an Off-Site Backup of Your Video Footage on a Mac](/guides/off-site-backup-for-video-footage-mac/): a drive you carry or mail, a second location, or your own cloud account.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/): two checked copies in one import, or a second one later.
- [Is My Footage Backed Up? How to Find Video That Lives on Only One Drive](/guides/is-my-footage-backed-up-only-one-drive-mac/): the list that shows which projects still need a second copy.
- [Do Archive Drives Go Bad Sitting on a Shelf? How to Check Yours](/guides/do-archive-drives-go-bad-on-a-shelf/): why a second or third copy still needs a yearly read-back.
- [How to Back Up Drone Footage Without Cloud Storage on a Mac](/guides/back-up-drone-footage-without-cloud-storage/): the same two checked copies and one off-site leg, for a day of drone flights.
- [MediaFlowSwift vs Backblaze](/vs/backblaze/): what a whole-Mac cloud backup covers for footage, and where it stops once a drive is archived and put on a shelf.
- [Backing Up a Trip's Footage Without the Mess](/blog/2026/12/trip-footage-without-the-mess/): where 3-2-1 fits once the trip's cards are copied and the day folders are in place.

[All guides](/guides/): the full list.

## Get your first two copies right

The checked second copy that 3-2-1 needs is built into MediaFlowSwift 1.13. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later. The third copy, off-site, is still yours to make.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

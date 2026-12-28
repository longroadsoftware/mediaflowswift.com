---
layout: guide
title: "How to Get an Off-Site Backup of Your Video Footage on a Mac"
description: "A third copy of your footage somewhere other than where you shoot and edit: a drive you carry or mail, a second location, or your own cloud account."
published: "2026-12-27"
updated: "2026-12-28"
permalink: /guides/off-site-backup-for-video-footage-mac/
howto_name: "How to make an off-site backup copy of your video footage"
howto_steps:
  - 'Make and check your first two copies on drives you already own, with Also copy to during import or Archive to USB afterward.'
  - 'Pick how the third copy will travel: a drive you carry to another location yourself, a drive you mail, or your own cloud storage account.'
  - 'Copy the finished project, or the Archive to USB drive itself, to that third place, and keep a note of which drive or account holds which project.'
  - 'When an off-site drive comes back, run Drive Checkup before you trust it, rather than assuming a drive that was fine last year still is.'
faq:
  - q: "What actually counts as off-site?"
    a: "A copy that a single bad event can't take along with your other two. Two drives on the same desk can both go in a break-in or a kitchen fire; a drive at a relative's house, in a safety deposit box, or in your own cloud account usually can't. The test is simple: if the place where you shoot and edit had a bad night, would this copy still be fine?"
  - q: "Do I need cloud storage for this?"
    a: "No. Cloud storage is one way to get a copy off-site, not the only one. A drive you carry to a second location, leave with someone else, or mail works just as well, and doesn't need an account or a subscription. Either works. What matters is that your first two copies are checked before either one leaves the building."
  - q: "Can MediaFlowSwift make the off-site copy for me?"
    a: "No. MediaFlowSwift has no cloud backup and doesn't sync your footage anywhere. It makes and checks the first two copies, on drives you choose, and Archive to USB can be the drive that then travels off-site. Getting it to that second location, or into your own cloud account, is a step you do yourself."
  - q: "How do I check an off-site drive is still good when it comes back?"
    a: "Run Drive Checkup. If the drive was already registered with MediaFlowSwift, select it under File → Manage Archive Volumes and click Check This Drive…, which reads every file MediaFlowSwift has on record for it again and compares it with its checksum. If the drive was filled by hand and was never registered, use File → Catalog Archive Drive first, which reads its files in without moving, renaming or changing anything on the drive. Turn on Take checksums now when you do, ideally before the drive leaves: without it, the first Drive Checkup only records checksums and can't spot damage that's already there."
  - q: "Where should an off-site drive actually go?"
    a: "Anywhere that isn't exposed to the same fire, flood or theft as your other two copies: a relative's or business partner's place, a safety deposit box, a storage unit, or an office across town from where you edit. A car doesn't count; it's exposed to most of the same risks as a building, plus a few of its own."
  - q: "Is it safe to trust a drive the moment I mail it or drop it off?"
    a: "Not immediately. A drive in transit can still be lost, and you won't know until it arrives. Keep your other two checked copies in place until you've confirmed the off-site copy actually got where it was going and opens correctly, then you can treat it as your third copy."
---
# How to Get an Off-Site Backup of Your Video Footage on a Mac

To get an off-site backup of your video footage, make and check your first two copies on drives you own, then carry or mail one of those drives, or copy the project to your own cloud account, somewhere a single fire, flood or theft at your edit location can't also reach. MediaFlowSwift makes and checks those first two copies for you; getting one of them off-site is still a step you do yourself, since the app has no cloud backup of its own.

Next: what off-site actually means, why cloud storage is one option and not the only one, and how to check a drive is still good once it's travelled and come back.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What actually counts as off-site?

A copy that a single bad event can't take along with your other two. Two drives sitting on the same desk, or even on two different shelves of the same house, can both go in a break-in or a kitchen fire. A drive kept at a relative's house, in a safety deposit box, or in your own cloud account usually can't. The test is simple: if the place where you shoot and edit had a bad night, would this copy still be fine?

This is the third leg of [3-2-1 backup](/guides/321-backup-rule-for-video-footage/): three copies, on two kinds of storage, with one of them somewhere else. MediaFlowSwift gets you to two checked copies. This guide is about the third.

## Do I need cloud storage for this?

No. Cloud storage is one way to get a copy off-site, not the only one. A drive you carry to a second location, leave with someone else, or mail works just as well, and doesn't need an account or a subscription. Either works. What matters is that your first two copies are checked before either one leaves the building.

## Can MediaFlowSwift make the off-site copy for me?

No. MediaFlowSwift has no cloud backup and doesn't sync your footage anywhere, and it asks for no account of its own. What it gives you is two checked copies on drives you choose:

> Archive to USB frees your working storage by copying a finished project to a drive you can put on a shelf. It copies the whole project folder to a removable drive, checks the copy, and records where it went in the shared database.

That archive drive, once it's checked, is a reasonable one to carry off-site yourself. Choose Keep Original when the archive finishes, though. Delete Original leaves that drive as the only copy, and you don't want to mail your only copy. Getting it there, or copying a project into your own cloud account, is a step MediaFlowSwift leaves to you. If you do use a cloud service for this, it's your own account with that provider, not anything MediaFlowSwift signs you up for; Settings › Privacy lists the handful of outside services MediaFlowSwift itself can use, each off until you turn it on, and none of them is a backup service.

## How do I get a checked copy ready to send off-site?

1. Make and check your first two copies on drives you already own, with Also copy to during import or Archive to USB afterward.
2. Pick how the third copy will travel: a drive you carry to another location yourself, a drive you mail, or your own cloud storage account.
3. Copy the finished project, or the Archive to USB drive itself, to that third place, and keep a note of which drive or account holds which project.
4. When an off-site drive comes back, run Drive Checkup before you trust it, rather than assuming a drive that was fine last year still is.

## How do I check an off-site drive is still good when it comes back?

Run Drive Checkup rather than assuming a drive that checked out last year still does. If the drive is already registered with MediaFlowSwift, open File → Manage Archive Volumes, select it, and click Check This Drive…:

> The Last checked column shows when each drive's last Drive Checkup finished, or Never, and says Due when a drive is due one. Select a drive and click Check This Drive… to read every file MediaFlow has recorded on it again and compare it with its checksum; a drive registered long ago also gets a suggestion to replace it.

If the drive was filled by hand, somewhere other than from MediaFlowSwift, and was never registered, bring it in first with File → Catalog Archive Drive:

> File → Catalog Archive Drive brings in a drive you filled by hand: its clips become archived projects on a numbered drive listed here, so Search finds them, and nothing on the drive is moved, renamed, changed or deleted.

Do that before the drive leaves if you can, with Take checksums now turned on. Without it, the first Drive Checkup only records each file's checksum, so it can't tell you about damage that was already there.

Once it's registered, Drive Checkup can read it back the same way as any other archive drive. [Do Archive Drives Go Bad Sitting on a Shelf?](/guides/do-archive-drives-go-bad-on-a-shelf/) covers why this matters even for a drive that's never been dropped or unplugged badly.

## Where should an off-site drive actually go?

Anywhere that isn't exposed to the same fire, flood or theft as your other two copies: a relative's or business partner's place, a safety deposit box, a storage unit, or an office across town from where you edit. A car doesn't count; it's exposed to most of the same risks as a building, plus a few of its own, like heat.

## Is it safe to trust a drive the moment I mail it or drop it off?

Not immediately. A drive in transit can still be lost, and you won't know until it arrives. Keep your other two checked copies in place until you've confirmed the off-site copy actually got where it was going and opens correctly. Only then does it earn the name "third copy."

## Read more

- [Archiving a Project to USB](/manual/project-management/#archiving-a-project-to-usb) — the checked copy that can become your off-site drive
- [Checking Your Archive Drives (Drive Checkup)](/manual/project-management/#checking-your-archive-drives-drive-checkup) — reading a drive's files back against their checksums
- [Cataloging a Stack of Drives](/manual/project-management/#cataloging-a-stack-of-drives) — bringing a hand-filled drive in without changing anything on it
- [Managing Archive Volumes](/manual/project-management/#managing-archive-volumes) — the list of registered drives, and when each is due a check

## Other guides

- [The 3-2-1 Backup Rule for Video Footage: What It Means on a Mac](/guides/321-backup-rule-for-video-footage/) — three copies, two media types, one off-site, in full.
- [How to Back Up Drone Footage Without Cloud Storage on a Mac](/guides/back-up-drone-footage-without-cloud-storage/) — the same off-site gap, for a day of flights.
- [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/) — keeping track of which numbered drive holds what, on-site or off.
- [Do Archive Drives Go Bad Sitting on a Shelf? How to Check Yours](/guides/do-archive-drives-go-bad-on-a-shelf/) — why an off-site drive still needs a yearly read-back.
- [Is My Footage Backed Up? How to Find Video That Lives on Only One Drive](/guides/is-my-footage-backed-up-only-one-drive-mac/) — the list that shows which projects still need a second copy, before you worry about a third.
- [MediaFlowSwift vs Backblaze](/vs/backblaze/) — Backblaze backs up a whole Mac to the cloud for an off-site copy; what it covers and misses next to a checked archive drive.

[All guides](/guides/) — the full list.

## Get your first two copies checked, then send one off

MediaFlowSwift makes and checks two copies on drives you choose, with no account and no cloud upload. The full app runs free for 14 days, no card required, on an Apple silicon or Intel Mac with macOS 13 or later. The third, off-site copy is still yours to carry.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

---
layout: guide
title: "How to Keep Two Checked Copies of a Memory Card on a Mac"
description: "Import a card to two places at once with Also copy to, or archive the project to a second drive later. Two checksum-verified copies either way."
published: "2026-10-13"
updated: "2026-12-21"
permalink: /guides/two-checked-copies-of-a-card-on-a-mac/
howto_name: "How to make a second checked copy of a card later, from an existing project"
howto_steps:
  - 'In the Finder, copy the organized folders into the project folder, keeping the folder layout they already have. Copy, don''t move. A move would take away your only other copy of those clips before anything has checked the new one.'
  - 'Choose Workflow → Repair → Change destination folder… and pick the folder you copied them into. MediaFlowSwift looks for each organized clip there, in the same folder it had under the old destination. Then it asks whether to point the project at what it finds.'
  - 'For any clip it doesn''t find, choose Workflow → Repair → Relink Missing Media…, then Workflow → Repair → Re-check files, and confirm the Where column shows nothing still missing.'
faq:
  - q: "How do I get two checked copies of a card in one import?"
    a: "Turn on Also copy to on the Import sheet and pick a second folder or drive. MediaFlowSwift reads the card once, writes each clip to both places, then reads each copy back from its own drive and compares it with the card before counting it. The second place can't be the card itself or the same folder as the first copy."
  - q: "What happens if the second copy fails partway through an import?"
    a: "The first copy carries on. Clips that didn't get a second copy are marked, the completion card lists them by name, and Clear Card keeps those files on the card until a second copy is made."
  - q: "How do I make the second checked copy later, from an existing project?"
    a: "Use Archive to USB. It copies the whole project folder to a removable drive and checks the copy. Media organized to a destination outside the project folder isn't included, so MediaFlowSwift warns you first if any clips are outside it."
  - q: "Does MediaFlowSwift still check the card after both copies are made?"
    a: "Yes. Clear Card reads each organized copy back in full, and the second copy too when there is one, and matches both against the recorded checksum before it deletes anything from the card. If the second drive isn't connected, the card file is kept."
---
# How to Keep Two Checked Copies of a Memory Card on a Mac

To keep two checked copies of a card, turn on Also copy to on MediaFlowSwift's Import sheet and pick a second folder or drive. The import then copies each clip to both places at once, and reads each copy back from its own drive to check it against the card. You can also make the second copy later, by archiving the project to another drive with Archive to USB.

Either way, MediaFlowSwift reads each copy back and compares checksums before it counts the copy. The later route, Archive to USB, copies only the project folder, so clips organized outside it need one extra step, covered below. The pattern mirrors the chain-of-custody approach in the production industry's own [ASC Media Hash List specification](https://github.com/ascmitc/mhl-specification). Production and post houses use ASC MHL to prove that nothing changed between successive copies of a shoot's media.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## How do I get two checked copies of a card in one import?

The Import sheet has a line under where imports go: Also copy to, with a Choose… button and a box to turn it on and off. Pick any second folder or drive, such as a USB drive, a NAS share or a second SSD. The project remembers it for its next imports.

The card is read once. MediaFlowSwift takes each file's SHA-256 checksum from the card as it copies it, and writes the file to both places. Each copy is then read back from its own drive, not from the Mac's memory, and compared with the card. When the import finishes, the completion card says how each place went and how long each took. When every clip has both copies, each place gets a Proof Copy receipt listing every file with its size and checksum. If some clips have no second copy, a receipt is written only where imports go, and the completion card says so.

The second place can't be the card you are importing from, or the same folder as the first place. If both places are on the same drive, the sheet warns that it is not a real second copy, because if that drive fails, both copies are lost with it. It asks before going on.

### What happens if the second copy fails partway through an import?

If the second place fails partway through, for example because the drive was pulled or is full, the first copy carries on. The clips without a second copy are marked, the completion card lists them by name, and Clear Card keeps them on the card. An import from an iPhone makes one copy; Also copy to is for cards, drives and folders.

## Copy one: import, then organize

Importing is the first checked copy. As MediaFlowSwift copies each file off the card, the app fingerprints the original and checks the result:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two. A copy that doesn't match is made once more; if it fails again, the import stops and names the file. Importing never deletes anything from the card.

SHA-256 is a cryptographic hash function standardized by NIST ([FIPS 180-4, Secure Hash Standard](https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.180-4.pdf)). If even one bit differs between the original and the copy, the two SHA-256 checksums won't match.

Organize then files the imported copy into its Category and Camera folder at your project's destination. Organize checks the copy again against the same checksum:

> As MediaFlow copies a clip it computes a checksum of the original (SHA-256, a fingerprint of the file's contents). It finishes writing the copy to the destination before it checks it... On (the default; slower, safest) — the copy is read back in full from the destination. Its size and its SHA-256 must both match the original.

So by the time a clip reads "At destination," the clip has usually been checked twice: once against the card at import, once against that same checksum at organize. There's one exception. If the card was imported straight onto the drive that holds your project's destination, Organize doesn't make a second copy at all. Organize just renames the file into place:

> A clip moved within one drive (imported onto the destination's own drive) is renamed, not copied, so nothing is read back, and it is saved as not checked in full.

A renamed clip isn't checked a second time, but nothing is unproved either:

> The chain stays proved, because the bytes never move and the import's copy was proved.

## How do I make the second checked copy later, from an existing project?

If you didn't use Also copy to, the second checked copy can come later, from archiving to a separate USB drive. Archive to USB copies the project folder, specifically:

> Archive to USB frees your working storage by copying a finished project to a drive you can put on a shelf. It copies the whole project folder to a removable drive, checks the copy, and records where it went in the shared database.

The project folder matters because your project's destination doesn't have to be inside it. The destination can be any folder, including a NAS, an external drive, or a RAID. If the destination is outside the project folder, Archive to USB won't pick those clips up:

> Only the project folder is copied; media organized to a destination outside the project folder is not included.

MediaFlowSwift warns you before archiving goes ahead, with how many clips and how much data are outside the project folder:

> 3 clips (12.4 GB) are organized outside this project's folder and will not be on the archive drive.

Clips you imported but haven't organized yet get their own wording:

> 12 clips (1.13 GB) were imported and not organized yet, so they are outside this project’s folder and will not be on the archive drive.

For those, organize them into a destination inside the project folder first, then archive.

If the clips are already organized somewhere else and you want them on the archive drive too, changing the project's destination on its own will not move them:

> Changing the destination never copies, moves or deletes a file. On its own it changes only where new organizing goes; clips you organized earlier still point at the files in the old folder unless you accept the offer described next.

To bring those clips inside the project folder instead:

1. In the Finder, copy the organized folders into the project folder, keeping the folder layout they already have. Copy, don't move. A move would take away your only other copy of those clips before anything has checked the new one.
2. Choose Workflow → Repair → Change destination folder… and pick the folder you copied them into. MediaFlowSwift looks for each organized clip there, in the same folder it had under the old destination. Then it asks whether to point the project at what it finds.
3. For any clip it doesn't find, choose Workflow → Repair → Relink Missing Media…, then Workflow → Repair → Re-check files, and confirm the Where column shows nothing still missing.

Step 2 is not a name-and-size match:

> Same folder and same size is not proof that a file is the one you organized: cameras that split long recordings into chapters produce files of exactly the same size. So a clip that has a checksum recorded from when it was organized is read in full, and followed only if its contents are identical.

Keep the original folders until the Change destination folder check has finished. Once every clip lives inside the project folder, Archive to USB copies everything. The archive copy gets the same full check as the two before it:

> Every file is read back from the drive after it is written and compared with its original by checksum, so a file damaged on the way — even one that kept its size — fails the archive rather than being recorded.

With the destination inside the project folder, your working drive holds one verified copy. The archive drive holds a second, independently verified one.

## At once, or one after another

With Also copy to, both copies are made in the same import, straight from the card. Without it, the archive route works a step at a time: card → working destination, checked; then working destination → archive drive, checked again. Each copy has to finish and pass its own check before the next one starts. Both routes end with two checked copies on two drives, and the card stays untouched until you clear it yourself.

<figure class="guide-figure"><img src="/images/guides/two-checked-copies-of-a-card-on-a-mac.svg" width="720" height="260" style="max-width:100%;height:auto" alt="Diagram of two checked copies made in sequence: the card; Import copies each clip, reads it back and compares SHA-256 checksums; copy one on the working drive, organized at the project's destination; Archive to USB copies the project folder, reads it back and compares; copy two on the archive drive. Only the project folder is archived, and the card stays untouched until Clear Card." loading="lazy"><figcaption>The archive route: card to working drive, then working drive to archive drive. Each copy passes its own check before the next starts.</figcaption></figure>

## If a copy doesn't check out

Import and Organize both retry a failed copy once before they give up, and here they part ways. At import, a copy that doesn't match is made once more, and a second failure stops the whole import and names the file:

> A copy that doesn't match is made once more; if it fails again, the import stops and names the file. Importing never deletes anything from the card.

At organize, a second failure fails that one clip and leaves everything else alone:

> If the check fails, the copy is deleted and made again once; if it fails a second time, that clip is reported as failed and its source is left alone.

On the archive side, a file that fails its read-back comparison fails the archive outright, rather than being recorded as if it were fine. You never end up with a "verified" copy on the shelf that actually differs from the original.

## Does MediaFlowSwift still check the card after both copies are made?

MediaFlowSwift never makes you erase the card the moment you've made these two copies. Clear Card is a separate, deliberate step, and Clear Card runs its own check before it will delete anything:

> Clear Card reads each organized copy back in full and matches it against the recorded checksum before it deletes the card file. It never relies on the check made at organize time.

When a clip has a second copy from Also copy to, Clear Card waits for both. It reads the organized copy and the second copy back at that moment, and deletes the card file only when both match. If the second drive isn't connected, the clip stays on the card, and Clear Card says why.

So in practice you often have three copies for a while: card, working drive, and the second place or archive drive. The card copy lasts until you choose to clear the card yourself.

## Does this checksum chain cover an iPhone import too?

Importing from an iPhone or camera over USB works a little differently, because Image Capture hands each file over itself rather than letting MediaFlowSwift read the original straight off the device:

> Image Capture reads the phone itself, so the checksum starts from what it handed over. What came across is checked against the phone too, as far as the phone allows: an item that arrives empty is never imported.

So a phone import is checked against the phone, not skipped — but the check is not identical to a card's. A phone that converts photos and videos as it sends them, as recent iPhones do with HEIF and HEVC, can't be matched byte-for-byte, so MediaFlowSwift checks what it can: from such a phone, a photo isn't allowed to arrive smaller than the size the phone gives, and a video, whose converted size can't be known beforehand, isn't allowed to arrive empty. Any other phone or camera that sends files unchanged is matched at the exact size, and by fingerprint where the phone gives one. If any of these checks fails, the import stops and names the item.

Once Image Capture has handed a file over, MediaFlowSwift copies it to your import location with the same SHA-256 read-back it uses for a card, and keeps the checksum with the clip for Organize to check against.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the import checksum step in full, and Also copy to
- [Importing from iPhone or Camera](/manual/importing-media/#importing-from-iphone-or-camera) — what the phone check covers and where it differs from a card
- [How MediaFlow Verifies Copies](/manual/organizing-media/#how-mediaflow-verifies-copies) — what Organize, Clear Card and Free Up Space each check, and when
- [Archiving a Project to USB](/manual/project-management/#archiving-a-project-to-usb) — a second checked copy made later, on a separate drive
- [Clear Card](/manual/organizing-media/#clear-card) — what has to be true before the card itself is cleared
- [Change destination folder](/manual/organizing-media/#change-destination-folder) — pointing a project at organized media you have copied somewhere else
- [MediaFlowSwift vs Carbon Copy Cloner](/vs/carbon-copy-cloner/) — CCC's checksum option is one you turn on yourself; see how it compares to checking every card import by default
- [MediaFlowSwift vs Ingesto](/vs/ingesto/) — Ingesto's own copy modes next to Also copy to's two checked copies in one import
- [How MediaFlowSwift Proves Every Copy](/proof/) — the full chain from a card's SHA-256 to a second checked copy and the receipt it leaves

## Other guides

- [How to Copy Video from an SD Card to a Mac (and Check It All Came Across)](/guides/copy-video-from-sd-card-to-mac/) — getting the first copy right, with Finder or a checked import.
- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — what the checksum check proves before you format.
- [How to Tell If a Memory Card Is Failing on a Mac](/guides/is-your-memory-card-failing/) — the warning signs that come before a card gives out, and when to stop using one.
- [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/) — numbered drives, and a record of what went where.
- [How to Back Up RV Trip Footage Without Losing Your Mac's Storage](/guides/back-up-rv-footage-without-losing-mac-storage/) — two checked copies on the road, then space cleared on your Mac.
- [How to Organize Footage While Traveling With Slow or No Internet](/guides/organize-footage-traveling-no-internet-mac/) — what works with no signal, and the few things that wait for one.
- [The 3-2-1 Backup Rule for Video Footage: What It Means on a Mac](/guides/321-backup-rule-for-video-footage/) — where this second copy fits next to the off-site third one.
- [How to Back Up Drone Footage Without Cloud Storage on a Mac](/guides/back-up-drone-footage-without-cloud-storage/) — the same Also copy to, run from a card full of drone flights instead of any other shoot.
- [Is Time Machine Enough to Back Up Your Video Footage on a Mac?](/guides/time-machine-backup-video-footage-mac/) — why it's a bonus on top of these two checked copies, not one of them.

[All guides](/guides/) — the full list.

## Get your own second copy made

Import with Also copy to makes both copies in one go; Organize and Archive to USB are the other route. Try the full app for 14 days with no card asked for, on an Apple silicon or Intel Mac with macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

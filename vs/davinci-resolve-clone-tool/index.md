---
layout: guide
title: "DaVinci Resolve Clone Tool vs MediaFlowSwift: Backing Up Camera Cards on a Mac"
description: "Is DaVinci Resolve's Clone tool enough to back up camera cards? How it compares to MediaFlowSwift: what each checks, does better, and when Resolve alone is enough."
published: "2026-12-05"
updated: "2026-12-22"
permalink: /vs/davinci-resolve-clone-tool/
---
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","@id":"https://mediaflowswift.com/vs/davinci-resolve-clone-tool/#faq","mainEntity":[{"@type":"Question","name":"What does each one actually verify?","acceptedAnswer":{"@type":"Answer","text":"MediaFlowSwift computes a SHA-256 checksum of every file it imports from a card, drive or folder. It then reads the whole copy back from the drive and compares the two. Right before Clear Card deletes anything from the card, it checks again from scratch. Blackmagic's manual says the Clone Tool copies a card, drive or folder to one or more destinations and writes a checksum report to the root of each destination. You choose the check from six options: MD5 is the default, and xxHash64, SHA-256 and SHA-512 are among the others. Both catch a copy that landed wrong."}},{"@type":"Question","name":"What does Resolve's Clone tool do better?","acceptedAnswer":{"@type":"Answer","text":"It comes with DaVinci Resolve, which has a free version and runs on Mac, Windows and Linux. It copies to as many destinations as you add, writes a checksum report on each one, and lets you trade speed against safety with its choice of checks. If you edit in Resolve, the footage is already where you will cut it, and Resolve's Media page adds bins, smart bins, keywords and over 200 metadata fields."}},{"@type":"Question","name":"What does MediaFlowSwift do after the copy?","acceptedAnswer":{"@type":"Answer","text":"The Clone Tool copies the card's folders as they are; sorting happens later in Resolve's bins. MediaFlowSwift turns each card into a project. It clears the card only after every clip is proved copied, gives each clip a category and files it into Category and Camera folders, and offers frame-accurate review with star ratings, tags and selects. It archives to numbered drives and records which project went to which drive, so you can find old footage later. Studio Pro also drafts YouTube titles, descriptions, chapters and tags from the finished video."}},{"@type":"Question","name":"What are the limits on each side?","acceptedAnswer":{"@type":"Answer","text":"MediaFlowSwift copies a card to two places in one import, not three or more. Since 1.14, an import from a card, drive or folder leaves a Proof Copy receipt and an ASC MHL list, both with every file's checksum, whether it goes to one place or two. It is not a video editor; you still cut in Resolve or another editor. It needs an Apple silicon or Intel Mac running macOS 13 or later. The Clone Tool section of Blackmagic's manual covers copying and checking only: it does not clear the card, sort clips into folders on disk, or keep a record of archive drives."}},{"@type":"Question","name":"When is Resolve alone enough?","acceptedAnswer":{"@type":"Answer","text":"If you already edit in Resolve, want checked copies on two or more drives, and are happy to organize footage inside Resolve's bins, the Clone tool is enough. Pick MediaFlowSwift if you shoot and edit your own footage on a Mac and want each card proved copied, cleared safely, sorted into folders, reviewed and archived as one project. Try MediaFlowSwift free for 14 days, with no card, and see which one fits how you work."}}]}
</script>

# DaVinci Resolve Clone Tool vs MediaFlowSwift: Backing Up Camera Cards on a Mac

<p class="vs-answer">Both make a checked copy of a camera card. DaVinci Resolve's Clone tool lives on Resolve's Media page: it copies a card to one or more drives, checks every file with a checksum and writes a report. MediaFlowSwift copies and checks too, then keeps going: it clears the card safely, sorts, reviews and archives the footage, and keeps a record of where it went.</p>

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What does each one actually verify?

MediaFlowSwift computes a SHA-256 checksum of every file it imports from a card, drive or folder. It then reads the whole copy back from the drive and compares the two. SHA-256 is the hash function set out in the US government's [Secure Hash Standard](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf). Right before Clear Card deletes anything from the card, it checks again from scratch.

Blackmagic's [DaVinci Resolve manual](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) (chapter 17, "Copying Media Using the Clone Tool") says the Clone Tool copies media from SD cards, SSDs or disk drives to multiple destinations, with a checksum report written to the root of each destination. You pick the check from six checksum options, or turn checking off: File Size, CRC 32, MD5 (the default), SHA 256, SHA 512 and xxHash64, which the manual calls by far the fastest. With MD5 or stronger, either app catches a copy that landed wrong.

## What does Resolve's Clone tool do better?

The Clone tool comes with [DaVinci Resolve](https://www.blackmagicdesign.com/products/davinciresolve), which has a free version and runs on Mac, Windows and Linux. Blackmagic's [Media page overview](https://www.blackmagicdesign.com/products/davinciresolve/media) says it makes "bit for bit copies with checksum" and can "save multiple copies to different destinations at the same time". It writes a checksum report on every destination, and its choice of checks lets you trade speed against safety. If you edit in Resolve, the footage is already where you will cut it, and the Media page adds bins, smart bins, your own keywords and over 200 metadata fields per clip.

## Where MediaFlowSwift differs: after the copy

The manual says the Clone Tool always keeps the card's folder structure as it is; sorting happens later, inside Resolve's bins. MediaFlowSwift turns each card into a project and follows it all the way through:

- **Clear the card only after a proved copy.** Clear Card and Free Up Space delete nothing until every clip is proved copied. See [how to check footage copied before erasing a card](/guides/verify-footage-copied-before-erasing-card/).
- **Categorize and review.** It gives each clip a category, files it into Category and Camera folders, and offers frame-accurate review with star ratings, tags and selects. See [how to review and pick selects on a Mac](/guides/review-and-pick-selects-on-a-mac/).
- **Archive to numbered drives, and find it later.** Each archive drive gets a permanent number, and MediaFlowSwift records which project went to which drive. See [how to label and catalog archive drives](/guides/label-and-catalog-archive-drives-for-video/).
- **YouTube drafting.** Studio Pro drafts the title, description, chapters and tags from the finished video. See [how to write a YouTube title, description, chapters and tags](/guides/write-youtube-title-description-chapters-tags/).

## What are the limits on each side?

- MediaFlowSwift copies a card to two places in one import, with Also copy to on the Import sheet, not to three or more. It reads the card once and checks each copy against the card. See [how to keep two checked copies of a card](/guides/two-checked-copies-of-a-card-on-a-mac/).
- Since 1.14, a MediaFlowSwift import from a card, drive or folder leaves a Proof Copy receipt and an [ASC MHL list](/manual/importing-media/#asc-mhl-lists) beside the clips, whether it goes to one place or two. The Clone tool writes a checksum report to every destination.
- MediaFlowSwift is not a video editor. You still cut in Resolve or another editor.
- MediaFlowSwift needs an Apple silicon or Intel Mac running macOS 13 or later. A Windows version is not out yet. Resolve runs on Mac, Windows and Linux.
- The Clone Tool section of Blackmagic's manual covers copying and checking only. It does not clear the card, sort clips into folders on disk, or keep a record of archive drives.

## Side by side

<div class="tablewrap">
<table class="compare">
  <tr><th>What you can do</th><th>MediaFlowSwift</th><th>Resolve Clone tool</th></tr>
  <tr><td colspan="3" class="group">Proving the copy</td></tr>
  <tr><td>Checksum verification on every card copy</td><td>&#10003;</td><td>&#10003;</td></tr>
  <tr><td>Two checked copies of a card in one pass</td><td>&#10003;</td><td>&#10003;</td></tr>
  <tr><td>Three or more destinations in one job</td><td>&mdash;</td><td>&#10003;</td></tr>
  <tr><td>Checksum report written to each destination</td><td>&#10003;</td><td>&#10003;</td></tr>
  <tr><td>Clear the card only after every clip is proved copied</td><td>&#10003;</td><td>&mdash;</td></tr>
  <tr><td colspan="3" class="group">After the copy</td></tr>
  <tr><td>Categorize, then file into Category and Camera folders</td><td>&#10003;</td><td>&mdash;</td></tr>
  <tr><td>Tags or keywords on clips</td><td>&#10003;</td><td>&#10003;</td></tr>
  <tr><td>Archive to numbered drives with a record of what went where</td><td>&#10003;</td><td>&mdash;</td></tr>
  <tr><td>Edit the footage in the same app</td><td>&mdash;</td><td>&#10003;</td></tr>
  <tr><td>Runs on Windows and Linux</td><td>&mdash;</td><td>&#10003;</td></tr>
  <tr><td>Drafts YouTube titles, descriptions, chapters and tags (Studio Pro)</td><td>&#10003;</td><td>&mdash;</td></tr>
</table>
</div>

A dash means the feature is not offered, or is not listed in that app's own pages or manual. The Resolve column covers the Clone tool and the rest of Resolve's Media page.

## When is Resolve alone enough?

If you already edit in Resolve, want checked copies on two or more drives, and are happy to organize footage inside Resolve's bins, the Clone tool is enough. Pick MediaFlowSwift if you shoot and edit your own footage on a Mac and want each card proved copied, cleared safely, sorted into folders, reviewed and archived as one project. Try MediaFlowSwift free for 14 days, with no card, and see which one fits how you work.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Sources

<ul class="vs-sources">
  <li><a href="https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf">DaVinci Resolve 21 Reference Manual, chapter 17: Copying Media Using the Clone Tool, Blackmagic Design</a> (checked 5 December 2026)</li>
  <li><a href="https://www.blackmagicdesign.com/products/davinciresolve/media">DaVinci Resolve Media page overview, Blackmagic Design</a> (checked 5 December 2026)</li>
  <li><a href="https://www.blackmagicdesign.com/products/davinciresolve">DaVinci Resolve product page, Blackmagic Design</a></li>
  <li><a href="https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf">Secure Hash Standard (FIPS 180-4), NIST</a></li>
  <li><a href="/manual/organizing-media/#how-mediaflow-verifies-copies">How MediaFlow verifies copies, MediaFlowSwift manual</a></li>
  <li><a href="/manual/importing-media/#also-copy-to">Also copy to, MediaFlowSwift manual</a></li>
</ul>

[All guides](/guides/) &middot; [MediaFlowSwift vs Offload Manager](/vs/offload-manager/) &middot; [MediaFlowSwift vs ShotPut Pro](/vs/shotput-pro/) &middot; [MediaFlowSwift vs OffShoot](/vs/offshoot/) &middot; [MediaFlowSwift vs Silverstack](/vs/silverstack/) &middot; [MediaFlowSwift vs Kyno](/vs/kyno/) &middot; [MediaFlowSwift vs Adobe Bridge](/vs/adobe-bridge/) &middot; [MediaFlowSwift vs Adobe Premiere Pro's Ingest](/vs/premiere-pro-ingest/)

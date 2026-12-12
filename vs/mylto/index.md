---
layout: guide
title: "PreRoll Post Alternative for Mac: MediaFlowSwift vs myLTO"
description: "Looking for a PreRoll Post alternative? Imagine Products no longer lists PreRoll Post; myLTO is its current LTO archiving app. See how MediaFlowSwift compares, what each costs, and which fits how you work."
published: "2026-12-11"
updated: "2026-12-11"
permalink: /vs/mylto/
---
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","@id":"https://mediaflowswift.com/vs/mylto/#faq","mainEntity":[{"@type":"Question","name":"What happened to PreRoll Post?","acceptedAnswer":{"@type":"Answer","text":"Imagine Products no longer lists PreRoll Post among its products; its site lists only ShotPut Pro, ShotPut Studio and myLTO. Editors on Creative Cow and Reddit describe PreRoll Post as discontinued, and some say they kept an old Mac running for years just to keep reading its tape database. Imagine Products built myLTO on the same checksum technology as PreRoll Post, but without PreRoll Post's database of tapes."}},{"@type":"Question","name":"What does each app actually verify?","acceptedAnswer":{"@type":"Answer","text":"MediaFlowSwift computes a SHA-256 checksum of every file it imports from a card, drive or folder. By default it then reads the whole copy back from the drive and compares the two. SHA-256 is the hash function set out in the US government's Secure Hash Standard. Right before Clear Card deletes anything from the card, it checks again from scratch. myLTO verifies copies with checksum algorithms such as xxHash, MD5 and SHA, on top of the LTFS write verification built into writing an LTFS tape."}},{"@type":"Question","name":"What does myLTO do better?","acceptedAnswer":{"@type":"Answer","text":"myLTO writes to LTO tape, which MediaFlowSwift does not. It can archive to one or more LTO tapes, or to hard drives, at the same time, formats and mounts the tape for you, and, like MediaFlowSwift, writes PDF reports with clip thumbnails. Because it is LTFS-compliant, a tape it writes can be read back on any other LTFS-compatible system, not just Imagine Products software."}},{"@type":"Question","name":"What does MediaFlowSwift do better?","acceptedAnswer":{"@type":"Answer","text":"myLTO's own pages center on formatting, mounting and copying to tape or drive. MediaFlowSwift gives each clip a category, files it into Category and Camera folders, offers frame-accurate review with star ratings and tags, deletes nothing until every clip is proved copied, transcribes speech so clips can be found by what was said, archives to numbered drives with a record of what went where, and Studio Pro drafts YouTube titles, descriptions, chapters and tags."}},{"@type":"Question","name":"Which one should you pick?","acceptedAnswer":{"@type":"Answer","text":"Pick myLTO if your archive has to end up on LTO tape, for a vault copy or a client that requires it. Pick MediaFlowSwift if you shoot and edit your own footage on a Mac and want one card to become one sorted, reviewed and archived project on hard drives. Try MediaFlowSwift free for 14 days, with no card, and see which one fits how you work."}}]}
</script>

# PreRoll Post Alternative for Mac: MediaFlowSwift vs myLTO

<p class="vs-answer">If you're looking for a PreRoll Post alternative, Imagine Products no longer sells it: its current application for LTO tape archiving is myLTO, built on the same checksum technology as PreRoll Post. myLTO formats, mounts and copies to LTO tape or hard drive, with a checksum behind every copy. MediaFlowSwift also proves every copy with a checksum, but writes no LTO tape; it is made for people who shoot and edit their own footage, and it sorts, reviews, archives to hard drives and helps publish the result.</p>

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What happened to PreRoll Post?

Imagine Products' current product list is ShotPut Pro, ShotPut Studio and myLTO; PreRoll Post is not on it. Editors on [Creative Cow](https://creativecow.net/forums/thread/life-after-prerollpost-lto6-in-need-of-advice/) and [Reddit](https://www.reddit.com/r/mac_LTO/comments/wwqpgc/old_preroll_post_system_decomissioned_need_to/) describe PreRoll Post as discontinued, and some say they kept an old Mac running for years just to keep reading its tape database after the software stopped being sold.

Imagine Products built myLTO in 2017 "from the creators of ShotPut Pro," using [the same knowledge and checksum technology as PreRoll Post](https://www.imagineproducts.com/news/blog/mylto-ltfs-copy-application/), for users who wanted PreRoll Post's speed and security "without higher end features such as video proxies and a database of your tapes." That means myLTO does not do what many PreRoll Post users relied on it for: cataloging and searching years of LTO tapes from one database. If that is what you need, myLTO's own announcement says it is not the replacement.

## What does each app actually verify?

MediaFlowSwift computes a SHA-256 checksum of every file it imports from a card, drive or folder. By default it then reads the whole copy back from the drive and compares the two. SHA-256 is the hash function set out in the US government's [Secure Hash Standard](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf). Right before Clear Card deletes anything from the card, it checks again from scratch.

Imagine Products' [2025 myLTO spec sheet](https://www.imagineproducts.com/storage/545/myLTO-Spec-Sheet-2025.pdf) lists checksum verification with a choice of algorithms, including xxHash, MD5 and SHA. Writing to an LTFS tape adds its own write verification on top of that checksum.

## What does myLTO do better?

myLTO writes to LTO tape, which MediaFlowSwift cannot do at all. It formats and mounts the tape, then copies to one or more LTO tapes or to a hard drive at the same time, and it is [LTFS-compliant](https://www.imagineproducts.com/product/mylto), so a tape it writes can be read on any other LTFS-compatible system, not only Imagine Products software. Like MediaFlowSwift, it writes a PDF report with clip thumbnails; its spec sheet lists up to 10 thumbnails per report. Its presets save your destinations, output folder naming, verification and report choices.

## PreRoll Post alternative: what MediaFlowSwift does better

myLTO's own pages center on formatting, mounting and copying to tape or drive, plus its reports. They don't describe reviewing, categorizing or searching clips by content. MediaFlowSwift covers that work:

- **Categorize and review.** It gives each clip a category, files it into Category and Camera folders, and offers frame-accurate review with star ratings, tags and selects. See [how to review and pick selects on a Mac](/guides/review-and-pick-selects-on-a-mac/).
- **Free up space only after a proved copy.** Clear Card and Free Up Space delete nothing until every clip is proved copied. See [how to check footage copied before erasing a card](/guides/verify-footage-copied-before-erasing-card/).
- **Search by what was said.** It transcribes speech on your Mac, so you can find a clip by a word someone said in it. See [how to find a clip by what was said](/guides/search-video-by-what-was-said/).
- **Archive to numbered drives.** It records which clip went to which numbered drive, so an archive stays searchable without a tape library. See [how to label and catalog archive drives](/guides/label-and-catalog-archive-drives-for-video/).
- **YouTube drafting.** Studio Pro drafts the title, description, chapters and tags from the finished video. See [how to write a YouTube title, description, chapters and tags](/guides/write-youtube-title-description-chapters-tags/).

## What are the limits on each side?

- MediaFlowSwift writes no LTO tape and has no tape-drive controls. If your archive has to leave the building on tape, myLTO covers that and MediaFlowSwift does not.
- myLTO's own announcement says it was built without PreRoll Post's database of tapes, so it does not replace a PreRoll Post tape catalog on its own.
- MediaFlowSwift needs an Apple silicon or Intel Mac running macOS 13 or later. Imagine Products lists myLTO only for Mac; it is not sold for Windows the way ShotPut Pro is.
- myLTO's own pages list no clip review with star ratings, no speech search and no YouTube publishing.

## Side by side

<div class="tablewrap">
<table class="compare">
  <tr><th>What you can do</th><th>MediaFlowSwift</th><th>myLTO</th></tr>
  <tr><td colspan="3" class="group">Proving the copy</td></tr>
  <tr><td>Checksum verification on every copy</td><td>&#10003;</td><td>&#10003;</td></tr>
  <tr><td>Writes to LTO tape (LTFS)</td><td>&mdash;</td><td>&#10003;</td></tr>
  <tr><td>PDF report with clip thumbnails</td><td>&#10003;</td><td>&#10003;</td></tr>
  <tr><td colspan="3" class="group">Where it runs</td></tr>
  <tr><td>Intel Macs</td><td>&#10003;</td><td>&#10003;</td></tr>
  <tr><td>Windows</td><td>&mdash;</td><td>&mdash;</td></tr>
  <tr><td colspan="3" class="group">After the copy</td></tr>
  <tr><td>Categorize, then file into Category and Camera folders</td><td>&#10003;</td><td>&mdash;</td></tr>
  <tr><td>Frame-accurate review, star ratings, tags</td><td>&#10003;</td><td>&mdash;</td></tr>
  <tr><td>Search clips by what was said</td><td>&#10003;</td><td>&mdash;</td></tr>
  <tr><td>Archive to numbered drives with a record of what went where</td><td>&#10003;</td><td>&mdash;</td></tr>
  <tr><td>Drafts YouTube titles, descriptions, chapters and tags (Studio Pro)</td><td>&#10003;</td><td>&mdash;</td></tr>
</table>
</div>

A dash means the feature is not offered, or is not listed on that app's own pages.

## How is each one priced?

MediaFlowSwift's Studio plan is $49.99 a year, and Studio Pro is $99.99 a year. Both are also sold monthly, at $4.99 and $9.99. The full app runs free for 14 days, with no card needed. One key covers up to three Macs.

In US dollars, as listed on [myLTO's Mac page](https://www.imagineproducts.com/product/mylto/mac) on 11 December 2026: a perpetual licence is $299.00. Extended update coverage after the first 12 months is $79.00 a year if it renews automatically, or $99.00 a year paid as you go. A 30-day rental is $100.00. No free tier is listed; a demo requires an Imagine Products account login.

## Which one should you pick?

Pick myLTO if your archive has to end up on LTO tape, whether for a vault copy or because a client requires it. Pick MediaFlowSwift if you shoot and edit your own footage on a Mac and want one card to become one sorted, reviewed and archived project on hard drives. [Try MediaFlowSwift free for 14 days](/download.html), with no card, and see which one fits how you work.

## Sources

<ul class="vs-sources">
  <li><a href="https://www.imagineproducts.com/product/mylto">myLTO product page, Imagine Products</a></li>
  <li><a href="https://www.imagineproducts.com/product/mylto/mac">myLTO for Mac, prices</a> (checked 11 December 2026)</li>
  <li><a href="https://www.imagineproducts.com/storage/545/myLTO-Spec-Sheet-2025.pdf">myLTO 2025 spec sheet, Imagine Products</a></li>
  <li><a href="https://www.imagineproducts.com/news/blog/mylto-ltfs-copy-application/">myLTO &mdash; LTFS Copy Application, Imagine Products news</a> (myLTO's 2017 announcement, built from PreRoll Post's technology)</li>
  <li><a href="https://creativecow.net/forums/thread/life-after-prerollpost-lto6-in-need-of-advice/">Life After PreRollPost &amp; LTO6, Creative Cow forums</a></li>
  <li><a href="https://www.reddit.com/r/mac_LTO/comments/wwqpgc/old_preroll_post_system_decomissioned_need_to/">Old Preroll Post System Decommissioned, Need to Migrate, r/mac_LTO</a></li>
  <li><a href="https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf">Secure Hash Standard (FIPS 180-4), NIST</a></li>
  <li><a href="/manual/organizing-media/#how-mediaflow-verifies-copies">How MediaFlow verifies copies, MediaFlowSwift manual</a></li>
</ul>

[All guides](/guides/) &middot; [MediaFlowSwift vs YoYotta](/vs/yoyotta/) &middot; [MediaFlowSwift vs ShotPut Pro](/vs/shotput-pro/) &middot; [MediaFlowSwift vs Hedge](/vs/hedge/) &middot; [MediaFlowSwift vs OffShoot](/vs/offshoot/) &middot; [MediaFlowSwift vs Silverstack](/vs/silverstack/) &middot; [MediaFlowSwift vs Offload Manager](/vs/offload-manager/) &middot; [MediaFlowSwift vs Kyno](/vs/kyno/)

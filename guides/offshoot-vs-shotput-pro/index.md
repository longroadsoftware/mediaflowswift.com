---
layout: guide
title: "OffShoot vs ShotPut Pro: Comparing the Two Card Offload Tools"
description: "OffShoot and ShotPut Pro both offload and verify camera cards. A neutral look at what each one checks, what each adds, and what each costs, with MediaFlowSwift as a third option at the end."
published: "2026-12-24"
updated: "2026-12-24"
permalink: /guides/offshoot-vs-shotput-pro/
---
# OffShoot vs ShotPut Pro: Comparing the Two Card Offload Tools

OffShoot (from Hedge) and ShotPut Pro (from Imagine Products) are both built to do one job well: copy a camera card to one or more drives and prove the copy is good before anyone trusts it. This page compares the two of them to each other, not to MediaFlowSwift. It mentions MediaFlowSwift once, at the end, as a third option for anyone whose job doesn't stop at the offload.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What does each one actually verify?

Both offload tools verify by checksum rather than by eye, which is the baseline either one is worth using for.

OffShoot performs verified transfers using checksums to and from any type of storage medium, in the words of [its own documentation](https://docs.hedge.video/offshoot/overview). OffShoot Pro, the more expensive edition, can also write an ASC MHL file, a list of what was checked in the format kept by the American Society of Cinematographers' [ASC Media Hash List](https://theasc.com/mitc/asc-media-hash-list/) project. OffShoot's pricing page lists ASC MHL among the Pro edition's features, so don't count on it in the base one.

ShotPut Pro describes itself as making "[lightning fast verified offloads and media focused PDF reports](https://imagineproducts.com/product/shotput-pro)." Its release notes list several checksum choices, with xxHash64 as the default, and it also supports ASC MHL.

So if a client asks for an ASC MHL file, that means ShotPut Pro or OffShoot Pro, not the base OffShoot license.

## What does OffShoot do that ShotPut Pro doesn't?

OffShoot's core strength is moving a lot of data to a lot of places in one job: several sources to several destinations at once. Point it at three cards and two drives, and one click adds all six transfers. Its Pro tier adds ASC MHL files, S3 transfers, scripting and an API, and copy engines for cameras such as the Alexa 35 using Codex media.

OffShoot also has Connect, a free companion for watching a transfer's progress from another device.

## What does ShotPut Pro do that OffShoot doesn't?

ShotPut Pro's own page centers on the PDF report: a document with thumbnails, generated from the offload, meant to hand to a producer or a client as proof the day's cards were copied. Imagine Products has sold the app for years under a name many DITs and assistant editors already recognize, which matters for a crew where everyone needs to already know the tool.

ShotPut Pro runs on Intel Macs as well as Apple silicon ones, and on Windows. Imagine Products also sells ShotPut Studio, a separate app that adds transcoding and cloud upload on top of the same offload, for anyone who needs that and not scripting or S3.

## How do they handle a DIT's actual workflow?

Both have presets, so a recurring job doesn't need setting up again each time. OffShoot's presets can rename files and sort them into new folders. ShotPut Pro saves destinations as presets, and its PDF report is the record of what was copied.

Where a job needs many-to-many transfers in one pass, that favors OffShoot. S3 favors OffShoot Pro. Where the deliverable is a PDF report with thumbnails that a line producer can open on a phone, that favors ShotPut Pro.

## What does each one cost?

In US dollars, as listed on [OffShoot's own pricing page](https://hedge.co/products/offshoot#pricing), checked 19 October 2026: OffShoot is $169 per activation and OffShoot Pro is $249 per activation, each a perpetual license with a year of free updates. A 30-day Pro license is $49. There's no free tier, but there is a fully working 10-day trial.

In US dollars, as listed on [ShotPut Pro's own Mac page](https://imagineproducts.com/product/shotput-pro/mac), checked 5 November 2026: a perpetual license is $169. Extended update coverage is $59 a year per license, or $70 a year paid as you go. A 30-day rental is $60. There's no free tier; the demo allows 10 offloads within 30 days, and the license covers one computer at a time.

At their base perpetual price, the two cost the same, but they don't include the same things. ShotPut Pro writes ASC MHL files at that price. With OffShoot, ASC MHL is a Pro feature, along with S3, scripting and Codex support.

## Which one should you pick?

Pick OffShoot if the job needs several sources and several destinations in one pass, and OffShoot Pro if it needs S3, scripting or an API. Pick ShotPut Pro if the deliverable is a PDF offload report with thumbnails, if you need ASC MHL files without paying for a Pro tier, or if your crew already knows it from past jobs. Both run on Windows as well as Mac, so that isn't the deciding factor between them.

Neither app does anything with the footage after the offload: no review, no sorting into folders by what's in each clip, no archive record of which drive holds which project. That's a different job, and it's where [MediaFlowSwift](/) picks up: it checks every file of a card copy with a SHA-256 checksum on import, then sorts clips into category and camera folders, lets you review and rate them, and keeps a record of which numbered drive each archived project went to. See [MediaFlowSwift vs OffShoot](/vs/offshoot/) and [MediaFlowSwift vs ShotPut Pro](/vs/shotput-pro/) for how it compares to each of these two directly.

## Sources

- [OffShoot overview, Hedge's own documentation](https://docs.hedge.video/offshoot/overview)
- [OffShoot product and pricing page, hedge.co](https://hedge.co/products/offshoot) (prices checked 19 October 2026)
- [ShotPut Pro product page, Imagine Products](https://imagineproducts.com/product/shotput-pro)
- [ShotPut Pro for Mac, prices, demo limits and release notes](https://imagineproducts.com/product/shotput-pro/mac) (prices checked 5 November 2026)
- [ASC Media Hash List, American Society of Cinematographers](https://theasc.com/mitc/asc-media-hash-list/)

## Other guides

- [MediaFlowSwift vs OffShoot](/vs/offshoot/) — what MediaFlowSwift adds after the copy, next to OffShoot's transfer speed and S3 support.
- [MediaFlowSwift vs ShotPut Pro](/vs/shotput-pro/) — what MediaFlowSwift adds after the copy, next to ShotPut Pro's PDF offload report.
- [How to Copy Video from an SD Card to a Mac (and Check It All Came Across)](/guides/copy-video-from-sd-card-to-mac/) — the same checked-copy idea, done without a second app.

[All guides](/guides/) — the full list.

## See what happens after the offload

MediaFlowSwift checks every file of a card copy, then sorts, reviews and archives the footage, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

---
layout: guide
title: "Bring Existing Archive Drives into MediaFlowSwift on a Mac"
description: "On a Mac, catalog a drive you filled by hand so Search finds its clips and MediaFlowSwift says which drive to pull off the shelf. Nothing already on the drive is changed."
published: "2026-12-03"
updated: "2026-12-28"
permalink: /guides/bring-existing-archive-drives-into-mediaflow/
howto_name: "How to catalog an existing archive drive in MediaFlowSwift without changing the footage on it"
howto_steps:
  - 'Connect the drive you filled by hand and choose File → Catalog Archive Drive…'
  - 'Pick the drive. If it is not listed, connect it and click Look Again'
  - 'Keep the next free USB number, or type the one already written on the drive, and give the drive a label you will know it by'
  - 'Choose one project for each folder, or the whole drive as one project'
  - 'Choose whether to take checksums now, which is slower but more certain, and whether MediaFlowSwift may write its small marker to the drive. With the marker off, nothing at all is written to the drive'
  - 'Click Continue and check the list of projects MediaFlowSwift will make. Nothing has been written yet, and Back lets you change a choice'
  - 'Click Catalog Drive. Nothing already on the drive is moved, renamed, changed or deleted'
  - 'When it finishes, write the USB number on the outside of the drive'
faq:
  - q: "What does Catalog Archive Drive actually do?"
    a: "It records what's already on a drive without changing any of it. Connect the drive, choose File → Catalog Archive Drive…, and MediaFlowSwift looks at names, sizes and dates to work out which folders should become projects. Nothing is written until you confirm, and even then nothing already on the drive is moved, renamed, changed or deleted — MediaFlowSwift only writes a record of what it found, so Search can find those clips afterward and the app can tell you which drive to pull off the shelf."
  - q: "Does it check against Proof Copy receipts?"
    a: "Yes, if checksums are on. With \"Take checksums now\" turned on, MediaFlowSwift compares the receipt at the top of a project's folder with the clips it just read and says if anything doesn't match, is missing, or couldn't be checked. With checksums off, receipts aren't read at all. With checksums and the marker both on, a project folder with no receipt gets one once every clip in it has been read."
  - q: "What if I catalog the same drive twice?"
    a: "Nothing changes. A drive is cataloged once; pick it again and MediaFlowSwift says it's already cataloged, by its marker or by its own identity, and leaves it alone. If cataloging stopped partway through, picking the drive up again finishes the rest under the same number, without reading the already-recorded folders a second time."
  - q: "What happens with a clip I already have?"
    a: "It's recorded once, not duplicated. MediaFlowSwift keeps the clip once, with every drive and project it's found on listed against it, so Search can show each place it lives. Without checksums, clips are matched by name, size and date, and older drive formats can be off by whole hours, so a clip may get recorded again — taking checksums on a backup drive avoids that."
  - q: "Can I get a project back off the drive afterward?"
    a: "Usually, yes. Right-click a cataloged project and choose Restore from Archive…; MediaFlowSwift copies the clips the catalog recorded into a folder you pick and checks each one as it comes back. It only works from the drive it actually recognizes as the one it cataloged, and a project whose folder holds copies of clips MediaFlowSwift already keeps elsewhere doesn't come back this way."
---
# Bring Existing Archive Drives into MediaFlowSwift on a Mac

To bring an existing archive drive into MediaFlowSwift on a Mac, connect it and choose File → Catalog Archive Drive…. MediaFlowSwift looks at the names, sizes and dates already on the drive, works out which folders should become projects, and writes nothing until you confirm. Even then, nothing already on the drive is moved, renamed, changed or deleted.

Most people who shoot video already have a shelf of drives like this: a backup made in Finder, an old project copied off a dying laptop, a card dumped onto a drive years ago and never looked at again. Catalog Archive Drive brings one of those drives in without touching a single file on it.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What does Catalog Archive Drive actually do?

Connect the drive and choose File → Catalog Archive Drive…. Cataloging needs the shared database, the one that records which drive holds each project. MediaFlowSwift looks at what's on the drive — names, sizes and dates only — and works out which folders should become projects. Nothing is written until you confirm, and even then nothing already on the drive is moved, renamed, changed or deleted. MediaFlowSwift only writes a record of what it found, so Search can find those clips afterward and the app can tell you which drive to go pull off the shelf.

## How to catalog a drive, step by step

The choices in steps 4 and 5 are explained below.

1. Connect the drive you filled by hand and choose File → Catalog Archive Drive…
2. Pick the drive. If it is not listed, connect it and click Look Again
3. Keep the next free USB number, or type the one already written on the drive, and give the drive a label you will know it by
4. Choose one project for each folder, or the whole drive as one project
5. Choose whether to take checksums now, which is slower but more certain, and whether MediaFlowSwift may write its small marker to the drive. With the marker off, nothing at all is written to the drive
6. Click Continue and check the list of projects MediaFlowSwift will make. Nothing has been written yet, and Back lets you change a choice
7. Click Catalog Drive. Nothing already on the drive is moved, renamed, changed or deleted
8. When it finishes, write the USB number on the outside of the drive

## One project per folder, or the whole drive as one

You choose. A drive kept as one folder per shoot or per client becomes a project for each folder, with any clips lying loose at the top making one more. A drive that holds a single job can go in as one project for the whole drive. Clips sitting inside folders inside those folders are found either way. Only video, photo and sound files are cataloged; everything else, including another app's own library, is left alone.

## Checksums are optional, and slower

Turn on "Take checksums now" and MediaFlowSwift reads every clip in full to fingerprint it, which can take hours on a large drive. Leave it off and clips are cataloged by name, size and date instead, which is much faster. Either way, nothing about the files themselves changes — checksums only affect how carefully MediaFlowSwift looks at what's already there, and how certain it can later be that a clip on this drive is the same one it already knows from somewhere else.

## The marker is optional too

MediaFlowSwift can write one small marker file at the top of the drive, plus a short note inside each project's folder listing its clips. With the marker allowed and checksums on, a project's folder that has no Proof Copy receipt can also get one (see below). Those are the only things Catalog Archive Drive ever writes to the drive itself, and only when you allow it. Turn the marker off, or catalog a read-only drive, and nothing at all is written there — MediaFlowSwift instead remembers the drive by its own identity. A drive that already carries MediaFlowSwift's marker keeps it; the marker itself is never rewritten.

## Does it check against Proof Copy receipts?

If you use Proof Copy to offload cards, its receipts land in the folder it copied into. With "Take checksums now" on, MediaFlowSwift compares the receipt at the top of a project's folder with the clips it just read, and says if anything doesn't match, is missing, or couldn't be checked. With checksums off, receipts aren't read. With checksums and the marker both on, a project's folder that has no receipt gets one when every clip in it was read, never written over anything already there and never at the top of the drive.

## What if I catalog the same drive twice?

A drive is cataloged once. Pick it again and MediaFlowSwift says it's already cataloged, by its marker or by its own identity when it has none, and changes nothing. If cataloging stopped partway through, picking the drive up again finishes the rest under the same number, without reading the folders already recorded a second time.

## What happens with a clip I already have?

Some drives hold a backup of a backup — footage you already have, archived or not. MediaFlowSwift usually doesn't record that clip twice. It's kept once, with every drive and project it's found on listed against it, so Search can show you each place a clip lives. Without checksums, clips are matched by name, size and date, and on some older drive formats the dates can be off by whole hours, so a clip may be recorded again. Taking checksums on a backup drive avoids that.

## Can I get a project back off the drive afterward?

Usually. Right-click a cataloged project and choose Restore from Archive…. MediaFlowSwift copies the clips the catalog recorded into a folder you pick and checks each one as it comes back. It only works from the drive it actually recognizes as the one it cataloged. A project whose folder holds copies of clips MediaFlowSwift already keeps elsewhere doesn't come back this way: MediaFlowSwift says so and restores nothing.

## Cataloging a whole shelf at once

For more than one drive, File → Catalog a Stack of Drives… walks you through them one after another: plug one in, check the projects it will make, catalog it, and MediaFlowSwift ejects it so you can plug in the next.

## Read more

- [Bringing Your Existing Archive Drives into MediaFlow](/manual/project-management/#bringing-your-existing-archive-drives-into-mediaflow) — the full manual section on Catalog Archive Drive.
- [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/) — numbering and tracking drives MediaFlowSwift archived to itself.
- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — how MediaFlowSwift checks a copy before anything is deleted.

## Other guides

- [Do Archive Drives Go Bad Sitting on a Shelf? How to Check Yours](/guides/do-archive-drives-go-bad-on-a-shelf/) — the yearly check that reads every file on a drive again, and what to do if one comes back damaged.
- [How to Automate Video File Organization on Your Mac](/guides/automate-video-file-organization-on-mac/) — Category and Camera folders, sorted the same way every time.
- [Footage Missing on a Mac After Moving to an External Drive?](/guides/footage-missing-after-moving-to-external-drive/) — why clips show as missing, and the command that repoints them.
- [MediaFlowSwift vs NeoFinder](/vs/neofinder/) — NeoFinder catalogs an unplugged drive too, across any file type; what checking, sorting and review add before a drive goes on the shelf.

[All guides](/guides/) — the full list.

## Bring your own shelf in

Catalog Archive Drive is built into MediaFlowSwift. [Download it](/download.html) to try the complete app for 14 days — no card up front, on an Apple silicon or Intel Mac running macOS 13 or later.

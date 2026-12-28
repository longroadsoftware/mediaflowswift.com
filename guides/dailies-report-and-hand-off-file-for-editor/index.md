---
layout: guide
title: "How to Create a Dailies Report and Hand-Off File on a Mac"
description: "Generate Dailies builds a by-day report for a director to read on a Mac. A separate export hands your organization to an editor's software."
published: "2026-10-13"
updated: "2026-12-21"
permalink: /guides/dailies-report-and-hand-off-file-for-editor/
howto_name: "How to create a dailies report on a Mac"
howto_steps:
  - 'Open a project with media clips'
  - 'Choose Workflow → Plan & Deliver → Generate Dailies'
  - 'Turn Group by Scene, Group by Camera, Circle Takes, Ratings, Timecodes and Notes on or off, as you want them in the report'
  - 'Pick HTML (a dark-themed web page, styled for reading on a screen), CSV (for a spreadsheet) or Plain Text (for email or printing)'
  - 'Click Generate Dailies and choose where to save it'
faq:
  - q: "How do I create the dailies report?"
    a: "Open a project with media clips, then choose Workflow → Plan & Deliver → Generate Dailies. Turn grouping by scene and camera, circle takes, ratings, timecodes and notes on or off as you want them, then pick HTML, CSV or plain text. Click Generate Dailies and choose where to save it. For the most useful report, rate and tag clips first, or run them through Review, before you generate it."
  - q: "Need a shorter version for a quick message?"
    a: "Use Workflow → Plan & Deliver → Day Summary… instead of a full dailies report. Pick a date, and it covers every clip imported that day: clip count, total duration and size, cameras, categories, how many clips are favorited or marked Hero, and any flagged Clipping, Low, Silent or Missing. Click Copy to put a plain-text version on the clipboard."
  - q: "How do I create the hand-off file for an editor?"
    a: "A dailies report is for reading; a hand-off file is for an editor's software to open. For Final Cut Pro, use NLE Template Export with the Final Cut Pro target. For DaVinci Resolve, use that same target with Create timeline of all clips left on: Resolve's File → Import → Timeline brings in a timeline with every clip, linked to its file. The EDL target carries less. There's no Adobe Premiere Pro target yet; Adobe's own help says to convert a Final Cut Pro file with a tool such as XtoCC first. For any other tool or a spreadsheet, use the CSV target, or Report → CSV or EDL CSV."
  - q: "How do I run NLE Template Export?"
    a: "Open a project with imported media, then choose Workflow → Plan & Deliver → NLE Template Export. Select your target — Final Cut Pro, DaVinci Resolve, or CSV — then set the organization, clip filter and metadata options. Click Preview to see the file MediaFlowSwift would write, then click Export… and choose where to save."
---
# How to Create a Dailies Report and Hand-Off File on a Mac

To create a dailies report in MediaFlowSwift, choose Workflow → Plan & Deliver → Generate Dailies. The report is for a director or producer to read, organized by shooting day, with circle takes, ratings and notes. For a hand-off file your editor's software imports, use Workflow → Plan & Deliver → NLE Template Export or Report instead.

Which hand-off command to use depends on which editing application your editor uses. A report and a hand-off file are two different jobs, and MediaFlowSwift keeps them as two different commands. What follows is which command to run, and exactly what each one produces.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## How do I create the dailies report?

> The Dailies Generator creates a report of your footage organized by shooting date, with optional grouping by scene and camera. It highlights circle takes and includes ratings, timecodes, and notes. Output is available in HTML, CSV, or plain text format.

1. Open a project with media clips
2. Choose Workflow → Plan & Deliver → Generate Dailies
3. Turn Group by Scene, Group by Camera, Circle Takes, Ratings, Timecodes and Notes on or off, as you want them in the report
4. Pick HTML (a dark-themed web page, styled for reading on a screen), CSV (for a spreadsheet) or Plain Text (for email or printing)
5. Click Generate Dailies and choose where to save it

The manual's own advice on getting a report worth sending:

> For the most useful dailies report, make sure clips have scene assignments, camera labels, and ratings before generating.

Rate and tag the day's footage, or run it through [Review](/guides/review-and-pick-selects-on-a-mac/), before you generate the report, not after.

### Need a shorter version for a quick message?

For a quick end-of-day wrap-up to paste into a text or an email, use Workflow → Plan & Deliver → Day Summary… instead. Day Summary is faster than a full dailies report. Pick a date, and Day Summary covers every clip imported that day, by import date rather than capture date. It shows clip count, total duration and size, cameras, categories, how many clips are favorited or marked Hero, and any flagged Clipping, Low, Silent or Missing. Click Copy to put a plain-text version on the clipboard; for a printable per-scene breakdown, Generate Dailies is still the one to use.

## How do I create the hand-off file for an editor?

A dailies report is for reading. A hand-off file is for an editor's software to open. MediaFlowSwift writes hand-off files from three different commands, and which one to use depends on the editor:

- **Final Cut Pro** — NLE Template Export with the Final Cut Pro target. It's the richest file: a library, events and keyword collections built from fields you choose, plus markers, notes, ratings and a timeline of all clips (you can switch it off). The file follows Apple's own [FCPXML interchange format](https://developer.apple.com/library/archive/documentation/Miscellaneous/Conceptual/LegacyDTDsFinalCutPro/FCPXMLDTDv1.5/FCPXMLDTDv1.5.html).
- **DaVinci Resolve** — Resolve imports FCPXML through File → Import → Timeline: it gets a timeline with every clip end to end, and the clips, linked to their files. With the Final Cut Pro target, leave Create timeline of all clips on. The DaVinci Resolve target writes an edit decision list (.edl) instead, which carries much less.
- **Adobe Premiere Pro** — there is no Premiere Pro target yet. Premiere Pro can't open a Final Cut Pro .fcpxml file directly. Adobe's own help says to convert the file first with a tool such as XtoCC ([Importing XML files from Final Cut Pro X, Adobe Help Center](https://helpx.adobe.com/premiere/desktop/organize-media/import-files/migrate-from-final-cut-pro-x.html)), then import the converted XML. What survives that conversion is up to the converter, not MediaFlowSwift.
- **Any other tool, or a spreadsheet** — NLE Template Export with the CSV (Universal) target, or Report → CSV or EDL CSV.

What actually travels in an .edl is worth knowing before you promise your editor more than the file carries:

> An EDL carries no file paths, so the editor must already have the clips to match the cuts against. Tags, select status and audio flags are not in the file at all.

The Final Cut Pro export is the one built to carry your organization (categories, scenes, ratings and notes) across to the editor intact. The manual says as much directly:

> For more control over what an editor receives, use NLE Template Export instead of the two hand-off formats here.

### How do I run NLE Template Export?

1. Open a project with imported media
2. Choose Workflow → Plan & Deliver → NLE Template Export
3. Select your target: Final Cut Pro, DaVinci Resolve, or CSV
4. Set the organization, clip filter and metadata options
5. Click Preview to see the file MediaFlowSwift would write, if you like
6. Click Export… and choose where to save

<figure class="guide-figure"><img src="/images/guides/dailies-report-and-hand-off-file-for-editor.svg" width="720" height="260" style="max-width:100%;height:auto" alt="Branching diagram: rated and tagged footage (scenes, cameras, ratings) leads to two commands. Generate Dailies, by shooting day with circle takes and notes, produces a dailies report in HTML, CSV or plain text for a director to read. NLE Template Export or Report produces a hand-off file for Final Cut Pro, DaVinci Resolve or CSV, for the editor's software." loading="lazy"><figcaption>One rated project, two outputs in MediaFlowSwift: a report people read, and a file editing software opens.</figcaption></figure>

## Read more

- [Dailies Report](/manual/reports/#dailies-report) — the Generate Dailies options and output formats, in full
- [Day Summary](/manual/reports/#day-summary) — the one-screen version for a quick message
- [Choosing an Export for Your Editor](/manual/reports/#choosing-an-export-for-your-editor) — every hand-off format and exactly what each one carries
- [NLE Template Export](/manual/reports/#nle-template-export) — the richest hand-off, step by step

## Other guides

- [How to Import Footage into Final Cut Pro with Keywords on a Mac](/guides/import-footage-into-final-cut-pro-with-keywords/) — the Final Cut Pro hand-off step by step, and what arrives on each clip.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rate and tag clips before you generate a dailies report.
- [How to Label and Catalog Your Archive Drives for Video](/guides/label-and-catalog-archive-drives-for-video/) — keep a record of which numbered drive each project's footage is archived to.
- [How to Keep a Digital Shot List and Scene Log on a Mac](/guides/digital-shot-list-and-scene-log-on-mac/) — log scene, shot type and take on set, so a dailies report can tell a director what was actually covered.
- [How to Manage Film Production Paperwork Digitally on a Mac](/guides/manage-film-production-paperwork-digitally-mac/) — call sheets, release forms and the rest of a shoot's paperwork, and which of it MediaFlowSwift tracks against the footage.
- [Dailies Workflow: Card Offload to Editor Hand-Off on Mac](/blog/2026/10/dailies-workflow-mac/) — this report and hand-off step set in the full dailies order, from verified offload through review and selects.

[All guides](/guides/) — the full list.

## Send your first report or hand-off file

Generate Dailies and NLE Template Export are both built into MediaFlowSwift, the app covered above. [Download it](/download.html) for a 14-day trial of the full app — no card needed, running on macOS 13 or later on an Apple silicon or Intel Mac.

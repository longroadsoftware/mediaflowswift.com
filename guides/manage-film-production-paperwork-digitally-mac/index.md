---
layout: guide
title: "How to Manage Film Production Paperwork Digitally on a Mac"
description: "Call sheets, release forms, continuity notes and shot lists, the digital way. What to keep as a PDF or a note, and what MediaFlowSwift tracks against your actual footage."
published: "2026-12-24"
updated: "2026-12-24"
permalink: /guides/manage-film-production-paperwork-digitally-mac/
faq:
  - q: "Does MediaFlowSwift manage call sheets or release forms?"
    a: "No. Those describe a shoot day or a person, not footage, so a Mac handles them the ordinary way: a template in Pages or Numbers, or a form signed on paper and scanned. Keep them in a Finder folder per shoot day or per subject. MediaFlowSwift is built around the footage, not the schedule or the paperwork trail around it."
  - q: "What's the difference between a shot list and continuity notes in MediaFlowSwift?"
    a: "A shot list is a plan for footage you haven't shot yet, matched against what you've captured. The Scene Log tab records the slate details continuity depends on, for takes you already have: scene, shot type, take, camera angle and a Circle Take mark. Written notes come in separately through Import Field Notes. The Shot List tells you what's still missing; the Scene Log tells you what each take actually was."
  - q: "Can I import an existing shot list or field notes instead of retyping them?"
    a: "Yes. A shot list saved as CSV can be pasted into Import from CSV. Field notes, whether a plain-text file with a time and a line or a CSV with timestamp and note columns, go in through Import Field Notes, which matches them to clips by creation time and shows each match as Exact, Probable, Uncertain or Unmatched."
  - q: "Are Shot List and Scene Log edits covered by Undo?"
    a: "No. Edits made in the Scene Log tab, along with Shot List and Storyboard edits, aren't covered by Undo, so double-check a scene, take or camera angle before moving to the next clip."
---
# How to Manage Film Production Paperwork Digitally on a Mac

A shoot runs on more paperwork than people expect: a call sheet for who's where and when, release forms for anyone on camera, continuity notes so a scene matches itself across takes, and a shot list for what's still owed before you wrap a location. Some of that paperwork is about people and scheduling, and a Mac handles it the same way it handles any document. The rest, the paperwork that's really about the footage itself, is worth keeping next to the clips it describes instead of in a separate file nobody opens again. This guide covers both, and says plainly which is which.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Call sheets and release forms: paperwork about people, not footage

A call sheet and a release form don't describe a clip, they describe a shoot day and a person, and a Mac handles that kind of document the ordinary way: a template in Pages or Numbers, filled in and exported as a PDF, or a form signed on paper and scanned. Keep them in a Finder folder per shoot day or per subject, however you'd organize any other paperwork, and back that folder up the way you'd back up any document you can't afford to lose. MediaFlowSwift doesn't manage call sheets or release forms; it's built around the footage, not the schedule or the paperwork trail around it.

If a release form belongs to a specific interview subject, scanning it into the same folder as that person's clips at least keeps the two together on disk, even though MediaFlowSwift won't read the form itself.

## Shot lists: paperwork that belongs next to the footage

A shot list is different: it's a plan for footage you haven't shot yet, checked against footage you have. That's worth keeping somewhere that can do the checking for you, rather than on a clipboard you cross items off by hand.

MediaFlowSwift's Shot List does that matching. Choose Workflow → Plan & Deliver → Shot List… to build a list of planned shots, each with a description, an optional scene, an optional shot type (Wide, Medium, Close-Up, Over the Shoulder, Aerial and others) and a Required checkbox. If a shot list already exists as a spreadsheet, save it as CSV and paste its rows into Import from CSV…, so you don't have to retype it.

Once clips are in the project, Auto-Match Clips links each shot item to clips that match it by scene and shot type, and marks it Captured. At the end of a day, Mark Remaining as Missing closes out anything still outstanding, so the list says plainly what was actually covered.

## Continuity notes: paperwork that's really about matching takes

Continuity notes, the kind a script supervisor keeps, exist to catch the thing that breaks a cut: a prop in the wrong hand, a different line reading, a costume detail that changed between takes. MediaFlowSwift keeps the slate details and the written notes with the clip they're about, rather than on a separate page you have to cross-reference by timecode later.

The Scene Log tab records the slate details continuity depends on: a clip's scene, shot type, take, camera angle and a Circle Take mark. It has no box for written notes. Cmd+Shift+T increments the take number, the field that changes most often, without reaching for the mouse.

For free-text notes, such as the kind a script supervisor jots down in the moment, Import Field Notes… matches timestamped notes from a text or CSV file to the clips recorded at that same moment, by creation time. A plain-text note can be as simple as a time and a line, like "12:34 PM — great reaction shot"; a CSV file works the same way with a timestamp column and a note column. Matching confidence is shown as Exact, Probable, Uncertain or Unmatched, so you can see which notes landed on the right clip and which need a second look, and a TZ offset stepper corrects for a camera clock that drifted from your watch.

One honest limit: edits made in the Scene Log tab, along with Shot List and Storyboard edits, aren't covered by Undo. Double-check a scene, take or camera angle before moving to the next clip.

## Checking you got everything before you leave

A shot list and continuity notes are only useful read together: the Continuity pass builds a grid of scenes against camera angles from the Scene Log data already on your clips, and counts the takes in each cell. Choose Workflow → Analyze… and run it to see a scene with no footage from one angle, or far fewer takes from one camera, while the cast and crew are still there to fix it. It doesn't look at shot types. A missing close-up shows up in the Shot List instead, if you planned it there. Mark it Required and the footer warns you in red until it's captured.

See [How to Keep a Digital Shot List and Scene Log on a Mac](/guides/digital-shot-list-and-scene-log-on-mac/) for the Shot List, Scene Log and Continuity pass in full, step by step.

## Handing the paperwork off at the end of the day

Workflow → Plan & Deliver → Report, set to PDF or HTML, turns the whole project into a document you could hand to a producer alongside a call sheet. It opens with totals and clip counts by category and camera, then lists each clip with its filename, technical details, camera, notes and a thumbnail. The CSV format gives you rows and columns for a spreadsheet instead. The PDF and HTML reports don't list the scene, shot or take from the Scene Log.

For a report that follows the scenes, choose Workflow → Plan & Deliver → Generate Dailies. It organizes the footage by shooting day, can group it by scene, and highlights the circle takes. It saves as HTML, CSV or plain text.

Neither one touches your call sheets or release forms. They cover the footage in the project and nothing outside it.

## Read more

- [Shot List](/manual/organizing-media/#shot-list) — planning shots, importing a list from CSV, and matching captured clips to it
- [Import Field Notes](/manual/organizing-media/#import-field-notes) — matching timestamped notes to clips by creation time
- [Generating Reports](/manual/reports/#generating-reports) — the PDF, HTML and CSV formats, and what each contains
- [Dailies Report](/manual/reports/#dailies-report) — grouping by scene and camera, circle takes, and the output formats

## Other guides

- [How to Keep a Digital Shot List and Scene Log on a Mac](/guides/digital-shot-list-and-scene-log-on-mac/) — the Shot List, Scene Log and Continuity pass, step by step.
- [How to Create a Dailies Report and a Hand-Off File](/guides/dailies-report-and-hand-off-file-for-editor/) — a by-day report for a director, separate from the file your editor's software opens.
- [How to Organize Documentary Interview Footage on a Mac](/guides/organize-documentary-interview-footage-on-mac/) — tagging a subject's answers, which is where a signed release form usually belongs.

[All guides](/guides/) — the full list.

## Keep the footage paperwork with the footage

The Shot List, Scene Log, Continuity pass and reports described above are built into MediaFlowSwift. Download it and try the full version free for 14 days, on macOS 13 or later on an Apple silicon or Intel Mac.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

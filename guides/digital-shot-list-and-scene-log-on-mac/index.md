---
layout: guide
title: "How to Keep a Digital Shot List and Scene Log on a Mac"
description: "Build a shot list before you shoot, log each clip's scene and take as you capture it, then run Continuity to see what's still missing before you leave."
published: "2026-12-19"
updated: "2026-12-28"
permalink: /guides/digital-shot-list-and-scene-log-on-mac/
faq:
  - q: "What goes in a shot list?"
    a: "The plan you make before anyone presses record. Choose Workflow → Plan & Deliver → Shot List… and give each item a description, an optional scene, an optional shot type (Wide, Medium, Close-Up, Extreme Close-Up, Over the Shoulder, POV, Aerial, Insert, Establishing, Other) and a Required checkbox. A shot list already planned in a spreadsheet can be pasted in with Import from CSV."
  - q: "How do I log scene, shot type, take and camera angle as I shoot?"
    a: "Once a clip is in the project, the Scene Log tab holds its scene, shot type, take, Camera angle and Circle Take, separate from the Edit tab's category, rating and tags. Cmd+Shift+T increments the take number, the field that changes most often as you shoot."
  - q: "How do I match captured clips back to the plan?"
    a: "Auto-Match Clips links clips whose Scene Log scene and/or shot type match each uncaptured item and marks it Captured. At the end of a shoot day, Mark Remaining as Missing flips every Pending item to Missing, giving you a plain record of what was shot and what wasn't."
  - q: "How do I check I got every angle before I leave a location?"
    a: "Run the Continuity pass: choose Workflow → Analyze… and click Run on the Continuity row. It builds a grid of scenes against cameras from the Scene Log data on your clips and counts the takes in each cell, so a scene with no footage from one angle, or far fewer takes from one camera, turns up while you can still get it."
  - q: "Can I find clips by scene later?"
    a: "Yes. Scene is one more way to filter and search the project, alongside category, camera and tags, and the search field reaches the same data with a scene:\"Scene 4\" chip."
---
# How to Keep a Digital Shot List and Scene Log on a Mac

To keep a digital shot list and scene log on a Mac, build your shot list in MediaFlowSwift before you shoot, log each clip's scene, shot type, take and camera angle in the Scene Log tab as you capture it, then run the Continuity pass to see which angles are still missing before you leave a location. Matching captured clips back to the plan, and checking coverage, both happen inside the project.

A lot of shoots still run this on paper instead: a shot list on a clipboard, a scene log in someone's notebook. MediaFlowSwift keeps it with the footage it belongs to, with no spreadsheet or clipboard.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What goes in a shot list?

A shot list is the plan you make before anyone presses record. MediaFlowSwift keeps it next to the footage it belongs to, not on paper:

> The Shot List tracks the shots you planned against the clips you captured. Choose Workflow → Plan & Deliver → Shot List…. Each item has a description, an optional scene, an optional shot type (Wide, Medium, Close-Up, Extreme Close-Up, Over the Shoulder, POV, Aerial, Insert, Establishing, Other), and a Required checkbox.

If you already planned a shoot in a spreadsheet, you don't have to retype it:

> Import from CSV… — Paste rows of description, scene, shot type, required (true/false); a header row is detected automatically

## How do I log scene, shot type, take and camera angle as I shoot?

Once a clip is in the project, the Scene Log tab is where its production details go, separate from the Edit tab's category, rating and tags:

> Scene Log — Scene, shot type, take, Camera angle and Circle Take for the selected clip

A keyboard shortcut speeds up the one field that changes most often, the take number:

> `Cmd+Shift+T` — Increment Take (Scene Log tab)

## How do I match captured clips back to the plan?

A shot list is only useful if it tracks which planned shots are actually in the can. MediaFlowSwift can do that matching for you, from the Scene Log data you've already logged:

> Auto-Match Clips — Links clips whose Scene Log scene and/or shot type match each uncaptured item and marks it Captured

At the end of a shoot day, close out whatever's left:

> Mark Remaining as Missing — Flips every Pending item to Missing at the end of the day

That gives you a plain record of what was shot and what wasn't, without anyone re-typing a checklist from memory.

## How do I check I got every angle before I leave a location?

A shot list tells you what you planned; the Continuity pass tells you what your coverage actually looks like, scene by scene:

> The Continuity pass shows whether every scene is covered from every angle, so you can decide on a pickup before you leave a location. Choose Workflow → Analyze… and click Run on the Continuity row. MediaFlow builds a grid of scenes (rows) against cameras (columns) from the Scene Log data on your clips and counts the takes in each cell. The column for a clip comes from its Camera angle in the Scene Log; when that is empty, its camera is used.

That's the moment to notice a scene with no footage from one angle, or far fewer takes from one camera, while the location and the cast or crew are still in front of you.

## Can I find clips by scene later?

Once scenes are logged, they're one more way to filter and search the project, alongside category, camera and tags:

> Scene — Pick a scene logged in the Scene Log

The search field reaches the same data with a chip:

> Tag and Scene — the whole tag or scene, capitals aside (tag:sunset, scene:"Scene 4")

## What happens to the scene log when I hand off to an editor?

The scene, shot, take and camera angle you logged travel with the clip into a CSV handoff:

> NLE Template Export → CSV (Universal) (.csv) — One row per clip: bin, filename, duration in seconds, category, camera, place and coordinates, plus the scene, shot, take, camera angle, circle take, rating, select status, favorite, notes, tags and audio-quality columns you leave on. No file paths.

The EDL CSV export, built for Resolve and Premiere's bin-style columns, is honest about where it doesn't carry this data over:

> Report → EDL CSV (Resolve / Premiere) (.csv) — One row per clip with bin-style column names: Tape Name (the camera), Clip Name, Comment (the notes), Scene (holds the category), Shot/Take (holds the tags), Duration (at the clip's own frame rate), File Path, File Size, Resolution, Codec, Frame Rate, Rating and Select Status. Scene, shot and take numbers from the Scene Log are not in it.

If your editor needs the Scene Log's own scene, shot, take and camera angle columns rather than the category/tags fields EDL CSV repurposes, use NLE Template Export's CSV (Universal) instead.

## One honest limit: Scene Log and Shot List edits don't undo

Most metadata changes in MediaFlowSwift, like setting a category or a rating, can be undone with Cmd+Z. The manual lists what Undo doesn't reach, and the Scene Log is on that list:

> Not Undoable: … Edits made in the Scene Log tab, and Shot List and Storyboard edits …

Double-check a scene, take or camera angle before you move to the next clip. There's no undo to fall back on if you log it wrong.

## Read more

- [Shot List](/manual/organizing-media/#shot-list) — planning shots, importing a list from CSV, and matching captured clips to it
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — the scene chip, and every other way to narrow the clip list
- [NLE Template Export](/manual/reports/#nle-template-export) — the full set of columns a CSV handoff can carry, Scene Log fields included

## Other guides

- [How to Create a Dailies Report and Hand-Off File on a Mac](/guides/dailies-report-and-hand-off-file-for-editor/) — a by-day report for a director, and a separate export for your editor's software.
- [How to Organize Documentary Interview Footage on a Mac](/guides/organize-documentary-interview-footage-on-mac/) — tagging subjects and finding an answer later by what was said.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — keeping a main camera, a GoPro and a drone apart by camera angle.
- [How to Manage Film Production Paperwork Digitally on a Mac](/guides/manage-film-production-paperwork-digitally-mac/) — call sheets, release forms and the rest of the paperwork a shoot runs on, and which of it MediaFlowSwift tracks.

[All guides](/guides/) — the full list.

## Put it to work on your own shoot

The Shot List, Scene Log and Continuity pass described above are built into MediaFlowSwift. [Download it](/download.html) and try the full version for 14 days — no card required, macOS 13 or later on an Apple silicon or Intel Mac.

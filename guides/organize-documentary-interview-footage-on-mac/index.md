---
layout: guide
title: "How to Organize Documentary Interview Footage on a Mac"
description: "Tag interviews by subject, keep A-roll apart from B-roll, and find any answer later by searching what was said, all in MediaFlowSwift."
published: "2026-12-12"
updated: "2026-12-21"
permalink: /guides/organize-documentary-interview-footage-on-mac/
faq:
  - q: "Does MediaFlowSwift transcribe interviews automatically?"
    a: "Run it yourself with Workflow → Analyze… → Transcribe, or open one clip's Transcript tab and click Transcribe This Clip. It uses Apple's speech recognition, on this Mac by default, and nothing is sent anywhere unless you turn on online recognition in Settings › Privacy for a language this Mac has no on-device model for."
  - q: "Can I find every clip where one interview subject answered a specific question?"
    a: "Tag each subject's clips with their name and transcribe them, then type tag:\"subject name\" said:\"the phrase\" in the toolbar search field. Chips of different kinds must all match, so the list shows only that subject's clips where those words are spoken, in that order. Spoken-word chips search the open project only."
  - q: "How do I keep an interview apart from the B-roll shot the same day?"
    a: "Give the interview clips the Interview category and the B-roll clips the B-roll category. Each clip has one category, and when you organize media the category name becomes the folder, so the two never mix on disk."
  - q: "Will my subject tags and categories survive the hand-off to my editor?"
    a: "With NLE Template Export to Final Cut Pro, yes: tags, star ratings and Hero, Maybe or Reject travel as keywords, and events and keyword collections are built from the fields you choose, such as category for events and camera for keyword collections. An EDL carries no tags or select status, and its rating and notes comment lines don't import, so use NLE Template Export or Report → FCPXML when your subject tags and selects need to travel with the footage."
---
# How to Organize Documentary Interview Footage on a Mac

To organize documentary interview footage on a Mac, import each day's cards into MediaFlowSwift, set every interview clip's category to Interview, and tag it with the subject's name. Transcribe the clips, and later you can search across every interview at once for a word or phrase someone said, not just a filename. B-roll shot the same day gets its own category, so it never mixes with the interviews in your folders.

Next: telling interview clips apart from B-roll, tagging by subject, finding a specific answer later, and sending your organization on to an editor.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-documentary-interview-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's different about interview footage?

A documentary shoot usually mixes two kinds of clip: long, static interview takes, and shorter B-roll cutaways filmed around them, sometimes on a second camera the same day. MediaFlowSwift's default categories already include one for each: Interview and B-roll, alongside A-roll, Time-lapse, Behind the Scenes, Outtake and the rest.

Set an interview clip's category to Interview and a cutaway's to B-roll. Each clip carries exactly one category, and the category name becomes a folder at the destination when you organize media, so the two kinds of footage end up in separate folders without any renaming on your part.

## How do I import a day of interviews without losing track of who's who?

Import each card the normal way: File → Import…, pick the card under Source, review the file list, and set the Camera picker to the camera that shot it before you click Import Selected. Every file is checked as it copies:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

If you record two subjects on the same day with the same camera, import each subject's card separately and tag right after, before the next import mixes the clips together in the list.

## How do I tag footage by interview subject?

Categories sort footage by what it is. Tags are a different, free-form tool for who or what a clip is about, and a clip can carry more than one:

> Tags are free-form labels you can attach to clips. Unlike categories (one per clip), you can have multiple tags per clip.

Select a subject's interview clips, open the Edit tab, and type their name into the tag field. With several clips selected, Add Tags applies the tag to all of them at once. Tag the B-roll that belongs with a subject the same way, for example `maria chen` on both her interview and the cutaways you shot of her at work, so one `tag:"maria chen"` chip finds everything about her regardless of category.

## How do I find a specific answer again later?

Once the day is tagged and transcribed, the toolbar search field (Cmd+F) answers both questions you'd ask:

- **"Which clips are these?"** — typed words match file name, notes, tags, category, camera and scene, and a chip such as `tag:"maria chen"` or `cat:interview` asks for one value exactly
- **"What did she actually say?"** — a spoken-word chip such as `said:"grew up"` finds the clips whose transcript has those words in that order

Transcribe the day's interviews first, either the whole project with Workflow → Analyze… → Transcribe, or one clip at a time from its Transcript tab. Transcription runs on this Mac by default:

> Speech is recognized on this Mac. Apple's online recognition is used only if you turn it on in Settings › Privacy, and only for a language this Mac has no on-device model for.

Chips of different kinds must all match, so `tag:"maria chen" said:"grew up"` shows only her clips where she says it. To see the matching lines themselves, open any clip's Transcript tab, type the words into its Search field and tick All clips: MediaFlowSwift lists every matching line across the project, and clicking one selects that clip. Speech recognition mishears names and places more than ordinary words, so correct a line once you're happy with the pass — Transcribe Again throws corrections out along with the rest of the transcript.

## How do I review answers and pick the best takes?

Rate each answer 1 to 5 stars, or mark it Hero, Maybe or Reject, from the Rating column, the inspector, or the keyboard shortcuts:

> Cmd+Shift+H — Mark as Hero
> Cmd+Shift+M — Mark as Maybe
> Cmd+Shift+K — Mark as Reject

Hero marks the strongest answers, Maybe the ones worth a second look, and Reject the takes you're sure you won't use. A `select:hero` or `rating:4` chip in the toolbar search brings every subject's best answers together in the project, or in every project of a shared database with All Projects chosen, so you can see your strongest material from every interview before you start cutting.

## How do I hand interviews off to an editor with the organization intact?

A dailies report is for a producer to read; Workflow → Plan & Deliver → Generate Dailies builds one by shooting day, with ratings and notes included. For your editor's software, the file and the fields it carries depend on the target:

- **Final Cut Pro** — NLE Template Export, Final Cut Pro target. Tags, star ratings and select status travel as keywords, events and keyword collections are built from the fields you choose, such as category for events and camera for keyword collections, and 4-star-and-up or Hero clips arrive as Final Cut favorites, so a subject's name and their best answers are still findable inside Final Cut
- **DaVinci Resolve** — the same FCPXML with Create timeline of all clips left on (Resolve's File → Import → Timeline brings in a timeline with every clip, linked to its file), or the DaVinci Resolve target's EDL, which carries no tags or select status: "An EDL carries no file paths, so the editor must already have the clips to match the cuts against. Tags, select status and audio flags are not in the file at all"
- **Any other tool** — NLE Template Export's CSV target, or Report → CSV

If your subject tags and ratings matter to the edit, use NLE Template Export, not an EDL.

## Read more

- [Working with Categories](/manual/tags-categories/#working-with-categories) — the built-in Interview category and how Organize Media files by it
- [Working with Tags](/manual/tags-categories/#working-with-tags) — adding, batch-adding and removing free-form tags
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including tag and category
- [Speech Transcription](/manual/organizing-media/#speech-transcription) — transcribing, correcting and exporting a transcript, in full
- [Star Ratings & Selects](/manual/managing-clips/#star-ratings--selects) — Hero, Maybe and Reject, and how they export to Final Cut
- [Choosing an Export for Your Editor](/manual/reports/#choosing-an-export-for-your-editor) — what each hand-off format carries, in full

## Other guides

- [How to Find a Clip by What Was Said in It on a Mac](/guides/search-video-by-what-was-said/) — the Transcript tab's search across every clip, in full.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and marking clips with the keyboard.
- [How to Create a Dailies Report and Hand-Off File on a Mac](/guides/dailies-report-and-hand-off-file-for-editor/) — sending a producer a report and an editor a hand-off file.
- [How to Organize Wedding and Event Videography Footage on a Mac](/guides/organize-wedding-event-footage-on-mac/) — keeping several cameras and parts of a day apart, the same way.
- [How to Organize Podcast Video Footage on a Mac](/guides/organize-podcast-video-footage-on-mac/) — naming cameras by role instead of tagging by subject, and finding a highlight quote the same way by what was said.
- [How to Keep a Digital Shot List and Scene Log on a Mac](/guides/digital-shot-list-and-scene-log-on-mac/) — logging the scene, take and camera angle for each clip as you shoot, and checking coverage before the subject leaves.

[All guides](/guides/) — the full list.

## Organize your own interview footage

Checked imports, categories and tags for every clip, and search across every transcript are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-documentary-interview-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

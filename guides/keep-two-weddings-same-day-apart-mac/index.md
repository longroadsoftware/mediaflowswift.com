---
layout: guide
title: "How to Keep Two Weddings Shot the Same Day Apart on a Mac"
description: "Two of your teams each cover a wedding on the same Saturday. One project per couple, or a tag in a shared database, keeps the two days' footage from mixing on one Mac."
published: "2026-12-28"
updated: "2026-12-28"
permalink: /guides/keep-two-weddings-same-day-apart-mac/
howto_name: "How to keep two weddings shot on the same day apart on a Mac"
howto_steps:
  - 'Before the day, create one project for each wedding and name the file for the couple, for example "2026-06-13 Smith Wedding.vpm" and "2026-06-13 Jones Wedding.vpm"'
  - 'Check the project''s title bar before importing any card, so each team''s cards land in that couple''s project rather than the other one'
  - 'Import each card with File → Import…, with the Camera picker set to the shooter or role that shot it, for example "Smith – Ceremony" or "Jones – Second Shooter"'
  - 'Once clips are categorized, run Organize Media in each project, so each wedding gets its own Destination/Category/Camera folder layout'
  - 'If you also want to search both weddings together later, for example by venue, connect the shared database and tag every clip with the couple''s name, such as tag:smith-wedding, before Organize Media'
faq:
  - q: "Why doesn't searching by date keep the two weddings apart?"
    a: "Because shot: only knows the calendar day, not which client. shot:2026-06-13 finds every clip shot that Saturday, from both weddings, with no way to tell Smith's ceremony from Jones's. Date search splits one wedding's Saturday from another Saturday; it was never meant to split two weddings on the same one."
  - q: "Do I need two separate projects, or can a tag do it in one?"
    a: "Either works. A separate project for each wedding keeps the two from mixing in the first place, the same way a project keeps any job's footage apart, and it's the simpler choice if you never need to search both at once. A shared project, with a tag such as tag:smith-wedding added to every clip right after import, works too, and lets you search both weddings together later. Pick the project-per-wedding route unless you already know you'll want that."
  - q: "How do I make sure a second shooter's card lands in the right wedding's project?"
    a: "Name each project for its couple before the day starts, and glance at the title bar before you click Import Selected, the same way you'd check which folder you're saving into. Nothing in MediaFlowSwift knows which wedding a card belongs to; that's a step you do by reading the project's name, not something the app checks for you."
  - q: "Can both teams search across both weddings later, say by venue?"
    a: "Yes, if you used one shared project with a tag per couple, or a shared database across two separate projects. With a shared database, choose Edit → Search All Projects… (Cmd+Shift+F) and add your tag, camera or category chip, and it searches every project connected to that database, not just the open one. On a single Mac, the Setup Wizard makes that database for you unless you say no. Either way the two projects stay separate, and an ordinary search stays in the open one. Search All Projects only reaches across them when you choose it."
  - q: "Can I erase both teams' cards once each wedding is organized?"
    a: "Use Clear Card, not Finder. A card with a DCIM folder, such as a GoPro's or a drone's, has Clear Card delete only the clips it has read back in full from the organized copy and matched. A card where the camera keeps its own list of clips, such as a Sony or Canon body, isn't touched file by file; Clear Card checks the whole card and tells you when it's safe to format from the camera's menu. With the shared database connected, Clear Card matches a card against the clips of every project. Without it, only the open project is searched, so open the project that card was imported into first. A card from the other wedding reads \"Not imported\" and is kept."
---
# How to Keep Two Weddings Shot the Same Day Apart on a Mac

To keep two weddings shot on the same Saturday apart on a Mac, give each wedding its own MediaFlowSwift project, named for the couple, and import each team's cards into that couple's project. A shared project with a tag for each couple works too, if you want to search both later. Date search alone can't tell two same-day weddings apart, because shot:2026-06-13 finds every clip from that Saturday regardless of which couple it belongs to.

Next: why the date chip doesn't solve this, how to set up one project per wedding, the shared-database option if you'd rather search both weddings together later, and how to keep a second shooter's card from landing in the wrong one.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Why doesn't the date chip handle this?

Every clip carries the date it was shot, and `shot:2026-06-13` or a date range finds clips from that day fine when there's only one job on the calendar. A studio with two teams out on the same Saturday runs into a different problem: both weddings' clips carry the same date, and nothing about the date itself says which couple a clip belongs to. The date chip was built to tell one Saturday from another, not to split one Saturday in two.

This is the same gap a studio runs into shooting two listings the same afternoon, or a solo team shooting two gigs back to back: whatever tells two jobs apart has to be something other than the date, because the date is identical on both. For a wedding studio with two teams, that means either a separate project or a tag.

## How do I set up one project per wedding?

The whole routine, start to finish:

1. Before the day, create one project for each wedding and name the file for the couple, for example "2026-06-13 Smith Wedding.vpm" and "2026-06-13 Jones Wedding.vpm"
2. Check the project's title bar before importing any card, so each team's cards land in that couple's project rather than the other one
3. Import each card with File → Import…, with the Camera picker set to the shooter or role that shot it, for example "Smith – Ceremony" or "Jones – Second Shooter"
4. Once clips are categorized, run Organize Media in each project, so each wedding gets its own Destination/Category/Camera folder layout
5. If you also want to search both weddings together later, for example by venue, connect the shared database and tag every clip with the couple's name, such as tag:smith-wedding, before Organize Media

A project is a single file that holds the clip list, categories, tags and ratings for one job; it doesn't hold the media itself, so there's no cost to starting one for every wedding on the books.

If you've already set up a category list for a wedding day, such as Getting Ready, Ceremony, Cocktail Hour, Reception and Toasts, click Also use for new projects once in Settings › Categories, and every new project, including Jones's, starts with the same list instead of making you retype it.

Open the right project before you import each team's cards, and check the title bar first. Nothing in MediaFlowSwift knows a card is from the Smith wedding rather than the Jones wedding; that's a fact you carry in your head, or on a card label, not something the app reads off the card. To import a card, choose File → Import… and pick Cards & drives under Source. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files. Look over the file list, untick anything you don't want, set the Camera picker to the shooter or role that shot this card, for example "Smith – Ceremony" or "Smith – Second Shooter", and click Import Selected.

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Once a wedding's cards are in and categorized, choose Workflow → Organize Media… in that project. Clips are copied into Destination / Category / Camera / Filename, so a ceremony clip lands in a path like `Smith Wedding/Ceremony/Smith – Ceremony/C0042.MP4`, entirely separate from anything in the Jones project. Two projects, run one at a time, never share a folder unless you point them at the same destination yourself.

## What if I'd rather search both weddings together?

Some studios want to find, say, every ceremony clip shot at one venue across every wedding they've covered there, which a project-per-wedding setup doesn't give you on its own. The other option is one shared project for both teams' footage, with a tag added to every clip for the couple it belongs to: `tag:smith-wedding` on everything from the Smith wedding, `tag:jones-wedding` on everything from the Jones wedding, added in the Edit tab right after each import, before Organize Media runs.

After that, `tag:smith-wedding cat:ceremony` finds only Smith's ceremony clips out of a shared project holding both weddings, and dropping the tag finds everything from both. If you keep the two weddings in separate projects instead but still want to search across them later, connect the shared database and choose Edit → Search All Projects… (Cmd+Shift+F); it searches every project connected to that database, not just the one that's open, so the same venue tag or camera name finds clips in both the Smith and Jones projects at once. You may already have that database, because on a single Mac the Setup Wizard makes one unless you say no (Settings › Storage shows it). Having it doesn't mix the two weddings. Each project keeps its own clip list, and Search All Projects only reaches across them when you choose it.

## How do I keep a second shooter's card from landing in the wrong wedding?

The risk is having the wrong project open when a card goes in. A few habits make that hard to get wrong even on a day with two teams and four or five cards each:

- Name both projects for their couples before either team shoots a frame, so there's never a moment where you're deciding what to call a project while a card is already in the reader.
- Glance at the title bar before clicking Import Selected, the same way you'd check which folder you're saving a file into.
- Keep each wedding's cards in their own labeled pouch or case through the day, so a card never gets mixed into the wrong team's stack before it even reaches a Mac.

Importing never deletes anything from a card, so if a card does go into the wrong project by mistake, nothing is lost; you just need to notice before you run Clear Card. [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) covers what happens if a card gets imported twice while you sort that out.

## Can I erase both teams' cards once each wedding is organized?

Use Clear Card, not Finder. If you don't have the shared database connected, open the project that card was imported into first. What it does depends on the card. On a card with a DCIM folder, such as a GoPro's or a drone's, Clear Card deletes only the clips it has read back in full from the organized copy and found to match:

> "Verified at destination" — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

On a card where the camera keeps its own list of clips, such as a Sony A7III's or FX3's, Clear Card deletes nothing file by file, because that would leave the camera's own list wrong. It checks every clip on the whole card instead, and once every clip has a matching organized copy, it says "Safe to format this card in the camera." Which projects Clear Card checks depends on the shared database. With it connected, a card is matched against the clips of every project, so a Jones card can read "Verified at destination" even while Smith's project is open. Don't count on Clear Card to tell you the wrong project is open. What it will delete doesn't change: only clips with an organized copy that reads back in full and matches. Without the database, only the open project is searched, so a Jones card reads "Not imported" from Smith's project and every clip on it is kept.

## Read more

- [Project Management](/manual/project-management/) — what a project file holds, and why media itself lives outside it
- [Working with Categories](/manual/tags-categories/#working-with-categories) — adding, saving and reusing a project's category list
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including tag, camera and date
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [How to Organize Wedding and Event Footage on a Mac](/guides/organize-wedding-event-footage-on-mac/) — keeping one wedding's ceremony, reception and toasts apart, before you worry about a second wedding the same day.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — the camera-by-camera import routine this guide builds on, for any multi-camera event.
- [How to Organize Real Estate and Airbnb Listing Video Footage on a Mac](/guides/organize-real-estate-airbnb-listing-footage-on-mac/) — the same same-day, two-jobs problem, for two properties shot the same afternoon instead of two weddings.
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — what happens if a card gets imported twice while you untangle a mix-up.
- [How to Organize Podcast Video Footage on a Mac](/guides/organize-podcast-video-footage-on-mac/) — the same one-project-per-job versus shared-database-and-tag choice, for one episode apart from the next.

[All guides](/guides/) — the full list.

## Keep your two weddings apart from the first card in

A project for each couple, checked imports with every shooter under their own camera name, and a tag and a shared database if you ever want to search two weddings at once, are all built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

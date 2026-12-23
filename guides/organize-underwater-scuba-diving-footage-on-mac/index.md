---
layout: guide
title: "How to Organize Scuba Diving and Underwater Footage on a Mac"
description: "Import a dive card with every copy checked, keep one camera's many dives apart with tags instead of GPS, and sort the clips into Category and Camera folders."
published: "2026-12-06"
updated: "2026-12-20"
permalink: /guides/organize-underwater-scuba-diving-footage-on-mac/
howto_name: "How to import footage from a day of diving on a Mac"
howto_steps:
  - 'Choose File → Import…'
  - 'Under Source, pick Cards & drives. A single connected card is picked for you'
  - 'MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files'
  - 'Review the file list and untick anything you don''t want'
  - 'Set the Camera picker to the housing''s camera. If it isn''t listed, click New camera… and name it, for example "GoPro Dive Housing"'
  - 'Click Import Selected'
faq:
  - q: "Does MediaFlowSwift tag underwater clips with the dive site automatically?"
    a: "No. GPS needs a clear view of the sky, and a camera underwater has none, so there is no fix at depth. A dive clip has either no GPS data at all, or only a fix taken at the surface, so the Shoot Map and Place names show it at the boat or shore, not the dive site. Tag each dive with the site's name yourself after import."
  - q: "How do I keep two dives on the same camera apart, if the camera name is the same for both?"
    a: "Select each dive's clips after import and give them a tag, such as dive-1 or the site's name. The camera folder stays one folder for the whole trip; tags, not folders, are what tells one dive from another."
  - q: "Does MediaFlowSwift import a GoPro's low-res proxy and thumbnail files from a dive card?"
    a: "No. A GoPro's LRV and THM files are left out of the import without being counted, because they are the camera's own bookkeeping, not footage. Clear Card deletes them together with the .MP4 they share a name with."
  - q: "Can I erase the card between dives on a boat?"
    a: "Use Clear Card. It deletes only clips whose organized copy it has read back in full and found to match. If you haven't organized that dive's import yet, its clips read as not yet verified and are kept."
---
# How to Organize Scuba Diving and Underwater Footage on a Mac

To organize scuba diving or underwater footage on a Mac, import the card in MediaFlowSwift with the Camera picker set to your housing's camera, then run Organize Media. Every clip is copied into a folder for its category and a folder for its camera, and every copy is checked against the card. Because GPS doesn't reach underwater, you tag each dive by hand instead of relying on the map; the rest of the routine is the same checked import and organize as any other card.

Next: what's on a dive card, how to import several dives from one trip without mixing them up, why there's no GPS to rely on at depth, and how to clear the card safely between dives.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-underwater-scuba-diving-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What's on an underwater camera's card?

Most underwater video comes from an action camera, such as a GoPro, in a waterproof housing. The card holds the same kinds of files a GoPro always writes: your .MP4 clips, and small files the camera keeps for its own use beside them, such as a .LRV proxy and a .THM thumbnail. MediaFlowSwift's import skips those quietly:

> Two kinds are left out without being counted: hidden files, and the small files a camera or phone writes for its own use beside the clips, because they are the card’s bookkeeping rather than footage: a GoPro’s LRV and THM, a DJI drone’s LRF and SRT, …

So the list you review on import is just your footage. A long dive the camera split into chapter files, such as GX012324 and GX022324, shows each chapter as its own row to review; sort the list by Filename to keep a recording's chapters together. Once imported, the clip Table shows the recording as one row with a label such as "2 chapters · 24:10", and it stays together whatever column you sort by.

Some divers use a 360° housing instead, such as an Insta360. MediaFlowSwift doesn't import its .insv files; export to MP4 in the maker's own software first, the same as for 360° footage shot above water. [How to Organize Insta360 and 360° Camera Footage on a Mac](/guides/organize-insta360-footage-on-mac/) covers that export step and what MediaFlowSwift does with the MP4 afterwards.

## How do I import footage from a day of diving?

Put the card in a reader, or the Mac's SD slot, and follow these steps from the manual:

1. Choose File → Import…
2. Under Source, pick Cards & drives. A single connected card is picked for you
3. MediaFlowSwift scans the card, including its subfolders, for video, photo and audio files
4. Review the file list and untick anything you don't want
5. Set the Camera picker to the housing's camera. If it isn't listed, click New camera… and name it, for example "GoPro Dive Housing"
6. Click Import Selected

A day with several dives on the same card and the same camera comes in as one import; you'll tell the dives apart with tags, covered next. Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac’s memory, and compares the two.

Importing never deletes anything from the card. If you offload the card again after a second day with the same shots still on it, a file already in the project with the same name and exactly the same size is marked Duplicate and skipped. [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) explains exactly what counts as a match.

## How do I keep each dive separate once it's imported?

One housing camera shoots every dive on a trip, so the Camera folder holds the whole trip, not one dive. After the import, select the clips from one dive and open the Edit tab to add a tag, such as `dive-1` or the site's name, for example `blue-hole`. With several clips selected, Add Tags adds it to all of them at once. A chaptered recording's row in the Table is its first chapter only, so click the arrow at the left of the row and select the other chapters too. Tag each dive before you organize, while it's still clear in your head which clips belong to which dive.

Then choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, and checks every copy:

> The layout is Destination / Category / Camera / Filename.

So a reef clip ends up in a path like `Dive Trip/B-roll/GoPro Dive Housing/GX012324.MP4`, with every dive from that camera in the same camera folder. The tags you added are what separates one dive from the next later, not the folder.

## Why can't the Shoot Map place my dives?

GPS needs a clear view of the sky to get a fix, and a camera inside a housing underwater has none. So a dive clip has either no GPS data at all, or only a fix the camera took at the surface, right before or after the dive. With no GPS data, the Shoot Map and Place names have nothing to place it with. With a surface fix, they place it at the boat or the shore, not the dive site. Either way, tag the dive site yourself. [How to Find Where Each Clip in Your Project Was Filmed](/guides/find-where-footage-was-filmed-shoot-map/) covers what the map needs and what it sends to Apple when you do have clips with GPS, such as the topside footage from the same trip.

For the dive site itself, the tag you added after import is what finds it again.

## How do I find one dive's clips again later?

Use the toolbar search field (Cmd+F). Search chips narrow the list to exactly what you want:

- `tag:dive-1` or `tag:blue-hole` finds one dive by the tag you gave it
- `camera:"gopro dive housing"` finds every clip from that camera, every dive
- `shot:2026-11-01..2026-11-07` finds clips shot during the trip's dates

Chips of different kinds must all match, so `camera:"gopro dive housing" tag:blue-hole` finds only that dive's clips from that camera.

## Can I erase the card between dives?

Use Clear Card, not Finder. When the clips came from a card, Clear Card's review opens as soon as you click Done after Organize Media. It deletes only the clips whose organized copy it has read back in full and found to match:

> “Verified at destination” — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

If you haven't organized a dive yet, its clips read as not yet verified and Clear Card leaves them. A GoPro's .LRV and .THM files are deleted together with the .MP4 they belong to. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Questions people ask

**Does MediaFlowSwift tag underwater clips with the dive site automatically?** No. GPS needs a clear view of the sky, and a camera underwater has none, so there is no fix at depth. A dive clip has either no GPS data at all, or only a fix taken at the surface, so the Shoot Map and Place names show it at the boat or shore, not the dive site. Tag each dive with the site's name yourself after import.

**How do I keep two dives on the same camera apart, if the camera name is the same for both?** Select each dive's clips after import and give them a tag, such as dive-1 or the site's name. The camera folder stays one folder for the whole trip; tags, not folders, are what tells one dive from another.

**Does MediaFlowSwift import a GoPro's low-res proxy and thumbnail files from a dive card?** No. A GoPro's LRV and THM files are left out of the import without being counted, because they are the camera's own bookkeeping, not footage. Clear Card deletes them together with the .MP4 they share a name with.

**Can I erase the card between dives on a boat?** Use Clear Card. It deletes only clips whose organized copy it has read back in full and found to match. If you haven't organized that dive's import yet, its clips read as not yet verified and are kept.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Working with Tags](/manual/tags-categories/#working-with-tags) — adding and searching tags
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including tags and dates
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps
- [Privacy: What Leaves This Mac](/manual/setup-network/#privacy-what-leaves-this-mac) — what place names and maps send to Apple

## Other guides

- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — the same chaptered-recording and checked-import routine for a GoPro card above water.
- [How to Organize Insta360 and 360° Camera Footage on a Mac](/guides/organize-insta360-footage-on-mac/) — exporting 360° dive footage to MP4 after a checked copy.
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — what counts as a match if a card comes back out after a second day of diving.
- [How to Find Where Each Clip in Your Project Was Filmed](/guides/find-where-footage-was-filmed-shoot-map/) — the Shoot Map, and what it needs that an underwater clip doesn't have.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging dive clips once they're in.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second copy to make on the boat before a card goes back in the housing.

[All guides](/guides/) — the full list.

## Organize your own dive footage

Checked imports, tags and Category and Camera folders are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-underwater-scuba-diving-footage-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

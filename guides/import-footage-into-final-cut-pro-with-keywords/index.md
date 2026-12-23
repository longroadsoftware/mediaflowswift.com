---
layout: guide
title: "How to Import Footage into Final Cut Pro with Keywords on a Mac"
description: "NLE Template Export writes a Final Cut Pro file that brings your clips in sorted into events, with keywords, ratings, notes and camera names already on them."
published: "2026-12-21"
updated: "2026-12-21"
permalink: /guides/import-footage-into-final-cut-pro-with-keywords/
howto_name: "How to send organized clips to Final Cut Pro with keywords"
howto_steps:
  - 'Open a project with imported media'
  - 'Choose Workflow → Plan & Deliver → NLE Template Export'
  - 'Select the Final Cut Pro target'
  - 'Pick which field becomes Final Cut events and which becomes keyword collections, then set the clip filter and metadata options'
  - 'Click Preview to see the file MediaFlowSwift would write, if you like'
  - 'Click Export… and choose where to save the .fcpxml file'
  - 'In Final Cut Pro, choose File → Import → XML and pick that file'
faq:
  - q: "How do I get my clips into Final Cut Pro already organized?"
    a: "In MediaFlowSwift, choose Workflow → Plan & Deliver → NLE Template Export and select the Final Cut Pro target. Pick which field becomes events and which becomes keyword collections, set the clip filter and metadata options, then click Export… and save the .fcpxml file. In Final Cut Pro, choose File → Import → XML and pick that file."
  - q: "What arrives in Final Cut Pro as keywords?"
    a: "Your tags, the star rating (for example \"★★★★ (4)\"), the select status (Hero, Maybe or Reject), and the place name worked out from the clip's GPS coordinates (once you've turned on place names in Settings › Privacy). From the Scene Log, the scene (as \"Scene 12\", say) and the shot each get a keyword, and a circle take gets a Circle Take keyword. The take number and camera angle don't get keywords: they go in one marker at the start of the clip, along with the scene and shot. Metadata Options lets you switch off tags, ratings, audio flags and Scene/Shot (the Scene Log keywords and marker) if you don't want them. The place name, when a clip has one, isn't on that list, so it always goes along."
  - q: "Where do camera names end up in Final Cut Pro?"
    a: "Each clip's camera name becomes its Reel metadata. You can also choose Camera as the field for events or keyword collections, so an event or collection holds every clip from one camera."
  - q: "Do rejected clips show as rejected in Final Cut Pro?"
    a: "No. They arrive with a Reject keyword instead, so you can filter on it in Final Cut. Clips rated 4 or 5 stars, or marked Hero, arrive as Final Cut favorites."
  - q: "Why are some clips missing from the export?"
    a: "Clips set to Skip (don't copy) are always left out, whichever filter you pick, because they were never copied and Final Cut couldn't find their files. The message after the export says how many were left out. To send one, give it another category first. The clip filter (All Clips, Rated Only, Hero Only or Selected Only) can leave out others too."
---
# How to Import Footage into Final Cut Pro with Keywords on a Mac

To bring footage into Final Cut Pro with keywords already on it, choose Workflow → Plan & Deliver → NLE Template Export in MediaFlowSwift and select the Final Cut Pro target. It writes an .fcpxml file. Import that in Final Cut Pro with File → Import → XML, and your clips arrive sorted into events, with keywords, ratings, notes and camera names on them.

If you've already sorted and rated a shoot in MediaFlowSwift, you don't want to do it all again in Final Cut's browser. This export carries that work across. Here's what to set, and exactly what shows up on the other side.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-import-footage-into-final-cut-pro-with-keywords&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## How do I send my clips to Final Cut Pro?

> With the Final Cut Pro target it transfers your MediaFlow organization — categories, cameras, scenes, tags, ratings, and notes — so your clips arrive pre-organized and annotated.

1. Open a project with imported media
2. Choose Workflow → Plan & Deliver → NLE Template Export
3. Select the Final Cut Pro target
4. Pick which field becomes Final Cut events and which becomes keyword collections, then set the clip filter and metadata options
5. Click Preview to see the file MediaFlowSwift would write, if you like
6. Click Export… and choose where to save the .fcpxml file
7. In Final Cut Pro, choose File → Import → XML and pick that file

When the export finishes, a message names the file and stays until you close it, with a Show in Finder button. It also says how many clips went in, how many were left out, and how many have a file this Mac can't reach. Check that last number before you import, because Final Cut shows those clips as missing media until it can reach them.

## How are events and keyword collections chosen?

You decide. The export builds a Final Cut library named after your project (you can change the name), then two levels inside it:

- Events come from the field you pick to split clips up: Category (say A-roll, B-roll, Interview), Scene, Camera, Camera angle, Shooting Day, Tags or Location.
- Keyword collections come from a second field, which groups clips inside each event. Category events with Camera collections, for example, gives your A-roll event a collection each for the iPhone, the drone and the GoPro.

Each clip carries a keyword with its collection's name, so it shows up under that collection while staying in its event. A live preview at the bottom of the Final Cut section shows the Library → Events → Keywords tree before you export, using your project's real clips, so you can try a couple of combinations without opening Final Cut at all.

If your clips have GPS data, which phone and drone footage usually does, Location works at either level. Once you've turned place names on (see below), MediaFlowSwift can turn the coordinates into place names, so you can get an event per spot you filmed. Clips without GPS land under "Unknown Location".

Place names come from "Place names for GPS coordinates", which stays off until you turn it on in Settings › Privacy. Once it's on, run Workflow › Analyze… › Place names to name your clips. It sends the coordinates of each clip, or of the middle of a group of clips shot close together, rounded to about 110 m, to Apple, and nothing else about the clip. While it's off, clips show their coordinates instead of a name.

Create timeline of all clips is on unless you switch it off. It adds an "Edits" event with a Final Cut project that holds every clip end to end, in the order they're exported. Its size and frame rate follow what most of your clips use. Leave it on if the same file is going to DaVinci Resolve, which needs that timeline to import it.

## What comes across on each clip?

Each clip arrives with:

- A keyword for each of its tags, its star rating (like "★★★★ (4)"), its select status and, once you've turned on place names in Settings › Privacy, the place name worked out from its GPS coordinates.
- From the Scene Log, a keyword for the scene and one for the shot, plus a Circle Take keyword on circle takes.
- One marker at the start of the clip with the scene, shot, take and camera angle together, so the take number is there even though it has no keyword.
- A second marker if its sound was flagged low, clipping or silent.
- Its notes as a Final Cut comment and its camera name as Reel metadata. Clips rated 4 or 5 stars, or marked Hero, become Final Cut favorites.
- Its GPS coordinates, in the clip's metadata.

One thing that catches people out: a clip you rejected isn't marked rejected in Final Cut. It arrives with a Reject keyword instead, so filter on that keyword if you want those clips out of sight.

Every clip also starts at its camera's own timecode when the camera recorded one, and keeps its own frame rate, slow motion included. So Final Cut lines up with the real media and every marker falls on a frame.

## Choose what to send

Two settings decide how much goes across.

The clip filter picks which clips go in: All Clips, Rated Only, Hero Only, or Selected Only (the clips selected in your media list). Hero Only sends exactly the clips in the Hero list, however you marked them Hero, so it's the quick way to hand over just the keepers after a [review pass](/guides/review-and-pick-selects-on-a-mac/).

Metadata Options switches each kind of detail on or off: Notes, Scene/Shot, Ratings, Audio Flags and Tags. The camera and GPS coordinates aren't on that list, so they always go along, and so does the place name once a clip has one (that needs place names turned on in Settings › Privacy).

Whatever you pick, clips set to Skip (don't copy) are left out. MediaFlowSwift never copied them, so their files are still wherever they were imported, and Final Cut would only show them as missing. Give one a different category first if you do want it in the file.

## Is there a quicker version?

Yes. Workflow → Plan & Deliver → Export FCPXML… writes a plainer Final Cut file with no options to set: one event per category, each clip's keywords, marker, notes and camera, and a timeline of all clips. It names the file after your project with _markers on the end, and saves it in the project's folder unless you choose otherwise. Use it when one event per category is all you need. For anything else, NLE Template Export is the one.

## Read more

- [NLE Template Export](/manual/reports/#nle-template-export) — every option for the Final Cut Pro target, in full
- [Choosing an Export for Your Editor](/manual/reports/#choosing-an-export-for-your-editor) — which file to send to which editor, and what each one carries
- [Star Ratings & Selects](/manual/managing-clips/#star-ratings--selects) — how ratings and Hero, Maybe and Reject are set before you export

## Other guides

- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rate and tag clips first, so the keywords have something to say.
- [How to Create a Dailies Report and Hand-Off File on a Mac](/guides/dailies-report-and-hand-off-file-for-editor/) — a by-day report for a director, and which hand-off file suits Resolve or Premiere instead.
- [How to Keep a Digital Shot List and Scene Log on a Mac](/guides/digital-shot-list-and-scene-log-on-mac/) — log scene, shot and take as you shoot, so scene and shot reach Final Cut as keywords and all three, take included, land in a marker.
- [MediaFlowSwift vs Organizing in Final Cut Pro Libraries](/vs/final-cut-pro-libraries/) — what Final Cut does well for the edit, and where MediaFlowSwift helps around it.

[All guides](/guides/) — the full list.

## Start your next edit already sorted

NLE Template Export is built into MediaFlowSwift, the app this guide describes. [Download it](/download.html?src=guide-import-footage-into-final-cut-pro-with-keywords&med=guide) to try the full app for 14 days. No card needed, on an Apple silicon or Intel Mac running macOS 13 or later.

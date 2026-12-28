---
layout: guide
title: "How to Put Family Holiday Videos from Several Phones onto One Mac"
description: "Bring a holiday week of video from several family phones onto one Mac, keep each phone's clips apart, and find any day again before anyone clears a phone."
published: "2026-12-19"
updated: "2026-12-19"
permalink: /guides/family-holiday-videos-from-several-phones-on-mac/
howto_name: "How to get each phone's holiday videos onto a Mac"
howto_steps:
  - 'Connect it to the Mac by USB. Unlock it and tap Trust if it asks'
  - 'Choose File → Import… and choose iPhone in the Source picker'
  - 'Pick this phone in the Device picker under it'
  - 'Untick Photos under Bring in: if you only want the videos'
  - 'Click Import Selected'
faq:
  - q: "Can I import videos from several iPhones into the same project?"
    a: "Yes. Connect one phone at a time by USB, unlock it and tap Trust, then choose File → Import… and pick iPhone under Source and that phone under Device. Every phone's videos go into the same project, and each copy is read back and checked as it comes across."
  - q: "How do I keep track of whose phone shot which video?"
    a: "A phone import has no Camera picker, so set it straight after each import: add a name for each phone, such as Mom's iPhone, in Settings › Cameras, then select that phone's new clips, right-click, choose Set Camera and pick its name. The camera name becomes the clip's camera folder when you run Organize Media, and the sidebar's Cameras list shows each phone's clips with a count."
  - q: "Will the same video come in twice if two of us have it?"
    a: "If you plug the same phone in again, a video already in the project is marked Duplicate and skipped, matched by name, size and the date the phone reports. A video that was sent from one phone to another can come in once from each. Projects → Find Clips Added Twice… lists clips with the same checksum, or the same name, size and capture date, and lets you keep one."
  - q: "Can I find every video from Christmas morning, whichever phone shot it?"
    a: "Yes. Type shot:2026-12-25 in the search field (Cmd+F) and the list shows every clip shot that day, from every phone in the project. Add camera:mom to narrow it to one phone."
  - q: "Is it safe to delete the videos from the phones once they're on the Mac?"
    a: "Not straight away. Importing never deletes or changes anything on a phone, and an iPhone import makes one checked copy. Organize the clips, archive them to a second drive, and only then delete from the phone, in the Photos app. With iCloud Photos on, deleting on the phone deletes it from iCloud and the phone owner's other devices too."
---
# How to Put Family Holiday Videos from Several Phones onto One Mac

To get a holiday's worth of video off several family phones and onto one Mac, connect the phones one at a time and import each into the same MediaFlowSwift project with File → Import… and the iPhone source. Right after each phone, give its clips that phone's name with Set Camera. Then Organize Media files every clip into a folder for its category and a folder for that phone, each copy is checked, and you can find any day of the week with one search, whoever filmed it.

Next: getting each phone's videos across without Apple Photos, keeping the phones apart, catching the video that two people have, finding a morning or a moment later, and what to do before anyone deletes anything from their phone.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Why is a family holiday harder than one phone?

One phone is one import. A family week is four phones, four people, and the same morning filmed from three corners of the living room. The files all start with IMG_ and the numbers overlap from phone to phone. Put it all in one folder by hand and by the second phone you've lost track of whose is whose.

The plan is simple. One project for the holiday. One phone at a time. A name for each phone. Then one Organize at the end.

[How to Organize iPhone Video on a Mac](/guides/organize-iphone-video-on-mac/) goes deeper on a single phone: HEVC and ProRes, iCloud Photos, Cinematic videos. This guide is about getting several phones into one place without mixing them up.

## How do I get each phone's videos onto the Mac?

First, on each iPhone, open Settings, tap Apps, tap Photos, then tap Keep Originals. Without it, a phone that records HEVC may convert its videos to H.264 as it sends them. With it on, you get each file as the phone recorded it, with its date and place inside.

Then, for each phone:

1. Connect it to the Mac by USB. Unlock it and tap Trust if it asks
2. Choose File → Import… and choose iPhone in the Source picker
3. Pick this phone in the Device picker under it
4. Untick Photos under Bring in: if you only want the videos
5. Click Import Selected

Each video is copied to the place your imports go, a folder on this Mac or an external drive, not into a Photos library. Its checksum is taken as it comes across, and the whole copy is read back from the drive and compared. The import ends with a line such as "All 12 clips copied from the phone and checked." Importing never deletes or changes anything on the phone, so it's fine to hand it straight back.

Because every phone starts its numbering at IMG_0001, two phones will often have a video with the same name. Each one comes across into a folder of its own first, and a name that's already taken gets _1, _2 and so on, so one phone's IMG_4821 never lands on top of another's.

Before you start, check the space. An iPhone import doesn't begin unless the place it goes has room for the selected items plus 10 GB, and four phones of holiday video add up. If your Mac's disk is small, set Imports go to in Settings › Storage to an external drive.

If a video you know someone shot isn't in the list, iCloud Photos has probably kept only a small version on that phone. On that phone, choose Download and Keep Originals in Settings → Photos, keep it unlocked, on Wi-Fi and on power until it finishes, then click Refresh in the Import sheet. If a phone doesn't appear at all, unplug the cable, plug it back in and click Refresh. And if a phone still won't show up, copy its videos into a folder on the Mac and import that folder with Folder as the source.

## How do I keep track of whose phone shot what?

Before the first import, add a name for each phone in Settings › Cameras: "Mom's iPhone", "Sam's iPhone", "Grandpa's iPhone". A phone import has no Camera picker, so straight after each phone, while you still know which clips are whose, select its new clips, right-click, choose Set Camera, and pick its name. (It's the one dull step in this guide. It's also the one that saves the most hunting later.)

Now the sidebar's Cameras list shows each phone with how many clips came from it, and a click shows just those. Typing `camera:sam` in the search field does the same.

When every phone is in, choose Workflow → Organize Media… and confirm. Each clip is filed as Destination / Category / Camera / Filename, so you end up with a path like `Holidays 2026/Reaction/Sam's iPhone/IMG_4821.MOV`. Organize checks each organized copy against the checksum taken when the clip came off the phone. It doesn't re-encode anything, so the date and place inside each file come along unchanged.

## What if two of us have the same video?

It happens a lot at the holidays. Someone films the kids, then sends it to everyone else.

If you plug the same phone in twice, say once on Christmas Eve and again after New Year's, a video already in the project is marked Duplicate and skipped. That match uses the name, the size and the date the phone reports, so the second import only brings in what's new.

A video that went from one phone to another is a different matter. It can come in once from each phone. To find those, choose Projects → Find Clips Added Twice…. It lists clips with the same checksum, or with the same name, size and capture date, side by side, and you click Keep This One under the one to keep. The clip you keep picks up what the other one had, such as its rating, notes and tags. Nothing on your disk is changed or deleted by it. A copy that was changed on the way, made smaller to send for example, isn't the same file, so it won't be listed. You may just have two versions of the same moment.

## How do I find one day, or one moment, later?

The date each video was shot is stored inside the file, so you can search by it across every phone at once:

- **One day.** Type `shot:2026-12-25` in the search field (Cmd+F) for everything shot on Christmas Day, from every phone. `shot:2026-12-24..2026-12-26` gives you the three days
- **One phone on one day.** Add a camera to it: `shot:2026-12-25 camera:grandpa`. Two chips of different kinds must both match
- **One place.** Turn on Place names in Settings › Privacy, then choose Workflow → Analyze… → Place names, and `place:` finds the clips shot there. This sends each clip's coordinates, rounded to about 110 m, to Apple, and nothing else about the clip
- **Something somebody said.** Choose Workflow → Analyze… and run Transcribe, then `said:"happy birthday"` finds the clips where it was said. Transcribing happens on the Mac, and no audio leaves it unless you turn on Apple's online speech recognition. [Search by What Was Said](/guides/search-video-by-what-was-said/) covers it

When two phones filmed the same moment from different sides of the room, Audio Sync can work out how far apart they started by comparing their sound. Select the clips, then choose Workflow → Analyze… → Audio Sync. It gives you an offset to use in your editing app; it doesn't make the edit. [Organize Multi-Camera Event Footage](/guides/multi-camera-event-footage-workflow/) walks through lining up several cameras this way.

To pick the good bits, [Review and Pick Selects](/guides/review-and-pick-selects-on-a-mac/) shows how to go through the week quickly with ratings and Hero, Maybe and Reject.

## Can everyone delete the videos from their phones now?

Not yet. An iPhone import makes one checked copy. Also copy to, which writes a second copy as you import from a card, doesn't apply to a phone. Before anyone clears their phone:

1. **Read the end of each import.** Each phone's import should end with "All … clips copied from the phone and checked." If any check fails, the import stops and names the item
2. **Organize.** Organize Media checks each organized copy against the checksum again
3. **Make a second copy.** Archive the organized project to a second drive. [Two Checked Copies of a Card](/guides/two-checked-copies-of-a-card-on-a-mac/) and [Label and Catalog Archive Drives](/guides/label-and-catalog-archive-drives-for-video/) show how

MediaFlowSwift never deletes anything from a phone. Deleting is up to each person, in the Photos app on their own iPhone. If they use iCloud Photos, deleting a video on the phone deletes it from iCloud and their other devices too, so it's worth a word with them first.

## Read more

- [Importing from iPhone or Camera](/manual/importing-media/#importing-from-iphone-or-camera): the iPhone source, how each item is checked, and what to do when clips are missing
- [Where Imports Go](/manual/importing-media/#where-imports-go): this Mac, an external drive, or the destination drive
- [Kinds of Chip](/manual/managing-clips/#kinds-of-chip): `shot:`, `camera:`, `place:` and `said:` searches
- [Clips Added Twice](/manual/managing-clips/#clips-added-twice): finding a video that's in the project more than once
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage): the folder layout and how each copy is checked

## Other guides

- [How to Organize iPhone Video on a Mac](/guides/organize-iphone-video-on-mac/): one phone in depth, with HEVC, ProRes, iCloud Photos and Cinematic videos.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/): several cameras at one event, kept apart and lined up by their sound.
- [How to Organize a Weekend of Youth Sports Game Footage on a Mac](/guides/organize-youth-sports-game-footage-on-mac/): the same several-phones problem, with a tournament weekend of games instead of a holiday week.
- [How to Empty Your Memory Cards and Archive the Year's Footage on a Mac](/guides/empty-memory-cards-and-archive-the-year-mac/): if there's a camera card in the mix too, the year-end routine for it.

[All guides](/guides/): the full list.

## Bring the whole family's phones in

Checked imports straight from each phone, a folder for every phone, and one search for any day are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

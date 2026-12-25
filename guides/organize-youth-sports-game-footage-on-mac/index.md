---
layout: guide
title: "How to Organize a Weekend of Youth Sports Game Footage on a Mac"
description: "Import a weekend of games from several parents' phones and a camcorder with every copy checked, keep each game apart, and find one kid's plays fast."
published: "2026-12-24"
updated: "2026-12-24"
permalink: /guides/organize-youth-sports-game-footage-on-mac/
howto_name: "How to import a weekend of game footage from several phones and a camcorder without mixing it up"
howto_steps:
  - 'For the camcorder''s card: choose File → Import…, pick Cards & drives under Source, review the file list, set the Camera picker to the camcorder''s name, then click Import Selected'
  - 'For each phone: connect it by USB and unlock it, choose File → Import… and pick iPhone under Source, pick that phone under Device, tick the clips you want and click Import Selected'
  - 'A phone import has no Camera picker, so once it''s in, select those clips, right-click and choose Set Camera, then pick the name of whoever shot them (add the name first in Settings › Cameras if it isn''t listed)'
  - 'Tag each player''s plays under People in the Edit tab, then run Workflow → Organize Media…'
faq:
  - q: "I get clips from three or four parents' phones plus the coach's camcorder. Can I keep them from mixing together?"
    a: "Yes. Give each device its own camera name, such as \"Mom's iPhone\" or \"Camcorder.\" Name them ahead of time in Settings › Cameras. A card from the camcorder gets its camera name set in the Camera picker at import, where New camera… also adds one on the spot. A phone import has no Camera picker, so once it's in, select those clips, right-click, choose Set Camera and pick the phone's name. Each clip is then filed under its own camera's folder, so no one's footage gets mixed in with anyone else's."
  - q: "How do I find just my kid's plays out of a whole weekend of games?"
    a: "Type your kid's name under People in the Edit tab for the clips they're in, then search person:maya. It finds every clip they're named on, whatever phone or camcorder shot it. Mark the best ones Hero and add select:hero to the search, such as person:maya select:hero, to get straight to the plays worth keeping."
  - q: "Can I keep Saturday's games separate from Sunday's without a folder for each?"
    a: "Yes, two ways. Add a category for each game, such as \"Game 1\" or \"Game 2 vs Eagles,\" and Organize Media files clips under a folder named for it. Or skip categories altogether and use the date: shot:2026-10-03 finds everything filmed that day, across every phone and the camcorder, without any tagging at all."
  - q: "What happens to the clips still on everyone's phones after I import them?"
    a: "Nothing, until someone deletes them. Importing never changes or deletes anything on a phone or a card, and an iPhone import makes one checked copy. For the camcorder's card, Clear Card checks the organized copies. On a plain DCIM card it can then delete the clips it has verified. On a card the camera laid out, such as Sony XAVC or AVCHD, it deletes nothing and tells you when the card is safe to format in the camera. A phone has no such step in MediaFlowSwift, so once you're sure the copies are good, each parent can clear their own clips in the Photos app. With iCloud Photos on, deleting on the phone deletes from iCloud and their other devices too."
---
# How to Organize a Weekend of Youth Sports Game Footage on a Mac

To organize a weekend of youth or school sports footage on a Mac, import each phone and the camcorder's card into MediaFlowSwift with its own camera name, give each game its own category, and name the players under People in the Edit tab. Organize Media then files everything by game and by device, and once the players are named, the search field finds one kid's plays out of however many phones, games and cards the weekend produced.

Next: why a tournament weekend is a harder problem than a single game, how to import from several phones and a camcorder without mixing them up, how to tell one game from another, how to mark and find one player's plays, and what happens to the footage still sitting on everyone's phones.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What makes a weekend of games different?

A single practice is one camera and one afternoon. A weekend tournament is three or four games, sometimes more, usually shot by whoever had a phone out: a couple of parents, maybe the coach's camcorder on a tripod for the whole game. Nobody agrees in advance who's filming what, and the clips arrive at different times, from different people, long after the plays happened. By Sunday night you've got dozens of files from several sources and no way to tell, at a glance, which game is which or where your own kid's plays are.

MediaFlowSwift doesn't need you to sort any of that by hand. A camera name per device, a category per game, and a name typed once on each player's clips are the same tools used across any shoot with more than one camera; this is just where they earn their keep. [How to Put Family Holiday Videos from Several Phones onto One Mac](/guides/family-holiday-videos-from-several-phones-on-mac/) covers the same several-phones problem for a holiday instead of a tournament.

## How do I import from several phones and a camcorder?

1. For the camcorder's card: choose File → Import…, pick Cards & drives under Source, review the file list, set the Camera picker to the camcorder's name, then click Import Selected
2. For each phone: connect it by USB and unlock it, choose File → Import… and pick iPhone under Source, pick that phone under Device, tick the clips you want and click Import Selected
3. A phone import has no Camera picker, so once it's in, select those clips, right-click and choose Set Camera, then pick the name of whoever shot them (add the name first in Settings › Cameras if it isn't listed)
4. Tag each player's plays under People in the Edit tab, then run Workflow → Organize Media…

The card's file list covers video, photos and audio, subfolders included, so untick anything you don't want. If the camcorder isn't in the Camera picker yet, click New camera… to add it.

Check what your camcorder records before the weekend. Import takes MP4, MOV, M4V and AVI video, but not AVCHD, the format many consumer camcorders use (the files end in .MTS or .M2TS). Those clips are left out of the import, and a line at the bottom of the Import sheet counts them. If your camcorder can record MP4 instead, switch it before the first game. Otherwise copy the AVCHD files to a drive yourself, and convert the ones you want to MP4 or MOV so you can import them.

Each file is checked as it's copied:

> As each file is copied, MediaFlow computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two.

Set the phones' names up before you start. Set Camera only offers names the project already has, so add one for each phone in Settings › Cameras, such as "Mom's iPhone" or "Coach's iPhone." Each phone's import ends with a line such as "All 12 clips copied from the phone and checked." Importing never deletes or changes anything on the phone or the card, so you can hand it straight back.

Borrow each parent's phone for five minutes between games and import over the cable as you go, rather than waiting until everyone's home. If someone has already left, they can AirDrop their clips to your Mac; put those in a folder and import it with Folder as the source. Texted clips usually arrive compressed, so save that for when there's no other way. Keep using the same camera name for the same person across the whole weekend, so one parent's clips always land together no matter how many times you import from them.

## How do I keep each game apart?

The category list belongs to the project, so build it for the weekend:

> The category list belongs to the project. It is stored in the project file and can differ from shoot to shoot.

Open Settings › Categories and add one per game, for example "Game 1," "Game 2 vs Eagles," "Game 3," plus "Warmup" and "Highlights" if you want them. Click Also use for new projects once, and the next tournament you start begins with the same list. Select a game's clips and set the category with Apply Category in the Edit tab, or Set Category in the bar under the selection.

If you'd rather not retype a category list for every tournament, the date does the same job without it: every clip already carries the date it was shot, so `shot:2026-10-03` finds a whole day across every phone and the camcorder, no tagging required.

## How do I sort the clips into folders?

Once clips are categorized, choose Workflow → Organize Media… and confirm. MediaFlowSwift copies each clip into this layout at the project's destination, checking every copy as it goes:

> The layout is Destination / Category / Camera / Filename.

So a clip from Game 2, shot on the coach's camcorder, ends up in a path like `Fall Tournament/Game 2 vs Eagles/Camcorder/MVI_0042.MP4`, and the same play caught from the sideline on a parent's phone lands in `Fall Tournament/Game 2 vs Eagles/Mom's iPhone/IMG_4821.MOV`. The destination can be an external drive, a network share or a folder on your Mac. Import and organize as often as you like across the weekend; each game's clips simply join the folders for that game as more footage comes in.

## How do I mark and find one kid's plays?

Select a clip your kid is in, open the Edit tab and type their name under People, then press Enter. Do this once per clip they're in, from whichever phone or camcorder shot it; a clip with more than one kid in frame can carry more than one name. For the plays worth keeping, rate them with stars or mark them Hero, Maybe or Reject, the same way whatever game or device they came from.

The toolbar search field (Cmd+F) then narrows the whole project to exactly what you're after, and chips of different kinds all have to match:

- `person:maya` finds every clip Maya is named on
- `cat:"Game 2 vs Eagles"` finds one game
- `camera:camcorder` finds one device's clips
- `select:hero` finds only the clips you marked Hero
- `shot:2026-10-03` finds everything filmed on one day

`person:maya select:hero` finds only the plays you flagged for Maya, out of every game and every phone from the whole weekend.

## What happens to the footage still on everyone's phones?

Importing never deletes or changes anything on a phone or a card, so a parent gets their phone back the moment the import finishes, clips and all. What happens next depends on where the footage came from.

For the camcorder's card, Clear Card's review opens when you click Done after Organize Media. What it does next depends on the kind of card.

On a plain card, where the clips sit in a DCIM folder and the camera keeps no list of its own, it can delete the clips it has verified, and only after you confirm. It reads each organized copy back in full before the card file goes:

> "Verified at destination" — the clip is organized, a checksum was recorded, the organized copy is present and the same size, and the card file passed the check below. The only state that can be deleted; it is checked for you.

Many camcorders keep their own list of clips beside the footage, including Sony XAVC (a PRIVATE/M4ROOT folder), AVCHD (an AVCHD or BDMV folder) and Canon XF (a CONTENTS folder). Clear Card deletes nothing from [a card laid out by the camera](/manual/organizing-media/#cards-laid-out-by-the-camera), even if it has a DCIM folder too. It checks every clip on the card instead, and when each one has an organized copy that matches, it says "Safe to format this card in the camera." Then you eject the card and format it from the camcorder's own menu.

An AVCHD card won't get that message, because its MTS files aren't imported and so have no verified copy. Copy those files yourself, and check the copies open, before you format the card.

A phone has no such step: an iPhone import makes one checked copy (Also copy to, the second copy you can add when importing a card, doesn't apply to a phone), and MediaFlowSwift never offers to clear a phone's camera roll. So once you're confident the copies are good, each parent can delete the clips from their own phone, in the Photos app. With iCloud Photos on, that deletes them from iCloud and their other devices too. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves before you delete anything.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — the Import sheet, the Camera picker and what is left out, in full
- [Importing from iPhone or Camera](/manual/importing-media/#importing-from-iphone-or-camera) — the iPhone source, the Device picker and how a phone import is checked
- [Working with Categories](/manual/tags-categories/#working-with-categories) — adding, saving and reusing a project's category list
- [Naming People in Clips](/manual/tags-categories/#naming-people-in-clips) — typing a name once, and finding every clip it's on
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — every search chip, including person, category, camera, select status and date
- [Star Ratings & Selects](/manual/managing-clips/#star-ratings--selects) — rating clips and marking Hero, Maybe or Reject
- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, and what it keeps

## Other guides

- [How to Put Family Holiday Videos from Several Phones onto One Mac](/guides/family-holiday-videos-from-several-phones-on-mac/) — the same several-phones problem, with a holiday week instead of a tournament weekend.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — keeping several cameras apart at any event, and lining them up for an edit with Audio Sync.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging clips in quality order once a weekend's games are in.

[All guides](/guides/) — the full list.

## Organize your own weekend of game footage

Checked imports, a camera folder for every phone and camcorder, and names you can search across a whole tournament are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

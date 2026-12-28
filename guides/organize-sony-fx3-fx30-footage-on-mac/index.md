---
layout: guide
title: "How to Organize Sony FX3 and FX30 Footage on a Mac"
description: "Where the FX3 and FX30 put clips and proxies, what to watch for when Proxy Recording is on, two-card and S&Q shoots, and when the card is safe to format."
published: "2026-12-19"
updated: "2026-12-21"
permalink: /guides/organize-sony-fx3-fx30-footage-on-mac/
faq:
  - q: "Does MediaFlowSwift import Sony FX3 and FX30 proxy files?"
    a: "Yes. Import scans the whole card, so a proxy from the SUB folder comes in alongside its original from the CLIP folder. Sony gives the proxy a filename that isn't identical to the original's, so it isn't caught by the duplicate check and lands in your import list as its own small clip."
  - q: "Do S&Q clips get a proxy on the FX3 and FX30?"
    a: "That's up to the camera, not the app. Sony's FX3 and FX30 don't record a proxy above about 100p or 120p, so a high-frame-rate S&Q take won't have one even with Proxy Recording on."
  - q: "Can I import both cards from a Simultaneous recording?"
    a: "You can, but you don't need to: both cards hold the same footage. If you do import both, MediaFlowSwift's duplicate check catches the repeat because the files share a name and an exact size."
  - q: "Does MediaFlowSwift delete proxy files when I clear the card?"
    a: "Clear Card checks every original clip in the card's CLIP folder before it says the card is safe to format. It doesn't wait for a checked copy of the proxies in SUB, because MediaFlowSwift treats them as the camera's own housekeeping, the same as Sony's thumbnails."
---
# How to Organize Sony FX3 and FX30 Footage on a Mac

To organize Sony FX3 or FX30 footage on a Mac, import straight from the card in MediaFlowSwift with the Camera picker set to the body, then run Organize Media. Import finds the clips in the card's own folders and checks every copy against the card. If you shoot with in-camera proxies on, take a look at the import list first. A proxy comes in as its own small clip, not attached to anything.

Next: where the FX3 and FX30 put their files, what a proxy file looks like in the import list, shooting on two cards, S&Q clips, and when the card is safe to format.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Where do the FX3 and FX30 put their files?

Like other Sony mirrorless bodies, the FX3 and FX30 keep movies in a folder the camera owns, PRIVATE/M4ROOT/CLIP, with files named C0001.MP4 and so on, while stills stay in DCIM. Beside each clip the camera writes a small XML file with its timecode, plus a MEDIAPRO.XML list of every clip on the card. MediaFlowSwift reads that XML for timecode when you import from the card, so import from the card itself rather than from clips dragged out of CLIP by hand. [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) covers this folder layout in full; the FX3 and FX30 use the same one.

## What does a proxy file look like in the import list?

Turn on Proxy Recording in the FX3 or FX30's menu (Image Quality/Rec → Proxy Settings) and the camera writes a second, smaller copy of each clip into a folder called SUB, next to the CLIP folder that holds your originals. Sony's own help guide for both cameras rules proxy recording out above about 100p or 120p, so a high-frame-rate take won't have one.

Here's the part worth knowing before you import: Sony doesn't give the proxy the exact same filename as its original. It adds characters of its own, so a proxy from C0001.MP4 shows up as something like C0001S03.MP4 rather than a second C0001.MP4. Check your own card, since the exact pattern can vary by firmware and setting. Because the names differ, MediaFlowSwift's import never mistakes one for a duplicate of the other; both simply come into your import list as their own clips. If you don't want the small proxy copies taking up a slot in the project, you can spot them by their size and name and untick them before you click Import Selected.

## How do I import when I shoot on two cards?

The FX3 and FX30 both take two cards. Set Rec. Media Settings to Simultaneous and every clip is written to both cards at once; turn on Auto Switch Media instead and recording moves to the second card once the first fills. (Sort is a different setting: it splits stills and movies between the cards.)

Simultaneous recording already gives you a second card with the same footage on it, so you don't need to import both. If you do import both anyway, MediaFlowSwift's duplicate check catches it for you: a clip with the same name and exactly the same size as one already in the project is marked Duplicate and skipped. A card from Auto Switch Media is a continuation, not a repeat, so both cards import cleanly as one shoot. Set the Camera picker to the same name for both cards so the clips file together. [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) explains exactly what counts as a match.

## Do S&Q (slow and quick motion) clips need anything different?

No. An S&Q clip gets the next number in the same C00xx sequence as the rest of your shoot and lands in the same CLIP folder, so it imports and files the same way. The one thing to know: a clip shot in S&Q above about 100p or 120p won't have a proxy alongside it even with Proxy Recording on, so don't expect to see one in the list for those takes.

## How do I file FX3 and FX30 clips after import?

After the import, MediaFlowSwift proposes a category, camera and scene for each clip from facts in the file, such as its frame rate. A proposal shows in italics with a confidence badge; click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. Every clip is copied into this layout at the project's destination, and every copy is checked:

> The layout is Destination / Category / Camera / Filename.

So a gimbal shot from a shoot called "Harbor Doc" ends up in a path like `Harbor Doc/B-roll/FX3/C0012.MP4`. Clip names are kept as the camera wrote them.

## How do I find FX3 and FX30 clips again later?

Use the toolbar search field (Cmd+F). Search chips narrow the list to exactly what you want:

- `camera:fx3` finds every camera whose name holds "fx3", so name your body with the model in it if you plan to search this way
- `shot:2026-10-01..2026-10-31` finds clips shot in those days
- `cat:broll` and `tag:scene4` find a whole category or tag

Chips of different kinds must all match, so `camera:fx3 cat:broll` finds only your FX3's B-roll.

## When is the card safe to format?

Use Clear Card, not Finder. An FX3 or FX30 card has the PRIVATE/M4ROOT folder, so MediaFlowSwift treats it as a card laid out by the camera: Clear Card deletes nothing from it. It reads every original clip in CLIP back in full and checks it against the organized copy. The proxies in SUB are treated as the camera's own housekeeping, the same as Sony's thumbnails, so Clear Card doesn't wait for a checked copy of them before it says the card is safe to format in the camera's own menu. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) explains what each check proves.

## Read more

- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — the shared PRIVATE/M4ROOT folder, in full
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — what counts as a match
- [Cards Laid Out by the Camera](/manual/organizing-media/#cards-laid-out-by-the-camera) — how Clear Card checks a Sony card

## Other guides

- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — the same card layout, for a Sony or Canon stills body.
- [How to Organize Nikon Z Camera Footage on a Mac](/guides/organize-nikon-z-camera-footage-on-mac/) — a DCIM card instead of a camera-owned one, with N-RAW and ProRes RAW on the Z8 and Z9 left out of the import.
- [How to Organize Canon EOS R and Cinema EOS Footage on a Mac](/guides/organize-canon-eos-r-footage-on-mac/) — if your second body is a Canon, where its clips end up and which of its formats MediaFlowSwift leaves out.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second checked copy before the card goes back in the camera.
- [How to Organize Multi-Camera Event Footage on a Mac](/guides/multi-camera-event-footage-workflow/) — an FX3 alongside other bodies on the same shoot, lined up for an edit.

[All guides](/guides/) — the full list.

## Organize your own FX3 or FX30 footage

Checked imports from the card's own folders, Category and Camera folders, and a clear answer on when the card is safe to format are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

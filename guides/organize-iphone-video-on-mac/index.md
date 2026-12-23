---
layout: guide
title: "How to Organize iPhone Video on a Mac (HEVC, ProRes and Cinematic)"
description: "Copy iPhone videos to your Mac without Apple Photos, keep the phone's original files with their dates and places, and know every copy is checked before you delete anything from the phone."
published: "2026-12-06"
permalink: /guides/organize-iphone-video-on-mac/
howto_name: "How to get videos off an iPhone onto a Mac without Apple Photos"
howto_steps:
  - 'Unlock the iPhone and tap Trust if it asks'
  - 'Choose File → Import… and choose iPhone in the Source picker'
  - 'Select your phone in the Device picker under it'
  - 'Tick the items you want. Untick Photos under Bring in: if you only want the videos'
  - 'Click Import Selected'
faq:
  - q: "Can I get videos off my iPhone without putting them in Apple Photos?"
    a: "Yes. Connect the iPhone by USB, unlock it and tap Trust, then in MediaFlowSwift choose File → Import… and pick iPhone under Source. The videos are copied from the phone to the folder or drive your imports go to, and each copy is checked. Nothing goes into a Photos library."
  - q: "Why did my iPhone video arrive as H.264 instead of HEVC?"
    a: "A phone that records HEVC may convert videos to H.264 as it sends them over USB. Apple says that to stop this, open Settings on the iPhone, tap Apps, tap Photos, then tap Keep Originals. The phone then sends its own files, as they were recorded."
  - q: "Why are some of my iPhone videos missing from the import list?"
    a: "Only videos stored on the phone itself are listed. If iCloud Photos has moved the full-size files to the cloud, choose Download and Keep Originals in Settings → Photos on the iPhone, keep it unlocked, on Wi-Fi and on power until the download finishes, then click Refresh in the Import sheet."
  - q: "Does MediaFlowSwift delete the videos from my iPhone after importing?"
    a: "No. Importing never deletes or changes anything on the phone. Once the import says every clip was copied from the phone and checked, deleting them from the phone is up to you, in the Photos app on the iPhone."
  - q: "Can I change the focus of a Cinematic video in MediaFlowSwift?"
    a: "No. MediaFlowSwift imports a Cinematic mode video like any other video and doesn't edit its focus or blur. Apple's Photos app on a Mac with macOS 13 or later can change the focus point and the depth of a Cinematic video."
---
# How to Organize iPhone Video on a Mac (HEVC, ProRes and Cinematic)

To organize iPhone video on a Mac, connect the phone by USB and import it in MediaFlowSwift with File → Import… and the iPhone source. The videos are copied straight to a folder or drive you choose, not into a Photos library, and each copy is read back and checked. Organize Media then files every clip into a folder for its category and a folder for its camera.

Next: getting the files off the phone as the phone recorded them, why HEVC and ProRes clips differ so much in size, keeping each clip's date and place, Cinematic videos, and what to check before you delete anything from the phone.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-iphone-video-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## How do I get videos off my iPhone without Apple Photos?

Connect the iPhone to the Mac by USB and follow these steps from the manual:

1. Unlock the iPhone and tap Trust if it asks
2. Choose File → Import… and choose iPhone in the Source picker
3. Select your phone in the Device picker under it
4. Tick the items you want. Untick Photos under Bring in: if you only want the videos
5. Click Import Selected

MediaFlowSwift talks to the phone through Apple's Image Capture framework, the same way a card is read, and copies each video to the place your imports go: a folder on this Mac, an external drive, or the drive your organized media goes to. Nothing goes into a Photos library. An item already in the project is marked Duplicate and skipped, so plugging the phone in again next week only brings in the new videos.

Because an iPhone starts its numbering again at IMG_0001 after IMG_9999, two videos can share a name. Each one comes across into a folder of its own first, so they never land on each other.

If your videos are already in Apple Photos on the Mac, [MediaFlowSwift vs Keeping Videos in Apple Photos](/vs/apple-photos/) shows how to export them as unmodified originals and import that folder.

## How do I get the iPhone's original files, not converted copies?

Recent iPhones record HEVC video. The manual warns that such a phone may convert videos to H.264 as it sends them over USB. Apple's page on [using HEIF or HEVC media](https://support.apple.com/en-us/116944) gives the setting that stops it: on the iPhone, open Settings, tap Apps, tap Photos, then tap Keep Originals. With it on, the phone sends each file as it was recorded, with the date and place the phone stored in it.

Also check the list for videos you know you shot. If iCloud Photos keeps only small versions on the phone, the full-size files are in the cloud and don't appear in the list:

1. On the iPhone, open Settings → Photos and choose Download and Keep Originals
2. Keep the iPhone unlocked, on Wi-Fi and on power until the download finishes
3. Click Refresh in the Import sheet

## How much space do HEVC and ProRes iPhone videos need?

HEVC is the iPhone's everyday format and keeps files small. ProRes, on Pro models, is far larger: Apple's page [About Apple ProRes on iPhone](https://support.apple.com/en-us/109041) says ProRes files are up to 30 times larger than HEVC files. A few minutes of ProRes can take more room than a month of everyday clips.

MediaFlowSwift checks the space before it starts. An iPhone import doesn't begin unless the place it goes has room for the selected items plus 10 GB, and this Mac has room for the largest selected item plus 1 GB while it comes across. On a laptop with a small disk, set Imports go to in Settings › Storage to an external drive so the footage doesn't fill the Mac.

On iPhone 15 Pro and later Pro models, Apple lets you record ProRes straight to an external USB-C drive formatted as exFAT. Import that drive like a card, with Cards & drives as the source.

Some Macs have no video hardware for the 10-bit HEVC that iPhones record for HDR. Those clips still play and still get thumbnails and proxies, more slowly, and the preview says Decoded by the processor. Make Proxy makes a small copy on the Mac that plays smoothly. The original is never changed.

## How do I keep each video's date and place?

The date and the place are stored inside each video file, so keep the file as the phone recorded it (Keep Originals, above). MediaFlowSwift reads them from the file:

- **Date.** Filter by Date shot, or type `shot:2026-10-01..2026-10-31` in the search field (Cmd+F)
- **Place.** Turn on Place names in Settings › Privacy, then choose Workflow → Analyze… → Place names. Clips get a readable place name instead of raw coordinates, and `place:gatlinburg` finds them. This sends each clip's coordinates, rounded to about 110 m, to Apple, and nothing else about the clip
- **Map.** With Maps on in Settings › Privacy, the Shoot Map pins every clip that carries GPS data. [Find Where Your Footage Was Filmed](/guides/find-where-footage-was-filmed-shoot-map/) covers it

Organize Media doesn't re-encode anything. Each organized copy must match the checksum taken from the phone, byte for byte, so the date and place inside it come along unchanged.

## What about Cinematic mode videos?

MediaFlowSwift imports a Cinematic mode video like any other video. It files it, checks it, and plays it, but it doesn't edit the focus or the blur. Apple's guide to [editing a Cinematic mode video](https://support.apple.com/guide/photos/edit-a-cinematic-mode-video-pht8c73455f9/mac) says you can change the focus point and the depth of a Cinematic video in Photos on a Mac with macOS 13 or later. If you plan to do that, keep Keep Originals on so the file you import is the phone's own.

## How do I sort the iPhone videos into folders?

A phone import has no Camera picker. When it's done, select the phone's clips, right-click and choose Set Camera, and pick a name such as "iPhone" or "Sam's iPhone". The camera name becomes the camera folder, so two phones on the same shoot stay apart. MediaFlowSwift also proposes a category, camera and scene for each clip from facts in the file. A proposal shows in italics. Click the cell to accept it. Nothing is applied until you do.

Then choose Workflow → Organize Media… and confirm. Each clip is filed as Destination / Category / Camera / Filename, so a clip from a Saturday hike lands in a path like `Smokies Weekend/B-roll/iPhone/IMG_4821.MOV`. Organize checks each copy against the checksum taken when the clip came off the phone.

## Can I delete the videos from my iPhone once they're on the Mac?

Wait until the copies are checked. MediaFlowSwift never deletes or changes anything on the phone, so deleting is up to you, in the Photos app on the iPhone. Before you do:

1. **Read the end of the import.** It ends with a line such as "All 12 clips copied from the phone and checked." Each video's checksum was taken as it came across, and the whole copy was read back from the drive and compared. If any check fails, the import stops and names the item
2. **Organize them.** Organize Media checks each organized copy against that checksum again
3. **Make a second copy.** An iPhone import makes one copy: Also copy to, which writes a second copy as you import from a card, doesn't apply to a phone. Archive the organized clips to a second drive before you delete the originals from the phone. [Two Checked Copies of a Card](/guides/two-checked-copies-of-a-card-on-a-mac/) shows how

If you use iCloud Photos, deleting a video on the iPhone deletes it from iCloud and your other devices too. Check that before you delete.

## Read more

- [Importing from iPhone or Camera](/manual/importing-media/#importing-from-iphone-or-camera) — the iPhone source, how each item is checked, and what to do when clips are missing
- [Where Imports Go](/manual/importing-media/#where-imports-go) — this Mac, an external drive, or the destination drive
- [Organizing Media to Storage](/manual/organizing-media/#organizing-media-to-storage) — the folder layout and how each copy is checked
- [GPS Scene Detection](/manual/organizing-media/#gps-scene-detection) — grouping clips shot at the same place

## Other guides

- [How to Organize RV Trip Footage on a Mac](/guides/organize-rv-trip-footage-on-mac/) — a phone, a GoPro and a drone on the same trip, each in its own folder.
- [How to Organize GoPro Footage on a Mac](/guides/organize-gopro-footage-on-mac/) — the same import and folder routine for a GoPro card.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging the clips once they're in.
- [How to Put Family Holiday Videos from Several Phones onto One Mac](/guides/family-holiday-videos-from-several-phones-on-mac/) — the same import, for a whole family's phones on one trip instead of just yours.

[All guides](/guides/) — the full list.

## Organize your own iPhone video

Checked imports straight from the phone and Category and Camera folders are built into MediaFlowSwift. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-organize-iphone-video-on-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

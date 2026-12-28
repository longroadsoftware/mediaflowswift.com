---
layout: guide
title: "Where Does My SD Card Show Up on a Mac?"
description: "An SD card that mounts fine still has to be found: in the Finder sidebar, on the Desktop, in Photos, or in Disk Utility. Here's where to look for each."
published: "2026-12-24"
updated: "2026-12-27"
permalink: /guides/where-does-my-sd-card-show-up-on-a-mac/
faq:
  - q: "How do I locate my SD card on a Mac?"
    a: "Check the Finder sidebar under Locations first; that's where a mounted card normally shows up. If you've turned on External disks in Finder → Settings, it's also on the Desktop. Disk Utility (View → Show All Devices) lists it even when Finder doesn't, and if the card has a DCIM folder, Photos or Image Capture may open it on their own."
  - q: "Why don't I see my SD card on the Desktop?"
    a: "Finder only puts external disks on the Desktop when that's turned on. Choose Finder → Settings, open General, and turn on External disks under Show these items on the desktop. The Sidebar tab has the same switch for the sidebar list."
  - q: "Does Photos open by itself when I insert a card?"
    a: "It can. If the card has a DCIM folder, macOS can treat it like a camera, and an app can be set to open when it connects. Open Image Capture (in Applications), select the device on the left, and check the Connecting this camera opens menu at the bottom. Set it to No application if you'd rather it stayed closed."
  - q: "Where are the actual video files on the card?"
    a: "Almost always a few folders down, not loose at the top level. Most cameras use a DCIM folder; some, like Sony, also use a PRIVATE folder. The exact path depends on the camera that shot the card."
---
# Where Does My SD Card Show Up on a Mac?

A memory card that's mounted and readable shows up in a few places on a Mac. In Finder, it's in the sidebar under Locations, and on the Desktop too if you've turned that on. In Disk Utility, choose View → Show All Devices and it's in the list on the left, even when Finder doesn't show it. Photos may also open on its own if the card has a DCIM folder. If yours isn't showing up anywhere at all, see [SD Card Not Showing Up on Mac?](/guides/sd-card-not-showing-up-on-mac/) instead.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Where does an SD card show up in Finder?

Once a card mounts, Finder lists it in the sidebar under Locations, alongside your drives and network shares. If you don't see a sidebar at all, choose View → Show Sidebar.

The card also appears on the Desktop, but only if that's turned on:

1. Choose Finder → Settings.
2. Open the General tab and turn on External disks under Show these items on the desktop.
3. The Sidebar tab has the same switch, listed separately, for the sidebar instead.

Click the card in either place to open it in a Finder window and see its folders.

## Does an SD card show up in Photos automatically?

Sometimes. If the card has a DCIM folder, macOS can treat it like a camera, and an app such as Photos can be set to open when it connects.

Open Image Capture (in Applications) to see or change that:

1. Open Image Capture.
2. Select the card under Devices, on the left.
3. Check the Connecting this camera opens menu at the bottom of the window. Set it to No application if you'd rather nothing opened on its own.

If Photos does open, it's showing you the photos and videos it found on the card for you to import into your Photos library, which is a different thing from browsing the card's own folders in Finder.

## Where does an SD card show up in Disk Utility?

Open Disk Utility (in Applications → Utilities) and choose View → Show All Devices. The card is in the list on the left, even when Finder isn't showing it. You're only there to look, so leave Erase alone: it wipes the card.

## Where do the actual clip files live on the card?

Camera clips are almost never sitting loose at the top level of the card. Most cameras use a DCIM folder, following a convention most digital cameras share. Some, including Sony, also use a PRIVATE folder for video. The exact path depends on which camera shot the card, down to the brand.

If the card looks empty in Finder but Get Info says space is used, the files are probably just a folder or two down, or hidden. [Where cameras hide video files on an SD card](/blog/2026/10/cant-find-video-files-on-sd-card/) lists the folder each camera brand actually uses.

## Where does the card show up in MediaFlowSwift?

Once a card is mounted, in the Import sheet it's listed under Cards & drives. If it's mounted in Finder but not listed there, click Rescan. An import only reads the card. It doesn't change where macOS mounts the card or anything about Finder's own view of it.

## Why can't I find my clips even though the card shows up?

Check the folder, not just the top level. Click into DCIM (and PRIVATE, on a Sony card) before assuming the card is empty. If Get Info on the card shows space used but Finder still shows no files, something else is going on — see [SD Card Not Showing Up on Mac?](/guides/sd-card-not-showing-up-on-mac/) for what to check next.

## Read more

- [Importing from a Card, Drive or Folder](/manual/importing-media/#importing-from-a-card-drive-or-folder) — Cards & drives, Rescan, and how each copy is checked
- [Import Not Detecting Files](/manual/troubleshooting/#import-not-detecting-files) — what to check when the Import sheet shows no card or no files

## Other guides

- [SD Card Not Showing Up on Mac? Here's the Fix](/guides/sd-card-not-showing-up-on-mac/) — for a card that won't mount or won't read at all.
- [How to Copy Video from an SD Card to a Mac (and Check It All Came Across)](/guides/copy-video-from-sd-card-to-mac/) — once the card shows up, how to copy it and know every file made it.
- [How to Organize Sony and Canon Mirrorless Footage on a Mac](/guides/organize-sony-canon-camera-footage-on-mac/) — where each maker puts its clips, in more detail.
- [SD Card as Backup for Video Footage](/blog/2026/11/sd-card-as-backup/) — which speed class and capacity to buy, how to spot a fake card, and how to verify every copy.

[All guides](/guides/) — the full list.

## Get a checked copy once the card shows up

MediaFlowSwift copies a card and checks every file against it, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

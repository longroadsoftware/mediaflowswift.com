---
layout: guide
title: "How to Play Footage Smoothly From a NAS or Network Drive on a Mac"
description: "Make a small, fast proxy for footage that stutters when it plays over a network share, so review and scrubbing stop depending on the network."
published: "2026-12-20"
permalink: /guides/play-footage-smoothly-from-network-drive-mac/
faq:
  - q: "Why does my footage stutter when I play it from a NAS or network share?"
    a: "A clip on a network drive is read across the network as it plays, and macOS doesn't read ahead for a network file the way it does for a stream. A short pause on the network becomes a pause in the picture. Large files, such as 4K footage, over a wireless connection show this the most."
  - q: "How do I fix stuttering playback in MediaFlowSwift?"
    a: "Make a proxy. When a clip without one is playing over the network, a badge at the top-left of the player says Over the network, with a Make Proxy button for that clip and an All Clips button that makes one for every video in the project that doesn't have one yet."
  - q: "What is a proxy in MediaFlowSwift?"
    a: "A small, lower-resolution MP4 copy of a clip, kept on this Mac's own drive. Once a clip has one, the preview, the pop-out player and Review play the proxy instead of the original, so it starts at once and scrubs smoothly even when the original sits on a slow or wireless network drive."
  - q: "Does making a proxy change or move the original footage?"
    a: "No. The original is never changed, and proxies aren't stored in the project folder or moved with it. They live on this Mac, in MediaFlow's own Application Support folder, named after the clip's own ID so two clips with the same file name from different cards keep separate proxies."
  - q: "Do marks, subclips and exports use the proxy or the original?"
    a: "In and Out marks, subclips and exports always refer to the original file. The proxy has the same length and timing, so a mark you set while watching the proxy lands in the same place on the original."
  - q: "Is proxy generation available on every MediaFlowSwift plan?"
    a: "Making proxies is part of the Studio plan. See Plans and Pricing for what each plan includes."
---
# How to Play Footage Smoothly From a NAS or Network Drive on a Mac

To stop footage from stuttering when it plays off a NAS or network share, make a proxy. MediaFlowSwift keeps a small, fast copy of the clip on your Mac's own drive and plays that instead, so scrubbing and review no longer depend on the network. The original file on the network drive is never touched.

Next: why network playback stutters in the first place, how to make a proxy for one clip or for a whole project, where the proxy files live, and what still uses the original.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-play-footage-smoothly-from-network-drive-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Why does footage stutter when it plays from a network drive?

A clip on a network share or another network drive is read across the network as it plays. macOS doesn't read ahead for a file the way it does for a stream, so a short pause on the network is a pause in the picture. A large clip, such as 4K footage, over a wireless connection is where this shows most.

This is separate from a second, unrelated cause of stutter: some Macs have no video hardware for certain kinds of HEVC, such as the 10-bit HEVC that iPhones and many cameras record for HDR. macOS then decodes that clip with the processor instead, which still plays but more slowly, and a large clip may stutter even sitting on a fast local drive. MediaFlowSwift tells the two apart: the badge at the top-left of the player says Over the network for the first, and Decoded by the processor for the second. The fix is the same either way.

## How do I fix it?

When the preview is playing a clip like this and it has no proxy yet, the badge at the top-left offers two buttons:

> Make Proxy — Makes a proxy for this clip now, without touching the Proxy queue. When it is finished the preview changes to the proxy at the same moment in the clip
>
> All Clips — Makes a proxy for every video in the project that has none, one after another. Each is kept as it is finished, so you can carry on working, and Cancel in the Workflow Tools tab keeps what was made

You can also queue clips ahead of time instead of waiting for the badge to show up: right-click a clip, or a selection of clips, and choose Add to Proxy queue, then open the Workflow Tools tab of the metadata panel and click Process Queue (Proxies). That's the better choice before a review session on a laptop away from the NAS, since it makes every proxy in one pass instead of one at a time as you hit each clip.

Making a proxy reads the whole clip once, so expect roughly a third of the clip's length to make one over a wireless connection. After that, playback doesn't depend on the network at all. A wired connection to the drive also helps playback of the originals themselves, in MediaFlowSwift and in your editor, so it's worth it for a shoot you'll be reviewing a lot.

## What does the proxy actually change?

Once a clip has a proxy, the preview, the pop-out player and Review play the proxy instead of the original. It's a much smaller file on this Mac's own drive, so it starts at once and scrubs smoothly where a large original on a network drive may not. A small badge at the top-left of the player says Proxy or Original and lets you switch between them; it switches at the same moment in the clip and keeps your In and Out marks.

A few things to keep in mind:

- Switch to Play Original before judging focus, noise or fine detail. A proxy is lower resolution and more compressed than the clip it stands in for
- In and Out marks, subclips and exports always refer to the original file, never the proxy. The proxy has the same length and timing, so a mark you set while watching it lands in the same place
- If the original has been replaced since the proxy was made, the proxy is out of date and isn't used; generate it again
- If the original's drive isn't connected at all, the proxy still plays, and the badge says the original isn't reachable. It's the one way to watch a clip whose drive is on the shelf

## Where do the proxy files live?

Proxies are saved on this Mac, not on the network drive and not in the project folder, so they don't move with the project if you copy it elsewhere. They sit in MediaFlow's own Application Support folder, in a Proxies folder for each project, each one named after the clip's own ID rather than its filename. That matters if you shoot with two cards that both produced a file named C0001.MP4: each keeps its own proxy instead of one overwriting the other.

The Metadata tab lists a clip's Thumbnail and Proxy paths under Generated Files, with a Proxy status line saying whether one has been generated yet.

## Is this available on every plan?

Making proxies is part of the Studio plan. See [Plans and Pricing](/#plans) for what each plan covers.

## Read more

- [Clips on a Network Drive](/manual/batch-operations/#clips-on-a-network-drive) — the Over the network badge, Make Proxy and All Clips, and the HEVC decoding case
- [Using the Proxy Queue](/manual/batch-operations/#using-the-proxy-queue) — adding and removing clips from the queue, and processing it in one pass
- [Video Playback Controls](/manual/video-preview-playback/#video-playback-controls) — the preview panel's seek slider, frame stepping and pop-out window

## Other guides

- [How to Organize Footage While Traveling With Slow or No Internet](/guides/organize-footage-traveling-no-internet-mac/) — import, checking a copy and Organize all run on the Mac itself with no connection needed.
- [How to Back Up RV Trip Footage Without Losing Your Mac's Storage](/guides/back-up-rv-footage-without-losing-mac-storage/) — watching a destination drive fill up and clearing space once copies are proved.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — the keyboard-driven Review sheet this guide's proxies make smoother to use.

[All guides](/guides/) — the full list.

## Review your footage without the stutter

Proxy generation, the Over the network badge and the Proxy queue are built into MediaFlowSwift's Studio plan. The full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-play-footage-smoothly-from-network-drive-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

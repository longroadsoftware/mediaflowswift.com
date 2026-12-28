---
layout: post
title: "What's New in MediaFlowSwift 1.13"
seo_title: "What's New in MediaFlowSwift 1.13"
description: "What's in MediaFlowSwift 1.13: link clips between projects, find footage with only one copy, Drive Checkup, transcript editing and GoPro HiLights."
published: "2026-12-21"
updated: "2026-12-21"
permalink: /blog/2026/12/mediaflowswift-1-13/
category: "workflow"
tags: ["release-notes", "mediaflowswift", "youtube", "backup", "gopro"]
keywords: "MediaFlowSwift 1.13, what's new in MediaFlowSwift, footage manager update, release notes"
faq:
  - q: "What's new in MediaFlowSwift 1.13?"
    a: "Link lets you use a clip from another project without copying it, Only One Copy finds footage that lives on a single drive, Drive Checkup re-reads an archive drive against its original checksums, transcripts open in their own window so you can fix them before Prepare for YouTube uses them, and import now reads GoPro HiLights marks."
  - q: "Does Link copy the other project's footage?"
    a: "No. A linked clip joins the project you have open but stays where it is, even on an archive drive, and the project it came from can't delete that file while you're using it. If you want your own copy later, you can still make one."
  - q: "What does Drive Checkup actually check?"
    a: "Check This Drive, in Manage Archive Volumes, reads every file MediaFlowSwift has recorded on the archive drive again and compares it with the fingerprint it recorded for that file. A year after the last check, or after the drive was registered if it was never checked (you can change the interval in Settings), Checkup Due shows in the toolbar."
  - q: "Can I fix a transcript before MediaFlowSwift writes the YouTube title and description?"
    a: "Yes. Prepare for YouTube's View and Edit Transcript… now opens the transcript in its own window, so you can correct a misheard name or line before the AI drafts from it."
  - q: "Does MediaFlowSwift read GoPro HiLights?"
    a: "Yes, as of 1.13. A HiLight mark saved on the camera (button press or \"GoPro, HiLight\") shows as a yellow tick under the video on import. The GoPro HiLights filter finds clips that have them, and clicking a tick sets In and Out 5 seconds either side (changeable in Settings › Cameras), so Play plays just that part. It doesn't change the clip's select status (Hero, Maybe or Reject). It only reads the file; nothing is changed or sent anywhere."
---
MediaFlowSwift 1.13 is mostly about footage you already have: using it in a new project without bringing it in twice, knowing which of it has only one copy, and making sure the drives you archived it to are still fine. It also lets you fix a transcript before the AI writes from it, and it finally reads the marks your GoPro saves. Here's what changed. The short version is in the [1.13 release notes](/changes/#v1-13).

## Use a clip from another project without copying it

Search All Projects finds a clip in any of your projects, and Use in This Project now has a third choice next to Copy and Move: Link. A linked clip joins the project you have open and uses the other project's file right where it is, even on an archive drive. Nothing is copied, and the other project can't delete that file while you're using it. If you later want this project to have its own copy, you can make one then.

## See which footage has only one copy

Workflow &rsaquo; Only One Copy lists the clips that live on a single drive, grouped by project with the most footage first, and says where that one copy is. For the project you have open, Make a Second Copy copies those clips to another drive you pick, and reads each copy back to check it matches before it counts.

## Drive Checkup

Mike's footage used to live on numbered USB sticks, tracked in a paper notepad, which works fine right up until the one sheet with the numbers on it goes missing. Manage Archive Volumes now does that bookkeeping for you. It shows when each archive drive was last checked, and Check This Drive reads every file again and compares it with the fingerprint MediaFlowSwift took when you archived it. A year after the last check (you can change how long in Settings), Checkup Due shows in the toolbar and tells you which drives need a look, so a drive sitting on a shelf is less likely to fail without anyone noticing.

## Read the transcript before the AI does

Prepare for YouTube drafts a title, description and tags from your footage's transcript. Click View and Edit Transcript… and the transcript now opens in a window of its own, so you can fix a name it misheard or a line it got wrong before the AI ever sees it. You get the last word, not just a confirm button.

## One window for questions, ideas and problem reports

Support & Feedback used to send you down a different path depending on what you wanted to say. Now it's one window, whatever you want to say. You can also ask it to email you when a new version is out, without a trip to the website.

## GoPro HiLights

Press the button on a GoPro while it's recording (or say "GoPro, HiLight") and the camera saves a mark in the video file. MediaFlowSwift now reads those marks when it imports the clip. They show as yellow ticks under the video, the GoPro HiLights filter in search finds the clips that have them, and one click marks a HiLight as a select. That means the In and Out marks you'd set by hand: clicking a tick sets them 5 seconds either side of the HiLight (Settings &rsaquo; Cameras changes that), so Play plays just that part and Create Subclip makes a subclip of it. It doesn't change the clip's select status (Hero, Maybe or Reject). It only reads the file. It never changes it, and nothing is sent anywhere.

MediaFlowSwift has a free 14-day trial, with no card needed and no account to make. [Download it here](/download.html). Settings &rsaquo; Privacy lists everything the app sends, and to whom.

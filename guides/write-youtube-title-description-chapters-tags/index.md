---
layout: guide
title: "How to Write a YouTube Title, Description, Chapters and Tags"
description: "MediaFlowSwift transcribes your finished video and drafts a title, description, chapters and tags from it. You edit the draft before anything goes live."
published: "2026-10-13"
updated: "2026-12-20"
permalink: /guides/write-youtube-title-description-chapters-tags/
howto_name: "How to write a YouTube title, description, chapters and tags with Prepare for YouTube"
howto_steps:
  - 'Choose Workflow → Prepare for YouTube…'
  - 'Click Choose Video… and pick the exported video — the file is only read, never changed or sent anywhere'
  - 'Click Transcribe. A long video takes a few minutes'
  - 'Fill in Your brief: who the video is for and the tone you want. Add anything the description must include, one item per line, such as links, credits or a call to action'
  - 'Click Write with the SEO Agent'
  - 'Edit anything you like. Click one of the other four titles to use it instead'
  - 'Upload the video in YouTube Studio, then apply what you wrote to it'
faq:
  - q: "What does Prepare for YouTube work on?"
    a: "It works on the finished video you exported from your editor, not on the project's clips. MediaFlowSwift reads the file, transcribes what is said in it, and an SEO agent writes the title, description, chapters and tags that go with it. You edit them before anything is applied."
  - q: "What does the agent actually do?"
    a: "The SEO agent reads the transcript and works out what the video is, who it's for, and the main phrase someone would most likely type to find it. It then drafts five titles that take different approaches, a description, chapters at the points where the subject changes, tags, and three thumbnail-text suggestions. It checks the draft against the checklist, revises at least once, and again if something that must be fixed remains; a revision that makes the draft worse is never used. Anything still wrong when it's done shows up in the checklist for you to fix yourself."
  - q: "Where does the transcript go while it's writing?"
    a: "Writing the draft is off until you turn it on in Settings › Privacy. With the model that runs on this Mac, the transcript never leaves the Mac, unless you've pointed that local model at another computer on your network, in which case the transcript, video length, your brief, the channel voice and the drafts go only as far as that computer. A paid provider (Claude, ChatGPT or Gemini, with your own API key) receives the transcript, the video's length, your brief, the names of your links (never their web addresses), the channel voice you chose (but not its sign-off, hashtags, link addresses or affiliate disclosure), and then the agent's own drafts for revision. The video itself, its file name and anything else in the project never go anywhere."
  - q: "What has to be true before YouTube will show it?"
    a: "The checklist's red items cover what YouTube enforces, what would break a feature, and what you asked for in your brief. They include these: the title and description can't be empty, the title is no more than 100 characters and the description no more than 5,000, and neither uses the characters < or >. Every line under Must include appears in the description word for word, and tags total no more than 500 characters counted the way YouTube counts them. Chapters start at 0:00, there are at least three, each is 10 seconds or longer and none starts after the video ends. If any chapter rule fails, YouTube shows no chapters at all."
  - q: "How do I get the words onto the video?"
    a: "You upload the video yourself in YouTube Studio, with the visibility you choose there. Once it's up, Apply to the Video I Uploaded… finds it on your channel and sets the title, the description with chapters at its end, and the tags; you can also choose to set the thumbnail and the transcript as captions. Apply reads the video first, so nothing else on it changes unless you choose to, and it's off until you turn on Sending to YouTube in Settings › Privacy and sign in with Google."
---
# How to Write a YouTube Title, Description, Chapters and Tags

To write a YouTube title, description, chapters and tags in MediaFlowSwift, choose Workflow → Prepare for YouTube…, pick your exported video, and click Transcribe. Then click Write with the SEO Agent. The agent drafts five titles, a description, chapters and tags from the transcript and a short brief you fill in.

You edit the draft, upload the video yourself in YouTube Studio, then apply the finished words to the uploaded video from MediaFlowSwift. Below: each step, what gets checked before anything goes live, and exactly what's sent where while the draft is being written.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-write-youtube-title-description-chapters-tags&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## What does Prepare for YouTube work on?

> Prepare for YouTube works on the finished video you exported from your editor, not on the project’s clips. MediaFlow reads the file, transcribes what is said in it, and an SEO agent writes the words that go with it. You edit them.

1. Choose Workflow → Prepare for YouTube…
2. Click Choose Video… and pick the exported video — the file is only read, never changed or sent anywhere
3. Click Transcribe. A long video takes a few minutes
4. Fill in Your brief: who the video is for and the tone you want. Add anything the description must include, one item per line, such as links, credits or a call to action
5. Click Write with the SEO Agent
6. Edit anything you like. Click one of the other four titles to use it instead
7. Upload the video in YouTube Studio, then apply what you wrote to it

<figure class="guide-figure"><img src="/images/guides/write-youtube-title-description-chapters-tags.svg" width="720" height="260" style="max-width:100%;height:auto" alt="Process diagram in five steps: 1, choose the video exported from your editor, which is only read; 2, transcribe what is said in the video; 3, the SEO agent drafts titles, a description, chapters and tags; 4, you edit while the checklist flags what YouTube won't accept; 5, you upload in YouTube Studio, then Apply the words. A note says Apply needs Sending to YouTube turned on in Settings, Privacy." loading="lazy"><figcaption>Prepare for YouTube in MediaFlowSwift: the agent drafts, you edit and upload, and Apply puts the words on the uploaded video.</figcaption></figure>

## What does the agent actually do?

The SEO agent's first step:

> Reads the transcript and works out what the video is, who it is for, and the main phrase: the few words someone would most likely type to find it

From there, the SEO agent drafts:

> Writes a first draft: five titles that take different approaches, a description, chapters at the points where the subject changes, tags, and three suggestions for the words on the thumbnail

Then the SEO agent checks its own work and revises:

> Checks the draft against the checklist, is given every fault it found, re-reads the draft as a viewer would, and revises. It always revises once, and again if something that must be fixed remains

A revision that makes the draft worse is never used. Anything still wrong when the agent is done shows up in the checklist for you to fix yourself. You have the last word, not the agent.

## Where does the transcript go while it's writing?

In MediaFlowSwift, writing the draft is off until you turn it on. What gets sent depends on which model you've chosen in Settings › Analysis:

> This is off until you turn it on. In Settings › Privacy, switch on “A model that writes your YouTube title, description and tags”. While it is off and a paid provider is chosen, Write with the SEO Agent tells you where the switch is and sends nothing.

With the model that runs on this Mac, the transcript never leaves the Mac. One exception applies: if you've pointed that local model at another computer on your network, the transcript, the video's length, your brief, the channel voice and the drafts go only as far as that computer.

A paid provider (Claude, ChatGPT or Gemini, with your own API key) receives more. The transcript, the video's length, your brief, the names of your links (never their web addresses), the channel voice you chose (but not its sign-off, hashtags, link addresses or affiliate disclosure), and then the agent's own drafts for revision all go to that provider. The video itself, its file name and anything else in the project never do.

## What has to be true before YouTube will show it?

The checklist beside the editor runs on whatever's in the fields, whether you wrote the words or the agent did. The red items are things YouTube enforces, that break a feature, or that you asked for in your brief. The red items match what [YouTube's own help center documents for video titles and descriptions](https://support.google.com/youtube/answer/57404) and for [chapters](https://support.google.com/youtube/answer/9884579):

> - Title — not empty, and no more than 100 characters
> - Description — not empty, and no more than 5,000 characters, links and chapters included
> - The characters &lt; and > — YouTube does not accept them in a title or a description
> - Your brief — every line under Must include appears in the description, word for word
> - Chapters — the first starts at 0:00, there are at least three, none is shorter than 10 seconds, and none starts after the video ends. If any of these fails, YouTube shows no chapters at all
> - Tags — no more than 500 characters in total, counted the way YouTube counts: commas included, and two extra for each tag that contains a space

The tag count follows the [YouTube Data API's videos reference](https://developers.google.com/youtube/data/reference/rest/v3/videos). That reference gives tags a 500-character limit, counts the commas between tags, and counts a tag with a space as if it were wrapped in quotation marks. The same reference caps a title at 100 characters and rules out &lt; and > in a title or description.

Past the red items, the rest of the checklist is advice, not a YouTube rule. The gray items flag a title cut off in search past about 60 characters. They also check that your main phrase sits early in the title and within the first 150 characters of the description. Capitals that make a title harder to scan, and repeated tags, are flagged too.

## How do I get the words onto the video?

The main way to publish is to upload the video yourself, in YouTube Studio:

> That is how the video goes public: uploaded by you, in YouTube Studio, with the visibility you choose there.

Once the video is up, Apply to the Video I Uploaded… finds it on your channel, and you confirm which one. Apply sets the title, the description with chapters at its end, and the tags, and you can choose to set the thumbnail and the transcript as captions too. Apply reads the video first, so nothing else on the video changes unless you choose to. Copy Title, Copy Description and Copy Tags are there too, if you'd rather paste the words in by hand.

Applying is off until you turn on Sending to YouTube in Settings › Privacy. Then click Sign in with Google on the Upload tab: there is nothing to set up. A [Google client of your own](/manual/publishing/#setting-up-your-google-client) is optional.

The Upload tab, last of the tabs and marked advanced, is a separate, optional path: it sends the video from MediaFlowSwift, with the visibility and publish time you choose.

## Read what it wrote before it goes out

The manual's warning about the SEO agent's draft:

> Read what it writes before you publish it. The agent works from a transcript, and speech recognition mishears names, places and technical words. A wrong name in a title is your name on a mistake.

## Read more

- [Preparing a Video for YouTube](/manual/publishing/#preparing-a-video-for-youtube) — the full workflow, step by step
- [The SEO Agent](/manual/publishing/#the-seo-agent) — what it does, which model writes it, and what's sent where
- [The Publishing Checklist](/manual/publishing/#the-publishing-checklist) — every check, red and gray, in full
- [Applying Your Details to the Video You Uploaded](/manual/publishing/#applying-your-details-to-the-video-you-uploaded) — what Apply changes on the video, and what it never touches

## Other guides

- [How to Find a Clip by What Was Said in It on a Mac](/guides/search-video-by-what-was-said/) — the same on-this-Mac transcription that feeds this draft.
- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — pick your best clips before you cut and export the video you'll transcribe here.
- [MediaFlowSwift vs Ingesto](/vs/ingesto/) — Ingesto's own README lists no YouTube publishing feature; Studio Pro drafts this from the finished video's transcript.
- [MediaFlowSwift vs myLTO](/vs/mylto/) — myLTO's pages are about tape archiving, not publishing; see what Studio Pro adds instead.
- [MediaFlowSwift vs Adobe Premiere Pro's Ingest](/vs/premiere-pro-ingest/) — Ingest gets footage into your edit; this draft happens once the finished video is exported.

[All guides](/guides/) — the full list.

## Draft your own YouTube title and chapters

Prepare for YouTube and the SEO Agent are part of MediaFlowSwift. [Download it](/download.html?src=guide-write-youtube-title-description-chapters-tags&med=guide); the full app is free to try for 14 days, no card needed, provided your Mac runs macOS 13 or later (Apple silicon or Intel).

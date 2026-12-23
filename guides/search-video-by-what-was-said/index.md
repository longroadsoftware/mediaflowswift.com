---
layout: guide
title: "How to Find a Clip by What Was Said in It on a Mac"
description: "Transcribe your clips on-device, then search every transcript at once for a word or phrase and select the clip it's in."
published: "2026-10-13"
updated: "2026-12-20"
permalink: /guides/search-video-by-what-was-said/
faq:
  - q: "How do I transcribe a clip?"
    a: "Transcribe turns the speech in your clips into text using Apple's speech recognition, saved with each clip and used by import analysis as one signal toward its category guess. To transcribe a whole project, choose Workflow → Analyze… → Transcribe; to transcribe one clip, open its Transcript tab and click Transcribe This Clip. Audio-only files aren't transcribed."
  - q: "Where does the audio go?"
    a: "It stays on your Mac unless you opt in to send it elsewhere. Speech is recognized on this Mac by default using Apple's Speech framework. Apple's online recognition is used only if you turn it on in Settings › Privacy, and only for a language this Mac has no on-device model for — the Transcript tab tells you which case applies before you click Transcribe, so you always know in advance whether audio stays local or goes to Apple."
  - q: "How do I search across every clip?"
    a: "The Transcript tab's own Search box, with All clips ticked. Type a word or phrase and it shows only the lines containing it; tick All clips to search every clip's transcript in the project instead of just the open one, then click a result to select that clip."
  - q: "How do I fix a mishear?"
    a: "Edit the line in the Transcript tab and press Return — the words change and the line's timing stays as it was. Clear a line and press Return to remove it, for a cough or false start the recognizer heard as a word. Fix names and terms once you're happy with the pass, since Transcribe Again throws out your corrections."
  - q: "What doesn't the project-wide search field do?"
    a: "It doesn't read inside a transcript. The toolbar search (Cmd+F) finds a clip by its file name, notes, tags, category, camera and scene — typing a line of dialogue there as plain words won't find the clip. A spoken-word chip will: type said:\"the budget\" and the list shows clips whose transcript has those words in that order."
  - q: "How do I get a transcript out of MediaFlowSwift?"
    a: "Use Export in the Transcript tab. It saves the transcript as SubRip (.srt) or WebVTT (.vtt) subtitles, or as plain text with timecodes, and the file is named after the clip."
---
# How to Find a Clip by What Was Said in It on a Mac

To find a clip by the words spoken in it, transcribe your clips in MediaFlowSwift, then open any clip's Transcript tab. Type a word or phrase into Search and tick All clips. MediaFlowSwift searches every transcript in the project at once and lists the matching lines. Clicking a result selects that clip.

In the Transcript tab's Read view, clicking a line's time jumps the preview to that line. Next: how MediaFlowSwift's transcription works, what it costs you in privacy, and how the toolbar search field reaches speech only through a spoken-word chip.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-search-video-by-what-was-said&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## How do I transcribe a clip?

> Transcribe turns the speech in your video clips into text using Apple’s speech recognition. The text is saved with each clip in the project file, and import analysis uses it as one of its signals when it proposes a category. Audio-only files are not transcribed.

To transcribe a whole project at once, choose Workflow → Analyze… → Transcribe and let it run. The progress panel reports how many clips it got through. To transcribe one clip, select the clip, open the Transcript tab of the metadata panel, and click Transcribe This Clip.

## Where does the audio go?

MediaFlowSwift transcribes on this Mac by default, and the audio stays on the Mac unless you say otherwise:

> Speech is recognized on this Mac. Apple’s online recognition is used only if you turn it on in Settings › Privacy, and only for a language this Mac has no on-device model for.

The on-device option uses Apple's own [Speech framework](https://developer.apple.com/documentation/speech/sfspeechrecognizer). Apple's Speech framework can recognize speech locally on a Mac that has the right language model installed.

Audio leaves the Mac in only one case: a language the Mac has no on-device model for, and only if you've opted in:

> MediaFlow recognizes speech on this Mac when the Mac has an on-device model for your system language. When it does not, nothing is transcribed unless you have turned on online speech recognition in Settings › Privacy; with that on, the audio is sent to Apple. The Transcript tab says which applies before you start. No API key is needed either way.

The Transcript tab tells you which of the two cases applies to a clip before you click Transcribe. You always know whether the audio stays on this Mac or goes to Apple before anything is sent.

## How do I search across every clip?

The Transcript tab's own Search box is what gives you a speech search across the whole project:

> - Search — type in the field to show only the lines containing every word you typed. Tick All clips to search every clip’s transcript instead; click a result to select that clip

The Transcript tab's Search is the tool for "what did she say about the budget" across forty interview clips. Type `budget`, tick All clips, and read down the list of matching lines. No clip has to be opened by hand first.

<figure class="guide-figure"><img src="/images/guides/search-video-by-what-was-said.svg" width="720" height="260" style="max-width:100%;height:auto" alt="Process diagram in four steps: 1, transcribe with Workflow, Analyze, Transcribe, on this Mac by default; 2, in the Transcript tab type a word or phrase into Search and tick All clips; 3, click a result and MediaFlowSwift selects the clip with that line; 4, click the line's time in Read to jump the preview. A note says that in the toolbar search (Cmd+F) only a said: chip reads transcripts, and typed words match file name, notes, tags, category, camera and scene." loading="lazy"><figcaption>Reading the matching lines themselves goes through the Transcript tab's Search.</figcaption></figure>

## How do I fix a mishear?

Speech recognition mishears names, places and technical terms more often than ordinary words. A wrong word in a MediaFlowSwift transcript stays wrong until you fix it:

> - Correct — edit a line and press Return. The words change and the line’s timing stays as it was. Clear a line and press Return to remove it, for a cough or a false start the recognizer heard as a word

Transcribe Again throws out your corrections along with the rest of the transcript. Fix names and terms once you're happy with the pass, not before.

## What doesn't the project-wide search field do?

MediaFlowSwift's main search field (the one in the toolbar, Cmd+F) is a different search from the Transcript tab's. Plain words typed into the toolbar search don't look inside a transcript:

> A clip is found by its file name, its notes, its tags, its category, the camera it came from and its scene.

Typing a line of dialogue into the toolbar search as plain words won't find the clip. A spoken-word chip will: type `said:"the budget"` and the list shows the clips whose transcript has those words in that order, and it combines with other chips such as a tag. Words typed under Spoken Words in Filters do the same. To read the matching lines themselves, use the Transcript tab's Search instead. With All clips ticked, the Transcript tab's Search is the one that reads what's actually in each transcript.

## How do I get a transcript out of MediaFlowSwift?

The Transcript tab exports a clip's transcript as a file:

> - Export — save the transcript as SubRip (.srt) or WebVTT (.vtt) subtitles, or as plain text with timecodes. The file is named after the clip

MediaFlowSwift's .vtt option follows the W3C's [WebVTT specification](https://www.w3.org/TR/webvtt1/). WebVTT is the open format browsers and most editing tools use for timed captions and subtitles.

## Read more

- [Speech Transcription](/manual/organizing-media/#speech-transcription) — transcribing, correcting and exporting a transcript, in full
- [Filtering and Searching](/manual/managing-clips/#filtering-and-searching) — what the toolbar search field looks at, and the sidebar and filter menu beside it

## Other guides

- [How to Review Footage and Pick Your Selects on a Mac](/guides/review-and-pick-selects-on-a-mac/) — rating and tagging clips with the keyboard.
- [How to Organize Documentary Interview Footage on a Mac](/guides/organize-documentary-interview-footage-on-mac/) — tag each interview subject, then find any answer with a subject tag and a spoken-word search together.
- [How to Organize Podcast Video Footage on a Mac](/guides/organize-podcast-video-footage-on-mac/) — finding a highlight quote in an episode with a said: chip.
- [How to Write Your YouTube Title, Chapters and Tags](/guides/write-youtube-title-description-chapters-tags/) — a transcript is also where that draft starts.
- [MediaFlowSwift vs Ingesto](/vs/ingesto/) — Ingesto's own README has no feature for searching speech; see what MediaFlowSwift adds after the copy.
- [MediaFlowSwift vs myLTO](/vs/mylto/) — myLTO's pages don't describe searching by speech; MediaFlowSwift's Transcript tab does.
- [MediaFlowSwift vs Adobe Premiere Pro's Ingest](/vs/premiere-pro-ingest/) — Ingest copies a card into your project; speech search like this happens afterward, in MediaFlowSwift.

[All guides](/guides/) — the full list.

## Search your own footage by what's said

On-device transcription and search are built into MediaFlowSwift. [Download it](/download.html?src=guide-search-video-by-what-was-said&med=guide) — the full app runs free for 14 days, no card required, and it needs an Apple silicon or Intel Mac on macOS 13 or later.

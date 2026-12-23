---
layout: guide
title: "How to Recover Deleted Video Footage from an SD Card on Mac"
description: "Deleted or erased footage before you copied it off the card? Stop using the card, check the Trash, then try a recovery app. What recovery can and can't do, and how to stop it happening again."
published: "2026-12-08"
permalink: /guides/recover-deleted-video-footage-from-sd-card-mac/
howto_name: "How to try to recover deleted footage on a Mac"
howto_steps:
  - 'Use a card reader. Put the card in a card reader or your Mac''s SD slot, not in the camera over USB. The camera may write to the card when it powers on.'
  - 'Pick a recovery app. These scan a card for the remains of deleted files. Well-known names include PhotoRec (free and open source), Disk Drill, and the recovery tools some card makers offer for their own cards. We don''t sell or recommend any one of them, and we can''t say how well any one will do on your card.'
  - 'Scan the whole card. Choose the card itself, not a folder on it, and let the deep scan finish.'
  - 'Save everything to a different drive. Never to the card you''re recovering from.'
  - 'Play each recovered clip all the way through. A clip can open, play a few seconds, and then stop. Check sound as well as picture.'
  - 'Only then decide about the card. Keep it untouched until you''re sure you''ve got everything you can.'
faq:
  - q: "Can I still recover a video after formatting the SD card?"
    a: "Sometimes. A quick format, the usual kind in a camera or in Disk Utility, mostly writes a fresh, empty file list and leaves the old clips where they were until new footage lands on top of them. A full or secure format overwrites the card, and after that there is nothing left to find. Stop using the card either way, and try a recovery app before you shoot on it again."
  - q: "Will recovered video files play correctly, or will they be corrupted?"
    a: "Not always. A recovery app finds the pieces of a file that are still on the card. If part of a clip was written over, or the card had split it into pieces the app can't put back in order, the recovered file may not open, may stop partway, or may lose its sound. Copy whatever comes back to another drive and play each clip all the way through before you trust it."
  - q: "Do I need special software to recover deleted footage on a Mac?"
    a: "First look in the Trash: clips deleted in Finder from a connected card often sit there until you empty it. Past that, yes. macOS has no built-in tool to undelete files from a card, so you need a data recovery app. MediaFlowSwift is not one. It can't recover deleted files."
  - q: "How do I stop this from happening again?"
    a: "Never erase a card until every clip on it has a copy you have proved matches the original. MediaFlowSwift checks each copy against a checksum taken from the card at import, and Clear Card deletes a clip from the card only after reading its organized copy back in full and finding it matches. Keep a second checked copy on another drive too."
---
# How to Recover Deleted Video Footage from an SD Card on Mac

To recover deleted video from an SD card on a Mac, stop using the card at once, check the Trash, and then scan the card with a data recovery app through a card reader, saving whatever it finds to a different drive. A deleted clip usually stays on the card until new footage is written over it, so the sooner you stop, the better your chances. Nothing can promise it all comes back, and a card that has been overwritten or securely erased can't be undone by any app.

One thing to know up front: MediaFlowSwift doesn't recover deleted files. It's on the other side of the problem. It keeps footage from being lost in the first place: its Clear Card never erases a clip from a card until the copy is proved. This guide covers both: what to try now, and how to make sure you never need to again. If your clips aren't actually deleted, just hard to find, see [where cameras hide video files on an SD card](/blog/2026/10/cant-find-video-files-on-sd-card/) instead.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-recover-deleted-video-footage-from-sd-card-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## Stop using the card right now

Take the card out of the camera and don't shoot on it, format it or copy anything onto it. Every new clip the camera writes can land on the space your deleted footage still occupies, and once it does, that footage is gone for good.

If your Mac says it can't read the card and offers to Initialize it, click Ignore. Initializing formats the card.

Don't put recovered files back onto the same card either. Save them to your Mac or another drive.

## Is it in the Trash?

If you deleted the clips in Finder, look in the Trash first, with the card still connected. Files deleted in Finder from a connected card often wait in the Trash until you empty it. If they're there, drag them out to a folder on your Mac. That's the whole recovery.

Clips deleted in the camera, or erased when the card was formatted, never go to the Trash. Neither do clips erased by MediaFlowSwift's Clear Card. The manual is plain about that:

> A memory card has no Trash. Cleared files are erased at once and cannot be recovered.

## What happens when you delete a video?

Deleting a file, or quick-formatting a card, mostly changes the card's list of what's where. The space is marked free, but the clip itself usually stays on the card until something new is written there. That's why recovery apps can often find deleted footage, and why it gets harder with every clip you shoot after the delete.

Video is also a harder case than a photo. A clip is large, so the card may have stored it in pieces in different places. If a recovery app can't find every piece, or can't put them back in order, the file it hands you may not play all the way through.

## How do I try to recover deleted footage on a Mac?

1. **Use a card reader.** Put the card in a card reader or your Mac's SD slot, not in the camera over USB. The camera may write to the card when it powers on.
2. **Pick a recovery app.** These scan a card for the remains of deleted files. Well-known names include PhotoRec (free and open source), Disk Drill, and the recovery tools some card makers offer for their own cards. We don't sell or recommend any one of them, and we can't say how well any one will do on your card.
3. **Scan the whole card.** Choose the card itself, not a folder on it, and let the deep scan finish.
4. **Save everything to a different drive.** Never to the card you're recovering from.
5. **Play each recovered clip all the way through.** A clip can open, play a few seconds, and then stop. Check sound as well as picture.
6. **Only then decide about the card.** Keep it untouched until you're sure you've got everything you can.

If the card was cracked, bent, wet, or isn't seen by any Mac at all, no app can help. A professional data recovery service is the only option left, and it's worth asking them before you try anything else on the card.

## When won't recovery work?

- **The card was used again.** New footage, or anything copied onto the card, may have landed on top of the deleted clips.
- **The card had a full or secure format.** These overwrite the card rather than just clearing its list, so there's nothing left to find.
- **The camera looped.** Dash cams and some action cameras record in a loop and write over their oldest clips on purpose. [How to Organize Dash Cam and RV Backup Camera Footage on a Mac](/guides/organize-dash-cam-rv-backup-camera-footage-mac/) covers getting clips off before that happens.
- **The card is physically damaged.** See above: that's a job for a recovery service, not an app. A card that's starting to fail, rather than already damaged, has its own warning signs; see [How to Tell If a Memory Card Is Failing on a Mac](/guides/is-your-memory-card-failing/).

## Which files did Clear Card erase?

If the clips were erased by MediaFlowSwift's Clear Card, it only deleted clips whose organized copy it had just read back in full and matched against the checksum taken at import. So the footage isn't lost: the checked copy is at the project's destination. To see exactly what was erased, open the text file Clear Card left on the card:

> A list of everything that was removed is written to the card’s MISC folder as cleared-files-&lt;date and time>.txt.

## How do I make sure this never happens again?

Almost every lost clip comes down to one thing: the card was erased before anyone proved the copy was good. MediaFlowSwift is built around that moment.

1. **Import checks every copy.** As each file is copied, MediaFlowSwift computes its SHA-256 checksum from the card, writes the copy to the drive, then reads the whole copy back from the drive and compares the two. Importing never deletes anything from the card.
2. **Clear Card won't erase a clip it hasn't checked.** It reads each organized copy back in full and matches it against the recorded checksum immediately before it deletes the card file. A clip that fails stays on the card, with the reason listed.
3. **Keep a second copy.** Also copy to writes a second checked copy to another folder or drive in the same import, so one failed drive doesn't take the footage with it.

Clear Card only looks in certain places on a card, and import leaves some file formats out, so a few files on a card are never checked. [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) lists exactly what is and isn't covered, so you know what to copy by hand before you format.

## Questions people ask

**Can I still recover a video after formatting the SD card?** Sometimes. A quick format, the usual kind in a camera or in Disk Utility, mostly writes a fresh, empty file list and leaves the old clips where they were until new footage lands on top of them. A full or secure format overwrites the card, and after that there is nothing left to find. Stop using the card either way, and try a recovery app before you shoot on it again.

**Will recovered video files play correctly, or will they be corrupted?** Not always. A recovery app finds the pieces of a file that are still on the card. If part of a clip was written over, or the card had split it into pieces the app can't put back in order, the recovered file may not open, may stop partway, or may lose its sound. Copy whatever comes back to another drive and play each clip all the way through before you trust it.

**Do I need special software to recover deleted footage on a Mac?** First look in the Trash: clips deleted in Finder from a connected card often sit there until you empty it. Past that, yes. macOS has no built-in tool to undelete files from a card, so you need a data recovery app. MediaFlowSwift is not one. It can't recover deleted files.

**How do I stop this from happening again?** Never erase a card until every clip on it has a copy you have proved matches the original. MediaFlowSwift checks each copy against a checksum taken from the card at import, and Clear Card deletes a clip from the card only after reading its organized copy back in full and finding it matches. Keep a second checked copy on another drive too.

## Read more

- [Clear Card](/manual/organizing-media/#clear-card) — what it deletes from a card, what it keeps, and the list it leaves behind
- [How MediaFlowSwift verifies copies](/manual/organizing-media/#how-mediaflow-verifies-copies) — what each check proves
- [Importing media](/manual/importing-media/) — the import steps in full, including which formats are left out

## Other guides

- [How to Tell If a Memory Card Is Failing on a Mac](/guides/is-your-memory-card-failing/) — warning signs to act on before a card gets to this point.
- [Is It Safe to Erase Your Card After Importing on a Mac?](/guides/verify-footage-copied-before-erasing-card/) — what has to be true before a card is safe to format.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — a second checked copy, at import or later.
- [Footage Missing on a Mac After Moving to an External Drive?](/guides/footage-missing-after-moving-to-external-drive/) — if the clips aren't deleted, just not where the project expects them.
- [How to Organize Dash Cam and RV Backup Camera Footage on a Mac](/guides/organize-dash-cam-rv-backup-camera-footage-mac/) — cameras that overwrite their own footage, and how to get it off first.

[All guides](/guides/) — the full list.

## Next time, prove the copy first

MediaFlowSwift can't bring back a clip that's already gone. It can make sure that, next time, Clear Card erases a clip from the card only once its copy is checked. It runs on an Apple silicon or Intel Mac with macOS 13 or later.

<div class="hero-actions">
  <a class="cta" href="/download.html?src=guide-recover-deleted-video-footage-from-sd-card-mac&med=guide">Download the free trial <span aria-hidden="true">&rarr;</span></a>
  <a class="cta quiet" href="/#plans">See the plans</a>
</div>

---
layout: guide
title: "Is It Safe to Erase Your Card After Importing on a Mac?"
description: "Checksums, not playback, prove a copy is safe. See how MediaFlowSwift checks a copy at import, at organize, and once more before Clear Card erases a card."
published: "2026-10-13"
updated: "2026-12-29"
permalink: /guides/verify-footage-copied-before-erasing-card/
faq:
  - q: "What actually proves a copy is good?"
    a: "A checksum match. A real check compares a fingerprint of the copy with a fingerprint of the original, calculated from every byte of the file. MediaFlowSwift uses SHA-256. If the two checksums match, the files are identical. If they don't, something went wrong in the copy, and the original is still on the card to try again. A file that opens and plays, or a Finder copy that finished, doesn't prove that."
  - q: "How does MediaFlowSwift check a copy before you can erase a card?"
    a: "Three checked steps. At import, it computes each file's SHA-256 checksum from the card, then reads the whole copy back from the drive and compares the two. At organize, it checks the organized copy against the checksum taken at import. Then Clear Card reads each organized copy back in full and matches it against the recorded checksum right before it deletes the card file. It never relies on the earlier checks."
  - q: "What does Clear Card never check?"
    a: "On an ordinary card, Clear Card only scans the DCIM folder; nothing else on the card is checked. Import also leaves some formats out, such as camera raw stills other than DNG, AVCHD's MTS and M2TS, Insta360's INSV and INSP, MXF, BRAW, R3D and TIFF, so Clear Card never has a copy to check them against. Check the card in Finder and copy those files out yourself before you format."
  - q: "Why aren't the checks all the same?"
    a: "Import and Clear Card always read the whole file back. Organize is the one step that can be lighter: with the setting \"Verify organized copies by reading them back (slower, safest)\" turned off, it checks the size plus three 1 MB samples. A damaged copy is then caught at Clear Card instead, and that clip stays on the card. Leave read-back verification on if you plan to clear cards."
  - q: "What if a copy fails?"
    a: "Don't erase the card. Try the import again. A failed check usually means a bad read, a loose cable, or a card reader hiccup, and a second attempt from the same original often succeeds. If it keeps failing, check the card or the connection before you trust anything else from that shoot."
---
# Is It Safe to Erase Your Card After Importing on a Mac?

Yes, for the clips MediaFlowSwift imported and checked. Clear Card deletes a clip from the card only after its organized copy has been read back in full and matched against the SHA-256 checksum taken at import. Files MediaFlowSwift never imported, such as unsupported formats, are not covered. Check and copy those yourself before you format.

Clear Card's reach depends on the card. On an ordinary card, Clear Card only scans the DCIM folder. On a card the camera laid out itself (Sony PRIVATE/M4ROOT, AVCHD and the like), Clear Card checks the whole card instead. Import only ever takes certain formats, so some files are never imported or checked at all.

You just finished a shoot and want the card back for tomorrow. Here's exactly what has to be true before erasing the card is safe, and how MediaFlowSwift gets you there.

<div class="hero-actions">
  <a class="cta" href="/download.html">Download the free trial <span aria-hidden="true">&rarr;</span></a>
</div>

## The real risk: a copy that looks right but isn't

A copy can land with the right file name and the right file size and still have different data inside. A few bits can get dropped somewhere along the way. The file will often still open and play for a few seconds. You might not notice anything wrong until you're editing weeks later and a clip stutters, won't open, or goes black partway through.

Dragging files in Finder tells you the copy finished. It doesn't tell you the copy is intact, because Finder doesn't compare what landed on the drive against what's on the card.

<figure class="guide-figure"><video controls playsinline preload="none" poster="/images/copy-complete-video-poster.jpg" width="1280" height="720" style="max-width:100%;height:auto" aria-label="Video: why &quot;copy complete&quot; doesn't mean your footage is safe" aria-describedby="copy-complete-caption"><source src="/videos/copy-complete-explained.mp4" type="video/mp4"></video><figcaption id="copy-complete-caption">74 seconds, with captions on screen: why "copy complete" doesn't prove a copy is good, and how a file fingerprint does. The voice is an AI clone of Mike's, who makes the app. The app screens are real, with test footage.</figcaption></figure>

<script type="application/ld+json">
{"@context":"https://schema.org","@type":"VideoObject","name":"Why \"Copy Complete\" Doesn't Mean Your Footage Is Safe","description":"Why a finished copy can still be wrong, how a file fingerprint (checksum) proves it is good, and how MediaFlowSwift checks every clip it imports.","thumbnailUrl":"https://mediaflowswift.com/images/copy-complete-video-poster.jpg","uploadDate":"2026-12-29T12:00:00-06:00","duration":"PT1M14S","contentUrl":"https://mediaflowswift.com/videos/copy-complete-explained.mp4"}
</script>

## What actually proves a copy is good?

A real check compares a fingerprint of the copy with a fingerprint of the original. That fingerprint is a checksum, calculated from every byte of the file. MediaFlowSwift uses [SHA-256](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf), the hash function set out in the US government's own Secure Hash Standard. If the two checksums match, the files are identical. If they don't, something went wrong in the copy, and the original is still on the card to try again.

## How does MediaFlowSwift check a copy before you can erase a card?

Clearing a card in MediaFlowSwift is a separate, deliberate step from importing. Clear Card only offers to delete clips that already have an organized copy it can vouch for. Three checked steps get a clip there.

First, Import: as each file is copied, MediaFlowSwift computes its SHA-256 checksum from the card and writes the copy to the drive, then reads the whole copy back from the drive, not from the Mac's memory, and compares the two. A copy that doesn't match is made once more; if it fails again, the import stops and names the file. Import never deletes anything from the card.

Second, Organize: MediaFlowSwift files each clip into its Category and Camera folder at the project's destination, and checks that copy against the checksum taken from the card at import.

Third, Clear Card: when you confirm, Clear Card reads each organized copy back in full and matches it against the recorded checksum before it deletes the card file. It never relies on the check made at organize time; it checks again, from scratch, right before anything is deleted. If the clip also has a second copy from Also copy to, Clear Card reads that one back too, and keeps the clip on the card unless both copies match.

Formatting the card afterwards happens in the camera, not in MediaFlowSwift. By that point Clear Card has checked every clip it imported and organized from the card. As the next section covers, that is not necessarily every file on the card.

The last of the three steps is the one worth noticing: Clear Card doesn't trust the earlier checks. Clear Card re-reads and re-compares every organized copy itself, immediately before it lets you delete anything.

The "Clear Card…" button appears beside Eject in the Import sheet. The same action is in the menu as File → Clear Card….

One exception is worth knowing on day one: cards the camera laid out itself. On a Sony card with a PRIVATE/M4ROOT folder, say, Clear Card deletes nothing at all. PRIVATE/M4ROOT is [a folder name Sony's own camera help guides describe](https://helpguide.sony.net/ilc/2630/v1/en/contents/proxy_shooting.html). Clear Card checks every clip on that card, then tells you when the card is safe to format in the camera. The camera is where you would format that card anyway.

<figure class="guide-figure"><img src="/images/guides/verify-footage-copied-before-erasing-card.svg" width="720" height="260" style="max-width:100%;height:auto" alt="Diagram of five steps from card to Clear Card: a clip on the camera card; Import copies it to the drive and reads the whole copy back; the copy's SHA-256 checksum must match the card's; Organize files it into its Category and Camera folder and checks it again; Clear Card re-checks the organized copy in full and only then deletes the card file. A failed check never deletes the card file." loading="lazy"><figcaption>Every checked step a clip passes before Clear Card deletes it from the card. Files import never took are not part of this chain.</figcaption></figure>

## What does Clear Card never check?

On an ordinary card, Clear Card only scans the DCIM folder. Nothing else on the card is looked at, checked, or counted. On a card the camera laid out itself (a Sony PRIVATE/M4ROOT card, an AVCHD card, and the like), Clear Card checks the whole card instead. Clear Card deletes nothing from that kind of card either way.

Import itself only takes certain formats, wherever it's scanning: MP4, MOV, M4V, AVI, JPG, JPEG, PNG, HEIC, DNG, WAV, MP3, AAC and M4A. Several common formats are left out: camera raw stills other than DNG (CR3, CR2, ARW, NEF, RAF, GPR) and AVCHD's MTS and M2TS. Insta360's INSV and INSP, MXF, BRAW, R3D, and TIFF are left out too. Import never copies them, so Clear Card never has an organized copy to check them against. Import scans the whole source, including subfolders, and leaves files out by format, not by folder.

The format gap matters most on a card the camera laid out itself. MTS or MXF clips on that card have no verified copy, because MediaFlowSwift doesn't import those formats yet. Clear Card won't call the card safe to format while they're on it. It says "Not safe to format yet" and lists each one. You then know exactly what still needs copying by hand, in Finder, before you format.

So before you format any card, check it in Finder first. Copy out anything in an unsupported format that you want to keep. On an ordinary card, also check outside DCIM, because Clear Card never looked there.

## Why aren't the checks all the same?

Import's checksum check is always full; there's no setting for it. Clear Card's check is always full too. The one step that can be lighter is Organize, which is governed by a setting: Settings › Storage › Organize Media has "Verify organized copies by reading them back (slower, safest)." With it off, MediaFlowSwift checks the size of the copy plus three 1 MB samples at the start, middle and end. That is much faster over a network, but it won't catch corruption outside those sampled ranges. Import and Clear Card both read the whole file back regardless of that setting, so Organize is the only step in the chain that can run on samples rather than a full read.

The manual's own advice: leave read-back verification on if you plan to clear cards. With it off, Organize only spot-checks each copy, so a damaged copy is caught at Clear Card instead. That clip stays on the card, with the reason listed. It has to be organized again before the card can be cleared.

A verified copy and an organized copy therefore aren't quite the same promise at every step. Only cards, drives and folders go through this checksum chain. Importing from a phone or camera over USB works differently, and MediaFlowSwift can't make the same claim there.

## What if a copy fails?

Don't erase the card. Try the import again. A failed check usually means a bad read, a loose cable, or a card reader hiccup, and a second attempt from the same original often succeeds. If it keeps failing, check the card or the connection before you trust anything else from that shoot. Repeated failures from the same card, rather than a one-off, are also a sign worth reading on their own: see [How to Tell If a Memory Card Is Failing on a Mac](/guides/is-your-memory-card-failing/).

## Read more

- [How MediaFlowSwift verifies copies](/manual/organizing-media/#how-mediaflow-verifies-copies) — the full explanation of what each check proves.
- [Clear Card](/manual/organizing-media/#clear-card) — how clearing a card works, and what it scans.
- [Cards Laid Out by the Camera](/manual/organizing-media/#cards-laid-out-by-the-camera) — what "safe to format" does and doesn't cover on these cards.
- [Importing media](/manual/importing-media/) — the import steps in full, including what formats are left out.
- [MediaFlowSwift vs Carbon Copy Cloner](/vs/carbon-copy-cloner/) — how CCC's own checksum check compares, since it's a setting you turn on yourself rather than something that runs on every card.
- [MediaFlowSwift vs Ingesto](/vs/ingesto/) — Ingesto calls a copy "verified" only in its SECURE and PRO modes; see how that compares to the read-back check that runs on every MediaFlowSwift import.
- [MediaFlowSwift vs myLTO](/vs/mylto/) — myLTO checks a copy with its own choice of checksum algorithms on the way to LTO tape.
- [MediaFlowSwift vs Adobe Premiere Pro's Ingest](/vs/premiere-pro-ingest/) — Premiere's Copy With MD5 Verification preset, next to the checksum that runs on every MediaFlowSwift import by default.
- [How MediaFlowSwift Proves Every Copy](/proof/) — every check in one place: at import, at organize, and right before Clear Card deletes anything.

## Other guides

- [How to Copy Video from an SD Card to a Mac (and Check It All Came Across)](/guides/copy-video-from-sd-card-to-mac/) — the free ways to copy a card, and what each one doesn't check.
- [How to Tell If a Memory Card Is Failing on a Mac](/guides/is-your-memory-card-failing/) — the warning signs that come before a card gives out, and when to stop using one.
- [How to Keep Two Checked Copies of a Memory Card on a Mac](/guides/two-checked-copies-of-a-card-on-a-mac/) — getting a second checked copy, at import or later.
- [How to Automate Video File Organization on Your Mac](/guides/automate-video-file-organization-on-mac/) — Category and Camera folders, sorted the same way every time.
- [How to Back Up RV Trip Footage Without Losing Your Mac's Storage](/guides/back-up-rv-footage-without-losing-mac-storage/) — two checked copies on the road, then space cleared on your Mac.
- [How to Avoid Importing the Same Footage Twice on a Mac](/guides/avoid-importing-duplicate-footage-twice-mac/) — re-importing a card after a later shoot without copying what you already imported and verified.
- [How to Back Up Drone Footage Without Cloud Storage on a Mac](/guides/back-up-drone-footage-without-cloud-storage/) — the same checksum chain, with Clear Card checking a drone card.

[All guides](/guides/) — the full list.

## Check your own card before you erase it

Clear Card's read-back and checksum match are part of MediaFlowSwift, the app this guide describes. [Download it](/download.html) and run the full app for 14 days, no card required, on macOS 13 or later on an Apple silicon or Intel Mac.

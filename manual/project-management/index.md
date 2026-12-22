---
layout: manual
title: "Project Management — MediaFlowSwift Manual"
description: "Save the project file (.vpm), save it under a new name, or go back to the last saved version."
permalink: /manual/project-management/
generated: tools/import-guide.sh
---
# Project Management

## Saving Projects

*Save the project file (.vpm), save it under a new name, or go back to the last saved version.*

- Save (Cmd+S) — Save the current project to its existing location
- Save As (Cmd+Shift+S) — Save the project file under a new name or in a new place, and carry on working in the new file. Media files are not copied. With a shared database, the new file becomes where the project lives for every Mac that shares it, and the file you left is its old copy. Save As from an old copy of a project only makes another copy: the project stays where it lives
- Revert to Saved — Discard all unsaved changes and reload from disk

If a save fails when you quit, close the project, or open or start another one (a full disk, say, or a folder you can’t write to), MediaFlow stops and tells you why: “Your changes couldn’t be saved”, with the reason. Choose Try Again, Save As… to save somewhere else, or Discard to let the changes go; Cancel keeps the project open with your changes. Nothing quits, closes or opens until a save has worked or you choose Discard. A save that fails sends nothing to the shared database either, so the database and the project file never disagree: the changes go to both with the next save that works. A project whose folder isn’t there at all (its drive is off) is different: its changes go to the shared database, and the file catches up when it is back. That counts as saved only once the database has the changes. If it can’t be reached either (often the same network drive holds both), MediaFlow asks the same question, so you can try again once the drive is back, or use Save As… to keep the project on this Mac. Nothing quits or closes with changes that are kept nowhere.

Close the window and choose Don’t Save, and your changes since the last save are gone for good: MediaFlow reads the project again as it was last saved (from its file, or from the shared database if that is where it was last saved) before the window closes, so nothing that runs in the background afterwards can save them. A project that was never saved is closed. Edits to the shot list and the storyboard are changes like every other edit: they are saved a moment after you make them, and if that save couldn’t happen, Close and Quit ask about them. So does any change made after your Mac’s clock was set back. Folding or opening a storyboard section is only how your window shows it: it isn’t a change to ask about, and it is kept with your next save. In a shared project, a shot list, storyboard or checklist change that arrives from another Mac isn’t yours to save either: Close doesn’t ask about it.

### Quitting While Something Is Running

If you quit while Organize, an archive, a move, Clear Card, Return to Library, Library Moved, Relink, Process Queue, Audio Sync, Create Subclip or an upload to YouTube is still running, MediaFlow asks first, also while that work’s progress window is showing (close the Prepare for YouTube window first, so what you typed there is kept), and says what is running, for example “Organize is still copying (3 of 22). Quit now?”, and what stopping it leaves: for Organize, what has been copied and checked is kept, and Organize carries on next time. Keep Working is the default and quits nothing. Quit Anyway stops the work the way its own Cancel button does, waits up to 15 seconds for it to stop and record what it finished, then quits (asking about unsaved changes as usual). Once Return to Library is saving the project in the library and removing the editing copy, that step can’t be stopped, and MediaFlow waits for it to finish however long it takes; the editing copy’s project file is set aside before the copy is removed, so even a removal cut short leaves no project file there listing clips that are gone. The same question comes when you log out or restart the Mac: Keep Working stops the log out or restart. A forced restart (one macOS or your organization makes without asking the apps) can’t be stopped by MediaFlow. Closing the main window, File › Close Project, Open, Open Recent, New Project, Create From Folder and Duplicate Project ask the same way while something is running, each in its own words: “Open another project now?” with Open Anyway, “Start a new project now?” with Start Anyway, and so on. Open asks only once you have chosen a file, so cancelling the file picker never stops anything. Each goes on only once the work has stopped, however long that takes: the window says “Still stopping… The project will close when it has.” meanwhile, so work is never left running under a project that is no longer open. While Quit waits for Return to Library’s last step, the window says “Still finishing Return to Library…”. Install Update and Revert to Previous Version ask the same way, with Install Anyway and Revert Anyway; if the work hasn’t stopped within the 15 seconds, or something new has started by the time the update is ready to install, nothing is installed or put back.

A project is saved as a .vpm file. It holds the list of clips and where their files are, plus your categories, tags, ratings, notes and project settings. It does not contain the media itself.

The project file holds the whole project. When the shared database is connected, each save also sends the database what changed on this Mac, and as a rule leaves clips you didn’t change as the database has them; What a Save Sends in Shared Database Overview says when it doesn’t. If the database cannot be reached, MediaFlow notes that the project changed and sends the changes when the connection returns.

### When Another Mac Saved the File Too

Two Macs can have the same project file open, on a share both reach. Before each save, MediaFlow checks whether the project file is still the one this Mac last opened or saved. Every save writes a new save number at the start of the file, so a look at its first few hundred bytes and its size is enough, even over a slow connection: a save sends the project file over the network about once. It never goes by the file’s date, which a network drive can show out of date for a few seconds after another Mac’s save. Only when the file has changed, or was written by an app that writes no save number, is all of it read and compared byte for byte. The file is replaced only if it is still as that check found it, looked at once more just before: if the other Mac saves in the moment between, MediaFlow looks again. A file a newer version of MediaFlowSwift has saved is never written over, even at a save’s last try. Each save is written whole to the disk under another name first and only then takes the file’s place, so a power cut leaves the last save or this one, not part of one (on a network drive that can’t be asked to flush to its disk, the save is written as before).

- If the other Mac saved the file meanwhile, its changes are merged in before this Mac writes: the clips it added come in, with their transcripts, sound levels and other details, and the clips it removed are removed here too
- A clip changed on both Macs keeps both changes when they are to different things: a rating made there and a note written here both stay. The project’s own settings merge the same way: its name, destination, categories and devices, shot list, storyboard, the projects it shares media with, where its library copy is, and its archive record (whether it is archived, and to which drive)
- When both Macs changed the same thing differently (the same clip’s note, the storyboard, or the archive record), this Mac’s change is kept. The other Mac’s version of the whole project is kept in a folder called Copies Kept Aside, beside the project file, as “name (changed on another Mac date time).vpm”, and a notice says how many clips differed, with Show in Finder. It is written once for each such save, not at every save after it
- A clip removed on one Mac but changed on the other since is kept, and counts as a change on both sides. When the Mac that removed it saves next, the clip stays: keeping it came after the removal
- A file that holds another project, or can’t be read, is never saved over. That happens when a project opened from the shared database alone finds another project’s file where its own used to be. This Mac’s copy is saved in Copies Kept Aside as “name (this Mac’s copy date time).vpm”, and kept up to date there, until the project file can be read as this project again. New Project likewise won’t make a project where a project file of that name already is

Everything else that writes a project file checks it the same way: renaming or moving a project (a save another Mac made just before is merged, not written over), noting in a project that a duplicate shares its media, restoring an archive (the restored file is changed, not replaced, so what only it holds stays), and the small update made when an older project is first opened. Save As, Duplicate and Create From Folder replace a file you chose only if it hasn’t changed since you chose it; otherwise they leave it and say so.

### A Project File This Version Can’t Fully Read

A project file can hold a value this version of MediaFlowSwift can’t read: a kind of sound-quality flag a newer version added, say, or a clip’s length written as words by another app. The project still opens, with every clip and every value it can read, and a notice names what it couldn’t, like “the length of A001.MOV”. A length or take number written as a number in text (“83.5”, or a time such as “1:23.5”) is simply read.

- What couldn’t be read stays in the project file. Every save puts it back where it was, so a newer version, or the other Mac, still has it. So does Save As, Library Moved and Return to Library. Details a newer version added that this one doesn’t know at all (a new setting, a new detail of a clip, a new checklist step) are kept the same way, without a notice
- A clip’s date or id this version can’t read is shown as the clip’s import date, or one made from its file’s place, the same every time, and the file keeps its own
- A duplicate of the project starts without them: they stay in the original’s file. Moving clips to another project leaves theirs behind the same way
- If you change something they belonged to (a clip’s length is measured again, or you edit the category list), your change wins. Removing a clip removes what it held, as with any of its details. The file as it was before that save is kept first in Copies Kept Aside, as “name (before saving date time).vpm”, with a notice and Show in Finder, so nothing is lost without a word
- A file whose project id, clip list, shot list, storyboard, checklist or settings can’t be read at all still doesn’t open, and is never saved over

A copy kept aside opens like any project file, to look at or to copy back from. It says it is a copy kept aside, is never sent to the shared database, and is passed over by Library Moved and by Migrate Projects. Delete the folder once you have what you need from it.

With the shared database connected, the merged project is what the database gets too. A clip brought in from the other Mac’s save doesn’t undo a removal the database has recorded for it, and isn’t written back as this Mac’s change, even when the database was out of reach at the time and MediaFlow was quit before it came back.

See also: [Moving a Project](#moving-a-project), [Renaming a Project](#renaming-a-project), [Duplicating a Project](#duplicating-a-project), [Working Offline and Syncing Later](/manual/shared-database/#working-offline-and-syncing-later), [Shared Database Overview](/manual/shared-database/#shared-database-overview)

## Renaming a Project

*Change the open project’s name. Its project file is renamed to match; the project folder and the media keep their names.*

1. Choose File → Rename Project
2. Enter the new project name in the dialog
3. Click Rename. The project file is renamed to match, in the folder it is already in. Click Rename, Keep File Name if you want the name changed in MediaFlow only

Renaming changes the project’s name in MediaFlow: in the window, in the recent and browse lists, and in the shared database if it is connected. The project is saved straight away, and any edits still waiting to be saved are written first. Edits you make while the file is being renamed are kept, and if you open another project meanwhile, that project is not changed.

### What happens to the file

- A project called “Alaska 2026” gets the file Alaska 2026.vpm. A slash or a colon in the name becomes a hyphen in the file name, because a file name cannot hold them
- If the folder already holds a file with that name, nothing is renamed and MediaFlow says so. Choose a different name, or keep the file name
- If the project cannot be saved under the new name, the file goes back to its old name and the project keeps its old name
- The project folder is not renamed and no media is moved, so no clip can go Missing because of a rename

See also: [Saving Projects](#saving-projects), [Moving a Project](#moving-a-project)

## Moving a Project

*Copy the whole project folder to a new place, check the copy, then decide whether to delete the original.*

1. Choose File → Move Project To
2. Select the new parent folder for the project
3. MediaFlow copies the entire project folder to the new location. If a folder with the project’s name is already there, the move stops before copying anything
4. All internal paths (clip URLs, thumbnails, etc.) are updated automatically, and the project is saved in its new folder
5. When you close the progress window, MediaFlow asks whether to delete the original folder

### What is checked before the original can go

Every file is read back after it is copied and compared with its original by checksum, and the copy must account for every file in the original folder, including hidden files. Permissions, Finder tags, and dates travel with each file. If any file fails, the partial copy is removed, the original is left exactly as it was, and the project stays where it is. The summary tells you how many files were copied and verified.

The question about deleting the original is answered some time after the copy was made, so MediaFlow checks again at that moment. It deletes the original only if the copy can still be reached, still holds every file of the original, and is where the open project now lives, and only if the original is still exactly what was copied. Before copying, MediaFlow notes each file’s size and when it was last changed; a file added to the original since, or changed since even under the same name (an editing app saving into the old folder, say), keeps the original, and the message names the file. So does a shortcut in the copy that still points into the original, which would lead nowhere once the original is gone (the copy’s shortcuts into the project point into the copy). So does a file or folder whose name starts with .incoming- or .superseded- followed by an eight-character code of digits and the letters A to F, and a dash: MediaFlow gives those names to its own unfinished copies, so no copy, move or archive ever takes them, and a Move leaves them exactly where they are. Rename it if it holds your work. The project file itself is the exception: the moved project writes its own afresh, and MediaFlow may save the old one while the copy runs. A rewrite to the same size within a second or two of the copy cannot be told apart on some network shares, so close any app using the old folder first. If the drive holding the copy has been unplugged, or you have opened a different project, the original is kept and MediaFlow says why. On a local drive the original goes to the Trash; on a network volume there is no Trash and it is deleted outright.

If the project cannot be saved in its new folder, MediaFlow puts the project back at its original location and tells you. The copy is left in place for you to inspect or delete. If you open a different project while the copy is made, that project is left exactly as it is: the move stops, the original stays where it was, and MediaFlow tells you.

The progress window shows each file being copied and then checked, as the Copying and Checking steps. To save time, the next file is already being copied while the last one is checked; a file counts only once its own check has passed, and if any check fails, everything stops and the partial copy is removed. The bar and the time left move through both, even inside a single large file.

Cancel on the progress window stops the copy at once, even part-way through copying or checking a large file. The original project folder is never touched, so nothing is lost, and the partly copied folder is removed.

> **Tip:** Moving copies every file in the project folder, so check that the new location has enough free space first.

See also: [Saving Projects](#saving-projects), [Deleting a Project](#deleting-a-project)

## Editing on an Editing Drive

*Copy the project you are editing to your fastest drive, keep the library copy safe where it is, and bring the project back when the edit is done.*

A library lives on large storage, which is rarely the fastest you own. An editing drive is a folder on fast storage, such as an SSD volume on your network storage or an external SSD, for the projects you are editing now. Clips there start sooner, scrub more smoothly and drop fewer frames, in MediaFlowSwift and in your editor.

1. Open Settings → Storage and choose the Editing drive folder. You do this once
2. Open the project and choose File → Move to Editing Drive…
3. MediaFlowSwift measures the project and shows how many files and how much will be copied, where to, and how much room is free there. Click Move to Editing Drive

### What Happens

- The whole project folder is copied into the editing drive folder, under its own name. Every file is read back and compared with the original, and the number of files is checked. If anything differs the copy is removed and the project stays where it was: the progress window then says the move didn’t finish, that the copy in your library is unchanged, and that the part-made copy was removed. The progress window shows each file being copied and then checked, with the bar and the time left moving even inside a large file
- A Final Cut Pro library keeps shortcuts of its own inside it: to its cache, which is often on another drive, and to its media, usually in the project’s own folders. Each is copied as a shortcut, never as a copy of what it points to. One that points inside the project follows it: in the copy it points to the same file in the copy, so Final Cut finds its media on the editing drive. One that points anywhere else, even to a drive that is not connected, is copied as it is and does not stop the move. Shortcuts count as nothing in the size shown. MediaFlowSwift looks at each item itself to tell a shortcut from a file, because some network storage lists shortcuts as ordinary files
- The project then points at the copy: its project file, its destination and every clip inside the project folder. Clips kept outside the project folder are not copied and keep pointing where they did
- The copy in your library is kept exactly as it is. Nothing is deleted and nothing in it is changed, including its project file. The project remembers where that copy is
- Cancel stops the copy at once, even part-way through a large file or its check; the partial copy is removed and the project is unchanged. The same happens if the project cannot be saved in the copy
- This Mac also keeps its own note of where the library copy is, so the way back is not lost if the editing drive is unplugged and the project is opened another way

### When It Is Refused

Nothing is copied if no editing drive folder has been chosen or it cannot be reached, if the project is already on the editing drive, if a folder with the project’s name is already there, if one folder is inside the other, or if the editing drive does not have room for the project and a little over. Nor if the project folder cannot be reached, or while an import, organize, archive, proxy run or Library Moved is running: it is refused with a message, not queued. Everything is asked again when you click Move to Editing Drive, in case the sheet has been open a while.

### Returning to the Library

When the edit is finished, open the project from the editing drive and choose File → Return to Library…. MediaFlowSwift looks at both copies and shows what is new or changed on the editing drive, such as exports, renders and notes. Everything is ticked to begin with; untick anything you do not want in the library. It also says how many files are in both places already, and how many are in the library only, which are left as they are.

- Each ticked file is copied to the library, read back and compared. A shortcut, such as one a Final Cut Pro library made, is carried as a shortcut; one that points into the editing copy points to the same file in the library, and must lead to it. A shortcut that is in both places counts as the same when it points to the same place in each. A new file is never written over something already there
- Each file is first copied beside its place under a hidden name, read back and compared, and only then put in place, so nothing in the library is touched until the copy is proved. A changed file’s library version is kept and renamed with “(before return)”, and put back if the copy can’t take its place. Nothing in the library is replaced or deleted
- If you use a shared database and it can’t be asked which clips were checked when they were organized, nothing is carried and the project stays on the editing drive; try again once it is connected
- A clip whose footage was checked by checksum when it was organized (as the project file or the shared database records it) keeps its own file unless the editing drive’s version is that same footage. If it is not (cut short on a failing editing drive, say), it is carried in beside the clip as “(from editing drive)” and named when the return finishes, and the clip still points at its own file, so Clear Card never takes a different file for a copy of the card. If the library has no file for that clip at all, the clip comes home missing, and the message says so: look at the “(from editing drive)” file before you relink the clip to it. If the editing drive holds the footage and the library’s file is the one that differs, the footage takes the clip’s place
- If a Return was cut short (a crash or a power cut) between moving the library’s own version aside and putting the new one in its place, the next Return to Library names the file that is missing and its “(before return)” version, before anything is done; carrying again puts the editing drive’s version in place. If the library’s own version can’t be put back after a failure, the message names it where it is
- Every file that is in both places is read in both places and compared. The same name and the same size is not taken as proof
- If anything cannot be carried or proved, the project stays on the editing drive, nothing is removed, and the list says which files. What was already carried stays in the library. A file that turned out to differ from the library’s, although it is the same size, is on the checklist as changed the next time you choose Return to Library, so it can be carried in beside the library’s own
- Close your editor first. A file that is written to while it is being read or copied is not counted, and one that changes after it was checked keeps the editing copy from being removed
- Then the project is saved in the library, pointing at the library’s files. The project file that was in the library is kept beside it as Name.vpm.before-repoint
- Afterwards, choose Remove the editing copy or Keep the editing copy. It is removed only after one more look finds every file in it still exactly as it was when it was carried or checked, apart from those you unticked, and after the shared database, if you use one, has been told the project is home. A file named like MediaFlow’s own unfinished copies (starting .incoming- or .superseded-), or like the notes it keeps on archive drives (.mediaflow-leg.json, .mediaflow-archive, .mediaflow-catalog.json), is never carried home, so it keeps the editing copy, and is named. A project file Library Moved kept aside (Name.vpm.before-repoint) is on the list like any other file, never removed unseen. One it was still writing when it was cut short (Name.vpm.repointing) may hold the newest version of the project: it is never carried, it keeps the editing copy, and it is named. These are known by their exact names, never by part of one. It goes to the Trash where that works; on a network share, which has no Trash, it is deleted. Kept, its project file is renamed Name.vpm.returned, so there are not two of the project to open; that one alone goes with the editing copy when it is removed later
- If you untick files and choose to remove the editing copy, those files exist nowhere else. MediaFlowSwift names them and asks first

Proving the library copy means reading it, so expect roughly the time it would take to copy the project from the library. Stop abandons the file being carried or checked at once: a half-carried file is removed and the library’s own version, if it had one, is put back. The project stays on the editing drive and nothing is removed. Once everything is checked and the project is being saved in the library, Stop is no longer offered. If you use a shared database it must be connected.

### In the Projects List, and on Another Mac

- A project that is out shows On editing drive beside its name in the projects list. Hover over it to see where its library copy is
- If the editing drive is not connected when you open such a project, MediaFlowSwift offers to open the library copy instead, to look at. It is as the project was when it went out, and changes made in it are not brought across
- With a shared database, every Mac sees which projects are out. Opening the library copy on another Mac says what it is, and Cleanup and Free Up Space on that Mac leave it alone from then on. A return made on one Mac is picked up by another the next time it opens the project with the database connected, once it can see that the editing copy is gone. Until then that Mac goes on treating the library copy with care, which is the safe mistake
- Opening the library copy never moves the project: the projects list and the database go on pointing at the editing drive, and nothing saved in the library copy is sent to the database
- If you move your library while a project is out, run Library Moved as usual. It points the library copy at the new location like any other project, leaves the projects list and the database pointing at the editing drive, and tells the project where its library copy is now, so Return to Library goes to the right place. Close the library copy first if you have it open. Return to Library itself checks that the folder it is about to use holds this very project, and does nothing if it does not

> **Warning:** While a project is on the editing drive, work in that copy. The library copy is a safety net, not a second place to edit: changes made to it are not brought across. If you open the library copy on this Mac while the project is out, MediaFlowSwift says so.

On a Mac that knows a project is out, Cleanup and Free Up Space never take a file out of its library copy, even where it looks like a spare copy of a clip on the editing drive. The Mac that sent it out knows at once; another Mac knows from the first time it opens the project or its library copy with the shared database connected.

> **Tip:** Copying writes the whole project across. Over a wireless connection that can be slow; a wired connection to the drive is many times faster.

The editing drive is part of the Studio plan; see Plans and Pricing.

See also: [Moving a Project](#moving-a-project), [After Moving Your Library to a New Drive](#after-moving-your-library-to-a-new-drive), [Processing the Proxy Queue](/manual/batch-operations/#processing-the-proxy-queue)

## After Moving Your Library to a New Drive

*When you have copied your whole library to a new drive yourself, Library Moved points every project at the new place. Nothing is copied.*

Use this when the footage is already where you want it: you copied your projects folder to a new drive or network share, keeping the folders inside it as they were, and every project still points at the old one. Move Project is for the other case, where MediaFlowSwift does the copying.

1. Make sure both drives are connected
2. Choose Workflow → Repair → Library Moved…
3. Set Was in to the folder your projects used to be in, and Is now in to the folder that holds the same projects now. MediaFlowSwift suggests the folder your recent projects share, and the destination new projects use
4. Click Find Projects. Nothing is changed yet. Each project file found under the old folder is listed with how many of its clips are at the same place under the new one
5. Click Check and Point. Projects are done one at a time, and you can stop at any point

### What Is Checked

A clip is followed only if a file is at the same place under the new folder and is the same size. If the clip was checksummed when it was organized, the file at the new place is also read in full and compared, because Clear Card later trusts that checksum: same name and same size is not proof. A clip with no recorded checksum is followed on its size. A clip that is missing, a different size, or different inside keeps pointing where it did and is listed.

### What Changes

- The project is saved at the new location, with its proved clips, its destination, and any proxies and thumbnails kept with it pointing there
- If a copy of the project file came across with the folder, MediaFlowSwift works out which of the two holds your latest work. A plain copy is older than the file you have been using, so the work starts from the old one. If you have opened and changed the project at the new location, or part of it was followed before, the work continues from that one, so nothing you did there is lost. If the project has been worked in at the new location and the old file was changed again afterwards, neither holds everything: the list says “changed at both places” and the project is left alone for you to decide. Open the one you want to keep, save it, and run Library Moved again. Otherwise the file that was at the new location is kept beside the new one as Name.vpm.before-repoint, never overwritten, and the new file is written and read back before anything is put in its place
- If a different project is at the same place under the new location, neither is touched, and the list says so. If a project file has been copied in Finder, the two are one project: only one is followed, the one already followed on an earlier run, or else the one your projects list knows
- The project you have open is followed like any other, from what is on screen rather than what was last saved, and stays open at the new location. If the open project was opened from the file that is not being used, it is left alone: close it and run Library Moved again
- A project with no organized clips, such as one you are still planning, is pointed at the new location too; there is nothing to check
- The library copy of a project that is out on an editing drive is pointed at the new location too, but the projects list and the database go on pointing at the editing drive, and the project is told where its library copy is now
- The projects list and the shared database are updated: each clip’s new location goes to the database while it still has the clip at the old one. If another Mac has changed where the database has a clip since, the database keeps that, and Library Moved says for how many clips. If you use a shared database it must be connected before Check and Point will start, because only the database records where an archived project was archived to, and that record is carried into the project before anything is written
- Nothing is copied, moved or deleted on either drive, and the old project file is not touched. Keep the old drive until you are satisfied; MediaFlowSwift does not use it again for a project that was fully followed

### The Old Copy of a Project

Library Moved never changes or removes the project file at the old location, so that file still opens, under the same name. It is an old copy: its clips point at the old location, so they read Not at destination, and work done in it stays in it. When you open one on the Mac that ran Library Moved, MediaFlowSwift says “This is an old copy” and offers to open the current copy instead. It knows from its own note of what Library Moved did. For a library moved before this version, choose Library Moved again with the same two folders and click Find Projects: every project already followed is noted, and nothing is changed. Another Mac has no such note until Library Moved has been opened on it the same way. Separately, if a project file is kept apart from its destination folder and another file for the same project is found in that folder, MediaFlowSwift says “There is another copy”, shows where each is and when each was saved, and does not claim to know which is current. With the shared database connected, the database settles it: if it records the copy you opened as the project, nothing is asked, and if it records the other copy, the question says so. Your answer is a decision about where the project lives, and is recorded at once in this Mac’s projects list and in the shared database. Open the Current Copy (or Open the Other Copy) makes that copy the project’s home, so it is the one that opens next time. Use This Copy and Don’t Ask Again, offered when MediaFlowSwift does not know which copy is current, makes the open copy the home and stops the question for that file. Stay Here only looks: nothing is recorded, this Mac’s projects list points at the other copy, saves made here are not sent to the database (the status line says Not synced), and you are asked again next time.

The same question is asked when the shared database records the project as living in another file that is still there. A project is written to the database only from the file the database says it lives at, unless that file is gone, Library Moved has noted it as the old copy, or you have said otherwise. That is what keeps a stale copy, opened by mistake on any Mac, from overwriting what every Mac sees. When the old drive is retired, the old copies go with it.

If the file the database names is not there at all when you open a project from the projects list — the drive is off, or the project was moved without Library Moved — MediaFlowSwift looks for the project where it may be: where Library Moved noted it went, in its destination folder, and in its library folder if it is out on an editing drive. A file that holds this very project is opened, and the projects list and the database are pointed at it. If none is found, the project opens from the database alone and one notice says so. Your changes are then kept in the shared database, and the project file is left as it is until its drive is back, when saving to it resumes on its own (what only the file keeps is kept), or until you choose Save As to give the project a new home. If you close the project or quit before the drive is back, the file catches up the next time it opens with the shared database connected, from the projects list or by the file itself, at its old place or a new one: the clips this Mac added and the changes it made meanwhile are brought into it and saved, and a notice says how many. A change comes in only where the file still has the clip as it was before, so a newer rating or note in the file is kept. Nothing is taken out of the file, and an old copy never gets them. Clips the shared database has that the file lacks for any other reason (removed by an older version of MediaFlow, say, or added while the file was away before this version) are not brought in by themselves: a notice says how many, and Compare lists them, with any that are the same file as a clip already in the project. Bring Them In adds them; Leave Them Out records them as removed, so the database’s copy matches the file. A project holds each file once: a clip brought in that is the same file as a clip the project already has (imported again while the file lacked it, say) is merged with that clip instead of added a second time, and the notice says how many were. The clip whose file is further along stays (one organized to the destination before one only on this Mac; when they are level, the one the project had), and it gets the other’s category, rating and other details where it has none, with both notes kept when they differ, as Keep This One in Clips Added Twice does. If either clip is marked Hero, the clip that stays is Hero.

When the file the database names is in someone else’s user folder (/Users/…), it is on another Mac, and this Mac will never reach it. The notice says so first, then what happens to your changes and what to do, and names the folder last; it does not offer Save As. Your changes still go to the shared database, but the project file on that Mac does not get them. To work on a project from two Macs, open it on the Mac that has its file and choose File › Move Project To… to put it on a share both Macs reach.

The database’s copy of a project is not all of it. Transcripts, sound levels, GPS, weather and camera details, the checklist, the shot list, the storyboard and retired categories are kept only in the project file. So Save As from a project opened from the database alone asks first, and says what the new file will be without. If you save onto a file of this same project (a copy someone put on the share, say), the two are merged: what the database keeps comes from the database, what only that file keeps is kept, and clips only that file has stay in the project unless they were removed. Saving onto such a file needs the database connected, to know which clips were removed.

### Stopping and Running It Again

Stop ends the reading within a moment and leaves the project being checked exactly as it was; projects already finished stay finished. Running Library Moved again skips projects that already point at the new location and reads only what is left: a project whose folder you copied across later, or the clips of a project that could not be followed the first time. It cannot start while an import, organize, archive, move, relink or Clear Card is running. While it runs, organizing, refiling, Clear Card, Free Up Space, archiving and restoring, Move Project, Change Destination, relinking, workflow steps and installing an update are all refused until it has finished. Importing is not: new clips join the open project and are kept.

The progress bar moves as each clip is finished, not while one is being read. The line under it names the clip being read and its size, so a long clip does not look like a stall.

> **Tip:** Reading every checksummed clip takes as long as copying it would. On a wireless connection expect about a minute for every 4 GB.

See also: [Moving a Project](#moving-a-project), [Change destination folder](/manual/organizing-media/#change-destination-folder), [Clear Card](/manual/organizing-media/#clear-card)

## Deleting a Project

*Take a project off the project list, or also delete its folder and everything in it.*

Choose Projects → Browse Projects… to show the Projects list, right-click a project and choose Delete Project…. You are offered two things:

- Remove from List Only — Takes the entry off the list. Every file stays on disk
- Delete Folder… — Takes the entry off the list and deletes the project folder with everything in it. On a disk in this Mac the folder goes to the Trash; on a network share it is deleted for good

Delete Folder… does not act at once. MediaFlow first counts what is in the folder and shows a second confirmation with the number of files and their total size, and whether the folder goes to the Trash or is deleted for good. You must tick the box before the confirm button works: “I understand this moves the folder and everything in it to the Trash” for a disk in this Mac, or “I understand this cannot be undone” for a network share. Pressing Return does not confirm; click the red button.

Delete Folder… is refused for a folder that holds a file another project uses: a clip another project links to (see Searching All Projects), or any clip of a project made with Duplicate › Share Media. Nothing is deleted, the message names those projects, and Remove from List Only still takes the project off the list and keeps its folder. When a project links to clips of the open project, the message offers Turn into a Copy…, which gives that project a checked copy of its own; then the folder can be deleted.

After you confirm, a progress window shows the folder being deleted. Clicking its Cancel in the moment before the deleting starts keeps the folder; the project is still taken off the list. Once the deleting has started it runs to the end.

> **Warning:** The project folder usually holds media files as well as the project file. On a disk in this Mac the folder goes to the Trash, where you can still recover it. A network share has no Trash, so the folder is deleted outright and cannot be recovered.

See also: [Moving a Project](#moving-a-project), [Opening an Existing Project](/manual/getting-started/#opening-an-existing-project), [Duplicating a Project](#duplicating-a-project), [Searching All Projects](/manual/shared-database/#searching-all-projects)

## Moving Clips Between Projects

*Move selected clips out of the open project and into another project.*

1. Select the clips you want to move
2. Choose File → Move Clips to Project, or right-click and choose Move to Project…
3. The project picker shows all available projects
4. Select the target project and click the Move button, which shows how many clips will move
5. MediaFlow adds the clips to the target project and removes them from this one

The clips go as they are at the moment they move, with any note, rating or tag you have just given them. They are saved in the target project first, and leave this project only once they are safely there. Edits you make to other clips while the move runs are kept. If the target project already has one of the clips, its copy is replaced with your latest version, and MediaFlow says so.

If you open another project while the clips move, that project is not changed: the clips are taken out of this project’s own file instead. If another project is opened before the move starts, nothing is moved. If the clips can’t be taken out of this project safely (its file has gone, holds another project, or the project is shared), MediaFlow says they are now in both projects; open this project and use Remove from Project on them there. The move is never undone without telling you.

When other projects link to a clip you move (see Searching All Projects), the summary names them, and their links follow the clip to its new project. To bring clips into the open project from another project, use Search All Projects: Use in This Project… links, copies or moves them.

> **Tip:** Both projects are saved automatically. The target project’s file is changed only while it is as MediaFlow read it, so a save made there from another Mac is never written over. If the database is connected, both are synced.

See also: [Selecting Clips](/manual/managing-clips/#selecting-clips), [Saving Projects](#saving-projects), [Searching All Projects](/manual/shared-database/#searching-all-projects)

## Duplicating a Project

*Duplicate asks whether the new project shares this one’s media files or gets verified copies of its own.*

Duplicate gives you a second project that starts as a copy of this one: the same clips, categories, tags, ratings, notes, shot list and storyboard. Details this version of MediaFlowSwift can’t read stay in the original only (see Saving Projects). It asks one question first, because the answer decides what deleting a clip will mean.

### Share Media

A second project over the same files. It is quick and takes no space, and it suits a second edit of the same shoot. But the files are shared, so MediaFlowSwift deletes them from neither project.

- Both projects are marked, each naming the other. Shared files are never deleted: Free Up Space and Move to Cleanup leave a shared clip’s file, and its copy on this Mac, where they are, name the project that uses them, and go on with the other files. A project folder that holds shared files is not deleted either — by Delete Project, after Move Project or after an archive — and the message names the other project
- When one of the two projects is deleted with its folder, the other is no longer marked, and its files are its own again
- Shared files are never re-filed. Changing a clip’s category still changes the category, but the file stays where it is, because moving it would make it go missing from the other project. Re-file folders by category does nothing for the same reason, and says why
- Notes, ratings, categories and tags are separate from then on. A change in one project does not appear in the other

### Copy Media Too

Every clip is copied into a folder you choose for the duplicate. Each copy is read back and its SHA-256 compared with the original before the duplicate points at it. It takes as long, and as much space, as the media itself, and you can keep working while it runs.

- A clip that cannot be copied — the file is not reachable, or the copy does not verify — is listed with the reason. It stays shared with the original, and both projects are marked. A copy that fails to verify is removed, not left behind
- You can stop part way. What was copied is kept; the rest stays shared
- The duplicate is saved as its own project file and added to File → Open Recent. The project you were working in stays open

### To duplicate a project

1. Choose File → Duplicate
2. Choose Share Media or Copy Media Too…
3. Choose a name and place for the new project file. MediaFlow suggests the project name followed by “Copy”
4. For Copy Media Too, choose or create the folder the copies go in

With Share Media the duplicate becomes the open project; open the original again with File → Open Recent. Clips in the proxy queue are not queued in the duplicate.

> **Tip:** To stop two projects sharing, duplicate the one you want to keep working in with Copy Media Too. The new project has files of its own and can be re-filed freely.

See also: [Saving Projects](#saving-projects), [Moving a Project](#moving-a-project), [Deleting a Project](#deleting-a-project), [Freeing Up Space](/manual/organizing-media/#freeing-up-space), [What Happens to Files When You Change a Category](/manual/tags-categories/#what-happens-to-files-when-you-change-a-category)

## Archiving a Project to USB

*Copy a finished project folder to a numbered USB drive for long-term storage, with every file checked before the original may go.*

<figure class="guide-figure"><img src="/images/manual/archive-to-usb.png" width="1136" height="976" style="max-width:100%;height:auto" alt="The Archive to USB sheet listing a numbered archive drive marked Recommended, with its free space and the Archive button." loading="lazy"><figcaption>Archive to USB copies the finished project to a numbered drive and checks every file.</figcaption></figure>

Archive to USB frees your working storage by copying a finished project to a drive you can put on a shelf. It copies the whole project folder to a removable drive, checks the copy, and records where it went in the shared database. Archive volumes are numbered (USB #0001, USB #0002, …) so a project can always be found again. Only the project folder is copied; media organized to a destination outside the project folder is not included.

If any of the project’s clips are outside its folder (organized to a destination outside it, imported but not yet organized, or Missing from a place outside it), the Archive sheet says so before you archive: “3 clips (12.4 GB) are organized outside this project’s folder and will not be on the archive drive.” An imported clip stays where the import put it (the place chosen in Settings › Storage › Imports go to: this Mac, an external drive, or the drive your organized media goes to) until you organize it, so clips imported and not organized yet are said that way: “12 clips (1.13 GB) were imported and not organized yet, so they are outside this project’s folder and will not be on the archive drive.” A mix says how many were imported and how many are Brand Kit clips, for example: “2 clips (2.4 GB) are outside this project’s folder (1 was imported and not organized yet; 1 is a Brand Kit clip that was not copied) and will not be on the archive drive.” The archive still goes ahead, and those clips stay where they are. To put them on the drive too, bring them into the project folder first (organize into a destination inside it, or move them there and relink), then archive. A project with nothing outside its folder shows no such line.

### Archiving

1. Plug in the drive and choose Workflow → Archive to USB…; click Scan if it is not listed
2. A drive that has never been used shows “(not initialized)”. Select it, give it an optional label such as “Interviews 2026”, and click Set Up. MediaFlow assigns the next number, one no other Mac sharing your database can take, and writes it to the drive in a hidden marker file. Numbers are permanent
3. Pick a drive. The smallest initialized drive that still fits is marked Recommended; drives that are too small show an orange warning
4. Click Archive. Progress moves through Preparing, Copying and Checking (each file is written, then read back; the bar and the time left move through both, even inside a large file), Flushing, Verifying, Updating Database, and Done
5. Dismiss the progress dialog to reach the completion screen described below

Every file is read back from the drive after it is written and compared with its original by checksum, so a file damaged on the way — even one that kept its size — fails the archive rather than being recorded. The Verifying step then confirms the number of files and their total size. Because each file is read twice, archiving takes longer than a plain copy, most of all on a USB hard drive or with a project made of many small files; to save time, the next file is already being copied while the last one is checked, and a file counts only once its own check has passed. File contents and dates are archived; Finder tags and similar extras are not, because most archive drives are formatted in a way that cannot hold them. On success the project is marked Archived with the volume number, date, and path. Its project file records the archive too, so the project still shows as archived when you open it again. The copy of the project file on the drive is left exactly as it was checked, and it shows as archived too when you open it from the drive, even with no shared database: the drive and the project folder on it say so, and the pipeline strip names the drive. In the project browser the row reads “Archived → USB #0007”.

### With no database yet

Archive to USB needs a database to write down which drive each project is on. On a Mac with none at all, choosing Archive to USB offers Make Database File instead of the Archive sheet: one click makes a database file in MediaFlow’s own folder on this Mac, connects to it and goes on to the Archive sheet. It stays on this Mac, isn’t synced, and Time Machine backs it up; Settings › Storage shows where it is, with Show in Finder. A MediaFlow database already there under that name is used rather than replaced. When a network share is chosen in Settings › Network, it offers Storage Settings… instead, so you can put the database on the share where every Mac can use it.

### Completion screen

After the progress dialog closes, an Archive Complete screen summarizes the result — “Archived 312 files (48.2 GB) to USB #0007 · verified” — and lists the drive (or every drive, for a split archive) with an Eject button for each one that is still connected. “Keep Original” closes the screen and leaves both copies in place. “Delete Original…” removes the original project folder, wherever it is stored. It scans the folder first and then shows the same confirmation used when you delete staged files or delete a project: the file count, the total size, a warning when the folder is on a network volume (where there is no Trash to recover from), and a checkbox you must tick before the delete button enables. Confirming moves the folder to the Trash, or deletes it outright on a network volume.

Before it offers, and again at the moment of deleting, MediaFlow checks the folder against what this archive copied. Just before archiving it notes each file’s size and when it was last changed, and it keeps that note only for the files the archive then copied and checked. The folder is deleted only if every file in it is one of those, unchanged, and every folder in it, empty ones included, is in the archive: a folder that is not keeps the project folder, and is named. A file the archive did not copy (one added since, one added after a split archive was planned, or one moved out of the folder while the archive ran and put back afterwards) or one changed since, even under the same name, keeps the folder; the message names it and offers Archive Again. Finder’s own .DS_Store files are left out. Once the archive is done, MediaFlow writes where the archive is into the project file; that change of its own does not count, but any other change to the project file does, and the delete button waits until that write is over. A file or folder whose name starts with .incoming- or .superseded- followed by an eight-character code of digits and the letters A to F, and a dash is never archived, because MediaFlow gives those names to its own unfinished copies; nor is a .mediaflow-leg.json, .mediaflow-archive or .mediaflow-catalog.json file, a note MediaFlow keeps on an archive drive about that drive or a project on it. Either keeps the folder and is named, and the Archive Complete screen stays open, saying why, so that once you have renamed or removed the file, Delete Original works. An archive that cannot finish says why in the progress window. A split archive that picked up drives written in an earlier session is not deleted from here, because those drives were matched by size only; archive the project again in one go, or delete the folder by hand. A change of the same size within a second or two of the note cannot be told apart on some drives.

At the moment of deleting, MediaFlow also looks at the drive again: the project’s folder on it must still be this project’s archive, on the drive it was written to (or on more than one, for a split archive), and every file the archive copied and checked must still be there, the same size it was then. If the drive has been ejected, the project folder is kept and MediaFlow asks you to connect that drive by its number and choose Delete Original again; it is found under whatever name macOS gives it. For a split archive, every one of its drives must be connected at that moment. If a file has gone from the drive or changed size, or the folder there now belongs to another archive, the project folder is kept and the file named: archive the project again before deleting it. The files are not read again at that moment: their check is the one made as each was copied, so damage that leaves a file’s size unchanged is not seen then.

Delete Original… is also not offered while any clip of the project was outside its folder when it was archived: the drive does not hold those clips, so it is not the whole project. The Archive Complete screen says so in the same words as the Archive sheet, and what to do: bring those clips into the project folder and archive again first, or keep the project folder and the drive they are on. Deleting the project folder would not delete the clips themselves, which stay at their destination, but the archive could no longer say which drive every clip is on.

> **Warning:** Deleting the original leaves the USB drive as the only copy of the project. Every file on it was compared with its original by checksum, but a single drive can still fail on the shelf; for footage you cannot replace, archive to a second drive as well before you delete. “Delete Original…” is disabled when the database update was queued instead of saved; keep the original until the database has recorded the archive.

### Archiving a project again

If the drive already holds an archive of the project, the new archive is written beside it and checked first. Only when every file has passed is the old archive replaced. If the new archive fails or you cancel, the old one is left exactly as it was.

- MediaFlow will not archive a project folder that holds none of the project’s clips. This matters most after you have deleted the original: the archive on the drive may be the only copy, and archiving an empty folder over it would destroy it
- MediaFlow will not replace an archive with one that holds fewer files. If the project really has shrunk because you removed clips on purpose, archive it to a different drive, or remove the old archive from the drive yourself first
- If the app quits or the drive is unplugged at the moment of replacement, the previous archive is put back the next time you archive or restore that project
- A split archive written to a drive that already holds an earlier archive of the project looks at the earlier archive’s files first, one by one, before anything is copied there. If one is a file the project no longer has at that place (even inside a folder the project still has), nothing on that drive is changed and the archive stops, naming the file: that drive may hold its only copy. Archive to a different drive, or, once you are sure it is not needed, remove the earlier archive from the drive yourself first. A file or folder whose name the project now spells only with other capital letters is named for that reason: most archive drives treat the two spellings as one name, so they can’t be kept apart there
- Nothing of the earlier archive is removed while the split archive runs. Each drive keeps a note of exactly which files this archive put or found there, and a restore takes only those, so it never meets an old version of a file on one drive and the new one on another. Only once every drive’s part is copied and checked and the archive is recorded are the earlier files removed, from the drives still connected at that moment, and only those this archive copied and checked on one of its drives that the project folder still has, looked at again just then; anything else stays. On a drive disconnected before that moment (even one put back in under another name) they stay too, are never restored, and go the next time you archive to it. If the archive’s record has to wait until MediaFlow can reach the database again, nothing of the earlier archive is removed from any drive: its files stay on every drive, are never restored, and go the next time you archive to that drive; writing the record later does not remove them. On a drive whose folder no longer shows it is this project’s archive when the archive finishes, they are left as they are. In each case, the end of the archive and the Archive Complete window name those drives and say why
- If you give up on a split archive part way, the earlier archive’s files are still on its drive. If the split archive had already copied files into that drive’s folder, restoring the earlier archive from it is refused, saying why, rather than bringing back a mix of the two: finish the archive instead with Resume Archive. If it had only found the drive’s files whole and copied nothing there, the earlier archive restores as it was. A split archive whose drives’ notes name two different archive runs (one drive written into by a later, unfinished archive) is refused the same way. The project folder it was copied from is not touched until you delete it
- Resume Archive picks up only what the split archive cut short on this Mac copied and checked: this Mac notes each split archive while it runs, and each drive’s note says which archive wrote it. Anything else found on a drive (an earlier archive, finished or restored since, or one made on another Mac) is copied again, never taken because its files are the same size; so is a folder or file changed at home since it was checked, even at the same size, or one that has gained or lost a file. The one change that can’t be told apart is a file rewritten at exactly the same size whose last-changed time was then set back as it was, which a few copying tools do: on resume it is taken as the drive has it. If two connected drives both hold a folder that archive checked, MediaFlow stops, names the folder and both drives, and changes nothing: disconnect one and resume again. Once an archive is recorded (even when its record had to wait until MediaFlow could reach the database again), or the project is restored, nothing of it is resumed again. Starting an archive and giving it up before anything is copied never changes what a recorded archive restores

### Two projects with the same name

Each project’s folder on a drive has a hidden note naming the project it belongs to, written by the archive. MediaFlow replaces a folder only when that note names the project being archived. When the drive already holds a folder with the project’s name that belongs to another project (two projects called “Trip”, say, one per client), or one with no note (an archive made by an older version, or a folder you put there yourself), that folder is never replaced, merged into or removed. The archive goes beside it as “Trip (2)”, the next free name, and the project records that place. The window says so when it finishes. The name is checked again at the moment the finished copy takes it: if another project’s archive was written there meanwhile (from another window or another Mac), that archive is left exactly as it is, this copy is not kept, and the window says so; archive again and it goes beside it. Once the copy has its name, MediaFlow counts its files again, and records the archive only if every file it copied and checked is still there. If any is missing, that copy is not kept: the project’s earlier archive on the drive, if there was one, is put back as it was. A split archive makes each drive’s folder in one step that fails if the name is taken, and then takes the next free name. Archiving the project again later replaces its own “Trip (2)”, and a restore brings it back as “Trip”. An archive made by an older version has no note, so archiving that project again to the same drive also goes beside it, and the older archive stays until you remove it yourself.

### Splitting Across Drives

If the project is larger than any one drive, click Split Across Drives…. MediaFlow plans which folders go on Drive 1, Drive 2, and so on, hidden files and folders included, then asks for each drive in turn. Empty folders are kept too, such as a category you have not filed into yet or an empty event folder in a Final Cut Pro library, even inside a folder split across drives file by file: each is made on the first drive that holds part of its folder (or, when none does, on the last drive), and noted there, and a restore makes each one again. Every file is read back and checked as it is copied, and the archive fails if a drive then no longer holds every file copied to it, in full. Files an earlier run left on the drive do not make up for one that is missing. If a run is interrupted, opening the sheet again on the same Mac detects what it copied and checked, and the button reads Resume Archive. Only a folder whose note names this project and that very run is picked up, and only the files the note says were checked: another project’s folder with the same name, or an earlier archive, even with files of the same names and sizes, is never taken for part of this one. The note is written as soon as a drive’s folder is made and again after each item is checked, so a run stopped part-way through a drive is still picked up from it. A drive’s copy of a file is taken only while the file in the project still has the size and the modification time it had when it was copied. A file rewritten since at exactly the same size, with its modification time then set back on purpose (some tools can do that), can’t be told apart from one left alone, so its earlier copy on the drive is kept. Shortcuts inside the project, such as a Final Cut Pro library’s, take no room in the plan and are archived as shortcuts. One that points inside the project points to where its file was archived: on the same drive, or on an earlier one of the set; one whose file goes on a later drive points to the same place on its own drive. After a restore every one of them points into the restored project, and so does one archived by an earlier version of MediaFlow, which still points into the project’s own folder, even when that folder is gone.

If the shared database can’t be written when a split archive finishes, its record waits and is written the next time MediaFlow connects. It goes onto each drive by what the drive is: its number, when it was begun, and its size. It never goes by the database’s own numbering for drives, which can name another drive after another Mac has taken the shared database over. A drive only relabelled since is still the same drive, and one the database doesn’t have yet is added. If a drive of that number in the database is another drive, nothing is written: the record keeps waiting, the archive stays on its drives, and MediaFlow tells you once. A record saved without a note of which drive is which (by an earlier version of MediaFlow, or while the shared database couldn’t be reached for a whole split archive) is checked against the notes the archive left on the drives, so connect them. A project you made and archived on this Mac just before another Mac took the shared database over is sent again the same way: its drives are matched by what they are, or it keeps waiting and you are told.

### When a Drive Number Belongs to Another Drive

MediaFlow may tell you that it couldn’t record an archive, or send a project to the database, because a drive number in the database belongs to a different drive. This happens when two Macs were apart (one working on its own copy of the shared database, after the other took it over, say) and each numbered a new drive the same way: two drives now carry that number, and MediaFlow can’t tell for certain which is which, so it records neither rather than guess. Nothing is lost. The archive stays on its drives, the project stays safe on this Mac in its project file, and MediaFlow keeps what it couldn’t record and tries again each time it connects.

Settings › Storage lists each of them under “Waiting, but can’t be recorded”: which project, which drive number, and why. Nothing happens to one until you choose what to do with it, or until you archive that project again and the new archive is recorded, which takes the place of what waited. Each choice says first what happens to your files, and asks:

- An archive’s record: Let It Go stops keeping it. When the project file still records that very archive, it stops saying the project is archived, so you can archive it again; a project file that records another archive, made since, is left as it is. Archive Again does the same, then opens the project to archive it.
- A project that couldn’t be sent: Send Without Its Archive Record sends the project and its clips as not archived, and the project file stops saying the project is archived. Each clip goes where your project file had it before the archive when its file is there now, and as Missing when it isn’t. Then MediaFlow offers to archive it again.
- Whatever you choose, nothing on any drive is deleted or moved: the archive stays on its drives as it is, and nothing another Mac recorded is changed.

If your library no longer has the project (you deleted it after archiving it), its archive may be the only copy. The choice says so, and names the drive and the project’s folder on it; letting the record go, or sending the project without it, keeps a note of where the archive is under “Released archives” in Settings › Storage. The note stays until you remove it.

When you archive the project again, choose a new drive, which gets a number of its own, or another drive. MediaFlow won’t archive to the drive this Mac numbered the same as another drive in the database, as long as the database gives that number to the other drive, because the archive would be recorded on the other one: it tells you, and lets you choose again. It knows this Mac’s drive by when this Mac set it up and by its size, so another Mac’s drive of that number is never refused.

### Cancelling

Cancel on the progress window stops an archive between files. Files already written to the drive stay there. A split archive that is stopped part way can be picked up later with Resume Archive.

Archiving needs the shared database to record volumes and projects.

See also: [Restoring an Archived Project](#restoring-an-archived-project), [Managing Archive Volumes](#managing-archive-volumes), [Shared Database Overview](/manual/shared-database/#shared-database-overview), [Freeing Up Space](/manual/organizing-media/#freeing-up-space), [Moving a Project](#moving-a-project)

## Restoring an Archived Project

*Bring a project back from its USB archive drive, or drives, with every file checked against the archive.*

To bring an archived project back, open the project browser, right-click the archived project, and choose Restore from Archive…. Restoring needs the shared database, which records which drive holds each project.

1. Plug in the archive drive. It does not have to mount under the same name it had when you archived; MediaFlow looks for the project on every connected archive drive
2. Choose the folder to restore into. The project comes back as a folder inside it, with the project’s own folder name (“Trip”, even when it sits on the drive as “Trip (2)” beside another project’s). If a folder with that name is already there, the restore stops before copying anything; choose a different folder
3. For a project split across drives, MediaFlow asks for each drive in turn by its number, with the label you gave it when you set it up. Connect it and choose Rescan, and MediaFlow merges each into the one folder. A drive already connected is used without asking
4. When it finishes, the project is no longer marked Archived and its clips point at the restored files. An earlier copy of it, such as the original you kept after archiving, is not marked Archived either when you open it with the database connected and this Mac can reach the restored copy: the database records the restored copy as the project

### The right drive, and the right project

Drives often share the name macOS shows (“T7”, “Untitled”), and two projects can share a name. So MediaFlow never goes by either. It uses a drive only when the number it wrote on that drive is the one the project was archived to, and a folder on it only when the folder’s note names this project. When a different drive is connected where the project’s drive was, MediaFlow looks for the right one among the connected drives by its number. If it isn’t connected, a split restore asks for it, and a one-drive restore tells you which drive to connect. Each drive of a split archive is copied once, and the record of which drives hold the project is cleared only after every one of them has been restored.

If the wrong drive is inserted, or the folder on the right drive belongs to another project, the restore stops before anything is changed and says which drive is connected and which one the project needs: “The drive connected as “T7” is archive drive #0001, not archive drive #0002, which holds “Trip”.” The project stays marked Archived and nothing on the drives is touched. Choosing Rescan while a different archive drive is connected, and not the one asked for, stops the restore the same way, naming the drive that is connected. An archive made by an older version has no note in its folder: on a single drive it is used when the project file in it is this project’s; a drive of a split archive is used when it is the drive numbered for it, holds the number of files and the amount recorded for it there (Finder’s own .DS_Store files aside), every video on it is one of this project’s clips, the size its project file records, and at least one of this project’s clips (video, stills or sound) is there. Other files in the project folder, such as notes, a camera’s .LRV and .THM files or an edit project, are fine. Any other folder stops the restore, since another library’s drive can carry the same number.

A restore is checked more strictly than an archive. Every file is read back after it is copied and compared with the file on the drive by checksum. Each drive is also checked against the number of files recorded when the project was archived, so a drive that has lost a file since then stops the restore rather than quietly bringing back less than you archived. (Projects archived before this check was added have no recorded count for a single drive; those are checked file by file only.) If anything fails, the partly restored folder is removed, the project stays marked Archived, and nothing on the drive is changed. The same happens if you click Cancel, which stops at once, even part-way through copying or checking a large file.

If the project lists a clip that was not on any of the drives, the restore still completes and tells you which clips: they are marked Missing, not shown as present. Media the project used from outside its own folder was never copied to the archive, so it is left where it was and shown as In Place if it is still there, or Missing if it is not.

> **Warning:** Do not erase an archive drive just because a restore succeeded. Open the restored project and play a few clips first.

See also: [Archiving a Project to USB](#archiving-a-project-to-usb), [Managing Archive Volumes](#managing-archive-volumes), [Shared Database Overview](/manual/shared-database/#shared-database-overview)

## Managing Archive Volumes

*See every numbered archive drive, what is on it, and whether it is connected.*

File → Manage Archive Volumes lists every registered drive with its number, label, used space, and whether it is currently connected. Select a volume to edit its label, see capacity and creation date, and view the projects archived on it with their sizes. A drive that carries a marker but is missing from the database is registered automatically the next time it appears in the archive sheet.

The Last checked column shows when each drive’s last Drive Checkup finished, or Never, and says Due when a drive is due one. Select a drive and click Check This Drive… to read every file MediaFlow has recorded on it again and compare it with its checksum; a drive registered long ago also gets a suggestion to replace it. See Checking Your Archive Drives (Drive Checkup).

File → Catalog Archive Drive brings in a drive you filled by hand: its clips become archived projects on a numbered drive listed here, so Search finds them, and nothing on the drive is moved, renamed, changed or deleted. Bringing Your Existing Archive Drives into MediaFlow explains each choice in its sheet.

File → Catalog a Stack of Drives does the same for many drives, one after another: plug in a drive, check its projects, and MediaFlow catalogs it and ejects it, then takes the next. Cataloging a Stack of Drives explains it.

A drive’s used space counts the clips the shared database records on it. An earlier version of MediaFlow could leave an archived clip recorded on no drive. Each time MediaFlow connects to the shared database, it puts the drive back, taking it only from the archive’s own record: for a project archived to one drive, that drive, and the drive’s used space is worked out again. A repair that never reached the shared database, used space a disconnect kept from being worked out again, or a clip that loses its drive again, is put right at a later connect. A project split across drives is left as it is unless its record names one drive for all of it, since the record doesn’t say which drive holds each clip; the next archive or restore of that project records its clips again. A clip in more than one archived project is left as it is too, and so is one first added to the project after it was archived, since that archive didn’t take it. Each archive with clips left as they are is noted in the log once. A project another Mac has open on a database server is left until a later connect.

> **Tip:** Label each drive on the outside with its USB number so the numbers in the app match the shelf.

See also: [Archiving a Project to USB](#archiving-a-project-to-usb), [Restoring an Archived Project](#restoring-an-archived-project), [Bringing Your Existing Archive Drives into MediaFlow](#bringing-your-existing-archive-drives-into-mediaflow), [Cataloging a Stack of Drives](#cataloging-a-stack-of-drives), [Checking Your Archive Drives (Drive Checkup)](#checking-your-archive-drives-drive-checkup)

## Bringing Your Existing Archive Drives into MediaFlow

*Catalog a drive you filled by hand, so Search finds its clips and MediaFlow says which drive to fetch. No footage on it is changed.*

Many people keep a shelf of drives they filled by hand. Catalog Archive Drive brings one of them into MediaFlow: its clips are recorded as archived projects on a numbered archive drive, so Search finds them and MediaFlow says which drive to fetch. No footage on the drive is moved, renamed, changed or deleted.

### Starting

1. Connect the drive and choose File → Catalog Archive Drive…. Cataloging needs the shared database, which records which drive holds each project. While this Mac can’t write to the shared database file and shows its own copy of it instead, MediaFlow says so, changes nothing and asks you to check that this Mac may write to the network share and try again once it can
2. Pick the drive. If it isn’t listed, connect it and click Look Again. The drive of your usual organize destination, your editing drive, and a drive that keeps the library copy of a project out on the editing drive aren’t offered, because their clips are in projects already; the sheet names any such drive it leaves out. A drive you organized to lately is offered, with a warning, as it may hold an archive now. Once MediaFlow has organized media to a drive, it knows that drive by its own ID, so another drive with the same name is still offered. To catalog old footage on a drive left out anyway, tick Catalog “T7” anyway, with your drive’s name (or Catalog one of these drives anyway) under that note, and pick the drive: the sheet warns that MediaFlow still works from it, and its clips are cataloged. The marker choice starts off for such a drive, because with MediaFlow’s marker on it MediaFlow takes it for a numbered archive drive. On a drive left out or organized to lately, a clip one of your projects keeps in a folder MediaFlow works from on that drive (where it organizes media, edits, or keeps a library copy) isn’t added again, and no copy of it is recorded: its files there stay as they are, because a second file on the same drive is not a second place the footage is kept. MediaFlow goes by the drive’s own ID here too, so a backup of that drive on another drive, even one with the same name, is recorded as copies. For an editing drive, or a destination MediaFlow has no drive ID for yet, it can only go by the drive’s name: give a backup of such a drive another name before you catalog it. Any other clip your projects have isn’t added twice: it is recorded once, with this drive as a copy (Also on). MediaFlow doesn’t leave out the drive you import from, or a project’s destination you haven’t organized to lately: check the drive before you catalog it
3. Keep the next free USB number, or type the one already written on the drive (1 to 9999), and give the drive a label you will know it by
4. Choose how the drive becomes projects, and whether to take checksums now and write a marker (all explained below), then click Continue
5. MediaFlow reads the drive’s folders (only names, sizes and dates) and lists each project it will make, with its clips and size. Nothing has been written yet. Click Back to change a choice, or Catalog Drive to go ahead. If what MediaFlow knows about the drive changes after the list was shown (say another Mac archived a project to this archive drive meanwhile), Catalog Drive records nothing and takes you back a step: click Continue to read the drive again and check the new list. If another Mac finished cataloging the drive in the meantime, MediaFlow says so instead and the drive is not read again
6. When it finishes, write the USB number on the outside of the drive, so the number in MediaFlow matches the shelf

Each clip is then read for its details and a thumbnail. Until every clip has been read, nothing is written, so Stop leaves everything as it was. The records are written after that, and that part finishes by itself.

### One project for each folder, or the whole drive

One project for each folder at the top of the drive suits a drive kept as a folder per shoot or per client: each of those folders becomes an archived project, and any clips lying loose at the top of the drive make one more. The whole drive as one project suits a drive that holds a single job. Either way, clips in folders inside those folders are found too. On a drive MediaFlow already archived to before you catalog it, each folder in its Projects folder is a project of its own, named for that folder, and clips lying loose in the Projects folder itself are one project of their own.

Only video, photo and sound files are cataloged. Other files, such as documents, are left as they are. So is another app’s library on the drive (a Final Cut, iMovie or Photos library), and a folder holding an archive MediaFlow made itself, which is recorded already.

### Take checksums now

A checksum is a fingerprint of a file’s contents: if a single byte changes, so does the checksum. With Take checksums now on, MediaFlow reads every clip whole for its checksum, which can take hours on a large drive. With it off, clips are cataloged by name, size and date, which is much quicker, and Restore from Archive takes each clip’s checksum from the drive as it copies it. A clip that can’t be read for its checksum is cataloged without one, and the sheet says how many.

### The marker

With Let MediaFlow write a small marker to this drive on, MediaFlow writes a small file at the top of the drive that gives its number, and a note in each project’s folder that lists its clips. Nothing already on the drive is replaced. With it off, or on a drive that is read-only, nothing at all is written to the drive, and MediaFlow knows the drive again by its own ID and a few of its files, or by MediaFlow’s marker when the drive has one already. A drive that has MediaFlow’s marker already keeps it: the marker isn’t written again, and the switch is Let MediaFlow write a note in each project’s folder.

### Proof Copy receipts

A receipt is a small file, Proof Copy Receipt.json, that Proof Copy leaves in a folder it copies into, and that MediaFlow leaves in an import’s folders when the import also copies to a second place (Also copy to on the Import sheet). It lists every file with its size and checksum, so the folder can be checked later: a file changed or missing since then shows up. MediaFlow checks it when it catalogs the drive with Take checksums now on.

With Take checksums now on, MediaFlow compares the receipt at the top of each project’s folder with the clips it has just read. When they don’t agree, or a clip couldn’t be read to check it, the finished sheet names up to five such folders and says how many of their clips don’t match the receipt, aren’t on the drive any more or couldn’t be read to check them, and how many of the receipt’s entries point outside the folder; it counts any more folders. Clips are always cataloged with the checksums read now, never the receipt’s, so a receipt doesn’t make cataloging quicker. With Take checksums now off, receipts aren’t read.

Only a receipt at the top of a project’s folder is read: in a folder at the top of the drive, in a folder in the Projects folder of a drive MediaFlow already archived to, or at the top of the drive itself. With one project for each top folder, a receipt at the top of the drive, or in that Projects folder itself, covers only the clips lying loose there. A receipt further inside, such as one in a card’s folder within a shoot’s folder, isn’t read, and its clips are cataloged as if it weren’t there. Files inside another app’s library or an archive MediaFlow made aren’t counted against a receipt.

With Take checksums now on and MediaFlow let write to the drive (the marker switch, or the note switch on a drive that has its marker already), a project’s folder that has no receipt gets one, listing the clips just read with their checksums, so Proof Copy can check the folder later. It is written only when every clip in the folder was read, never over anything already there, not when a folder inside it already has one, and never at the top of the drive or in the Projects folder of a drive MediaFlow already archived to. Beside each receipt it writes goes an ASC MHL list, a folder named ascmhl, so an editor, a post house or a DIT can check the folder with ASC MHL tools: each clip’s XXH64 checksum is taken in the same read as its SHA-256, so no clip is read again for it (see ASC MHL Lists in Where Imports Go; turn lists off in Settings › Storage). When it is done, the sheet says how many folders got a receipt, and in how many a receipt couldn’t be written, and whether a list was written beside each.

An import that also copies to a second place (Also copy to on the Import sheet) writes a receipt in each copy’s folder, whatever Take checksums now and the marker switch are set to, listing the clips it copied there, never over anything already there. Each import gets a folder of its own, even two from cameras of the same name started in the same second. None goes in the folder where imports go when it holds files this import didn’t copy, such as ones put there while it ran (a Thumbs.db or desktop.ini that Windows makes doesn’t count), or when a folder in it can’t be read: a receipt there would say the folder is all there. When that drive stops answering while the receipt is being written, the import doesn’t wait for it, or for the drive to be flushed after it, and the finished card says none was written there; if the drive answers later, that receipt may still appear. A receipt goes in the second place’s folder only when every clip has a checked second copy there and that drive stayed connected and answering through the import. The finished card says for each folder whether a receipt was written; the one where imports go covers that copy only. Free Up Space leaves that receipt as it is when it reclaims the import’s copies, so a check of that folder afterwards finds those files missing: the organized copies hold those clips now, and the second place’s receipt still covers its copy.

### A drive cataloged before

A drive is cataloged once. Pick one again in Catalog Archive Drive and the sheet says it is already cataloged, with its USB number, and nothing is changed. MediaFlow knows the drive by its marker, or without one by the drive’s own ID and a few of its files, and never by its name, since many drives share names like “Untitled”.

If the shared database stopped part way through, the projects recorded until then are kept. Catalog the drive again, and the sheet keeps its number and the way it was made into projects, and records only the rest. The projects recorded the first time aren’t read again, so their folders don’t get a Proof Copy receipt then, even with Take checksums now. A drive that MediaFlow itself archived projects to keeps the number on its marker.

Before it records the rest, MediaFlow checks the drive is as it was. If a folder it recorded then was renamed, moved or emptied since, it says what changed and changes nothing until it is put back as it was, so no clip is recorded twice. On a drive without MediaFlow’s marker, MediaFlow tells this by the drive’s own ID; a drive with neither can’t be told apart from a new one, so leave its folders as they are until it is finished. If the drive’s marker gives a USB number the database has for another drive, for example a marker copied from another drive, nothing is changed either. A drive begun by a newer version of MediaFlow is finished by that version. If two Macs catalog the same drive at once, each folder is recorded once.

### A clip on more than one drive

A clip the database already has, from another drive, another folder of the same drive or one of your projects, is not added twice. It is recorded once, with this place as a copy, and the finished sheet says how many it found. Only a clip one of your projects keeps in a folder MediaFlow works from on the very drive being cataloged is left as it is, with no copy recorded, and the sheet says how many of those it found too. Search lists such a clip once (or, if it is in no project any more, once under each project holding a copy of it), with an Also on line naming each other drive and project it is on, such as USB #0012 (Hawaii 2019), and so does the clip’s Metadata tab. Searching for the name of a project it is also on finds it too. Manage Archive Volumes counts each copy in the size of the project whose folder holds it. If two Macs catalog two drives holding the same clip at the same time, each may record it as a clip of its own, so catalog such drives one after another. Without checksums, two clips are the same when their name, size and date match, to the second. A drive formatted as MS-DOS (FAT), and sometimes one formatted as ExFAT, can show its files’ times moved by whole hours with the Mac’s time zone, so its clips may not be found on another drive by their date: they are then recorded again, and Search lists them twice. Clips are matched by their contents instead when both have a checksum: cataloged with Take checksums now on, or brought in by MediaFlow’s own import, which takes one.

A cataloged project lists only the clips recorded in it. The copies its folder holds of clips kept elsewhere aren’t listed in it, so it opens with fewer clips than its folder holds, and a folder whose clips are all copies opens with none. Search lists each of them under the project the clip is kept in, and finds it by this project’s name too. Only when the clip kept is in no project any more is it listed under this project; Open Its Project then opens this project and says the clip isn’t listed in it. When the project is restored, the copies come back with it as clips of its own; see Bringing a cataloged project back, below.

When more than one Mac shares the database, update each of them. A Mac on an older version of MediaFlow doesn’t know about these copies. Copying records between the file and the server on it can drop a clip’s Also on line. Its tidying of empty projects, each time it connects, goes further: a cataloged project named Untitled Project or Test whose clips are all copies looks empty to it, so it deletes that whole project from the database, with its copies. Nothing on any drive is changed, and each clip is still recorded where it is kept, but a project or copy lost this way doesn’t come back by cataloging the drive again.

### Bringing a cataloged project back

To bring a cataloged project back, connect its drive, right-click the project in the project browser and choose Restore from Archive…. MediaFlow copies only the clips the catalog recorded into a folder you choose, checks each copy, and changes nothing on the drive. It uses the drive only when it is the one recorded, by its marker or its own ID and files. A cataloged project can’t come back as a new project, because MediaFlow didn’t archive its folder. A cataloged project whose folder holds copies of clips kept elsewhere comes back whole. Each copy is copied and checked like the project’s own clips: against the checksum of the clip it is a copy of when that clip has one, and against the folder’s Proof Copy receipt when it lists the file. Each copy brought back becomes a clip of the restored project, so that footage is then listed under both projects, like any footage two projects have; the other project and its clip are left as they were. If a copy is no longer on the drive, has changed or doesn’t match, MediaFlow says which one and restores nothing rather than restore the project without it. Once a Mac on an older version, copying records between the file and the server, has dropped those copies’ Also on lines (see above), MediaFlow no longer knows they were there, and the project comes back with only its own clips.

A clip cataloged without a checksum is checked by its size and its date first, and if either has changed the restore stops before copying anything. The date is when the clip’s file was created, which editing a file doesn’t change, so a clip changed where it is, at the same size, looks unchanged and comes back without being noticed. On a drive that doesn’t record when a file was created, the date is when it was last changed, and there an edit usually stops the restore. A clip whose date can’t be read is checked by its size alone. The date check also allows for a drive formatted as MS-DOS (FAT), whose files’ times move with the Mac’s time zone: dates apart by whole quarter hours, up to 26 hours, count as the same. As each such clip is copied, the copy is read back and checked against the drive, and the SHA-256 checksum read then is recorded with the restored project.

> **Tip:** Write each drive’s USB number on the outside as soon as it is cataloged, so the numbers in the app match the shelf.

See also: [Managing Archive Volumes](#managing-archive-volumes), [Restoring an Archived Project](#restoring-an-archived-project), [Cataloging a Stack of Drives](#cataloging-a-stack-of-drives), [How MediaFlow Verifies Copies](/manual/organizing-media/#how-mediaflow-verifies-copies)

## Cataloging a Stack of Drives

*Catalog a shelf of archive drives one after another: plug one in, check its projects, and MediaFlow catalogs it and ejects it.*

File → Catalog a Stack of Drives is for many drives, one after another. Each drive is cataloged as in Catalog Archive Drive, which Bringing Your Existing Archive Drives into MediaFlow explains, and nothing on any drive is moved, renamed, changed or deleted.

### Starting

Say how many drives are in the stack if you like, choose the marker and checksums as in Catalog Archive Drive, and click Start, or Start a New Batch when a batch from before is kept. Then plug in a drive: every external drive connected is offered, including one connected already, except a drive MediaFlow organizes media to, edits from or keeps a library copy on, which is never offered and is named in the window.

### Each drive

For a new drive the window lists the projects it will make; click Catalog Drive, and MediaFlow catalogs the drive and ejects it by itself, only after its records and notes are written, so you can plug in the next. A drive cataloged before is not read again: the window says, for example, USB #0012 is already cataloged, and offers Eject, or Leave It Connected to keep it plugged in and go on. A drive cataloged in part has the rest cataloged under its number, without asking. When a drive can’t be cataloged, the window says why and offers Try Again, Eject, or Leave It Connected.

### Skipping a drive

Skip This Drive, beside Catalog Drive, leaves a drive connected and untouched, such as a drive that isn’t part of the stack; Leave It Connected does the same for a drive cataloged before or one that can’t be cataloged. Skip This Drive works while a drive’s folders are still being read, too. A drive skipped is not offered again while the window is open, even after Stop and Continue Batch, until you unplug it or plug it in again. A skipped drive on the same disk as a drive MediaFlow ejects is ejected with it (see Ejecting).

### Ejecting

Ejecting a drive ejects its whole disk, so every volume on that disk is ejected with it, a skipped one too. A drive on the same disk as one MediaFlow organizes media to, edits from or keeps a library copy on is never ejected: it is cataloged and left connected, and the window says why. So is a drive when the Mac can’t tell which disk it, or a drive MediaFlow works from, is on: eject it in Finder before you unplug it. A drive unplugged while it is read is left with nothing written, and the batch goes on with the next drive. A drive unplugged once its records are being written is still cataloged, though its notes may not all be written, and the window says it was disconnected before MediaFlow could eject it.

### Counting, and picking up later

The window counts the drives done, and the drives to go when you gave a count. A drive cataloged before counts as done when you click Eject or unplug it, not while you leave it connected. The drives done are kept on this Mac, so a batch you stop, or leave by quitting MediaFlow, can be continued later with Continue Batch; Finish Batch forgets the list, not the catalog. If the list can’t be kept on this Mac, the window says so until it can: the drives are still cataloged, but Continue Batch won’t have the latest of them.

### Stopping

Stop works at any time: before MediaFlow starts writing a drive, nothing is written to it; once it has started, that drive is finished first and the batch stops after it. The window can’t be closed while a drive is cataloged or ejected: click Stop first, or let it finish.

> **Tip:** Write each drive’s USB number on the outside as it comes out, so the numbers in the app match the shelf.

See also: [Bringing Your Existing Archive Drives into MediaFlow](#bringing-your-existing-archive-drives-into-mediaflow), [Managing Archive Volumes](#managing-archive-volumes), [Restoring an Archived Project](#restoring-an-archived-project)

## Checking Your Archive Drives (Drive Checkup)

*Once a year, plug in each archive drive and let MediaFlow read every file again, so a drive losing files on the shelf is found while another copy still exists.*

A drive that sits on a shelf can lose files without anyone noticing, until the day you need them. Drive Checkup reads every file MediaFlow has recorded on an archive drive again and compares it with the checksum recorded for it, a fingerprint of its contents. Then it says, in plain words, whether everything is still perfect or which files are damaged, and where another copy of each one is kept. It only reads the drive: nothing on it is moved, renamed, changed or deleted, whatever it finds.

### Checking a drive

1. Connect the drive and choose File → Manage Archive Volumes…. The Last checked column shows when each drive was last checked; a drive due a checkup says Due
2. Select the drive and click Check This Drive…. If MediaFlow can’t see the drive by its marker (a drive cataloged without one), it asks you to choose the drive
3. MediaFlow first makes sure the drive connected is that drive: by its marker and its own ID and size, or, cataloged without a marker, by its own ID or a few of its files. Another drive, even one with the same name, is not checked
4. The sheet shows how far it has got. Reading a large drive whole takes as long as copying it. You can click Stop at any time, or pull the drive: what was checked is kept, and the next Check This Drive carries on where it stopped
5. When every file has been read, the sheet shows the result and what to do next

A file is perfect when it is there, the size recorded, and its checksum matches. It is damaged when its size or checksum is different, missing when it isn’t on the drive where it should be, and couldn’t be read when the drive failed to give back all of it. The files checked are the clips of the projects archived or cataloged on the drive, the copies Catalog Archive Drive found on it of clips kept elsewhere, and the files listed in any Proof Copy receipts at the top of the drive, in each folder at its top and in each folder of its Projects folder.

A drive cataloged with Take checksums now off has no checksums recorded. Its first checkup reads each file whole, keeps the checksum it read, and says so; every checkup after that compares with it. The first checkup can’t tell a file that was already damaged before it, so check a drive like that soon after you catalog it.

### When something is wrong

The result lists each damaged, missing or unreadable file and, beside it, where else MediaFlow knows it is kept: on another archive drive the catalog found it on, at the destination, where it was imported or where it was found, or its second copy made by an import with Also copy to. MediaFlow doesn’t look at those places during the checkup, so check the copy is there when you use it.

- Copy the files that are still good onto a new drive soon: a drive that has begun to lose files can lose more. In Finder, copy the drive’s folders to the new drive, then catalog the new drive with File → Catalog Archive Drive…
- Restore each damaged or missing file from the other copy listed with it: copy that file onto the new drive, into the same folder
- A file with no other copy MediaFlow knows of may still have one somewhere MediaFlow doesn’t know about. Keep the old drive until the new one is checked
- A missing file may only have been moved or renamed on the drive. If you did that, put it back where it was and check the drive again
- A file that couldn’t be read may read on another try: connect the drive straight to the computer, not through a hub, and check it again

### The reminder

A drive is due its checkup once the time set in Settings has passed since it was last checked, or, if it was never checked, since it was registered: a year to begin with. When any drive is due, Checkup Due shows in the window’s toolbar. Click it to see which drives are due, and choose Manage Archive Volumes… to go and check them. Not Now hides it for a week.

### Old drives

Drives fail more often as they age. When a drive was registered five years ago or more, Manage Archive Volumes and its checkup result suggest replacing it: copy its folders to a new drive, catalog the new drive, and check it. MediaFlow counts a drive’s age from the day it was registered in MediaFlow, so a drive older than that is older than it says.

### Settings

Settings → Storage → Archive Drives sets how many months apart each drive is checked (12 to begin with) and after how many years replacing a drive is suggested (5 to begin with). The checkups are kept in the shared database, so every Mac that shares it sees when each drive was last checked; the two settings are this Mac’s own.

> **Tip:** Check each drive straight after you catalog it: from then on, a checkup can say for sure whether anything on it has changed.

See also: [Managing Archive Volumes](#managing-archive-volumes), [Bringing Your Existing Archive Drives into MediaFlow](#bringing-your-existing-archive-drives-into-mediaflow), [Restoring an Archived Project](#restoring-an-archived-project), [How MediaFlow Verifies Copies](/manual/organizing-media/#how-mediaflow-verifies-copies)

<div class="chapter-nav" role="navigation" aria-label="Chapters">
<a rel="prev" href="/manual/publishing/">&larr; Publishing</a>
<a href="/manual/">All chapters</a>
<a rel="next" href="/manual/settings-preferences/">Settings &amp; Preferences &rarr;</a>
</div>

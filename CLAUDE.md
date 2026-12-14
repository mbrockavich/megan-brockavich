# Notes for Claude

## Publishing changes
- Megan wants changes live without being asked. After committing and pushing to the working
  branch, also merge into `main` (the live site) and say it's live.
- Fast-forward `main` when possible. If `main` has commits the branch doesn't, merge them in
  first. Never force-push `main`. If there's a conflict, stop and ask.

## Recipes app (recipes/)
- Bump `CACHE` in recipes/sw.js on every change. The installed home-screen app checks for a new
  service worker whenever it's opened and reloads itself when the version changes.

## Reading Quests (quests.html, quests-data.js)
- Series and authors Megan is reading in order. Add a quest by adding an entry to `QUESTS` in
  quests-data.js (its top comment explains the fields). Books check off automatically from
  reading-data.js, so never tick anything by hand.
- Megan's rule (Dec 2026): a quest must span more than one series or more than one author
  (a connected universe, an author's whole catalog, or a mix). A single series goes on the
  Series tab when she starts it, not here.
- Bump `CACHE` in library-sw.js whenever a Library page or data file changes.

## On Screen (adaptations.html)
- Movies and TV shows made from books Megan has read. Data lives in `adaptations-data.js` (`ADAPTATIONS`); the field guide is at the top of that file.
- Only entries whose `books` match a read book in `reading-data.js` show (loose title match, same as quests.html), so a book appears once it's logged as read.
- A `coming` entry with a full date (YYYY-MM-DD) moves to "Out now" by itself once the date passes. Month-only or year-only dates do not.
- When checking for news, update `status`, `date`/`when`, `checked`, and the "Last full check" line. Bump CACHE in library-sw.js after any change.
- The bottom bar (library-tabbar.js) shows four tabs (Books, Series, Favorites, Owned) plus More, which opens a menu of every Library page. Add a new page to TABS there (bar: true only for the bottom bar) and to PAGES in library-sw.js.

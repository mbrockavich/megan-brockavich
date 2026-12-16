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

## New Releases (releases.html)
- New and upcoming books from Megan's series, quests and authors, plus a few picks that fit her taste. Data lives in `releases-data.js` (`RELEASES`); the field guide is at the top of that file.
- The page sorts itself by today's date: Out this week (Monday to Sunday), Coming soon, Announced with no date yet, and Recently out (last 6 months). Read and Owned badges come from reading-data.js and owned-books-data.js.
- Filters work like the Books tab: a sticky bar with search, a When row (Any time, This week, Coming soon, No date yet, Recently out; picking one shows only that section), one-pick chips (All, My list, My series, Quests, My authors, Picks), dashed tag toggles (To read, Read, Owned, Short reads, Date set; a tag that would hide nothing is left out) and a Sort dropdown. Picks are saved in localStorage (releases-when, releases-show, releases-tag, releases-sort, releases-sortdir).
- Covers: give each book an `isbn` (and a `cover` link if you have one). The page tries `cover`, then Open Library and Amazon by ISBN, then shows a plain title cover.
- Rules: skip books she has read, books in DNF'd series, and authors she rated 2 stars or lower. Keep picks to a few. Only mark `sure:true` when a publisher, author or major store page shows the date.
- Her weekly Monday book roundup updates this file: add new books, fix dates, set `checked`, update the "Last full check" line, and bump CACHE in library-sw.js.

## Habit Tracker (habits/) and Page Pacer sync
- habits/index.html is Megan's habit tracker (PIN login with her Afford It PIN). The habit list is `HABITS` near the top of its script.
  Data lives in the private afford-it repo through its Cloudflare Worker: data/habits.json (taps and mood),
  data/health.json (steps and water from her iPhone Shortcut "Habit Sync", POST /health with the Health key),
  data/page-pacer.json (Page Pacer sends its state after each change; Settings > Sync with Claude).
- Bump `CACHE` in habits/sw.js (and page-pacer/sw.js for Page Pacer) on every change.

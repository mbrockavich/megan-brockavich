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

## Genres (reading-data.js)
- Megan's 12 genres (Dec 26, 2026): Fantasy, Romantasy, Romance, Science Fiction, Thriller & Mystery, Horror, Literary/Contemporary Fiction, Classic Literature, Historical Fiction, Graphic Novel, Nonfiction, Memoir/Biography. Each book gets ONE main genre, listed first, so the genre balance adds up.
- Graphic Novel is a genre (her call, Dec 26, 2026): any graphic novel or comic gets it as its main genre, whatever its story genre (Lore Olympus is ["Graphic Novel","Mythology"]).
- Tags, not genres: Young Adult, Middle Grade, Short Stories, Mythology. Add them after the main genre. They show as tag toggles on the Books tab, never in the genre balance. The Stats page has no "Also tracked" section (removed Dec 2026, her call).
- Romantasy = fantasy where the romance drives the story (Zodiac Academy, ACOTAR, Fourth Wing, Caraval). Caraval and Once Upon a Broken Heart moved to Romantasy Dec 26, 2026 (her call). Throne of Glass and Twilight stay Fantasy.
- The genre lists live in 2026-reading-stats.html (MASTER_GENRES, AGE_TAGS, GENRE_EMOJI) and all-books.html (GENRE_EMOJI, AGE_TAGS, TAGS). Keep them in step with the guide at the top of reading-data.js.

## Page Pacer (page-pacer/)
- Books live in each device's localStorage, not in the repo. To add a book for Megan, put it in
  `INCOMING` in page-pacer/index.html with a fixed id; it's added once on next open (ids are kept in
  `state.seeded`, so removing it in the app sticks). Covers for those go in page-pacer/covers/.
- `BOOK_CLUBS` in page-pacer/index.html lists upcoming book club meetups (date, time, book). The
  "At N pages a day" card shows the next one and whether she'd finish its book in time. Add the next
  meetup when it's booked (her Google Calendar has "Book Club" events).
- Each book's "Finish by" goal: none, Sunday, end of month, a picked date (`dueDate`), or pages a day
  (`perDay`). The breakdown card has a pace picker saved as `state.projPace` (null = daily goal).
- The Currently reading stack follows the order of `state.books`. A Reorder button (shown with 2+
  books) turns on up and down arrows on each card; moves skip finished books and save at once.
- Look (Jan 2, 2027, her ask): stitched style to match the app icon, a burgundy felt page with cream
  linen cards edged in dashed pink thread. The look lives in the palette at the top of the style block
  and the "Stitched theme" rules at its end. Icons in page-pacer/icons come from her stitched book stack picture.
- Bump `CACHE` in page-pacer/sw.js on every change.

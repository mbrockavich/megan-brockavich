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
- Bump `CACHE` in library-sw.js whenever a Library page or data file changes.

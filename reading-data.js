/* =========================================================================
   Shared reading data, used by 2026-reading-stats.html and
   all-books.html (Books and Series tabs). Edit here once and every page stays in sync. Add a
   book to `books` (or `pastReads`) and it flows into the all-time library,
   the 2026 stats page, and any series tracker automatically.

   Read status is never hand-set per series/tracker entry. It's computed by
   looking up a book's title in `books` (this year's reads) or `pastReads`
   (everything finished before 2026). Add a title to either array once, and
   every tracker that lists that book checks it off automatically.

   Optional fields you can add to any book entry (in `books` or `pastReads`),
   whenever you're ready:
     rating: 1-6   : your star rating (half-stars like 3.5 are fine). 6 is
                     reserved for all-time favorites — only use it when
                     told to for a specific book, never guess. Shown as
                     ★ marks wherever the book appears — master list
                     cards, series pop-ups, and the 2026 genre shelf.
     spicy: true   : marks it as spicy. Shown as a single 🌶️ sticker over
                     the bottom-left corner of the cover, and adds the book
                     to the "🌶️ Spicy" filter on all-books.html and the
                     "🌶️ Spicy Reads" shelf on the 2026 stats page. Only add
                     this when told to for a specific book, never guess.
     note: "..."   : your thoughts/review of the book. Tap any cover on the
                     Master List, inside a series pop-up, or on a 2026 genre
                     shelf to see it in a detail popup. Keep it as short or
                     long as you want — plain text only, no HTML.
     christmas: true : a Christmas or holiday book. Adds it to the
                     "🎄 Christmas" filter on all-books.html (Books tab),
                     and On Screen and New Releases use it too. Combines
                     with any genre (Romance + Christmas).
     recap: "..."  : a plot recap (spoilers!) to refresh your memory before
                     the next book in a series. Shows as a collapsed
                     "📖 Recap" toggle in the detail popup — tap to open.
                     Plain text; separate paragraphs with \n\n.

   `genre` is the book's ONE main genre, plus any tags, as a string or an
   array (main genre first). Stick to these 11 genres so the shelves,
   filter pills and balance stats stay tidy (12 genres, Dec 2026 set):

     Fiction:  Fantasy · Romantasy · Romance · Science Fiction
               Thriller & Mystery · Horror · Literary/Contemporary Fiction
               Classic Literature · Historical Fiction · Graphic Novel
     Nonfiction: Nonfiction (use `subgenre` to split it) · Memoir/Biography

   Romantasy is fantasy where the romance drives the story (Zodiac Academy,
   ACOTAR, Fourth Wing, Caraval). Plain Fantasy is everything else.

   Graphic Novel is a genre of its own (Dec 26, 2026, her call): every
   graphic novel or comic gets it as its main genre, whatever its story
   genre, e.g. ["Graphic Novel","Mythology"] for Lore Olympus.

   Young Adult, Middle Grade, Short Stories and Mythology
   are tags, not genres: they're tracked apart from the genres above and
   never count toward the genre balance. Add them after the main genre,
   e.g. ["Fantasy","Young Adult"], ["Romantasy","Mythology"]
   or ["Thriller & Mystery","Short Stories"]. Short Stories is for single
   short stories (roughly under 100 pages), not novellas. "Series" and
   "Spicy" are filters computed automatically, never set them as a genre.

   Favorites on all-books.html are computed automatically from 4-star
   and up ratings — rate a book 4 or 5 stars and it becomes eligible for
   its genre's Favorites shelf (and the Series tab's Favorite Series
   carousel) with no extra setup, no cap on count, ranked by rating then
   by most recently finished.
   ========================================================================= */
const GOAL = 80;
const books = [
  {title:"Sunrise on the Reaping", cover:"https://covers.openlibrary.org/b/isbn/1546171460-L.jpg", author:"Suzanne Collins", genre:["Science Fiction","Young Adult"], pages:419, dateFinished:"2026-01-03", rating:5, pubYear:2025, pubDate:"March 2025"},
  {title:"Feral Wolf", cover:"https://covers.openlibrary.org/b/id/15130580-L.jpg", author:"Caroline Peckham & Susanne Valenti", genre:"Romantasy", pages:408, dateFinished:"2026-01-08", rating:3, pubYear:2021, pubDate:"July 2021"},
  {title:"Untamed", cover:"https://m.media-amazon.com/images/I/51YkYhYbRdL.jpg", author:"Glennon Doyle", genre:"Memoir/Biography", pages:352, dateFinished:"2026-01-10", rating:4, pubYear:2020, pubDate:"March 2020"},
  {title:"Red Rising", cover:"https://covers.openlibrary.org/b/isbn/9780345539786-L.jpg", author:"Pierce Brown", genre:"Science Fiction", pages:401, dateFinished:"2026-01-17", rating:5, pubYear:2014, pubDate:"January 2014"},
  {title:"Golden Son", cover:"https://covers.openlibrary.org/b/id/8454351-L.jpg", author:"Pierce Brown", genre:"Science Fiction", pages:466, dateFinished:"2026-01-22", rating:5, pubYear:2015, pubDate:"January 2015"},
  {title:"Morning Star", cover:"https://covers.openlibrary.org/b/id/8566174-L.jpg", author:"Pierce Brown", genre:"Science Fiction", pages:526, dateFinished:"2026-01-31", rating:5, pubYear:2016, pubDate:"February 2016"},
  {title:"A Mystical Legacy", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1701384644i/203011116.jpg", author:"Rowan Dillon", genre:["Thriller & Mystery","Short Stories"], pages:32, dateFinished:"2026-01-31", rating:2, pubYear:2024, pubDate:"February 2024"},
  {title:"Roots of Darkness", cover:"https://covers.openlibrary.org/b/id/15151850-L.jpg", author:"Demi Winters", genre:"Romantasy", pages:213, dateFinished:"2026-02-14", rating:5, pubYear:2025, pubDate:"June 2025"},
  {title:"The Thicket", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1727282958i/219539959.jpg", author:"Noelle West Ihli", genre:"Thriller & Mystery", pages:332, dateFinished:"2026-02-22", rating:4, pubYear:2021, pubDate:"July 2021"},
  {title:"Dawn of the North", cover:"https://covers.openlibrary.org/b/id/15215659-L.jpg", author:"Demi Winters", genre:"Romantasy", pages:608, dateFinished:"2026-02-28", rating:5, pubYear:2026, pubDate:"February 2026"},
  {title:"Flock", cover:"https://m.media-amazon.com/images/I/41yC9PdU0gL.jpg", author:"Kate Stewart", genre:"Romance", pages:450, dateFinished:"2026-03-01", rating:2, pubYear:2020, pubDate:"July 2020", spicy:true},
  {title:"Exodus", cover:"https://m.media-amazon.com/images/I/41XHkcLHMEL.jpg", author:"Kate Stewart", genre:"Romance", pages:500, dateFinished:"2026-03-10", rating:3, pubYear:2020, pubDate:"July 2020", spicy:true},
  {title:"The Comfy Cozy Witch's Guide to Making Magic in Your Everyday Life", cover:"https://covers.openlibrary.org/b/id/14804484-L.jpg", author:"Jennie Blonde", genre:"Nonfiction", subgenre:"Spirituality", pages:208, dateFinished:"2026-03-12", rating:3, pubYear:2024, pubDate:"September 2024"},
  {title:"The Finish Line", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1610549876i/56182388.jpg", author:"Kate Stewart", genre:"Romance", pages:560, dateFinished:"2026-03-15", rating:3, pubYear:2021, pubDate:"January 2021", spicy:true},
  {title:"Project Hail Mary", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1764703833i/54493401.jpg", author:"Andy Weir", genre:"Science Fiction", pages:496, dateFinished:"2026-03-20", rating:4, pubYear:2021, pubDate:"May 2021"},
  {title:"Just For the Cameras", cover:"https://covers.openlibrary.org/b/id/15170471-L.jpg", author:"Meghan Quinn", genre:"Romance", pages:637, dateFinished:"2026-03-22", rating:3, pubYear:2026, pubDate:"February 2026"},
  {title:"We Should All Be Feminists", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1430821222i/22738563.jpg", author:"Chimamanda Ngozi Adichie", genre:"Nonfiction", subgenre:"Essays", pages:64, dateFinished:"2026-03-25", rating:3, pubYear:2014},
  {title:"Dear Debbie", cover:"https://covers.openlibrary.org/b/id/15171146-L.jpg", author:"Freida McFadden", genre:"Thriller & Mystery", pages:336, dateFinished:"2026-03-27", rating:3, pubYear:2026, pubDate:"January 2026"},
  {title:"Cleopatra", cover:"https://m.media-amazon.com/images/I/61SqZSwLTvL.jpg", author:"Saara El-Arifi", genre:"Historical Fiction", pages:448, dateFinished:"2026-04-01", rating:2, pubYear:2025},
  {title:"A Wrinkle in Time: The Graphic Novel", cover:"https://covers.openlibrary.org/b/id/7364130-L.jpg", author:"Madeleine L'Engle", genre:["Graphic Novel","Middle Grade"], pages:392, dateFinished:"2026-04-01", rating:4, pubYear:2012, pubDate:"October 2012"},
  {title:"The Princess Bride", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1327903636i/21787.jpg", author:"William Goldman", genre:"Fantasy", pages:432, dateFinished:"2026-04-09", rating:5, pubYear:1973},
  {title:"Ruthless Vows", cover:"https://covers.openlibrary.org/b/id/14572083-L.jpg", author:"Rebecca Ross", genre:"Romantasy", pages:419, dateFinished:"2026-04-23", rating:2, pubYear:2023, pubDate:"November 2023"},
  {title:"The Book Witch", cover:"https://covers.openlibrary.org/b/id/15208007-L.jpg", author:"Meg Shaffer", genre:"Fantasy", pages:320, dateFinished:"2026-04-25", rating:4, pubYear:2026},
  {title:"Katabasis", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1743527525i/210191773.jpg", author:"R.F. Kuang", genre:"Fantasy", pages:567, dateFinished:"2026-05-02", rating:4, pubYear:2025, pubDate:"August 2025"},
  {title:"The Dinner Party", cover:"https://covers.openlibrary.org/b/id/15235011-L.jpg", author:"Freida McFadden", genre:"Thriller & Mystery", pages:196, dateFinished:"2026-05-02", rating:3, pubYear:2026},
  {title:"The Magicians", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1715695565i/7125342.jpg", author:"Lev Grossman", genre:"Fantasy", pages:402, dateFinished:"2026-05-07", rating:5, pubYear:2009, pubDate:"August 2009"},
  {title:"The Magician King", cover:"https://m.media-amazon.com/images/I/51uxgRMrw6L.jpg", author:"Lev Grossman", genre:"Fantasy", pages:400, dateFinished:"2026-05-12", rating:5, pubYear:2011, pubDate:"August 2011"},
  {title:"The Magician's Land", cover:"https://m.media-amazon.com/images/I/51TZvbTMO8L.jpg", author:"Lev Grossman", genre:"Fantasy", pages:401, dateFinished:"2026-05-15", rating:5, pubYear:2014, pubDate:"August 2014"},
  {title:"The Last Letter", cover:"https://covers.openlibrary.org/b/id/10165652-L.jpg", author:"Rebecca Yarros", genre:"Romance", pages:336, dateFinished:"2026-05-19", rating:4, pubYear:2019, pubDate:"February 2019"},
  {title:"Crown Me Dead", cover:"https://covers.openlibrary.org/b/id/15226806-L.jpg", author:"Liv Zander", genre:"Romantasy", pages:270, dateFinished:"2026-05-21", rating:4, pubYear:2026, pubDate:"April 2026"},
  {title:"Crown Me Yours", cover:"https://covers.openlibrary.org/b/id/15228557-L.jpg", author:"Liv Zander", genre:"Romantasy", pages:244, dateFinished:"2026-05-25", rating:4, pubYear:2026, pubDate:"April 2026"},
  {title:"My Husband's Wife", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1747668611i/231127462.jpg", author:"Alice Feeney", genre:"Thriller & Mystery", pages:320, dateFinished:"2026-05-26", rating:3.5, pubYear:2026, pubDate:"January 2026"},
  {title:"The Devil at His Elbow", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1712842498i/210454076.jpg", author:"Valerie Bauerlein", genre:"Nonfiction", subgenre:"True Crime", pages:489, dateFinished:"2026-06-03", rating:3, pubYear:2024, pubDate:"August 2024"},
  {title:"Wild Wolf", cover:"https://m.media-amazon.com/images/I/41kTxqoYBwL.jpg", author:"Caroline Peckham & Susanne Valenti", genre:"Romantasy", pages:430, dateFinished:"2026-06-06", rating:3, pubYear:2024, pubDate:"July 2024"},
  {title:"Remarkably Bright Creatures", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1651600548i/58733693.jpg", author:"Shelby Van Pelt", genre:"Literary/Contemporary Fiction", pages:368, dateFinished:"2026-06-07", rating:4, pubYear:2022, pubDate:"May 2022"},
  {title:"Iron Gold", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1716325988i/33257757.jpg", author:"Pierce Brown", genre:"Science Fiction", pages:605, dateFinished:"2026-06-14", rating:4, pubYear:2018, pubDate:"January 2018"},
  {title:"Pendulum Magic for Beginners", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1386166779i/19176827.jpg", author:"Richard Webster", genre:"Nonfiction", subgenre:"Spirituality", pages:241, dateFinished:"2026-06-28", rating:3, pubYear:2002, pubDate:"February 2002"},
  {title:"Doctor Sleep", cover:"https://covers.openlibrary.org/b/id/14652972-L.jpg", author:"Stephen King", genre:"Horror", pages:531, dateFinished:"2026-06-28", rating:3.5, pubYear:2013, pubDate:"September 2013"},
  {title:"The Housemaid's Wedding", cover:"https://covers.openlibrary.org/b/id/14840898-L.jpg", author:"Freida McFadden", genre:"Thriller & Mystery", pages:86, dateFinished:"2026-06-29", rating:2, pubYear:2024, pubDate:"November 2024"},
  {title:"Dark Age", cover:"https://covers.openlibrary.org/b/id/8748017-L.jpg", author:"Pierce Brown", genre:"Science Fiction", pages:776, dateFinished:"2026-07-03", rating:4, pubYear:2019, pubDate:"July 2019"},
  {title:"Fly Away", cover:"https://covers.openlibrary.org/b/id/9418741-L.jpg", author:"Kristin Hannah", genre:"Literary/Contemporary Fiction", pages:416, dateFinished:"2026-07-07", rating:4, pubYear:2013, pubDate:"April 2013"},
  {title:"107 Days", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1753912443i/232466984.jpg", author:"Kamala Harris", genre:"Memoir/Biography", pages:304, dateFinished:"2026-07-13", rating:4, pubYear:2025, pubDate:"September 2025"},
  {title:"The Count of Monte Cristo", cover:"count-of-monte-cristo/monte-cristo-cover.jpg", author:"Alexandre Dumas", genre:"Classic Literature", pages:1566, dateFinished:"2026-08-01", rating:3.5, pubYear:1844, note:"I liked it. It's about this guy who has like literally everyone out to get him, so then he got back at them and spent years just trying to get revenge. It's pretty epic and I did enjoy it... but oh my goodness it was LOOOOONG. 3.5 stars I think lol"},
  {title:"Funny Story", cover:"https://covers.openlibrary.org/b/id/14625690-L.jpg", author:"Emily Henry", genre:"Romance", pages:384, dateFinished:"2026-08-02", rating:4.5, pubYear:2024, pubDate:"April 2024"},
  {title:"Light Bringer", cover:"https://covers.openlibrary.org/b/id/15157697-L.jpg", author:"Pierce Brown", genre:"Science Fiction", pages:682, dateFinished:"2026-08-08", rating:5, pubYear:2023, pubDate:"June 2023"},
  {title:"Atomic Habits", cover:"https://covers.openlibrary.org/b/id/12539702-L.jpg", author:"James Clear", genre:"Nonfiction", subgenre:"Self-Development", pages:319, dateFinished:"2026-08-09", rating:4, pubYear:2018, pubDate:"October 2018"},
  {title:"Dungeon Crawler Carl", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1715780755i/211721806.jpg", author:"Matt Dinniman", genre:"Science Fiction", pages:450, dateFinished:"2026-08-13", rating:4, pubYear:2020},
  {title:"Sharp Objects", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1475695315i/18045891._SX300_.jpg", author:"Gillian Flynn", genre:"Thriller & Mystery", pages:254, dateFinished:"2026-08-15", rating:2, pubYear:2006, pubDate:"September 2006"},
  {title:"And Now, Back to You", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1748482477i/217513554.jpg", author:"B.K. Borison", genre:"Romance", pages:464, dateFinished:"2026-08-16", rating:2, pubYear:2026, pubDate:"February 2026", note:"Listened on audiobook. The one-bed, stuck-together trope felt more corny than swoony this time, and I skipped past the spicy scenes. Two meteorologists ending up working together was a fun premise, but this one just didn't click for me — probably won't continue the series."},
  {title:"Control Unleashed: Creating a Focused and Confident Dog", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1349894884i/2101812.jpg", author:"Leslie McDevitt", genre:"Nonfiction", subgenre:"Dogs", pages:226, dateFinished:"2026-08-17", rating:2, pubYear:2007, note:"It was fine, but got pretty boring toward the end. This is really written for someone running a class or working with dogs in groups, or training sport dogs for agility-type activities — not a lot of it ended up practical for my own dogs. That said, I did pick up a few fun games and exercises out of it that I thought were cool."},
  {title:"Carl's Doomsday Scenario", cover:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1719949673i/212393364._SY180_.jpg", author:"Matt Dinniman", genre:"Science Fiction", pages:528, dateFinished:"2026-08-21", rating:5, pubYear:2021, pubDate:"January 2021", note:"I really love the Carl & Donut dynamic — that's easily my favorite part. The video game/LitRPG stuff is growing on me too. Book 1 kind of threw me off with how weird and dark it got, but now that I know what to expect going in, I'm enjoying it a lot more."},
  {title:"Dungeon Crawler Carl, Vol. 1 (Graphic Novel)", cover:"https://covers.openlibrary.org/b/isbn/9781638493655-L.jpg", author:"Matt Dinniman", genre:["Graphic Novel"], pages:320, dateFinished:"2026-08-23", rating:5, pubYear:2026},
  {title:"The Assassin's Blade", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1680869667i/126062562.jpg", author:"Sarah J. Maas", genre:["Fantasy","Young Adult"], pages:464, dateFinished:"2026-08-23", rating:5, pubYear:2014, pubDate:"March 2014", note:"Reread — I love it just as much the second time around."},
  {title:"Throne of Glass", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1673566495i/76703559.jpg", author:"Sarah J. Maas", genre:["Fantasy","Young Adult"], pages:404, dateFinished:"2026-08-28", rating:5, pubYear:2012, pubDate:"August 2012", note:"Reread — read the physical copy and listened on audiobook. Love this series, easy 5 stars."},
  {title:"Verity", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1778862009i/59218704.jpg", author:"Colleen Hoover", genre:"Thriller & Mystery", pages:336, dateFinished:"2026-08-29", rating:5, pubYear:2018, pubDate:"December 2018", spicy:true, note:"Messy and unsettling in the best way — everyone in this book is a little bit awful, and I'm still not sure how I feel about any of it. Now that I know how it ends, I kind of want to reread it just to decide for myself whether Verity was really the monster the manuscript makes her out to be."},
  {title:"The Dungeon Anarchist's Cookbook", cover:"dungeon-crawler-carl/dungeon-anarchists-cookbook-cover.jpg", author:"Matt Dinniman", genre:"Science Fiction", pages:544, dateFinished:"2026-09-01", rating:3, pubYear:2021, pubDate:"March 2021", note:"My least favorite in the series so far. Between all the moving numbers and mechanics, I found myself getting confused, and honestly my attention started to drift a bit."},
  {title:"The Gate of the Feral Gods", cover:"https://covers.openlibrary.org/b/isbn/9780593955970-L.jpg", author:"Matt Dinniman", genre:"Science Fiction", pages:592, dateFinished:"2026-09-05", rating:4, pubYear:2022, note:"Middle-of-the-road for me. It ended on a rough cliffhanger though: Odette's clearly up to something, and now she's got Beatrice with her. 😬 I'm going to take a break from the series for a bit before picking up book five."},
  {title:"Crown of Midnight", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1673566594i/76705490.jpg", author:"Sarah J. Maas", genre:["Fantasy","Young Adult"], pages:440, dateFinished:"2026-09-09", rating:5, pubYear:2013, pubDate:"August 2013", note:"Reread — I feel like this book's ending is the beginning of where it really, really kicks off. 5 stars always. There's talk of sex and Celaena loses her virginity, but it isn't graphic."},
  {title:"Dear Monica Lewinsky: A Novel", cover:"https://covers.openlibrary.org/b/isbn/9780385551502-L.jpg", author:"Julia Langbein", genre:"Literary/Contemporary Fiction", pages:303, dateFinished:"2026-09-14", rating:2, pubYear:2026, note:"Didn't really like it and it kinda ended weird."},
  {title:"Heir of Fire", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1673566654i/76706470.jpg", author:"Sarah J. Maas", genre:["Fantasy","Young Adult"], pages:565, dateFinished:"2026-09-19", rating:5, pubYear:2014, pubDate:"September 2014", note:"Reread — my favorite in the series. Celaena's arc is brutal in the best way, and her bond with Rowan hit even harder knowing where it goes. But Manon and Abraxos stole the show for me — I think I love that storyline more than the main one, and watching Manon and the Thirteen wrecked me both times. This is where the series really becomes epic."},
  {title:"The Butcher's Masquerade", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1734098643i/220772913.jpg", author:"Matt Dinniman", genre:"Science Fiction", pages:768, dateFinished:"2026-09-21", rating:4, pubYear:2022, pubDate:"February 2022", note:"Samantha cracks me up 🤣"},
  {title:"The Eye of the Bedlam Bride", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1734098749i/220772912.jpg", author:"Matt Dinniman", genre:"Science Fiction", pages:720, dateFinished:"2026-09-27", rating:4, pubYear:2023, pubDate:"August 2023"},
  {title:"This Inevitable Ruin", cover:"https://covers.openlibrary.org/b/isbn/9798217190041-L.jpg", author:"Matt Dinniman", genre:"Science Fiction", pages:880, dateFinished:"2026-10-11", rating:4, pubYear:2025, pubDate:"September 2025"},
  {title:"Lore Olympus: Volume One", cover:"https://covers.openlibrary.org/b/isbn/9780593160299-L.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:384, dateFinished:"2026-09-27", rating:5, pubYear:2021, pubDate:"November 2021", note:"I love mythology, and this artwork is so fun. Doesn't take long to read and feels like a new spin on an old story. Note: def for adults."},
  {title:"Lore Olympus: Volume Two", cover:"https://covers.openlibrary.org/b/isbn/9780593160305-L.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:368, dateFinished:"2026-10-24", rating:5, pubYear:2022, pubDate:"July 2022"},
  {title:"Lore Olympus: Volume Three", cover:"https://covers.openlibrary.org/b/isbn/9780593160312-L.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:384, dateFinished:"2026-11-14", rating:5, pubYear:2022, pubDate:"October 2022", note:"I love Hecate. She's one of my favorites."},
  {title:"Lore Olympus: Volume Four", cover:"https://covers.openlibrary.org/b/isbn/9780593599044-L.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:416, dateFinished:"2026-11-26", rating:5, pubYear:2023, pubDate:"June 2023"},
  {title:"Lore Olympus: Volume Five", cover:"https://covers.openlibrary.org/b/isbn/9780593599068-L.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:400, dateFinished:"2026-11-26", rating:5, pubYear:2023, pubDate:"October 2023"},
  {title:"Lore Olympus: Volume Six", cover:"https://covers.openlibrary.org/b/isbn/9780593599082-L.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:432, dateFinished:"2026-11-27", rating:5, pubYear:2024, pubDate:"May 2024"},
  {title:"Lore Olympus: Volume Seven", cover:"https://covers.openlibrary.org/b/isbn/9780593871966-L.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:416, dateFinished:"2026-11-28", rating:5, pubYear:2024, pubDate:"October 2024"},
  {title:"Lore Olympus: Volume Eight", cover:"covers/lore-olympus-8.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:416, dateFinished:"2026-11-28", rating:5, pubYear:2025, pubDate:"May 2025"},
  {title:"Lore Olympus: Volume Nine", cover:"https://covers.openlibrary.org/b/isbn/9780593872000-L.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:432, dateFinished:"2026-11-30", rating:5, pubYear:2025, pubDate:"October 2025"},
  {title:"Lore Olympus: Volume Ten", cover:"covers/lore-olympus-10.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:448, dateFinished:"2026-12-12", rating:5, pubYear:2026, pubDate:"June 2026"},
  {title:"Lore Olympus: Volume Eleven", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1770439004i/246242863.jpg", author:"Rachel Smythe", genre:["Graphic Novel","Mythology"], pages:448, dateFinished:"2026-12-13", rating:5, pubYear:2026, pubDate:"October 2026"},
  {title:"Butcher & Blackbird", cover:"https://covers.openlibrary.org/b/isbn/9780349441566-L.jpg", author:"Brynne Weaver", genre:"Romance", pages:368, dateFinished:"2026-09-28", rating:4, pubYear:2024, pubDate:"January 2024", spicy:true, note:"Fun twist on a romance! Two serial killers falling for each other shouldn't work as well as it does. Sometimes it felt weird how normalized the murders were, but it gave me Dexter vibes, so I rolled with it and enjoyed the journey. Rose is my favorite and I need more of her, so I'm excited that book 3 looks like it's hers."},
  {title:"Actually, Nevermind", cover:"actually-nevermind/actually-nevermind-cover.jpg", author:"Taylor Tomlinson", genre:"Memoir/Biography", pages:304, dateFinished:"2026-09-29", rating:5, pubYear:2026, pubDate:"September 2026", note:"I devoured this book. Taylor Tomlinson is so funny and relatable, I was laughing out loud for most of it.\n\nAnd then by the end I was full-on sobbing.\n\nIt is very millennial female lol. One of my favorite lines \"I know the D.A.R.E program did a number on all of us, but that was for kids and you\u2019re a grown-up now.\"\n\nI absolutely loved it."},
  {title:"Threshing Day", cover:"threshing-day/threshing-day-cover.jpg", author:"Rebecca Yarros", genre:"Romantasy", pages:224, dateFinished:"2026-10-03", rating:6, pubYear:2026, pubDate:"September 2026", note:"I can't tell if I'm obsessed with dragons or just Rebecca's dragons, but I loved every chapter of this book.\n\nIt's got easter eggs and little hints about what's ahead, and I devoured every one. Most of the chapters had me in tears as well, getting to see characters’ inner dialogue that we usually don’t get to see was emotional! Especially knowing how some things turn out.\n\nIt may not be essential to the series, and you could probably skip it, but why would you want to?"},
  {title:"Cryptid Club", cover:"https://covers.openlibrary.org/b/isbn/9781524875541-L.jpg", author:"Sarah Andersen", genre:["Graphic Novel"], pages:112, dateFinished:"2026-10-13", rating:5, pubYear:2022, pubDate:"October 2022", note:"This was a fun book!"},
  {title:"Misquoting Jesus: The Story Behind Who Changed the Bible and Why", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1407109431i/51364.jpg", author:"Bart D. Ehrman", genre:"Nonfiction", subgenre:"Spirituality", pages:242, dateFinished:"2026-10-15", rating:5, pubYear:2005, pubDate:"November 2005", note:"With so many loud conversations about the Bible and Christianity right now, I wanted to understand the history behind them, so I picked this up.\n\nIt blew my mind. The Bible is often thought of as unchanged and perfect, and Ehrman shows how human its story is. It was written by people, copied and changed by people, and interpreted by people over centuries.\n\nWhat stuck with me most wasn't in the book itself, it was my own realization afterward: how rarely this history comes up, even among people who teach the Bible. Once you learn it, it changes how you read the text."},
  {title:"Feathers So Vicious", cover:"https://covers.openlibrary.org/b/isbn/9781955871082-L.jpg", author:"Liv Zander", genre:"Romantasy", pages:412, dateFinished:"2026-10-23", rating:2.5, pubYear:2023, spicy:true, note:"It was okay, I didn't love it. I knew going in that it's a dark romance so some of it was going to make me uncomfy, but I think it got pushed too far. Rape scenes, and then the guys who did it become the main love interest anyway, which threw me. I couldn't get into it. I kept thinking this is a traumatic relationship, you don't actually love him, this is Stockholm syndrome, so it was hard to connect with the characters. Extra spicy. Trigger warnings: rape, non-con, public sexual scenes (he takes her virginity with his hand in front of people). It ends on a cliffhanger, so I do want to read book 2 even though I'd talked myself out of it right before the end."},
  {title:"Save the Cat! Writes a Novel", cover:"https://covers.openlibrary.org/b/isbn/9780399579745-L.jpg", author:"Jessica Brody", genre:"Nonfiction", subgenre:"Writing", pages:320, dateFinished:"2026-10-25", rating:5, pubYear:2018, pubDate:"October 2018", note:"This helped me plot my book!"},
  {title:"Poems & Prayers", cover:"https://covers.openlibrary.org/b/isbn/9781984862105-L.jpg", author:"Matthew McConaughey", genre:"Nonfiction", subgenre:"Poetry", pages:208, dateFinished:"2026-10-25", rating:3, pubYear:2025, pubDate:"September 2025"},
  {title:"A Court of Splintered Harmony", cover:"https://covers.openlibrary.org/b/isbn/9781639739134-L.jpg", author:"Sarah J. Maas", genre:"Romantasy", pages:352, dateFinished:"2026-11-02", rating:6, spicy:true, pubYear:2026, pubDate:"October 2026", note:"6 stars!!! Oh my gosh, I am SO happy to be back in this world. I didn't realize how much I'd missed it until I was in it again. I actually teared up a little, and nothing was even happening yet! I was just so excited to see these characters again, and there was something genuinely magical about that feeling.\n\nWas Azriel a sad boy? Yes. Was it a little emo? Absolutely. Is everybody going through it? 100%.\n\nAnd am I so excited for the next three books? YES. Absolutely, yes.\n\nWelcome home."},
  {title:"Son of a Witch", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1370992595i/13521.jpg", author:"Gregory Maguire", genre:"Fantasy", pages:330, dateFinished:"2026-11-06", rating:3.75, pubYear:2005, note:"The first half is a little slow, partly because it keeps jumping between Liir in the present and his backstory.\n\nOnce it did, though, I was hooked. By the second half I really liked it. Watching him try to figure out who he is, and whether he’s really Elphaba’s son, was my favorite part.\n\nIt’s also just fun to be in Oz. I liked seeing familiar characters and places show up and connecting the dots back to Wicked and the original Wizard of Oz. It’s a different take than the musical and movies, but it still makes the whole world feel bigger.\n\nThe writing reminded me a lot of The Magicians. It’s dark and more grown-up, and it doesn’t spell everything out, but I liked that about it."},
  {title:"If You Tell: A True Story of Murder, Family Secrets, and the Unbreakable Bond of Sisterhood", cover:"https://covers.openlibrary.org/b/isbn/9781542005234-L.jpg", author:"Gregg Olsen", genre:"Nonfiction", subgenre:"True Crime", pages:429, dateFinished:"2026-11-10", rating:5, pubYear:2019, pubDate:"December 2019", note:"I could not put this down.\n\nI had no idea about this case, and I grew up in this area! Reading it was honestly kind of surreal. The book would mention \"the Aberdeen Home Depot\" or \"the JCPenney\" like they were just random places, and I'm sitting there like... there was only one! I know exactly where that is. Being able to picture everything so vividly because I was actually there made it hit so much harder. And I can totally see how something like this could happen in a place like Raymond.\n\nShe was arrested in 2003, and it's crazy to me that I didn't hear more about it at the time.\n\nAnd I can't believe she's already out! She was sentenced to 22 years and released in 2022. That's wild.\n\nOverall, a really good read if you like a crazy true crime story. It's definitely hard to stomach at times, though, knowing it's all true. Unlike a thriller, you can't just tell yourself none of it really happened."},
  {title:"A Pair of Aces", cover:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1761147126l/242002398._SX318_.jpg", author:"Marie Benedict & Victoria Christopher Murray", genre:"Historical Fiction", pages:375, dateFinished:"2026-11-17", rating:3, pubYear:2026, pubDate:"June 2026", note:"It read like a really well-written textbook. The themes and the interesting questions about society were all there, and the premise is great: a white immigrant madam and a Black woman lawyer teaming up to take down the mob. It just moved sloooowly for me."},
  {title:"Everything Is F*cked: A Book About Hope", cover:"https://covers.openlibrary.org/b/isbn/9780062888433-L.jpg", author:"Mark Manson", genre:"Nonfiction", subgenre:"Self-Development", pages:288, dateFinished:"2026-11-17", rating:3.5, pubYear:2019, pubDate:"May 2019", note:"It was pretty good! I enjoyed a lot of the concepts, especially the science stuff, like the Pale Blue Dot, and he had some interesting takes on AI.\n\nMy favorite idea was that your Thinking Brain and your Feeling Brain need to work together, and that one isn't better than the other.\n\nOverall, though, it was just fine."},
  {title:"The Gift", christmas:true, cover:"covers/the-gift.jpg", author:"Freida McFadden", genre:["Thriller & Mystery","Short Stories"], pages:80, dateFinished:"2026-11-19", rating:3.5, pubYear:2022, pubDate:"December 2022", note:"Short story, super quick read. Listened on audio through Kindle+ and you could totally do it in one day. I thought it was good! Not the best book I've ever read, but it was entertaining and it actually surprised me. I did not see where it was going. I totally assumed this was going Gift of the Magi on me, like he sold his pocket watch to buy her a comb. But nope! His big gift was some stupid brownies he burned, he gets really mean about her hair, she figures out the packed bag was because he was leaving her, and she murders him. Which, interesting twist. And THEN they twist it again: the creepy old lady isn't a witch, her daughter is the one he's been cheating with and she's pregnant. The whole plan was to cut off her hair and give it to the daughter. Like what a weird thing to do?? And then it's basically oops, didn't realize she was gonna kill him."},
  {title:"A Lion Among Men", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1370992593i/3124249.jpg", author:"Gregory Maguire", genre:"Fantasy", pages:309, dateFinished:"2026-11-22", rating:4, pubYear:2008, pubDate:"October 2008"},
  {title:"Peculiar Stars", cover:"peculiar-stars/peculiar-stars-cover.jpg", author:"Rebecca Yarros", genre:"Romance", pages:653, dateFinished:"2026-11-30", rating:5, pubYear:2026, pubDate:"November 2026", spicy:true, note:"Rebecca Yarros has done it again! 💗"},
  {title:"The Atlas Six", cover:"https://covers.openlibrary.org/b/isbn/9781250854513-L.jpg", author:"Olivie Blake", genre:"Fantasy", pages:374, dateFinished:"2026-12-03", rating:4.75, pubYear:2020, pubDate:"January 2020", note:"I really liked this one! It's dark and very psychological, but in a magical way. It kept me intrigued the whole time, and once I got going I devoured it.\n\nThe dark academia vibes were everything.\n\nThe ending was a little surprising, and I'm still not sure how I feel about it. But I'm definitely interested to read the rest of the series.", recap:"Six exceptionally talented magical graduates are recruited by Atlas Blakely, the Caretaker of the Alexandrian Society, a secretive organization housing powerful archives of magical knowledge. The candidates—physicists Libby Rhodes and Nico de Varona, naturalist Reina Mori, illusion-seer Tristan Caine, telepath Parisa Kamali, and empath Callum Nova—are told that only five will be initiated after a year of study and competition. They relocate to a manor house near London where they research advanced magical concepts, including manipulating physics, time, and reality itself. The group faces an orchestrated attack by various factions seeking to infiltrate the Society, forcing them to work together despite their rivalries and conflicting personalities. As they delve deeper into their studies, a rival organization called the Forum attempts to recruit several initiates by exploiting their personal vulnerabilities. Complex alliances form: Nico and Libby become reluctant partners, Tristan develops a complicated relationship with the manipulative Callum, and Parisa pursues a connection with Dalton Ellery, a Society researcher harboring mysterious secrets about his own fractured identity.\n\nThe initiation takes a dark turn when Atlas reveals that one candidate must die as a magical sacrifice to stabilize the Society's archives. The group fractures over this revelation, with Libby being the last to learn the truth. As tensions escalate and the initiates plan to sacrifice Callum, with Tristan designated as the executioner, Callum reveals he possesses knowledge from the Society's predictive archives and manipulates Tristan into sparing him. Before the sacrifice can be completed, Libby mysteriously disappears from her locked room, leaving behind what appears to be her corpse—which Tristan identifies as an illusion, though Dalton later reveals it as an animation he somehow created without conscious memory of doing so. The shocking truth emerges that Ezra Fowler, Libby's ex-boyfriend, is actually a time traveler who has been manipulating events for decades alongside Atlas, but ultimately chose to kidnap Libby to prevent Atlas's reality-altering plans that could reshape existence itself. Despite Libby's absence, the remaining five initiates take their vows and join the Society, united in their determination to find her—even as the true scope of the conspiracy surrounding them, and the dangerous powers they now possess, remains tantalizingly unclear."},
  {title:"The Atlas Paradox", cover:"https://covers.openlibrary.org/b/isbn/9781250855107-L.jpg", author:"Olivie Blake", genre:"Fantasy", pages:432, dateFinished:"2026-12-06", rating:5.5, pubYear:2022, pubDate:"October 2022", spicy:true, note:"This book gave me such \"The Magicians\" TV show vibes. It has the same feel: brilliant, messy, morally gray people with way too much power, all stuck orbiting each other in a world of academic magic and secret societies.\n\nI liked book 1, I looooved book 2. The characters came alive for me in this one.\n\nNobody is fully a hero or a villain. I think Callum may be my favorite, Nico is a close second.\n\nHonestly, I want the Magicians cast to play the Atlas Six. Make it happen, someone.\n\nI'll be starting book 3 today.", recap:"Set in a world where magic and science intertwine, this story follows a group of talented young medeians (magic users) selected to join the prestigious Alexandrian Society. The main characters include Libby Rhodes, Nico de Varona, Tristan Caine, Reina Mori, Parisa Kamali, and Callum Nova. Each possesses unique magical abilities and complex personalities. The narrative spans multiple locations and time periods, with a focus on the Society's manor house and library. Other key figures include Atlas Blakely, the enigmatic leader of the Society, and Gideon Drake, a powerful dream walker with close ties to Nico. The story explores themes of power, morality, and the consequences of wielding extraordinary abilities in a world fraught with hidden agendas and dangerous adversaries.\n\nThe plot centers around the initiates' experiences within the Alexandrian Society and the challenges they face both individually and as a group. Their time at the Society is marked by intense study, personal growth, and increasing awareness of the organization's secretive nature. The disappearance of Libby Rhodes becomes a central mystery, with her ex-boyfriend Ezra revealed as her kidnapper, trapping her in the past. This event sets off a chain of investigations and conflicts among the remaining members.\n\nAs the initiates delve deeper into their studies and the Society's archives, they uncover unsettling truths about the nature of their powers and the potential consequences of their actions. Tristan grapples with his ability to manipulate quantum realities, while Reina explores the possibility of godhood. Parisa's telepathic abilities lead her to uncover secrets within the minds of her peers and mentors. Callum's empathic powers become both a blessing and a curse as he navigates complex relationships within the group.\n\nThe story expands beyond the confines of the Society as external threats emerge. The Forum, a rival organization, seeks to undermine the Society's power. Ezra, driven by a misguided desire to save the world, plots against the Society and its members. The initiates find themselves caught in a web of conflicting loyalties, forced to confront their own ambitions and the potential consequences of their growing powers. Meanwhile, Libby struggles to find a way back to her own time, her actions in the past threatening to alter the course of history.\n\nThe climax unfolds as the initiates' paths converge and diverge in unexpected ways. Libby's return from the past, facilitated by a catastrophic explosion, sets off a chain of events that forces each character to confront their choices and allegiances. Gideon and Nico's relationship takes a romantic turn amidst the chaos of an attack in Paris. The Society itself is revealed to be more complex and morally ambiguous than initially believed, with Atlas Blakely's true motives coming into question. The story culminates in a series of confrontations and revelations that challenge the characters' understanding of their world and their place within it. As alliances shift and secrets come to light, the fate of the Alexandrian Society and its members hangs in the balance, leaving readers with tantalizing questions about the future of these powerful young medeians and the world they inhabit."},
  {title:"The Atlas Complex", cover:"https://covers.openlibrary.org/b/isbn/9781250855138-L.jpg", author:"Olivie Blake", genre:"Fantasy", pages:496, dateFinished:"2026-12-10", rating:6, pubYear:2024, pubDate:"January 2024", spicy:true, note:"It was amazing. Fair warning, the writing gets weird in places. At first I was like, what is happening? By the end I was like, this is genius.\n\nIt gave me major The Magicians vibes. It has the same dark, messy, brilliant people doing terrible things.\n\nI won't stop thinking about this series anytime soon.", recap:"The story revolves around a group of powerful magicians associated with the Alexandrian Society, an organization that controls access to secret knowledge and magical abilities. Key characters include Libby Rhodes, Nico de Varona, Tristan Caine, Parisa Kamali, Callum Nova, Reina, and Gideon Drake. These individuals possess unique magical talents, ranging from telepathy to nature manipulation. The setting spans various locations, including the Society's manor house, cities like Paris and London, and mystical realms. The narrative explores themes of power, morality, and the consequences of pursuing knowledge at any cost. The characters grapple with their abilities, personal relationships, and the ethical implications of their actions within a world where magic and corporate interests intersect.\n\nThe main plot centers around an experiment proposed by Atlas Blakely, the Caretaker of the Alexandrian Society, which could potentially open doors to other worlds or realities. This experiment becomes a source of conflict and tension among the characters. Libby Rhodes, initially opposed to the experiment, kills Atlas Blakely, believing it will prevent catastrophe. However, this action does not neutralize the dangers as she had hoped.\n\nAs the story progresses, the characters find themselves entangled in various power struggles and personal conflicts. Nico de Varona pursues the experiment with enthusiasm, while others like Parisa Kamali and Callum Nova have their own agendas. The group faces threats from external forces, including corporate entities and rival magical factions. Tristan Caine confronts his abusive father, Adrian Caine, and grapples with his relationship with Callum Nova.\n\nMeanwhile, Reina struggles with her desire to effect meaningful change in the world using her nature-based powers. Gideon Drake deals with debts inherited from his mother and his connection to a mysterious entity called the Accountant. The characters' paths intertwine as they navigate complex relationships, betrayals, and moral dilemmas. The experiment's potential consequences loom over their actions, raising questions about the nature of reality, free will, and the responsibilities that come with great power.\n\nThe climax of the story unfolds as the characters attempt to carry out the multiverse experiment. During a critical moment, Libby decides to halt and reverse the process, recognizing the immense risks involved. This decision leads to Nico de Varona's death, causing devastation among the group. In the aftermath, Tristan leaves the Society, while Callum rushes to save him from Adrian Caine's people. Callum is killed in the process, leaving Tristan to confront his father alone. Reina, overwhelmed by despair, unleashes her powers and creates a forest, finding solace and a new purpose with Parisa's support. Gideon retreats into a dream-like state, where he encounters a version of Nico. The story concludes with Edwin Nothazai becoming the new Caretaker of the Alexandrian Society, only to realize he has entered a \"prison\" of his own making. Atlas Blakely's final reflections serve as a warning about the costs of pursuing knowledge and power, urging readers to strive for a better world while acknowledging the insatiable nature of power."},
  {title:"Mary & Brite", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1758211739i/239739893.jpg", author:"Cass Geller", genre:"Romance", christmas:true, pages:200, dateFinished:"2026-12-11", rating:3.75, pubYear:2025, spicy:true, note:"I loved Maurice!", recap:"In contemporary London, Mary Ellen Remington works as a Ghost of Christmas Past for Spirits Inc. (SINC), a secret magical organization disguised as an advertising agency that employs supernatural beings to redeem troubled individuals by showing them memories of their past. The organization operates invisibly to non-magical people called Normans or Norms, with its work inspired by the real events behind Dickens' A Christmas Carol. Mary has been devastated by the death of her best friend and housemate Marlene ten months prior, initially ruled a suicide when she fell in front of a London Underground train. Mary shares her Victorian house with Maurice, a sentient talking doorknocker who resembles a gargoyle and was rescued from an antique shop by Marlene. When a bomb explodes outside The Three Spirits pub, Mary becomes the target of an investigation by The Watch, the magical law enforcement agency. Commander Andrews assigns Miles Brite, a former elite Watchman now working as an independent contractor, as Mary's bodyguard. Miles and Mary had shared an intense one-night encounter the previous Christmas, creating an immediate magnetic connection. As Miles investigates Mary's past cases, he discovers evidence that Marlene was murdered rather than having committed suicide, with CCTV footage from the train platform tampered with. They find hidden files on Marlene's phone revealing threatening messages that coerced Marlene to meet her killer at Pimlico station by threatening Mary's safety. The messages prove someone murdered Marlene to protect her best friend.\n\nMary's attacker breaks into her home, assaulting her before Miles intervenes. Through her memory-extraction magic activated by physical touch during the attack, Mary discovers that Carter Farrington—one of her failed redemption targets—killed Marlene and has returned under the false identity Patrick Garfield, planning to kill Mary on Christmas Eve. As Mary and Miles grow closer emotionally and physically, they develop a plan with SINC to catch Carter during Mary's scheduled Christmas Eve operation. Mary's grief transforms from overwhelming devastation into a manageable companion as her colleagues rally to support her mission, with Johnny giving her Marlene's talisman for strength. During the confrontation, Carter reveals he blackmailed Marlene for months, forcing her to provide confidential information about SINC and The Watch by threatening Mary's immediate death, ultimately planning to destroy the entire magical organization. Mary breaks free from her restraints, knocks Carter unconscious, and uses her memory magic to force traumatic memories into his mind until The Watch arrives to apprehend him. With Carter imprisoned and Mary finally safe, she and Miles confess their love for each other and commit to building a future together, celebrating their first Christmas as an official couple with Maurice at The Three Spirits pub, marking Mary's emergence from grief and isolation into a new life filled with love and hope."},
  {title:"Dungeon Crawler Carl, Vol. 2 (Graphic Novel)", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1791316600i/251493538.jpg", author:"Matt Dinniman", genre:["Graphic Novel"], pages:336, dateFinished:"2026-12-13", rating:5, pubYear:2026, pubDate:"October 2026"},
  {title:"Noel & Joy", cover:"https://ec2.images-amazon.com/images/P/B0HM47NFYT.01._SCLZZZZZZZ_.jpg", author:"Cass Geller", genre:"Romance", christmas:true, pages:179, dateFinished:"2026-12-15", rating:3, pubYear:2026, pubDate:"November 2026", spicy:true},
  {title:"The Lion & the Deathless Dark", cover:"https://bookandmortar.com/cdn/shop/files/81WjfUa5WXL.jpg?v=1761210854&width=900", author:"Carissa Broadbent", genre:"Romantasy", pages:576, dateFinished:"2026-12-20", rating:5.5, pubYear:2026, pubDate:"August 2026", spicy:true, note:"The ending tho!!", recap:"Ten years after the sun fell, the world is stuck in endless night, and vampires and their mindless soulless roam free hunting humans. Kyrene is famous as the Vindica Ultis, Shiket's chosen warrior, carrying the goddess's sword Zefiah. Her secret: she isn't the real chosen one. At seventeen, bleeding from a miscarriage, she killed the true Vindica Ultis when he wouldn't help her and took the sword. Shiket cursed her for it. Now she works as a bounty hunter with Valentina (a teen machinist who needs costly hixis medicine), Mirie (a priestess of Shiket) and Marko (a drunk fighter).\n\nSeptimus, a House of Blood prince, shows up and reveals he's Bloodborn, cursed by Nyaxia. He warns her the Shadowborn are hunting her and hires her to kill the gods of the White Pantheon. He spent ten years setting this up, even engineering the fall of the sun, and has prophecies saying she'll bring the gods down and kill Nyaxia to free his people. She says yes for the money and for revenge on Nyaxia. While she stalls on Shiket's missions, the Shadowborn find her friends in Hegaella and slaughter Valentina, Mirie and Marko. In her grief she attacks Shiket with Zefiah.\n\nShe wakes up having actually killed Shiket, and Zefiah is shaken and unstable from killing her old wielder. Septimus's full plan: five broken swords from Shiket's back can kill gods, building up to Nyaxia. They kill Ix, Kajmar and Srana, but when they face Nyaxia the blades shatter. Nyaxia tells Septimus the truth that Kyrene murdered the real hero, which wrecks him since his whole plan rested on her destiny. Nyaxia nearly kills them both, and another god steps in to save Kyrene.\n\nKyrene calls on Acaeja, goddess of fate and sorcery, who tells her the truth about the Bloodborn curse and points her to an ancient temple with chains built to hold Nyaxia. They need Nyaxia's blood and need to lure her inside, and Septimus, as a descendant of the traitor King Thastias, can trigger the chains. They patch things up enough to storm the temple, fighting soulless, corrupted Bloodborn and what's left of Thastias. Septimus loses himself to the curse, but Kyrene draws Nyaxia's blood, and in a lucid moment Septimus uses the god pieces he's put in his body over the years to lock Nyaxia down and drain her power.\n\nThen Acaeja turns on them. She planned it all, even helping make the chains two thousand years ago, so she could take out Nyaxia and rule the vampire houses. She strips Nyaxia and sends her to the deadlands forever, refuses to lift the Bloodborn curse, and starts unmaking the world to rebuild it under her control. Kyrene and Septimus are both dying. Instead of letting him give her a merciful death, Kyrene orders him to Turn her.\n\nThree months later Kyrene wakes as a vampire who can't touch Zefiah. Septimus has fully become a mindless beast. Atrius shows her the ruined world, with Acaeja taking everything and hanging people in threads of light. Septimus, caught by winged vampires, remembers one name in a flash of clarity: Kyrene. It ends with Kyrene vowing to save him and stop Acaeja, using her rage as the only weapon left."},
  {title:"Spectacular", christmas:true, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1729086367i/203578793.jpg", author:"Stephanie Garber", genre:["Romantasy","Young Adult"], pages:207, dateFinished:"2026-12-22", rating:3, pubYear:2024, pubDate:"October 2024", recap:"It's the Great Holiday season in Valenda, and Tella is anxious about where things stand with Legend, the master of Caraval who gave up being immortal for her. She wants to find him the perfect gift to prove they're worth it, and her sister Scarlett, now empress, points her to Mr. Garland's Toy Chest on Garland Street. Legend turns up there, then leaves town for work without kissing her or giving her anything, which feeds her fear that he's pulling away. A clockwork boy sells her magic candy that's supposed to lead her to her true love, but it drugs her instead.\n\nShe wakes up robbed in Valenda's rough Spice Quarter and stumbles on fake Caraval auditions run by an imposter. She decides exposing the fraud will be her gift to Legend, sneaks in, and gets kidnapped and blindfolded. Her captor says he's Legend, plays games with her and kisses her, and she's caught between fear and attraction. When she pulls off the blindfold in the dark, his voice changes in a creepy way and he leaves her alone and panicking. Meanwhile Scarlett throws her big Holiday ball with Julian's help, worried about where Tella is.\n\nThe next morning Tella wakes in a fancy room full of gifts, including a daring gold and red dress. She puts it on and walks into a glass dome full of glittering snow, where the real Legend is waiting. The whole kidnapping was a romantic game he set up with Scarlett and Julian to give her the adventure and attention she wanted. He tells her he loves her, she sees her worries were for nothing, and she admits she really did think an imposter had grabbed her for a while."},
  {title:"On the Cursed Day of Christmas", christmas:true, cover:"https://d28hgpri8am2if.cloudfront.net/book_images/onix/cvr9781918335057/zodiac-academy-10-on-the-cursed-day-of-christmas-9781918335057_hr.jpg", author:"Caroline Peckham & Susanne Valenti", genre:"Romantasy", pages:388, dateFinished:"2026-12-25", rating:4.5, pubYear:2026, pubDate:"October 2026", spicy:true, note:"It was fun to be back in Solaria for the holidays 💗🎄"},
  {title:"'Twas the Night", christmas:true, cover:"https://images.booksense.com/images/458/459/9780063459458.jpg", author:"Kevin Johnson", genre:"Horror", pages:288, dateFinished:"2026-12-25", rating:5, pubYear:2026, pubDate:"October 2026", note:"This was a fun dark twist on Christmas."},
  {title:"Never Keep", cover:"covers/never-keep.jpg", author:"Caroline Peckham & Susanne Valenti", genre:"Romantasy", pages:736, dateFinished:"2026-12-28", rating:6, pubYear:2024, spicy:true, note:"6 stars honestly. I absolutely loved this book. Spicy warning, and spoilers ahead!\n\nThis is so different from Zodiac Academy. ZA you can't take too seriously, even though the plot is amazing. Never Keep feels more serious, and that's exactly what I wanted. I didn't want to read just another version of Zodiac Academy, and this isn't that at all.\n\nOmg, Cayde killing her friends?! I did not see that coming. I don't know who's a good guy and who's a bad guy anymore. Then Kaiser forcing her into that stupid Fearsire bond, and she's the Void?!\n\nSo far Sins of the Zodiac is my favorite series of the bunch.", recap:"In a world divided by an Endless War between four elemental nations, Cascada (water), Stormfell (air), Pyros (fire), and Avanis (earth), young Fae warriors train at Never Keep, a neutral fortress where they Awaken their elemental magic at age twenty-one. Everest Arcadia, a Raincarver outcast from Cascada, arrives at Never Keep driven by vengeance against Kaiser Brimtheon, the Flamebringer Fury who murdered her mother with Basilisk venom. Despite being able to cast magic with only one hand due to her scarred left hand, Everest is determined to become a warrior and find her childhood friend Harlon, who was taken by the Reapers (the religious leaders overseeing the Keep) after Awakening with two elements. Meanwhile, Vesper, known as the feared Sky Witch, serves Prince Dragor of Stormfell as his assassin and spy. Though from enemy nations, Everest and Vesper form an uneasy alliance after both witness the Reapers conducting disturbing rituals beneath Never Keep, including sacrificing acolytes to a dark entity called \"the Void.\" Together, they discover secret portal archways that can transport between kingdoms and a captive Dragon imprisoned by the Reapers, revelations that could change the course of the war.\n\nWhen Vampires attack Never Keep, Everest seizes the opportunity to lead Vesper and her companions, Dalia, Moraine, and Cayde, through the secret passages to find Harlon. In the hidden caverns, they battle Vampires while Everest discovers Harlon chained with other acolytes, prepared as sacrifices to the Void. During a confrontation with Kaiser in the ritual chamber, Everest unleashes a mysterious dark power that can neutralize magic, leading Kaiser to reveal that she herself is \"the Void\" from the Elysium Prophecy. Using forbidden Nightfire magic, Kaiser binds Everest as his \"Fearsire,\" creating an unbreakable soul-tie that prevents her from killing him and compels her to serve him, declaring she must be delivered to The Matriarch in Pyros. Simultaneously, Vesper faces devastating betrayal when Cayde reveals himself as a Stonebreaker spy and murders both Dalia and Moraine. Weakened and grief-stricken, Vesper activates a portal archway and leaps through, emerging in a cavern where she encounters Bastian Carderrin, a Dragon who has been imprisoned and tortured by the Reapers for centuries, and as hellfire erupts toward her, both protagonists face their darkest moments yet, bound by betrayal and prophecy to destinies they never imagined."},
];

/* Everything finished before 2026 that still shows up as "read" on a
   tracker page. Same idea as `books` above but without stats-page fields
   (pages/dateFinished), just enough to check a title off, show what genre
   shelf it belongs on, and show when/what cover to use.
   `genre` was backfilled from the master genre list used on the 2026 stats
   page. Double check any that look off and adjust freely. */
const pastReads = [
  {title:"The Awakening", genre:"Romantasy", readDate:"March 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1560277389i/46261182.jpg", pubYear:2019, pubDate:"July 2019"},
  {title:"Ruthless Fae", genre:"Romantasy", readDate:"March 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1565943045l/51966347.jpg", pubYear:2019, pubDate:"August 2019"},
  {title:"The Reckoning", genre:"Romantasy", readDate:"March 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1635198815i/59450488.jpg", pubYear:2019, pubDate:"October 2019"},
  {title:"Origins of an Academy Bully", genre:"Romantasy", readDate:"June 2025", rating:3, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1677104440i/49646047.jpg", pubYear:2019, pubDate:"July 2019"},
  {title:"Shadow Princess", genre:"Romantasy", readDate:"June 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1570223430l/53146871.jpg", pubYear:2020, pubDate:"January 2020"},
  {title:"Cursed Fates", genre:"Romantasy", readDate:"June 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1578710951i/50391615.jpg", pubYear:2020, pubDate:"May 2020"},
  {title:"The Big A.S.S. Party", genre:"Romantasy", readDate:"June 2025", rating:3, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1596452502i/54798561.jpg", pubYear:2020, pubDate:"August 2020"},
  {title:"Fated Throne", genre:"Romantasy", readDate:"June 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1605478159i/53535526.jpg", pubYear:2020, pubDate:"December 2020"},
  {title:"The Awakening as Told by the Boys", genre:"Romantasy", readDate:"June 2025", rating:3, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1629291604i/58800799.jpg", pubYear:2021, pubDate:"August 2021"},
  {title:"Heartless Sky", genre:"Romantasy", readDate:"June 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1628199263i/56474282.jpg", pubYear:2021, pubDate:"December 2021"},
  {title:"Sorrow and Starlight", genre:"Romantasy", readDate:"July 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1664442356i/59808792.jpg", pubYear:2022, pubDate:"December 2022"},
  {title:"Beyond the Veil", genre:"Romantasy", readDate:"July 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1686777106i/177899172.jpg", pubYear:2023, pubDate:"June 2023"},
  {title:"Live and Let Lionel", genre:"Romantasy", readDate:"July 2025", rating:3, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1707177040i/207603149.jpg", pubYear:2024, pubDate:"February 2024"},
  {title:"Restless Stars", genre:"Romantasy", readDate:"July 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1711995687i/198954263.jpg", pubYear:2024, pubDate:"April 2024"},
  {title:"Caged Wolf", genre:"Romantasy", readDate:"August 2025", rating:2, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1680885592i/126128250.jpg", pubYear:2021},
  {title:"Alpha Wolf", genre:"Romantasy", readDate:"October 2025", rating:2, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1622992365i/58272634.jpg", pubYear:2023},
  {title:"The Road of Bones", genre:"Romantasy", readDate:null, rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1704736755i/205044632.jpg", pubYear:2025},
  {title:"Kingdom of Claw", genre:"Romantasy", readDate:"April 2024", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1706976049i/207041696.jpg", pubYear:2025},
  {title:"The Housemaid", genre:"Thriller & Mystery", readDate:"April 2024", rating:3, cover:"https://covers.openlibrary.org/b/id/15105883-L.jpg", pubYear:2022, pubDate:"April 2022"},
  {title:"The Housemaid's Secret", genre:"Thriller & Mystery", readDate:"September 2024", rating:2, cover:"https://covers.openlibrary.org/b/id/13439869-L.jpg", pubYear:2023},
  {title:"The Housemaid Is Watching", genre:"Thriller & Mystery", readDate:"September 2024", rating:2, cover:"https://covers.openlibrary.org/b/id/14633291-L.jpg", pubYear:2024},
  {title:"Divine Rivals", genre:"Romantasy", readDate:"February 2025", rating:2, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1661929417i/62202008.jpg", pubYear:2023, pubDate:"December 2023"},
  {title:"The Shining", genre:"Horror", readDate:"October 2024", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1353277730i/11588.jpg", rating:2, pubYear:1977, pubDate:"January 1977"},
  {title:"Firefly Lane", genre:"Literary/Contemporary Fiction", readDate:"April 2025", rating:4, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1485338283i/3524297.jpg", pubYear:2008},
  {title:"Dark Fae", genre:"Romantasy", readDate:"May 2025", rating:4.5, cover:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1619705977i/57892054._SY180_.jpg", pubYear:2020},
  {title:"Savage Fae", genre:"Romantasy", readDate:"May 2025", rating:5, cover:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1619382623i/57849105._SY180_.jpg", pubYear:2020},
  {title:"Vicious Fae", genre:"Romantasy", readDate:"May 2025", rating:5, cover:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1619382736i/57849111._SY180_.jpg", pubYear:2020},
  {title:"Broken Fae", genre:"Romantasy", readDate:"June 2025", rating:5, cover:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1619382818i/57849125._SY180_.jpg", pubYear:2022},
  {title:"Warrior Fae", genre:"Romantasy", readDate:"June 2025", rating:5, cover:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1619382385i/57849074._SY180_.jpg", pubYear:2022},
  {title:"Scythe", genre:["Science Fiction","Young Adult"], readDate:"September 2025", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1456172676i/28954189.jpg", pubYear:2016, pubDate:"November 2016"},
  {title:"Powerless", genre:["Romantasy","Young Adult"], readDate:"June 2024", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1672676191i/75513900.jpg", pubYear:2023},
  {title:"Powerful", genre:["Romantasy","Young Adult"], readDate:"June 2024", rating:2, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1731714728i/203840597.jpg", pubYear:2024},
  {title:"Reckless", genre:["Romantasy","Young Adult"], readDate:"July 2024", rating:4, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1731714752i/183086339.jpg", pubYear:2024},
  {title:"Fearless", genre:["Romantasy","Young Adult"], readDate:"August 2025", rating:2, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1730330746i/214151222.jpg", pubYear:2025},
  {title:"Wicked: Everyone Deserves the Chance to Fly", genre:"Fantasy", readDate:"December 2024", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1733855486i/30241301.jpg", rating:3, pubYear:1995},
  {title:"Assistant to the Villain", genre:"Romantasy", readDate:"August 2024", rating:3, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1702057336i/123257687.jpg", pubYear:2023},
  {title:"First-Time Caller", genre:"Romance", readDate:"July 2025", rating:2, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1718283728i/213243908.jpg", pubYear:2025},
  {title:"Throne of Glass", genre:["Fantasy","Young Adult"], readDate:"October 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1673566495i/76703559.jpg", pubYear:2012, pubDate:"August 2012"},
  {title:"Crown of Midnight", genre:["Fantasy","Young Adult"], readDate:"October 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1673566594i/76705490.jpg", pubYear:2013, pubDate:"August 2013"},
  {title:"Heir of Fire", genre:["Fantasy","Young Adult"], readDate:"October 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1673566654i/76706470.jpg", pubYear:2014, pubDate:"September 2014"},
  {title:"Queen of Shadows", genre:["Fantasy","Young Adult"], readDate:"November 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1677267561i/123004944.jpg", pubYear:2015, pubDate:"September 2015"},
  {title:"Empire of Storms", genre:["Fantasy","Young Adult"], readDate:"December 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1676979605i/76713323.jpg", pubYear:2016, pubDate:"September 2016"},
  {title:"Tower of Dawn", genre:["Fantasy","Young Adult"], readDate:"January 2024", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1673567264i/76714487.jpg", pubYear:2017, pubDate:"September 2017"},
  {title:"Kingdom of Ash", genre:["Fantasy","Young Adult"], readDate:"January 2024", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1673567331i/76715522.jpg", pubYear:2018, pubDate:"October 2018"},
  {title:"A Court of Thorns and Roses", genre:"Romantasy", readDate:"July 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1620324329i/50659467.jpg", pubYear:2015, pubDate:"May 2015"},
  {title:"A Court of Mist and Fury", genre:"Romantasy", readDate:"July 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1620325671i/50659468.jpg", pubYear:2016, pubDate:"May 2016"},
  {title:"A Court of Wings and Ruin", genre:"Romantasy", readDate:"August 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1585623092i/50659472.jpg", pubYear:2017, pubDate:"May 2017"},
  {title:"A Court of Frost and Starlight", genre:"Romantasy", readDate:"August 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1585622963i/50659471.jpg", pubYear:2018, pubDate:"May 2018"},
  {title:"A Court of Silver Flames", genre:"Romantasy", readDate:"August 2023", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1734440950i/53138095.jpg", pubYear:2021, pubDate:"February 2021"},
  {title:"House of Earth and Blood", genre:"Romantasy", readDate:"February 2024", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1559142847i/44778083.jpg", pubYear:2020, pubDate:"March 2020"},
  {title:"House of Sky and Breath", genre:"Romantasy", readDate:"February 2024", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1633097753i/40132775.jpg", pubYear:2022, pubDate:"February 2022"},
  {title:"House of Flame and Shadow", genre:"Romantasy", readDate:"February 2024", rating:5, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1689809645i/52857700.jpg", pubYear:2024, pubDate:"January 2024"},
  {title:"Fourth Wing", genre:"Romantasy", readDate:"November 2023", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1761312598i/61431922.jpg", rating:5, pubYear:2023, pubDate:"May 2023"},
  {title:"Iron Flame", genre:"Romantasy", readDate:"December 2023", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1706724269i/90202302.jpg", rating:5, pubYear:2023, pubDate:"November 2023"},
  {title:"Onyx Storm", genre:"Romantasy", readDate:"February 2025", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1720446381i/209668781.jpg", rating:5, pubYear:2025, pubDate:"January 2025"},
  {title:"'Salem's Lot", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1554318143i/18128._SX300_.jpg", genre:"Horror", author:"Stephen King", readDate:null, rating:4, pubYear:1975, pubDate:"October 1975"},
  {title:"A Christmas Carol", christmas:true, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1416293317i/18601351.jpg", genre:"Classic Literature", author:"Charles Dickens", readDate:"December 2025", rating:4, pubYear:1843, pubDate:"December 1843"},
  {title:"A Christmas Carol Murder", christmas:true, genre:"Thriller & Mystery", author:"Heather Redmond", readDate:"December 2025", rating:3, cover:"https://is1-ssl.mzstatic.com/image/thumb/Publication125/v4/98/37/c6/9837c627-f9b6-cf77-2c8c-153a8392c146/9781496717207.jpg/600x600bb.jpg", pubYear:2020, pubDate:"September 2020"},
  {title:"A Curse for True Love", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1684610888i/64785417.jpg", genre:["Romantasy","Young Adult"], author:"Stephanie Garber", readDate:"April 2024", rating:2, pubYear:2023, pubDate:"September 2023"},
  {title:"A Game of Fate", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1595349003i/54626426.jpg", genre:"Romantasy", author:"Scarlett St. Clair", readDate:"February 2024", rating:2, pubYear:2020, pubDate:"September 2020"},
  {title:"A Murder to Remember", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1768605692i/246687262._SX300_.jpg", genre:"Thriller & Mystery", author:"Brynn Kelly", readDate:"October 2025", rating:2, pubYear:2024, pubDate:"February 2024"},
  {title:"A Swiftly Tilting Planet", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1330360630i/195816.jpg", genre:["Science Fiction","Middle Grade"], author:"Madeleine L'Engle", readDate:null, rating:5, pubYear:1978, pubDate:"July 1978"},
  {title:"A Touch of Darkness", cover:"https://covers.openlibrary.org/b/id/10363130-L.jpg", genre:"Romantasy", author:"Scarlett St. Clair", readDate:"February 2024", rating:2, pubYear:2019, pubDate:"June 2019"},
  {title:"A Touch of Ruin", cover:"https://covers.openlibrary.org/b/id/11357445-L.jpg", genre:"Romantasy", author:"Scarlett St. Clair", readDate:"June 2024", rating:2, pubYear:2020, pubDate:"April 2020"},
  {title:"A Welcome Reunion", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1688600827i/174670409.jpg", genre:"Thriller & Mystery", author:"Lucinda Berry", readDate:"July 2024", rating:3, pubYear:2023, pubDate:"August 2023"},
  {title:"A Wind in the Door", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1328311486i/10351434.jpg", genre:["Science Fiction","Middle Grade"], author:"Madeleine L'Engle", readDate:null, rating:5, pubYear:1973},
  {title:"A Wrinkle in Time", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1329061522i/18131.jpg", genre:["Science Fiction","Middle Grade"], author:"Madeleine L'Engle", readDate:null, rating:5, pubYear:1962},
  {title:"Alice's Adventures in Wonderland & Through the Looking Glass: Lavishly Illustrated with Interactive Elements", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1554894039i/43208990.jpg", genre:"Classic Literature", author:"Lewis Carroll", readDate:"August 2025", rating:5, pubYear:2019, pubDate:"October 2019"},
  {title:"Allegiant", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1618526304i/17383918.jpg", genre:["Science Fiction","Young Adult"], author:"Veronica Roth", readDate:null, rating:5, pubYear:2013, pubDate:"October 2013"},
  {title:"An Acceptable Time", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1330360660i/177363.jpg", genre:["Science Fiction","Middle Grade"], author:"Madeleine L'Engle", readDate:null, rating:5, pubYear:1989},
  {title:"Anne of Green Gables", cover:"https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T3/images/I/81Z5oWTNdIL._SY522_.jpg", genre:["Classic Literature","Middle Grade"], author:"L.M. Montgomery", readDate:null, pubYear:1908, pubDate:"June 1908"},
  {title:"Artificial Truth", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1752494069i/231470374.jpg", genre:"Science Fiction", author:"Jung-Myung Lee", readDate:"November 2025", rating:2, pubYear:2025, pubDate:"December 2025"},
  {title:"Astro Poets: Your Guides to the Zodiac", cover:"https://covers.openlibrary.org/b/id/9331284-L.jpg", genre:"Nonfiction", author:"Alex Dimitrov", readDate:"April 2024", rating:2, pubYear:2019, pubDate:"October 2019"},
  {title:"Beyond the Wand: The Magic & Mayhem of Growing Up a Wizard", genre:"Memoir/Biography", author:"Tom Felton", readDate:"March 2024", cover:"https://is1-ssl.mzstatic.com/image/thumb/Publication122/v4/bc/97/12/bc9712f7-0e68-a8ce-5e8b-b8e61e96c19c/9781538741382.jpg/600x600bb.jpg", rating:2.5, pubYear:2022, pubDate:"October 2022"},
  {title:"Black Beauty", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1503771099i/36128841.jpg", genre:["Classic Literature","Middle Grade"], author:"Anna Sewell", readDate:null, rating:5, pubYear:1877, pubDate:"November 1877"},
  {title:"Blood of Elves", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1652690341i/60617130.jpg", genre:"Fantasy", author:"Andrzej Sapkowski", readDate:"January 2024", rating:2, pubYear:2008},
  {title:"Bloody Jack: Being an Account of the Curious Adventures of Mary \"Jacky\" Faber, Ship's Boy", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1392868382i/295649.jpg", genre:["Historical Fiction","Young Adult"], author:"L.A. Meyer", readDate:"August 2024", rating:3.5, pubYear:2002, pubDate:"September 2002"},
  {title:"BookMail: A Meta Horror Novel", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1746988324i/230237670._SX300_.jpg", genre:"Horror", author:"Jason R. Davis", readDate:"November 2025", rating:3, pubYear:2025, pubDate:"May 2025"},
  {title:"Breaking Dawn", cover:"https://covers.openlibrary.org/b/id/12643419-L.jpg", genre:["Fantasy","Young Adult"], author:"Stephenie Meyer", readDate:null, rating:5, pubYear:2008, pubDate:"August 2008"},
  {title:"Bridge to Terabithia", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1618159917i/2839.jpg", genre:["Literary/Contemporary Fiction","Middle Grade"], author:"Katherine Paterson", readDate:null, rating:1, pubYear:1977, pubDate:"October 1977"},
  {title:"Brimstone", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1742991443i/222139748.jpg", genre:"Romantasy", author:"Callie Hart", readDate:"December 2025", rating:5, pubYear:2025, pubDate:"November 2025", spicy:true},
  {title:"Broken Country", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1741267777i/214151202._SX300_.jpg", genre:"Literary/Contemporary Fiction", author:"Clare Leslie Hall", readDate:"November 2025", rating:2, pubYear:2025, pubDate:"March 2025"},
  {title:"Building a Second Brain: A Proven Method to Organize Your Digital Life and Unlock Your Creative Potential", cover:"https://covers.openlibrary.org/b/id/12372866-L.jpg", genre:"Nonfiction", subgenre:"Self-Development", author:"Tiago Forte", readDate:"February 2025", rating:5, pubYear:2022, pubDate:"June 2022"},
  {title:"Caraval", cover:"https://covers.openlibrary.org/b/id/7990753-L.jpg", genre:["Romantasy","Young Adult"], author:"Stephanie Garber", readDate:"March 2024", rating:2, pubYear:2017, pubDate:"January 2017"},
  {title:"Catching Fire", cover:"https://covers.openlibrary.org/b/id/12878880-L.jpg", genre:["Science Fiction","Young Adult"], author:"Suzanne Collins", readDate:"October 2023", rating:5, pubYear:2009, pubDate:"September 2009"},
  {title:"Circe", cover:"https://covers.openlibrary.org/b/id/8739376-L.jpg", genre:["Literary/Contemporary Fiction","Mythology"], author:"Madeline Miller", readDate:"November 2018", rating:5, pubYear:2018, pubDate:"April 2018"},
  {title:"City of Ashes", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1432730356i/1582996.jpg", genre:["Fantasy","Young Adult"], author:"Cassandra Clare", readDate:null, pubYear:2008, pubDate:"March 2008"},
  {title:"City of Bones", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1432730315i/256683.jpg", genre:["Fantasy","Young Adult"], author:"Cassandra Clare", readDate:null, pubYear:2007, pubDate:"March 2007"},
  {title:"City of Glass", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1369452339i/3777732.jpg", genre:["Fantasy","Young Adult"], author:"Cassandra Clare", readDate:null, pubYear:2009, pubDate:"March 2009"},
  {title:"Conflicted: How Productive Disagreements Lead to Better Outcomes", cover:"https://covers.openlibrary.org/b/id/10657607-L.jpg", genre:"Nonfiction", author:"Ian Leslie", readDate:"June 2024", rating:2, pubYear:2021, pubDate:"February 2021"},
  {title:"Curse of the Blue Tattoo: Being an Account of the Misadventures of Jacky Faber, Midshipman and Fine Lady", genre:["Historical Fiction","Young Adult"], author:"L.A. Meyer", readDate:null, cover:"https://is1-ssl.mzstatic.com/image/thumb/Publication116/v4/1d/8f/52/1d8f526d-2825-dfc7-93ae-5de20a7eb176/9780547415871.jpg/600x600bb.jpg", pubYear:2004, pubDate:"June 2004"},
  {title:"Death Row", cover:"https://covers.openlibrary.org/b/id/15103391-L.jpg", genre:["Thriller & Mystery","Short Stories"], author:"Freida McFadden", readDate:"August 2025", rating:4, pubYear:2025, pubDate:"June 2025"},
  {title:"Divergent", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1618526890i/13335037.jpg", genre:["Science Fiction","Young Adult"], author:"Veronica Roth", readDate:null, rating:5, pubYear:2011, pubDate:"April 2011"},
  {title:"Dr. Jekyll and Mr. Hyde", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1546419798i/15994498.jpg", genre:"Classic Literature", author:"Robert Louis Stevenson", readDate:null, rating:3, pubYear:1886, pubDate:"January 1886"},
  {title:"Dune", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1555447414i/44767458.jpg", genre:"Science Fiction", author:"Frank Herbert", readDate:"May 2024", rating:2, pubYear:1965, pubDate:"October 1965"},
  {title:"Eclipse", cover:"https://covers.openlibrary.org/b/id/12643410-L.jpg", genre:["Fantasy","Young Adult"], author:"Stephenie Meyer", readDate:null, rating:5, pubYear:2007, pubDate:"August 2007"},
  {title:"Ella Enchanted", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1410727190i/24337.jpg", genre:["Fantasy","Middle Grade"], author:"Gail Carson Levine", readDate:null, rating:5, pubYear:1997},
  {title:"Enchantra", cover:"https://covers.openlibrary.org/b/id/15115281-L.jpg", genre:"Romantasy", author:"Kaylie Smith", readDate:"April 2025", rating:2, pubYear:2025, pubDate:"April 2025"},
  {title:"Eragon", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1366212852i/113436.jpg", genre:["Fantasy","Young Adult"], author:"Christopher Paolini", readDate:null, rating:5, pubYear:2002},
  {title:"Erasing History: How Fascists Rewrite the Past to Control the Future", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1718819178i/207294076.jpg", genre:"Nonfiction", author:"Jason F. Stanley", readDate:"July 2025", rating:4, pubYear:2024, pubDate:"September 2024"},
  {title:"Everything Is Tuberculosis: The History and Persistence of Our Deadliest Infection", cover:"https://covers.openlibrary.org/b/id/14853332-L.jpg", genre:"Nonfiction", author:"John Green", readDate:"November 2025", rating:4, pubYear:2025, pubDate:"March 2025"},
  {title:"Extras", cover:"https://covers.openlibrary.org/b/id/1787209-L.jpg", genre:["Science Fiction","Young Adult"], author:"Scott Westerfeld", readDate:null, rating:3, pubYear:2007, pubDate:"October 2007"},
  {title:"Extreme Ownership: How U.S. Navy SEALs Lead and Win", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1524748524i/39963165.jpg", genre:"Nonfiction", subgenre:"Self-Development", author:"Jocko Willink", readDate:"December 2022", rating:4, pubYear:2015, pubDate:"October 2015"},
  {title:"Fairy Tale", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1647789287i/60177373.jpg", genre:"Fantasy", author:"Stephen King", readDate:"December 2022", rating:4, pubYear:2022, pubDate:"September 2022"},
  {title:"False Note", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1743721804i/230847688.jpg", genre:"Thriller & Mystery", author:"David Lagercrantz", readDate:"September 2025", rating:3, pubYear:2025},
  {title:"Fifty Shades Darker", cover:"https://covers.openlibrary.org/b/id/14566702-L.jpg", genre:"Romance", author:"E.L. James", readDate:null, pubYear:2011},
  {title:"Fifty Shades Freed", cover:"https://covers.openlibrary.org/b/id/14566669-L.jpg", genre:"Romance", author:"E.L. James", readDate:null, pubYear:2012},
  {title:"Fifty Shades of Grey", cover:"https://covers.openlibrary.org/b/id/12648183-L.jpg", genre:"Romance", author:"E.L. James", readDate:null, pubYear:2011},
  {title:"Finale", cover:"https://covers.openlibrary.org/b/id/8802288-L.jpg", genre:["Romantasy","Young Adult"], author:"Stephanie Garber", readDate:"March 2024", rating:2, pubYear:2019, pubDate:"May 2019"},
  {title:"Flowers for Algernon", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1689071681i/18373.jpg", genre:"Science Fiction", author:"Daniel Keyes", readDate:null, pubYear:1966, pubDate:"March 1966"},
  {title:"Friends, Lovers, and the Big Terrible Thing", cover:"https://covers.openlibrary.org/b/id/13133707-L.jpg", genre:"Memoir/Biography", author:"Matthew Perry", readDate:"January 2024", rating:4, pubYear:2022, pubDate:"November 2022"},
  {title:"Galatea: A Short Story", cover:"https://covers.openlibrary.org/b/id/12871689-L.jpg", genre:["Literary/Contemporary Fiction","Mythology","Short Stories"], author:"Madeline Miller", readDate:"November 2025", rating:3, pubYear:2013, pubDate:"August 2013"},
  {title:"Gone Girl", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1554086139i/19288043.jpg", genre:"Thriller & Mystery", author:"Gillian Flynn", readDate:"March 2024", rating:3, pubYear:2012, pubDate:"June 2012"},
  {title:"Good Neighbors", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1743804321i/230847753.jpg", genre:"Thriller & Mystery", author:"Chad Zunker", readDate:"September 2025", rating:3, pubYear:2025, pubDate:"June 2025"},
  {title:"Greenlights", cover:"https://covers.openlibrary.org/b/id/10512439-L.jpg", genre:"Memoir/Biography", author:"Matthew McConaughey", readDate:"September 2025", rating:3, pubYear:2020, pubDate:"October 2020"},
  {title:"Hamlet", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1388352874i/1589254.jpg", genre:"Classic Literature", author:"William Shakespeare", readDate:null, rating:5, pubYear:1603},
  {title:"Harry Potter and the Chamber of Secrets", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1474169725i/15881.jpg", genre:["Fantasy","Young Adult"], author:"J.K. Rowling", readDate:null, rating:5, pubYear:1998, pubDate:"July 1998"},
  {title:"Harry Potter and the Cursed Child: Parts One and Two", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1470082995i/29056083.jpg", genre:["Fantasy","Young Adult"], author:"J.K. Rowling", readDate:null, rating:5, pubYear:2016, pubDate:"July 2016"},
  {title:"Harry Potter and the Deathly Hallows", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1627042661i/58613224.jpg", genre:["Fantasy","Young Adult"], author:"J.K. Rowling", readDate:null, rating:5, pubYear:2007, pubDate:"July 2007"},
  {title:"Harry Potter and the Goblet of Fire", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1627044952i/58613424.jpg", genre:["Fantasy","Young Adult"], author:"J.K. Rowling", readDate:null, rating:5, pubYear:2000, pubDate:"July 2000"},
  {title:"Harry Potter and the Half-Blood Prince", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1627043894i/58613345.jpg", genre:["Fantasy","Young Adult"], author:"J.K. Rowling", readDate:null, rating:5, pubYear:2005, pubDate:"July 2005"},
  {title:"Harry Potter and the Order of the Phoenix", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1627045351i/58613451.jpg", genre:["Fantasy","Young Adult"], author:"J.K. Rowling", readDate:null, rating:5, pubYear:2003, pubDate:"June 2003"},
  {title:"Harry Potter and the Prisoner of Azkaban", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1630547330i/5.jpg", genre:["Fantasy","Young Adult"], author:"J.K. Rowling", readDate:null, rating:5, pubYear:1999, pubDate:"July 1999"},
  {title:"Harry Potter and the Sorcerer's Stone", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1474154022i/3.jpg", genre:["Fantasy","Young Adult"], author:"J.K. Rowling", readDate:null, rating:5, pubYear:1998, pubDate:"September 1998"},
  {title:"Haunted World: 101 Ghostly Places and Encounters", genre:"Nonfiction", author:"Theresa Cheung", readDate:"August 2025", rating:3, cover:"https://is1-ssl.mzstatic.com/image/thumb/Publication211/v4/40/52/1f/40521fcf-8823-305b-2b3e-101a83723931/9781789295818.jpg/600x600bb.jpg", pubYear:2024, pubDate:"September 2024"},
  {title:"Haunting Adeline", cover:"https://covers.openlibrary.org/b/id/12992962-L.jpg", genre:"Romance", author:"H.D. Carlton", readDate:"April 2024", rating:3, pubYear:2021, pubDate:"August 2021"},
  {title:"He's Just Not That Into You: The No-Excuses Truth to Understanding Guys", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1388205020i/10412.jpg", genre:"Nonfiction", subgenre:"Self-Development", author:"Greg Behrendt", readDate:null, rating:5, pubYear:2004, pubDate:"September 2004"},
  {title:"Hell Bent", cover:"https://covers.openlibrary.org/b/id/14357966-L.jpg", genre:"Fantasy", author:"Leigh Bardugo", readDate:"September 2024", rating:5, pubYear:2023, pubDate:"January 2023"},
  {title:"Holes", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1618269830i/38709._SX300_.jpg", genre:["Thriller & Mystery","Middle Grade"], author:"Louis Sachar", readDate:null, rating:3, pubYear:1998, pubDate:"August 1998"},
  {title:"Homegoing", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1697879604i/163610118._SX300_.jpg", genre:"Historical Fiction", author:"Yaa Gyasi", readDate:null, rating:4, pubYear:2016, pubDate:"June 2016"},
  {title:"How Stella Learned to Talk: The Groundbreaking Story of the World's First Talking Dog", cover:"https://covers.openlibrary.org/b/id/11007314-L.jpg", genre:"Nonfiction", subgenre:"Dogs", author:"Christina Hunger", readDate:"March 2023", rating:4, pubYear:2021, pubDate:"May 2021"},
  {title:"Hunting Adeline", cover:"https://covers.openlibrary.org/b/id/14614757-L.jpg", genre:"Romance", author:"H.D. Carlton", readDate:"April 2024", rating:3, pubYear:2022, pubDate:"January 2022"},
  {title:"I'm Glad My Mom Died", cover:"https://covers.openlibrary.org/b/id/12855985-L.jpg", genre:"Memoir/Biography", author:"Jennette McCurdy", readDate:null, rating:3, pubYear:2022, pubDate:"August 2022"},
  {title:"Inside of a Dog: What Dogs See, Smell, and Know", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1347980799i/6332526.jpg", genre:"Nonfiction", subgenre:"Dogs", author:"Alexandra Horowitz", readDate:"June 2024", rating:4, pubYear:2009, pubDate:"September 2009"},
  {title:"Insurgent", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1618525340i/11735983.jpg", genre:["Science Fiction","Young Adult"], author:"Veronica Roth", readDate:null, rating:5, pubYear:2012, pubDate:"May 2012"},
  {title:"It Ends with Us", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1670795825i/62627512._SX300_.jpg", genre:"Romance", author:"Colleen Hoover", readDate:"May 2024", rating:4, pubYear:2016, pubDate:"August 2016"},
  {title:"It Starts with Us", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1644605295i/60393672.jpg", genre:"Romance", author:"Colleen Hoover", readDate:"July 2024", rating:2.5, pubYear:2022, pubDate:"October 2022"},
  {title:"It's Not Summer Without You", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1651389070i/60911707._SX300_.jpg", genre:["Romance","Young Adult"], author:"Jenny Han", readDate:"March 2024", rating:4, pubYear:2010, pubDate:"May 2010"},
  {title:"James and the Giant Peach", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1338389711i/31646.jpg", genre:["Fantasy","Middle Grade"], author:"Roald Dahl", readDate:null, pubYear:1961},
  {title:"Jane Eyre", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1405864943i/20898092.jpg", genre:"Classic Literature", author:"Charlotte Brontë", readDate:null, rating:5, pubYear:1847, pubDate:"October 1847"},
  {title:"Legendary", cover:"https://covers.openlibrary.org/b/id/9242465-L.jpg", genre:["Romantasy","Young Adult"], author:"Stephanie Garber", readDate:"March 2024", rating:2, pubYear:2018, pubDate:"September 2018"},
  {title:"Lessons in Chemistry", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1634748496i/58065033._SX300_.jpg", genre:"Historical Fiction", author:"Bonnie Garmus", readDate:null, rating:2, pubYear:2022, pubDate:"April 2022"},
  {title:"Little Women", cover:"https://covers.openlibrary.org/b/id/8775559-L.jpg", genre:"Classic Literature", author:"Louisa May Alcott", readDate:null, pubYear:1868, pubDate:"September 1868"},
  {title:"Lord of the Flies", cover:"https://covers.openlibrary.org/b/id/8684447-L.jpg", genre:"Classic Literature", author:"William Golding", readDate:null, rating:1, pubYear:1954, pubDate:"September 1954"},
  {title:"Loud: Accept Nothing Less Than the Life You Deserve", cover:"https://covers.openlibrary.org/b/id/15112929-L.jpg", genre:"Nonfiction", author:"Drew Afualo", readDate:"September 2024", rating:4, pubYear:2024, pubDate:"July 2024"},
  {title:"Macbeth", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1459795224i/8852.jpg", genre:"Classic Literature", author:"William Shakespeare", readDate:null, rating:5, pubYear:1623},
  {title:"Manacled", cover:"https://covers.openlibrary.org/b/id/13839050-L.jpg", genre:"Romantasy", author:"SenLinYu", readDate:"March 2024", rating:5, pubYear:2018, pubDate:"April 2018"},
  {title:"Many Waters", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1593228727i/151370.jpg", genre:["Science Fiction","Middle Grade"], author:"Madeleine L'Engle", readDate:null, rating:5, pubYear:1986},
  {title:"Midnight Sun", cover:"https://covers.openlibrary.org/b/id/9946539-L.jpg", genre:["Fantasy","Young Adult"], author:"Stephenie Meyer", readDate:null, rating:5, pubYear:2020, pubDate:"August 2020"},
  {title:"Mockingjay", cover:"https://covers.openlibrary.org/b/id/12646459-L.jpg", genre:["Science Fiction","Young Adult"], author:"Suzanne Collins", readDate:"October 2023", rating:5, pubYear:2010, pubDate:"August 2010"},
  {title:"New Moon", cover:"https://covers.openlibrary.org/b/id/12643406-L.jpg", genre:["Fantasy","Young Adult"], author:"Stephenie Meyer", readDate:null, rating:5, pubYear:2006, pubDate:"September 2006"},
  {title:"Next Level Basic: The Definitive Basic Bitch Handbook", cover:"https://covers.openlibrary.org/b/id/9008353-L.jpg", genre:"Nonfiction", author:"Stassi Schroeder", readDate:"April 2024", rating:2, pubYear:2019, pubDate:"April 2019"},
  {title:"Nice Girls Don't Get the Corner Office: 101 Unconscious Mistakes Women Make That Sabotage Their Careers", cover:"https://covers.openlibrary.org/b/id/286348-L.jpg", genre:"Nonfiction", subgenre:"Self-Development", author:"Lois P. Frankel", readDate:"July 2023", rating:3, pubYear:2004, pubDate:"February 2004"},
  {title:"Nikola Tesla: Imagination and the Man That Invented the 20th Century", genre:"Memoir/Biography", author:"Sean Patrick", readDate:"December 2025", cover:"https://is1-ssl.mzstatic.com/image/thumb/Publication2/v4/fa/25/4a/fa254a07-cc2b-d210-0c98-4366b527c02d/Tesla_HR.jpg/600x600bb.jpg", rating:2, pubYear:2013},
  {title:"Ninth House", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1553102141i/43263680.jpg", genre:"Fantasy", author:"Leigh Bardugo", readDate:"September 2024", rating:5, pubYear:2019, pubDate:"October 2019"},
  {title:"Nobody's Girl: A Memoir of Surviving Abuse and Fighting for Justice", cover:"https://covers.openlibrary.org/b/id/15134796-L.jpg", genre:"Memoir/Biography", author:"Virginia Roberts Giuffre", readDate:"December 2025", rating:4, pubYear:2025, pubDate:"October 2025"},
  {title:"On Writing: A Memoir of the Craft", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1615596508i/57391296.jpg", genre:"Nonfiction", author:"Stephen King", readDate:"February 2024", rating:4, pubYear:2000, pubDate:"October 2000"},
  {title:"Once Upon a Broken Heart", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1648626458i/60718856.jpg", genre:["Romantasy","Young Adult"], author:"Stephanie Garber", readDate:"March 2024", rating:4, pubYear:2021, pubDate:"September 2021"},
  {title:"Phantasma", cover:"https://covers.openlibrary.org/b/id/14842920-L.jpg", genre:"Romantasy", author:"Kaylie Smith", readDate:"April 2025", rating:2, pubYear:2024, pubDate:"September 2024"},
  {title:"Pretties", cover:"https://covers.openlibrary.org/b/id/1474615-L.jpg", genre:["Science Fiction","Young Adult"], author:"Scott Westerfeld", readDate:null, rating:5, pubYear:2005},
  {title:"Prince Caspian", cover:"https://i.gr-assets.com/images/S/compressed.photo.goodreads.com/books/1308814880i/121749._SY180_.jpg", genre:["Fantasy","Middle Grade"], author:"C.S. Lewis", readDate:null, rating:5, pubYear:1951, pubDate:"October 1951"},
  {title:"Quicksilver", cover:"https://covers.openlibrary.org/b/id/15227615-L.jpg", genre:"Romantasy", author:"Callie Hart", readDate:"February 2025", rating:5, pubYear:2024, pubDate:"June 2024", spicy:true},
  {title:"Rebel Rising", genre:"Memoir/Biography", author:"Rebel Wilson", readDate:"July 2024", cover:"https://is1-ssl.mzstatic.com/image/thumb/Publication211/v4/ae/39/1f/ae391f79-b9a0-a80d-6dec-49bba616c4f9/9781668007242.jpg/600x600bb.jpg", rating:3, pubYear:2024, pubDate:"April 2024"},
  {title:"Revenge of The Reaper", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1784178776i/255499535.jpg", genre:"Thriller & Mystery", author:"Molly R. Anderson", readDate:null, rating:5},
  {title:"Romeo and Juliet", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1391136003i/577537.jpg", genre:"Classic Literature", author:"William Shakespeare", readDate:null, rating:5, pubYear:1597},
  {title:"Run, Rose, Run", cover:"https://covers.openlibrary.org/b/id/11581994-L.jpg", genre:"Thriller & Mystery", author:"Dolly Parton", readDate:"December 2023", rating:2, pubYear:2022, pubDate:"March 2022"},
  {title:"Saving Noah", cover:"https://covers.openlibrary.org/b/id/11993833-L.jpg", genre:"Thriller & Mystery", author:"Lucinda Berry", readDate:"May 2024", rating:4, pubYear:2017, pubDate:"September 2017"},
  {title:"Shape Up: Stop Running in Circles and Ship Work that Matters", cover:"https://covers.openlibrary.org/b/id/12600273-L.jpg", genre:"Nonfiction", subgenre:"Self-Development", author:"Ryan Singer", readDate:"October 2024", rating:5, pubYear:2019},
  {title:"Six Scorched Roses", cover:"https://covers.openlibrary.org/b/id/13764916-L.jpg", genre:"Romantasy", author:"Carissa Broadbent", readDate:"May 2025", rating:3, pubYear:2023, pubDate:"March 2023", spicy:true},
  {title:"Slaying the Vampire Conqueror", cover:"https://covers.openlibrary.org/b/id/15163940-L.jpg", genre:"Romantasy", author:"Carissa Broadbent", readDate:"October 2025", rating:5, pubYear:2023, pubDate:"April 2023", spicy:true},
  {title:"Small Things", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1743804259i/230847663.jpg", genre:"Thriller & Mystery", author:"Wanda M. Morris", readDate:"September 2025", rating:3, pubYear:1991},
  {title:"Specials", cover:"https://covers.openlibrary.org/b/id/761913-L.jpg", genre:["Science Fiction","Young Adult"], author:"Scott Westerfeld", readDate:null, rating:5, pubYear:2006, pubDate:"May 2006"},
  {title:"Spinning Silver", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1513872748i/36896898.jpg", genre:"Fantasy", author:"Naomi Novik", readDate:"March 2025", rating:3, pubYear:2018, pubDate:"July 2018"},
  {title:"Sword of Destiny", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1671660198i/25454056.jpg", genre:"Fantasy", author:"Andrzej Sapkowski", readDate:"January 2024", rating:2, pubYear:2015},
  {title:"Talking As Fast As I Can: From Gilmore Girls to Gilmore Girls, and Everything in Between", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1528327669i/40411206.jpg", genre:"Memoir/Biography", author:"Lauren Graham", readDate:"July 2024", rating:2, pubYear:2016, pubDate:"November 2016"},
  {title:"The 90-Day Novel", cover:"https://covers.openlibrary.org/b/id/8857110-L.jpg", genre:"Nonfiction", subgenre:"Self-Development", author:"Alan Watt", readDate:"January 2025", rating:4, pubYear:2017},
  {title:"The Alchemist", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1654371463i/18144590.jpg", genre:"Literary/Contemporary Fiction", author:"Paulo Coelho", readDate:null, pubYear:1988},
  {title:"The Ashes & the Star-Cursed King", cover:"https://covers.openlibrary.org/b/id/13976045-L.jpg", genre:"Romantasy", author:"Carissa Broadbent", readDate:"May 2025", rating:5, pubYear:2023, recap:"In a world where vampires rule over humans, the House of Night is divided between two vampire bloodlines: the Rishan and the Hiaj. Oraya, daughter of the deceased King Vincent of the Nightborn, finds herself married to Raihn, the former slave who killed her father and claimed the throne during the Kejari tournament. As half-vampire and half-human, Oraya possesses unique abilities including Nightfire magic and the potential to manifest wings like her father. Raihn, bearing the Rishan Heir Mark, struggles with his new role as king while carrying the trauma of his past enslavement. Their kingdom faces threats from multiple fronts: Bloodborn royalty led by the manipulative Septimus, rebellious Rishan nobles who refuse to accept Raihn's rule, and remnants of Vincent's Hiaj forces seeking revenge.\n\nInitially, Oraya despises Raihn for killing her father and plots to escape. However, she discovers that Raihn was forced into an alliance with Septimus, who threatens both their lives. When Septimus and Rishan noble Simon Vasarus orchestrate a coup against them, Raihn proposes a secret alliance with Oraya to overthrow the Bloodborn. Despite her hatred, Oraya agrees, recognizing the opportunity for power and eventual revenge. As they work together, Oraya discovers unsettling truths about her father Vincent, who had kidnapped her as a child after destroying her hometown of Salinae, and kept her isolated while lying about her half-vampire heritage.\n\nTheir relationship evolves from enemies to reluctant allies to lovers as they face multiple challenges. When Oraya is captured and tortured by her cousin Evelaena in Lahor, Raihn rescues her, and they discover a map leading to a powerful artifact. Meanwhile, Simon, enhanced by a pendant containing the teeth of the God of Death, becomes an unstoppable force. Oraya learns she is the daughter of Alana, a human sorceress who served Acaeja, the Goddess of the Unknown. This connection proves crucial when they later confront Simon and the Bloodborn forces in a desperate battle for control of the kingdom.\n\nDuring the climactic battle, Oraya discovers a vial containing the blood of Alarus, the God of Death (and Nyaxia's husband), hidden by her father. When Raihn is mortally wounded fighting Simon, Oraya summons the goddess Nyaxia by offering Alarus's blood. Nyaxia appears and kills Simon, enraged that he desecrated her husband's body by making a pendant with his teeth. When the goddess refuses to save Raihn, Oraya turns to her mother's goddess, Acaeja, who grants them a Coriatis bond—a magical connection that saves Raihn's life by linking their hearts and souls. This unprecedented bond merges the Rishan and Hiaj bloodlines, fundamentally altering the power structure of the House of Night.\n\nWith Simon defeated and the Bloodborn forces scattered, Oraya and Raihn establish their joint rule over the House of Night, bringing together vampires of both bloodlines as well as humans under their protection. They imprison the traitor Cairis rather than executing him, learning that Septimus escaped and is planning something significant. During their first major festival as rulers, they make offerings to Nyaxia, who accepts their combined blood—a symbol of their unprecedented union. However, Oraya notices strange gleaming clouds that quickly disappear, reminding her of Acaeja's warning that \"Nyaxia will bring a reckoning\" someday. Despite this ominous sign and their fears about their newfound happiness, Oraya and Raihn embrace their love and their roles as rulers, with Oraya finally stepping into the sunlight while Raihn watches from the shade—a powerful symbol of their complementary natures and shared future, despite the challenges that lie ahead.", spicy:true},
  {title:"The Babysitter: My Summers with a Serial Killer", cover:"https://covers.openlibrary.org/b/id/10827568-L.jpg", genre:"Memoir/Biography", author:"Liza Rodman", readDate:"January 2024", rating:3, pubYear:2021, pubDate:"June 2021"},
  {title:"The Ballad of Never After", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1684336120i/156916732.jpg", genre:["Romantasy","Young Adult"], author:"Stephanie Garber", readDate:"April 2024", rating:5, pubYear:2022, pubDate:"September 2022"},
  {title:"The Ballad of Songbirds and Snakes", cover:"https://covers.openlibrary.org/b/id/14421833-L.jpg", genre:["Science Fiction","Young Adult"], author:"Suzanne Collins", readDate:"September 2023", rating:3, pubYear:2020, pubDate:"May 2020"},
  {title:"The Bewitching", cover:"https://covers.openlibrary.org/b/id/15101938-L.jpg", genre:"Horror", author:"Silvia Moreno-Garcia", readDate:"November 2025", rating:4, pubYear:2025},
  {title:"The Bullet Journal Method: Track Your Past, Order Your Present, Plan Your Future", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1528909036i/39071691.jpg", genre:"Nonfiction", subgenre:"Self-Development", author:"Ryder Carroll", readDate:"July 2023", rating:5, pubYear:2018, pubDate:"October 2018"},
  {title:"The Call of the Wild", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1452291694i/1852.jpg", genre:["Classic Literature","Middle Grade"], author:"Jack London", readDate:null, pubYear:1903, pubDate:"July 1903"},
  {title:"The Crypt of Lost Souls", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1756517403i/240940458.jpg", genre:"Fantasy", author:"Molly R. Anderson", readDate:null, rating:5},
  {title:"The Decision: Overcoming Today's BS for Tomorrow's Success", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1590271157i/53456548.jpg", genre:"Memoir/Biography", author:"Kevin Hart", readDate:"July 2024", rating:2, pubYear:2021},
  {title:"The Diary of a Young Girl", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1696989545i/127441416.jpg", genre:"Memoir/Biography", author:"Anne Frank", readDate:null, rating:4, pubYear:1947, pubDate:"June 1947"},
  {title:"The Duke and I", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1379594717i/110391.jpg", genre:"Historical Fiction", author:"Julia Quinn", readDate:"June 2024", rating:2, pubYear:2000, pubDate:"January 2000"},
  {title:"The Ex-Wives Club", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1743720683i/230847692.jpg", genre:"Thriller & Mystery", author:"Sally Hepworth", readDate:"August 2025", rating:3, pubYear:2025, pubDate:"June 2025"},
  {title:"The Extra", cover:"https://covers.openlibrary.org/b/id/15235147-L.jpg", genre:"Thriller & Mystery", author:"Annie Neugebauer", readDate:"December 2025", rating:3, pubYear:2026},
  {title:"The Fallen & the Kiss of Dusk", genre:"Romantasy", author:"Carissa Broadbent", readDate:"October 2025", rating:3, cover:"https://is1-ssl.mzstatic.com/image/thumb/Publication211/v4/61/ce/bb/61cebbd6-2633-e9f1-48d6-5fe42d373d53/1064406042.jpg/600x600bb.jpg", pubYear:2025, spicy:true},
  {title:"The Fault in Our Stars", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1436142804i/25856606.jpg", genre:["Literary/Contemporary Fiction","Young Adult"], author:"John Green", readDate:null, rating:4, pubYear:2012, pubDate:"January 2012"},
  {title:"The Giver", cover:"https://covers.openlibrary.org/b/id/8352502-L.jpg", genre:["Science Fiction","Middle Grade"], author:"Lois Lowry", readDate:null, pubYear:1993, pubDate:"April 1993"},
  {title:"The Giving Tree", cover:"https://covers.openlibrary.org/b/id/8981758-L.jpg", genre:["Classic Literature","Middle Grade"], author:"Shel Silverstein", readDate:null, rating:5, pubYear:1964},
  {title:"The Golden Compass", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1505766203i/119322.jpg", genre:["Fantasy","Young Adult"], author:"Philip Pullman", readDate:null, rating:5, pubYear:1995},
  {title:"The Handmaid's Tale", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1488552336i/34454589.jpg", genre:"Literary/Contemporary Fiction", author:"Margaret Atwood", readDate:null, rating:5, pubYear:1985},
  {title:"The Handmaid's Tale: The Graphic Novel", cover:"https://covers.openlibrary.org/b/id/14339099-L.jpg", genre:["Graphic Novel"], author:"Renee Nault", readDate:"November 2024", rating:4, pubYear:2019, pubDate:"March 2019"},
  {title:"The Help", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1622355533i/4667024.jpg", genre:"Historical Fiction", author:"Kathryn Stockett", readDate:null, rating:4, pubYear:2009, pubDate:"February 2009"},
  {title:"The Horse and His Boy", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1362934706i/7806746.jpg", genre:["Fantasy","Middle Grade"], author:"C.S. Lewis", readDate:null, rating:5, pubYear:1954, pubDate:"September 1954"},
  {title:"The Host", cover:"https://covers.openlibrary.org/b/id/3366731-L.jpg", genre:"Fantasy", author:"Stephenie Meyer", readDate:null, rating:5, pubYear:2008, pubDate:"May 2008"},
  {title:"The Hunger Games", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1586722975i/2767052.jpg", genre:["Science Fiction","Young Adult"], author:"Suzanne Collins", readDate:"September 2023", rating:5, pubYear:2008, pubDate:"September 2008"},
  {title:"The Iliad", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1328054035i/6301084.jpg", genre:["Classic Literature","Mythology"], author:"Homer", readDate:null, rating:5, pubYear:1946},
  {title:"The Invisible Life of Addie LaRue", cover:"https://covers.openlibrary.org/b/id/10092261-L.jpg", genre:"Fantasy", author:"V.E. Schwab", readDate:"September 2024", rating:5, pubYear:2020, pubDate:"October 2020"},
  {title:"The Kiss of the Concubine: A story of Anne Boleyn and Henry VIII", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1455468670i/18820989.jpg", genre:"Historical Fiction", author:"Judith Arnopp", readDate:"August 2025", rating:3, pubYear:2013, pubDate:"November 2013"},
  {title:"The Kite Runner", cover:"https://covers.openlibrary.org/b/id/14846827-L.jpg", genre:"Literary/Contemporary Fiction", author:"Khaled Hosseini", readDate:null, rating:3, pubYear:2003, pubDate:"May 2003"},
  {title:"The Last Battle", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1362934385i/7806788.jpg", genre:["Fantasy","Middle Grade"], author:"C.S. Lewis", readDate:null, rating:5, pubYear:1956, pubDate:"September 1956"},
  {title:"The Last Wish", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1776835395i/50362204.jpg", genre:"Fantasy", author:"Andrzej Sapkowski", readDate:"January 2024", rating:2, pubYear:2007},
  {title:"The Lion, the Witch and the Wardrobe", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1659993302i/7806720.jpg", genre:["Fantasy","Middle Grade"], author:"C.S. Lewis", readDate:null, rating:5, pubYear:1950, pubDate:"October 1950"},
  {title:"The Lovely Bones", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1457810586i/12232938._SX300_.jpg", genre:"Literary/Contemporary Fiction", author:"Alice Sebold", readDate:null, pubYear:2002, pubDate:"July 2002"},
  {title:"The Magician's Nephew", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1426454853i/7806728.jpg", genre:["Fantasy","Middle Grade"], author:"C.S. Lewis", readDate:null, rating:5, pubYear:1955, pubDate:"May 1955"},
  {title:"The Death Cure", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1303997647i/7864437.jpg", genre:["Science Fiction","Young Adult"], author:"James Dashner", readDate:null, pubYear:2011, pubDate:"October 2011"},
  {title:"The Fever Code", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1449687382i/23267628.jpg", genre:["Science Fiction","Young Adult"], author:"James Dashner", readDate:null, pubYear:2016, pubDate:"September 2016"},
  {title:"The Kill Order", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1330636153i/13089710.jpg", genre:["Science Fiction","Young Adult"], author:"James Dashner", readDate:null, pubYear:2012, pubDate:"August 2012"},
  {title:"The Maze Runner", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1375596592i/6186357.jpg", genre:["Science Fiction","Young Adult"], author:"James Dashner", readDate:null, pubYear:2009, pubDate:"October 2009"},
  {title:"The Scorch Trials", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1388240248i/7631105.jpg", genre:["Science Fiction","Young Adult"], author:"James Dashner", readDate:null, pubYear:2010, pubDate:"October 2010"},
  {title:"The Odyssey", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1711957706i/1381.jpg", genre:["Classic Literature","Mythology"], author:"Homer", readDate:null, rating:5, pubYear:1946},
  {title:"The Perfect Child", cover:"https://covers.openlibrary.org/b/id/8807977-L.jpg", genre:"Thriller & Mystery", author:"Lucinda Berry", readDate:"June 2024", rating:3, pubYear:2019, pubDate:"March 2019"},
  {title:"The Poisonwood Bible", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1644073807i/7244.jpg", genre:"Literary/Contemporary Fiction", author:"Barbara Kingsolver", readDate:null, pubYear:1998, pubDate:"October 1998"},
  {title:"The Polar Express", christmas:true, cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1638557399i/420282.jpg", genre:["Classic Literature","Middle Grade"], author:"Chris Van Allsburg", readDate:null, pubYear:1985},
  {title:"The Princess Diaries", cover:"https://covers.openlibrary.org/b/id/6874781-L.jpg", genre:["Literary/Contemporary Fiction","Young Adult"], author:"Meg Cabot", readDate:null, pubYear:2000, pubDate:"August 2000"},
  {title:"The Rise of Magicks", cover:"https://covers.openlibrary.org/b/id/9154264-L.jpg", genre:"Fantasy", author:"Nora Roberts", readDate:"March 2023", rating:2, pubYear:2019, pubDate:"November 2019"},
  {title:"Year One", cover:"https://covers.openlibrary.org/b/id/8841058-L.jpg", genre:"Fantasy", author:"Nora Roberts", readDate:null, rating:3, pubYear:2017, pubDate:"December 2017"},
  {title:"Of Blood and Bone", cover:"https://covers.openlibrary.org/b/id/8758039-L.jpg", genre:"Fantasy", author:"Nora Roberts", readDate:null, rating:5, pubYear:2018, pubDate:"December 2018"},
  {title:"The Serpent and the Wings of Night", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1711665394i/60714999.jpg", genre:"Romantasy", author:"Carissa Broadbent", readDate:"April 2025", rating:5, pubYear:2022, pubDate:"August 2022", recap:"In a world where vampires rule over humans, Oraya, a human woman raised by Vincent, the Nightborn King of the House of Night, navigates a dangerous existence. Despite being human, Oraya has been trained to be ruthless and deadly, secretly hunting vampires who prey on humans in the districts. The vampire society is divided into three houses—Night, Shadow, and Blood—with further divisions between the Hiaj and Rishan clans within the House of Night. Vampires possess various magical abilities tied to their goddess Nyaxia, while humans are treated as prey or servants. Oraya enters the Kejari, a brutal tournament held once every two centuries in honor of Nyaxia, where contestants compete through five deadly trials for a gift from the goddess herself.\n\nAs the Kejari begins, Oraya faces immediate danger as a human among vampire competitors. During the first trial, she encounters Raihn, a Rishan vampire with unusual abilities who attempts to help her. After being severely injured in the second trial, Oraya reluctantly forms an alliance with Raihn and his friend Mische. Initially planning to study Raihn's weaknesses to defeat him later, Oraya gradually develops feelings for him as they train together and protect humans in the districts. Their relationship deepens when Oraya offers Raihn her blood during a desperate moment, and they eventually become lovers despite knowing they may have to face each other in the final trial.\n\nThroughout the competition, Oraya discovers she possesses unexpected magical abilities, including control over Nightfire, a power typically exclusive to Nightborn vampires. Meanwhile, tensions between the Hiaj and Rishan clans escalate into open conflict. During the fourth trial, Oraya learns that Vincent destroyed Salinae, her birthplace, killing half a million people. This revelation, along with Vincent's manipulative behavior, causes Oraya to question her loyalty to him. She confronts Vincent about his actions but remains torn between her love for him and her growing understanding of his cruelty.\n\nIn the final trial, Oraya defeats multiple opponents before facing Raihn. Despite their feelings for each other, they fight fiercely, with Oraya ultimately killing Raihn. When the goddess Nyaxia appears to grant Oraya her prize as victor, Oraya shocks everyone by wishing that Raihn had won instead. Nyaxia grants this wish, reviving Raihn. As his reward, Raihn asks for the restoration of his power as the Rishan Nightborn King, revealing his true identity as the Turned Heir of the previous king whom Vincent had overthrown. Using his restored power, Raihn kills Vincent in revenge for the slaughter of his people.\n\nAfter Vincent's death, Oraya's grief triggers an uncontrollable burst of Nightfire magic, revealing an Heir Mark on her body—indicating she is Vincent's biological daughter and rightful heir to the Hiaj throne. To prevent her execution by Rishan soldiers, Raihn claims he will make Vincent's daughter his wife. They undergo a blood-binding marriage ceremony, though Oraya cannot bring herself to include \"heart\" in her vows. Jesmine, Vincent's guard, secretly visits Oraya, pledging Hiaj loyalty to her as queen despite her marriage to Raihn. As Bloodborn forces invade the city, Oraya orders a retreat to prevent further bloodshed. In the final scene, Raihn escorts Oraya to the throne room of her former palace, now under Rishan control. The kingdom is burning, paintings destroyed throughout the palace. Despite their complicated relationship as enemies and lovers, Oraya and Raihn share a moment of connection amid their mutual fear about ruling a kingdom in chaos. When Raihn asks if she'll kill him, Oraya responds, \"Not tonight,\" leaving their future uncertain.", spicy:true},
  {title:"The Silent Patient", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1668782119i/40097951._SX300_.jpg", genre:"Thriller & Mystery", author:"Alex Michaelides", readDate:"February 2024", rating:4, pubYear:2019, pubDate:"February 2019"},
  {title:"The Silver Chair", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1394151440i/10167395.jpg", genre:["Fantasy","Middle Grade"], author:"C.S. Lewis", readDate:null, rating:5, pubYear:1953, pubDate:"September 1953"},
  {title:"The Skydivers", cover:"https://m.media-amazon.com/images/I/71b6bPBE1+L._AC_AIweblab1378949,T2_FMavif_SF688,436_PQ60_.jpg", genre:"Thriller & Mystery", author:"Chris Bohjalian", readDate:"September 2025", rating:3, pubYear:2025, pubDate:"June 2025"},
  {title:"The Song of Achilles", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1357177533i/13623848._SX300_.jpg", genre:["Literary/Contemporary Fiction","Mythology"], author:"Madeline Miller", readDate:"November 2025", rating:5, pubYear:2011, pubDate:"September 2011"},
  {title:"The Songbird & the Heart of Stone", cover:"https://covers.openlibrary.org/b/id/15148779-L.jpg", genre:"Romantasy", author:"Carissa Broadbent", readDate:"May 2025", rating:3, pubYear:2024, pubDate:"November 2024", spicy:true},
  {title:"The Strength of the Few", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1764516601i/244610613.jpg", genre:"Fantasy", author:"James Islington", readDate:"November 2025", rating:5, pubYear:2025, pubDate:"November 2025"},
  {title:"The Summer I Turned Pretty", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1496784224i/35380161.jpg", genre:["Romance","Young Adult"], author:"Jenny Han", readDate:"March 2024", rating:4, pubYear:2009, pubDate:"May 2009"},
  {title:"The Teacher", cover:"https://covers.openlibrary.org/b/id/14570911-L.jpg", genre:"Thriller & Mystery", author:"Freida McFadden", readDate:"May 2024", rating:4, pubYear:2024, pubDate:"February 2024"},
  {title:"The Testaments", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1549292344i/42975172._SX300_.jpg", genre:"Literary/Contemporary Fiction", author:"Margaret Atwood", readDate:"November 2024", rating:4, pubYear:2019, pubDate:"September 2019"},
  {title:"The Very Secret Society of Irregular Witches", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1643062993i/60018635.jpg", genre:"Romantasy", author:"Sangu Mandanna", readDate:"November 2023", rating:2, pubYear:2022},
  {title:"The Voyage of the Dawn Treader", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1362934512i/7806771.jpg", genre:["Fantasy","Middle Grade"], author:"C.S. Lewis", readDate:null, rating:5, pubYear:1952, pubDate:"March 1952"},
  {title:"The War of Art", cover:"https://covers.openlibrary.org/b/id/288439-L.jpg", genre:"Nonfiction", subgenre:"Self-Development", author:"Steven Pressfield", readDate:"October 2025", rating:3, pubYear:2002},
  {title:"The Will of the Many", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1670363463i/58416952.jpg", genre:"Fantasy", author:"James Islington", readDate:"September 2025", rating:5, pubYear:2023, pubDate:"May 2023"},
  {title:"The Witch's Book of Self-Care: Magical Ways to Pamper, Soothe, and Care for Your Body and Spirit", cover:"https://covers.openlibrary.org/b/id/10232435-L.jpg", genre:"Nonfiction", author:"Arin Murphy-Hiscock", readDate:"April 2025", rating:3, pubYear:2018, pubDate:"December 2018"},
  {title:"The Woman in Me", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1689090540i/63133205.jpg", genre:"Memoir/Biography", author:"Britney Spears", readDate:"November 2023", rating:3, pubYear:2023, pubDate:"October 2023"},
  {title:"They Never Learn", cover:"https://covers.openlibrary.org/b/id/10492370-L.jpg", genre:"Thriller & Mystery", author:"Layne Fargo", readDate:"October 2023", rating:3, pubYear:2020, pubDate:"October 2020"},
  {title:"To Kill a Mockingbird", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1553383690i/2657.jpg", genre:"Classic Literature", author:"Harper Lee", readDate:null, pubYear:1960, pubDate:"July 1960"},
  {title:"Tress of the Emerald Sea", cover:"https://covers.openlibrary.org/b/id/13143232-L.jpg", genre:"Fantasy", author:"Brandon Sanderson", readDate:"May 2024", rating:3, pubYear:2023, pubDate:"January 2023"},
  {title:"Twilight", cover:"https://covers.openlibrary.org/b/id/12641977-L.jpg", genre:["Fantasy","Young Adult"], author:"Stephenie Meyer", readDate:null, rating:5, pubYear:2005, pubDate:"October 2005"},
  {title:"Uglies", cover:"https://covers.openlibrary.org/b/id/438244-L.jpg", genre:["Science Fiction","Young Adult"], author:"Scott Westerfeld", readDate:null, rating:5, pubYear:2005, pubDate:"February 2005"},
  {title:"Under the Jolly Roger: Being an Account of the Further Nautical Adventures of Jacky Faber", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1427211277i/295651.jpg", genre:["Historical Fiction","Young Adult"], author:"L.A. Meyer", readDate:null, rating:3, pubYear:2005, pubDate:"August 2005"},
  {title:"Ushers", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1725223613i/218362004.jpg", genre:["Horror","Short Stories"], author:"Joe Hill", readDate:"August 2025", rating:4.5, pubYear:2024, pubDate:"November 2024"},
  {title:"Water for Elephants", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1667708346i/43641._SX300_.jpg", genre:"Historical Fiction", author:"Sara Gruen", readDate:null, rating:4, pubYear:2006, pubDate:"May 2006"},
  {title:"We'll Always Have Summer", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1646142377i/60530511._SX300_.jpg", genre:["Romance","Young Adult"], author:"Jenny Han", readDate:"March 2024", rating:4, pubYear:2011, pubDate:"April 2011"},
  {title:"What Is Real?: The Unfinished Quest for the Meaning of Quantum Physics", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1500753932i/35604796.jpg", genre:"Nonfiction", author:"Adam Becker", readDate:"February 2025", rating:3, pubYear:2018, pubDate:"March 2018"},
  {title:"Where the Crawdads Sing", cover:"https://covers.openlibrary.org/b/id/8362947-L.jpg", genre:"Literary/Contemporary Fiction", author:"Delia Owens", readDate:null, rating:3, pubYear:2018, pubDate:"August 2018"},
  {title:"Where the Sidewalk Ends", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1769901144i/30119.jpg", genre:"Nonfiction", subgenre:"Poetry", author:"Shel Silverstein", readDate:null, rating:5, pubYear:1974},
  {title:"White Fang", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1475878443i/43035.jpg", genre:["Classic Literature","Middle Grade"], author:"Jack London", readDate:null, pubYear:1906, pubDate:"October 1906"},
  {title:"Who Could Ever Love You: A Family Memoir", genre:"Memoir/Biography", author:"Mary L. Trump", readDate:"July 2025", cover:"https://is1-ssl.mzstatic.com/image/thumb/Publication221/v4/b4/3f/d3/b43fd377-ec94-7cf1-a3f6-668a5a84186d/9781250278487.jpg/600x600bb.jpg", rating:3, pubYear:2024, pubDate:"September 2024"},
  {title:"Will My Cat Eat My Eyeballs? Big Questions from Tiny Mortals About Death", cover:"https://covers.openlibrary.org/b/id/8780386-L.jpg", genre:"Nonfiction", author:"Caitlin Doughty", readDate:"August 2025", rating:2, pubYear:2019, pubDate:"September 2019"},
  {title:"Wuthering Heights", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1388212715i/6185.jpg", genre:"Classic Literature", author:"Emily Brontë", readDate:null, pubYear:1847, pubDate:"December 1847"},
];

/* Parses a "YYYY-MM-DD" dateFinished string as a local-timezone date
   instead of UTC midnight, so it doesn't roll back a day in US timezones
   (new Date("2026-08-01") is UTC and shifts to Jul 31 evening locally). */
function parseLocalDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/* True while a series entry is still unreleased, so it doesn't count
   against being Caught Up. `comingSoon` can be:
     true                 no date yet (always unreleased)
     "Month D, YYYY"      exact date: released from that day
     "Month YYYY"         released once that month is over
     "YYYY"               released once that year is over
   A partial date counts as unreleased until the last day it could mean
   (the same rule the New Releases page uses), so a book isn't counted as
   out before it is. Use the exact date whenever it's known, and the book
   flips to "Released" on its own without editing it here. */
function isComingSoon(sb) {
  if (!sb.comingSoon) return false;
  if (sb.comingSoon === true) return true;
  const v = String(sb.comingSoon).trim();
  const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];
  let released;   // first moment the book counts as out
  let m;
  if ((m = /^(\d{4})$/.exec(v))) {
    released = new Date(+m[1] + 1, 0, 1);
  } else if ((m = /^([A-Za-z]+)\.?\s+(\d{4})$/.exec(v))) {
    const mi = MONTHS.findIndex(n => n.startsWith(m[1].toLowerCase().slice(0, 3)));
    if (mi < 0) return true;
    released = new Date(+m[2], mi + 1, 1);
  } else if ((m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v))) {
    released = new Date(+m[1], +m[2] - 1, +m[3]);
  } else {
    const d = new Date(v);
    if (isNaN(d)) return true;
    released = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  return new Date() < released;
}

/* Titles read more than once: logged in `books` this year and also in
   `pastReads` from an earlier year. Each read counts in its own year on
   the stats page, and the book gets a "Reread" label on its cover. */
const REREAD_TITLES = new Set(books.map(b => b.title).filter(t => pastReads.some(p => p.title === t)));

/* Looks a title up in this year's `books` first, then in `pastReads`.
   Returns the matching object (with .cover, and either .readDate or
   .dateFinished) or null if the book hasn't been logged as read anywhere. */
function findRead(title) {
  return books.find(b => b.title === title) || pastReads.find(b => b.title === title) || null;
}

/* Renders a `rating` (1-5, any precision — a series average might be
   4.3333...) as plain text like "4.5 ★" or "4 ★", rounded to one decimal
   place and with a trailing ".0" dropped. Used for aria-labels and other
   plain-text spots; see starRatingHTML below for the visual widget.
   Returns "" for a missing rating so callers can skip the line entirely. */
function formatRating(rating) {
  if (rating == null) return "";
  return `${roundedRatingDisplay(rating)} ★`;
}

function roundedRatingDisplay(rating) {
  const rounded = Math.round(rating * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

/* Renders a `rating` as "4.5 ★" — the number first (rounded to one decimal,
   trailing ".0" dropped) so a series average like 4.3333... is actually
   legible, followed by a plain unicode star. Uses currentColor via normal
   text color, so it always matches whatever color/font-size the caller's
   wrapping element sets — nothing to configure here, and no per-page CSS
   needed (a custom SVG star icon used to live here, but it meant every new
   page had to remember to size it or the star rendered huge/broken).
   Returns "" for a missing rating so callers can skip the line entirely. */
function starRatingHTML(rating) {
  if (rating == null) return "";
  const display = roundedRatingDisplay(rating);
  return `<span class="star-rating" role="img" aria-label="${display} out of 6 stars"><span class="star-rating-num">${display}</span> ★</span>`;
}

/* What each star count means. Shown as a "Rating Key" breakdown near the
   top of all-books.html and 2026-reading-stats.html. Each page builds its
   own themed row markup from this list. */
const RATING_LEGEND = [
  {n: 6, text: "One of my all-time favorites, no notes"},
  {n: 5, text: "I would recommend if you like this genre"},
  {n: 4, text: "I really liked it but I wouldn't necessarily recommend"},
  {n: 3, text: "It was fine"},
  {n: 2, text: "I didn't like it"},
  {n: 1, text: "I actively disliked it"},
];

/* Multi-book series touched by the 2026 shelf, in reading order.
   Read/unread is computed via findRead() above, not stored per book.
   Entries here are just {title}, plus optional `cover` (a preview image
   for an unread book), `comingSoon:true`, `comingSoon:"Month D, YYYY"`,
   `comingSoon:"Month YYYY"` or `comingSoon:"YYYY"` (not released yet; see
   isComingSoon() for when each one flips, and prefer the exact date), or `pubDate:"Month YYYY"` (already released, you just
   haven't read it — shown on the series pop-up and the Series tab so
   you can see how old a book you're behind on actually is). Only add
   `pubDate` when you actually know it; it's fine to leave off.
   `status` reflects whether the AUTHOR is done writing the series, not
   whether you're caught up on it: "complete" = no more books planned,
   "ongoing" = more entries are announced or expected.
   `note: "..."` is your thoughts on the series as a whole, shown at the top
   of its pop-up (plain text, like a book note).
   `dnf: true` is a manual flag for a series you've decided not to continue
   (most likely won't read more of it). Shows a "DNF" status on
   the Series tab with its own filter, and its
   unread books no longer count toward "Books To Go". Remove it to undo. */
const SERIES = [
  {
    name: "Spirits of Christmas",
    author: "Cass Geller",
    status: "ongoing",
    books: [
      {title:"Mary & Brite"},
      {title:"Noel & Joy", pubDate:"November 2026"},
      {title:"Spirits of Christmas Book 3", comingSoon:true}
    ]
  },
  {
    name: "The Atlas",
    author: "Olivie Blake",
    status: "complete",
    books: [
      {title:"The Atlas Six"},
      {title:"The Atlas Paradox", pubDate:"October 2022"},
      {title:"The Atlas Complex", pubDate:"January 2024"}
    ]
  },
  {
    name: "Dungeon Crawler Carl (Graphic Novel)",
    author: "Matt Dinniman",
    status: "ongoing",
    books: [
      {title:"Dungeon Crawler Carl, Vol. 1 (Graphic Novel)"},
      {title:"Dungeon Crawler Carl, Vol. 2 (Graphic Novel)", pubDate:"October 2026"},
      {title:"Dungeon Crawler Carl, Vol. 3 (Graphic Novel)", comingSoon:"March 23, 2027"}
    ]
  },
  {
    name: "Lore Olympus",
    author: "Rachel Smythe",
    status: "complete",
    note: "Great for young adults. It handles consent and other hard topics with real care, and it opens the door to some important conversations.",
    books: [
      {title:"Lore Olympus: Volume One"},
      {title:"Lore Olympus: Volume Two", pubDate:"July 2022"},
      {title:"Lore Olympus: Volume Three", pubDate:"October 2022"},
      {title:"Lore Olympus: Volume Four", pubDate:"June 2023"},
      {title:"Lore Olympus: Volume Five", pubDate:"October 2023"},
      {title:"Lore Olympus: Volume Six", pubDate:"May 2024"},
      {title:"Lore Olympus: Volume Seven", pubDate:"October 2024"},
      {title:"Lore Olympus: Volume Eight", pubDate:"May 2025"},
      {title:"Lore Olympus: Volume Nine", pubDate:"October 2025"},
      {title:"Lore Olympus: Volume Ten", pubDate:"June 2026"},
      {title:"Lore Olympus: Volume Eleven", pubDate:"October 2026"}
    ]
  },
  {
    name: "The Empyrean (Fourth Wing)",
    author: "Rebecca Yarros",
    status: "ongoing",
    books: [
      {title:"Fourth Wing"},
      {title:"Iron Flame"},
      {title:"Onyx Storm"},
      {title:"Threshing Day", number:"Bonus", pubDate:"September 2026"},
      {title:"Empyrean Book 4", comingSoon:true},
      {title:"Empyrean Book 5", comingSoon:true}
    ]
  },
  {
    name: "Throne of Glass",
    author: "Sarah J. Maas",
    status: "complete",
    books: [
      {title:"The Assassin's Blade", number:"0.5"},
      {title:"Throne of Glass", number:"1"},
      {title:"Crown of Midnight", number:"2"},
      {title:"Heir of Fire", number:"3"},
      {title:"Queen of Shadows", number:"4"},
      {title:"Empire of Storms", number:"5"},
      {title:"Tower of Dawn", number:"6"},
      {title:"Kingdom of Ash", number:"7"}
    ]
  },
  {
    name: "A Court of Thorns and Roses",
    author: "Sarah J. Maas",
    status: "ongoing",
    books: [
      {title:"A Court of Thorns and Roses"},
      {title:"A Court of Mist and Fury"},
      {title:"A Court of Wings and Ruin"},
      {title:"A Court of Frost and Starlight"},
      {title:"A Court of Silver Flames"},
      {title:"A Court of Splintered Harmony", cover:"https://covers.openlibrary.org/b/isbn/9781639739134-L.jpg", pubDate:"October 2026"},
      {title:"A Court of Forgotten Melody", comingSoon:"January 12, 2027"}
    ]
  },
  {
    name: "Crescent City",
    author: "Sarah J. Maas",
    status: "ongoing",
    books: [
      {title:"House of Earth and Blood"},
      {title:"House of Sky and Breath"},
      {title:"House of Flame and Shadow"},
      {title:"Crescent City Book 4", comingSoon:true}
    ]
  },
  {
    name: "Heartstrings",
    author: "B.K. Borison",
    status: "ongoing",
    books: [
      {title:"First-Time Caller"},
      {title:"And Now, Back to You", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1748482477i/217513554.jpg"},
      {title:"Longtime Listener", comingSoon:"February 23, 2027"}
    ]
  },
  {
    name: "The Wicked Years",
    author: "Gregory Maguire",
    status: "ongoing",
    books: [
      {title:"Elphie: A Wicked Childhood", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1722577882i/199743711.jpg", pubDate:"2025"},
      {title:"Galinda: A Charmed Childhood", pubDate:"September 2026"},
      {title:"Wicked: Everyone Deserves the Chance to Fly"},
      {title:"Son of a Witch", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1370992595i/13521.jpg", pubDate:"2005"},
      {title:"A Lion Among Men", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1370992593i/3124249.jpg", pubDate:"October 2008"},
      {title:"Out of Oz", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1370992585i/10594929.jpg", pubDate:"November 2011"}
    ]
  },
  {
    name: "Assistant to the Villain",
    author: "Hannah Nicole Maehrer",
    status: "ongoing",
    books: [
      {title:"Assistant to the Villain"},
      {title:"Apprentice to the Villain", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1730881672i/203147386.jpg", pubDate:"August 2024"},
      {title:"Accomplice to the Villain", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1765013612i/219209774.jpg", pubDate:"August 2025"},
      {title:"Adversary to the Villain", pubDate:"August 2026"}
    ]
  },
  {
    name: "The Powerless Trilogy",
    author: "Lauren Roberts",
    status: "ongoing",
    dnf: true,
    books: [
      {title:"Powerless", number:"1"},
      {title:"Powerful", number:"1.5"},
      {title:"Reckless", number:"2"},
      {title:"Fearless", number:"3"},
      {title:"Fearful", number:"3.5", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1749656949i/220161171.jpg", pubDate:"2025"}
    ]
  },
  {
    name: "Arc of a Scythe",
    author: "Neal Shusterman",
    status: "complete",
    books: [
      {title:"Scythe"},
      {title:"Thunderhead", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1505658534i/33555224.jpg", pubDate:"2018"},
      {title:"The Toll", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1558117336i/43822024.jpg", pubDate:"November 2019"},
      {title:"Gleanings", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1649100303i/60320602.jpg", pubDate:"November 2022"}
    ]
  },
  {
    name: "Ruthless Boys of the Zodiac",
    author: "Caroline Peckham & Susanne Valenti",
    status: "complete",
    books: [
      {title:"Dark Fae"},
      {title:"Savage Fae"},
      {title:"Vicious Fae"},
      {title:"Broken Fae"},
      {title:"Warrior Fae"}
    ]
  },
  {
    name: "Zodiac Academy",
    author: "Caroline Peckham & Susanne Valenti",
    status: "ongoing",
    books: [
      {title:"Origins of an Academy Bully", number:"0.5"},
      {title:"The Awakening", number:"1"},
      {title:"Ruthless Fae", number:"2"},
      {title:"The Reckoning", number:"3"},
      {title:"Shadow Princess", number:"4"},
      {title:"Cursed Fates", number:"5"},
      {title:"The Big A.S.S. Party", number:"5.5"},
      {title:"Fated Throne", number:"6"},
      {title:"The Awakening as Told by the Boys", number:"1.5"},
      {title:"Heartless Sky", number:"7"},
      {title:"Sorrow and Starlight", number:"8"},
      {title:"Beyond the Veil", number:"8.5"},
      {title:"Live and Let Lionel", number:"Bonus"},
      {title:"Restless Stars", number:"9"},
      {title:"On the Cursed Day of Christmas", number:"10", pubDate:"October 2026"}
    ]
  },
  {
    name: "Darkmore Penitentiary",
    author: "Caroline Peckham & Susanne Valenti",
    status: "complete",
    books: [
      {title:"Caged Wolf"},
      {title:"Alpha Wolf"},
      {title:"Feral Wolf"},
      {title:"Wild Wolf"}
    ]
  },
  {
    name: "Sins of the Zodiac",
    author: "Caroline Peckham & Susanne Valenti",
    status: "ongoing",
    books: [
      {title:"Never Keep"},
      {title:"Echo Fort"},
      {title:"Cinder Vale"},
      {title:"Oracle Bay", comingSoon:"2027"}
    ]
  },
  {
    name: "The Ashen",
    author: "Demi Winters",
    status: "ongoing",
    books: [
      {title:"The Road of Bones"},
      {title:"Kingdom of Claw"},
      {title:"Roots of Darkness"},
      {title:"Dawn of the North"},
      {title:"Embers of Chaos", comingSoon:"May 18, 2027"},
      {title:"The Ashen Book 5", comingSoon:true}
    ]
  },
  {
    name: "Dungeon Crawler Carl",
    author: "Matt Dinniman",
    status: "ongoing",
    books: [
      {title:"Dungeon Crawler Carl", number:"1"},
      {title:"Carl's Doomsday Scenario", number:"2"},
      {title:"The Dungeon Anarchist's Cookbook", number:"3"},
      {title:"The Gate of the Feral Gods", number:"4"},
      {title:"The Butcher's Masquerade", number:"5", pubDate:"2022"},
      {title:"The Eye of the Bedlam Bride", number:"6", pubDate:"2023"},
      {title:"This Inevitable Ruin", number:"7", pubDate:"2025"},
      {title:"A Parade of Horribles", number:"8", pubDate:"2026"},
      {title:"The Beautiful Place", number:"9", comingSoon:true},
      {title:"Dungeon Crawler Carl, Book 10", number:"10", comingSoon:true}
    ]
  },
  {
    name: "Red Rising Saga",
    author: "Pierce Brown",
    status: "ongoing",
    books: [
      {title:"Red Rising"},
      {title:"Golden Son"},
      {title:"Morning Star"},
      {title:"Iron Gold"},
      {title:"Dark Age"},
      {title:"Light Bringer", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1667655583i/29227774.jpg"},
      {title:"Red God", comingSoon:true}
    ]
  },
  {
    name: "The Ravenhood",
    author: "Kate Stewart",
    status: "complete",
    books: [
      {title:"Flock"},
      {title:"Exodus"},
      {title:"The Finish Line"}
    ]
  },
  {
    name: "The Magicians Trilogy",
    author: "Lev Grossman",
    status: "complete",
    books: [
      {title:"The Magicians"},
      {title:"The Magician King"},
      {title:"The Magician's Land"}
    ]
  },
  {
    name: "Heartstring Duet",
    author: "Liv Zander",
    status: "complete",
    books: [
      {title:"Crown Me Dead"},
      {title:"Crown Me Yours"}
    ]
  },
  {
    name: "Court of Ravens",
    author: "Liv Zander",
    status: "complete",
    dnf: true,
    books: [
      {title:"Feathers So Vicious"},
      {title:"Shadows So Cruel", pubDate:"2023", cover:"https://covers.openlibrary.org/b/isbn/9781955871136-L.jpg"}
    ]
  },
  {
    name: "The Housemaid",
    author: "Freida McFadden",
    status: "complete",
    books: [
      {title:"The Housemaid"},
      {title:"The Housemaid's Secret"},
      {title:"The Housemaid's Wedding"},
      {title:"The Housemaid Is Watching"}
    ]
  },
  {
    name: "Letters of Enchantment",
    author: "Rebecca Ross",
    status: "complete",
    dnf: true,
    books: [
      {title:"Wild Reverence", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1737937394i/222376906.jpg", pubDate:"2025"},
      {title:"Divine Rivals"},
      {title:"Ruthless Vows"}
    ]
  },
  {
    name: "The Shining",
    author: "Stephen King",
    status: "complete",
    books: [
      {title:"The Shining"},
      {title:"Doctor Sleep"}
    ]
  },
  {
    name: "Firefly Lane",
    author: "Kristin Hannah",
    status: "complete",
    books: [
      {title:"Firefly Lane"},
      {title:"Fly Away"}
    ]
  },
  {
    name: "Skye O'Shea Paranormal Cozy Mystery",
    author: "Rowan Dillon",
    status: "ongoing",
    dnf: true,
    books: [
      {title:"A Mystical Legacy", number:"0.5"},
      {title:"Bogs, Brews, and Banshees", number:"1", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1699539434i/201899519.jpg", pubDate:"March 2024"},
      {title:"Whispers, Whiskey, and Wishes", number:"2", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1708359064i/208878163.jpg", pubDate:"October 2024"},
      {title:"Pranks, Poitin, and Pucas", number:"3", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1724848086i/217912014.jpg", pubDate:"2025"},
      {title:"Roots, Rum, and Revenants", number:"4", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1758805415i/242063842.jpg", pubDate:"2025"},
      {title:"Spectacles, Sangria, and Selkies", number:"5", cover:"https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1782483297i/254609775.jpg", pubDate:"June 2026"},
      {title:"Greed, Guinness, and Grogochs", number:"6", comingSoon:"April 2027"},
      {title:"Murder, Mead, and Mayhem", number:"7", comingSoon:true}
    ]
  },
  {
    name: "Fae & Alchemy",
    author: "Callie Hart",
    status: "ongoing",
    books: [
      {title:"Quicksilver"},
      {title:"Brimstone"},
      {title:"Fae & Alchemy Book 3", number:"3", comingSoon:"September 7, 2027"}
    ]
  },
  {
    name: "Crowns of Nyaxia",
    author: "Carissa Broadbent",
    status: "ongoing",
    books: [
      {title:"The Serpent and the Wings of Night", number:"1"},
      {title:"Six Scorched Roses", number:"1.5"},
      {title:"The Ashes & the Star-Cursed King", number:"2"},
      {title:"Slaying the Vampire Conqueror", number:"2.5"},
      {title:"The Songbird & the Heart of Stone", number:"3"},
      {title:"The Fallen & the Kiss of Dusk", number:"4"},
      {title:"The Lion & the Deathless Dark", number:"5", pubDate:"2026"},
      {title:"Crowns of Nyaxia Book 6", number:"6", comingSoon:"2027"}
    ]
  },
  {
    name: "The Witcher",
    author: "Andrzej Sapkowski",
    status: "ongoing",
    dnf: true,
    books: [
      {title:"The Last Wish", number:"1"},
      {title:"Sword of Destiny", number:"2"},
      {title:"Blood of Elves", number:"3"},
      {title:"Time of Contempt", number:"4", pubDate:"2013"},
      {title:"Baptism of Fire", number:"5", pubDate:"2014"},
      {title:"The Tower of the Swallow", number:"6", pubDate:"2016"},
      {title:"The Lady of the Lake", number:"7", pubDate:"2017"},
      {title:"Season of Storms", number:"8", pubDate:"2018"},
      {title:"Crossroads of Ravens", number:"9", pubDate:"2025"}
    ]
  },
  {
    name: "Chronicles of Narnia",
    author: "C.S. Lewis",
    status: "complete",
    books: [
      {title:"The Magician's Nephew"},
      {title:"The Lion, the Witch and the Wardrobe"},
      {title:"The Horse and His Boy"},
      {title:"Prince Caspian"},
      {title:"The Voyage of the Dawn Treader"},
      {title:"The Silver Chair"},
      {title:"The Last Battle"}
    ]
  },
  {
    name: "The Mortal Instruments",
    author: "Cassandra Clare",
    status: "complete",
    dnf: true,
    books: [
      {title:"City of Bones"},
      {title:"City of Ashes"},
      {title:"City of Glass"},
      {title:"City of Fallen Angels", pubDate:"2011"},
      {title:"City of Lost Souls", pubDate:"2012"},
      {title:"City of Heavenly Fire", pubDate:"2014"}
    ]
  },
  {
    name: "It Ends with Us",
    author: "Colleen Hoover",
    status: "complete",
    books: [
      {title:"It Ends with Us"},
      {title:"It Starts with Us"}
    ]
  },
  {
    name: "Fifty Shades",
    author: "E.L. James",
    status: "complete",
    books: [
      {title:"Fifty Shades of Grey"},
      {title:"Fifty Shades Darker"},
      {title:"Fifty Shades Freed"}
    ]
  },
  {
    name: "Cat and Mouse",
    author: "H.D. Carlton",
    status: "complete",
    books: [
      {title:"Haunting Adeline"},
      {title:"Hunting Adeline"}
    ]
  },
  {
    name: "The Ruinous Love Trilogy",
    author: "Brynne Weaver",
    status: "complete",
    books: [
      {title:"Butcher & Blackbird", number:"1", pubDate:"January 2024"},
      {title:"Leather & Lark", number:"2", pubDate:"June 2024"},
      {title:"Scythe & Sparrow", number:"3", pubDate:"February 2025"}
    ]
  },
  {
    name: "Harry Potter",
    author: "J.K. Rowling",
    status: "complete",
    books: [
      {title:"Harry Potter and the Sorcerer's Stone"},
      {title:"Harry Potter and the Chamber of Secrets"},
      {title:"Harry Potter and the Prisoner of Azkaban"},
      {title:"Harry Potter and the Goblet of Fire"},
      {title:"Harry Potter and the Order of the Phoenix"},
      {title:"Harry Potter and the Half-Blood Prince"},
      {title:"Harry Potter and the Deathly Hallows"},
      {title:"Harry Potter and the Cursed Child: Parts One and Two"}
    ]
  },
  {
    name: "Hierarchy",
    author: "James Islington",
    status: "ongoing",
    books: [
      {title:"The Will of the Many"},
      {title:"The Strength of the Few"},
      {title:"The Justice of One", comingSoon:true}
    ]
  },
  {
    name: "Summer",
    author: "Jenny Han",
    status: "complete",
    books: [
      {title:"The Summer I Turned Pretty"},
      {title:"It's Not Summer Without You"},
      {title:"We'll Always Have Summer"}
    ]
  },
  {
    name: "Wicked Games",
    author: "Kaylie Smith",
    status: "ongoing",
    books: [
      {title:"Phantasma"},
      {title:"Enchantra"},
      {title:"Daemonica", comingSoon:"April 13, 2027"}
    ]
  },
  {
    name: "Bloody Jack",
    author: "L.A. Meyer",
    status: "ongoing",
    dnf: true,
    books: [
      {title:"Bloody Jack: Being an Account of the Curious Adventures of Mary \"Jacky\" Faber, Ship's Boy"},
      {title:"Curse of the Blue Tattoo: Being an Account of the Misadventures of Jacky Faber, Midshipman and Fine Lady"},
      {title:"Under the Jolly Roger: Being an Account of the Further Nautical Adventures of Jacky Faber"},
      {title:"In the Belly of the Bloodhound: Being an Account of a Particularly Peculiar Adventure in the Life of Jacky Faber", pubDate:"2006"},
      {title:"Mississippi Jack: Being an Account of the Further Waterborne Adventures of Jacky Faber", pubDate:"2007"},
      {title:"My Bonny Light Horseman: Being an Account of the Further Adventures of Jacky Faber, in Love and War", pubDate:"2008"},
      {title:"Rapture of the Deep: Being an Account of the Further Adventures of Jacky Faber, Soldier, Sailor, Mermaid, Spy", pubDate:"2009"},
      {title:"The Wake of the Lorelei Lee: Being an Account of the Further Adventures of Jacky Faber, on Her Way to Botany Bay", pubDate:"2010"},
      {title:"The Mark of the Golden Dragon: Being an Account of the Further Adventures of Jacky Faber, Jewel of the East, Vexation of the West, and Pearl of the South China Sea", pubDate:"2011"},
      {title:"Viva Jacquelina!: Being an Account of the Further Adventures of Jacky Faber, Over the Hills and Far Away", pubDate:"2012"},
      {title:"Boston Jacky: Being an Account of the Further Adventures of Jacky Faber, Taking Care of Business", pubDate:"2013"},
      {title:"Wild Rover No More: Being the Last Recorded Account of the Life and Times of Jacky Faber", pubDate:"2014"}
    ]
  },
  {
    name: "Ninth House",
    author: "Leigh Bardugo",
    status: "ongoing",
    books: [
      {title:"Ninth House"},
      {title:"Hell Bent"},
      {title:"Dead Beat", pubDate:"September 2026"}
    ]
  },
  {
    name: "Time Quintet",
    author: "Madeleine L'Engle",
    status: "complete",
    books: [
      {title:"A Wrinkle in Time"},
      {title:"A Wind in the Door"},
      {title:"A Swiftly Tilting Planet"},
      {title:"Many Waters"},
      {title:"An Acceptable Time"}
    ]
  },
  {
    name: "Bridgertons",
    author: "Julia Quinn",
    status: "complete",
    dnf: true,
    books: [
      {title:"The Duke and I"},
      {title:"The Duke and I: The 2nd Epilogue", pubDate:"2013"},
      {title:"The Viscount Who Loved Me", pubDate:"December 2000"},
      {title:"The Viscount Who Loved Me: The 2nd Epilogue", pubDate:"2013"},
      {title:"An Offer From a Gentleman", pubDate:"July 2001"},
      {title:"An Offer From a Gentleman: The 2nd Epilogue", pubDate:"2013"},
      {title:"Romancing Mister Bridgerton", pubDate:"July 2002"},
      {title:"Romancing Mister Bridgerton: The 2nd Epilogue", pubDate:"2013"},
      {title:"To Sir Phillip, With Love", pubDate:"2003"},
      {title:"To Sir Phillip, With Love: The 2nd Epilogue", pubDate:"2013"},
      {title:"When He Was Wicked", pubDate:"2004"},
      {title:"When He Was Wicked: The 2nd Epilogue", pubDate:"2013"},
      {title:"It's In His Kiss", pubDate:"2005"},
      {title:"It's In His Kiss: The 2nd Epilogue", pubDate:"2013"},
      {title:"On the Way to the Wedding", pubDate:"June 2006"},
      {title:"On the Way to the Wedding: The 2nd Epilogue", pubDate:"2013"}
    ]
  },
  {
    name: "The Handmaid's Tale",
    author: "Margaret Atwood",
    status: "complete",
    books: [
      {title:"The Handmaid's Tale"},
      {title:"The Testaments"}
    ]
  },
  {
    name: "The Crypt Series",
    author: "Molly R. Anderson",
    status: "ongoing",
    books: [
      {title:"The Crypt of Lost Souls"},
      {title:"Revenge of The Reaper"},
      {title:"The Crypt Series Book 3", comingSoon:true}
    ]
  },
  {
    name: "Hades & Persephone",
    author: "Scarlett St. Clair",
    status: "complete",
    dnf: true,
    books: [
      {title:"A Touch of Darkness"},
      {title:"A Touch of Ruin"},
      {title:"A Touch of Malice", pubDate:"2021"},
      {title:"A Touch of Chaos", pubDate:"2024"},
      {title:"A Christmas of Chaos", number:"Bonus", pubDate:"2025"}
    ]
  },
  {
    name: "Uglies",
    author: "Scott Westerfeld",
    status: "complete",
    books: [
      {title:"Uglies"},
      {title:"Pretties"},
      {title:"Specials"},
      {title:"Extras"}
    ]
  },
  {
    name: "Caraval",
    author: "Stephanie Garber",
    status: "complete",
    books: [
      {title:"Caraval"},
      {title:"Legendary"},
      {title:"Finale"},
      {title:"Spectacular", number:"3.5", pubDate:"October 2024"}
    ]
  },
  {
    name: "Once Upon a Broken Heart",
    author: "Stephanie Garber",
    status: "ongoing",
    books: [
      {title:"Once Upon a Broken Heart"},
      {title:"The Ballad of Never After"},
      {title:"A Curse for True Love"},
      {title:"The Mirror of Infinite Endings", pubDate:"September 2026"}
    ]
  },
  {
    name: "The Twilight Saga",
    author: "Stephenie Meyer",
    status: "complete",
    books: [
      {title:"Twilight"},
      {title:"New Moon"},
      {title:"Eclipse"},
      {title:"Breaking Dawn"},
      {title:"Midnight Sun"}
    ]
  },
  {
    name: "The Hunger Games",
    author: "Suzanne Collins",
    status: "complete",
    books: [
      {title:"The Ballad of Songbirds and Snakes"},
      {title:"Sunrise on the Reaping"},
      {title:"The Hunger Games"},
      {title:"Catching Fire"},
      {title:"Mockingjay"}
    ]
  },
  {
    name: "Divergent",
    author: "Veronica Roth",
    status: "complete",
    books: [
      {title:"Divergent"},
      {title:"Insurgent"},
      {title:"Allegiant"}
    ]
  },
  {
    name: "Chronicles of The One",
    author: "Nora Roberts",
    status: "complete",
    books: [
      {title:"Year One"},
      {title:"Of Blood and Bone"},
      {title:"The Rise of Magicks"}
    ]
  },
  {
    name: "Dune Chronicles",
    author: "Frank Herbert",
    status: "complete",
    dnf: true,
    books: [
      {title:"Dune"},
      {title:"Dune Messiah", pubDate:"1969"},
      {title:"Children of Dune", pubDate:"1976"},
      {title:"God Emperor of Dune", pubDate:"1981"},
      {title:"Heretics of Dune", pubDate:"1984"},
      {title:"Chapterhouse: Dune", pubDate:"1985"}
    ]
  },
  {
    name: "The Maze Runner",
    author: "James Dashner",
    status: "complete",
    books: [
      {title:"The Maze Runner"},
      {title:"The Scorch Trials"},
      {title:"The Death Cure"},
      {title:"The Kill Order"},
      {title:"The Fever Code"}
    ]
  },
  {
    name: "The Inheritance Cycle",
    author: "Christopher Paolini",
    status: "ongoing",
    dnf: true,
    books: [
      {title:"Eragon"},
      {title:"Eldest", pubDate:"August 2005"},
      {title:"Brisingr", pubDate:"September 2008"},
      {title:"Inheritance", pubDate:"November 2011"},
      {title:"Murtagh", pubDate:"November 2023"},
      {title:"The Book of Remembrance", number:"Bonus", pubDate:"September 2026"},
      {title:"The Inheritance Cycle Book 6", comingSoon:true}
    ]
  },
  {
    name: "His Dark Materials",
    author: "Philip Pullman",
    status: "complete",
    dnf: true,
    books: [
      {title:"Once Upon a Time in the North", number:"0.5", pubDate:"April 2008"},
      {title:"The Collectors", number:"0.6", pubDate:"September 2022"},
      {title:"The Golden Compass", number:"1"},
      {title:"The Subtle Knife", number:"2", pubDate:"July 1997"},
      {title:"The Amber Spyglass", number:"3", pubDate:"October 2000"},
      {title:"Lyra's Oxford", number:"3.5", pubDate:"October 2003"},
      {title:"Serpentine", number:"3.6", pubDate:"October 2020"},
      {title:"The Imagination Chamber", number:"3.7", pubDate:"April 2022"}
    ]
  },
  {
    name: "The Giver Quartet",
    author: "Lois Lowry",
    status: "complete",
    dnf: true,
    books: [
      {title:"The Giver"},
      {title:"Gathering Blue", pubDate:"September 2000"},
      {title:"Messenger", pubDate:"April 2004"},
      {title:"Son", pubDate:"October 2012"}
    ]
  },
  {
    name: "Anne of Green Gables",
    author: "L.M. Montgomery",
    status: "complete",
    dnf: true,
    books: [
      {title:"Anne of Green Gables"},
      {title:"Anne of Avonlea", pubDate:"1909"},
      {title:"Anne of the Island", pubDate:"1915"},
      {title:"Anne of Windy Poplars", pubDate:"1946"},
      {title:"Anne's House of Dreams", pubDate:"1917"},
      {title:"Anne of Ingleside", pubDate:"1938"},
      {title:"Rainbow Valley", pubDate:"1919"},
      {title:"Rilla of Ingleside", pubDate:"1921"}
    ]
  },
  {
    name: "The Princess Diaries",
    author: "Meg Cabot",
    status: "complete",
    dnf: true,
    books: [
      {title:"The Princess Diaries"},
      {title:"Princess in the Spotlight", pubDate:"2001"},
      {title:"Princess in Love", pubDate:"2002"},
      {title:"Princess in Waiting", pubDate:"2003"},
      {title:"Princess in Pink", pubDate:"2004"},
      {title:"Princess in Training", pubDate:"2005"},
      {title:"Party Princess", pubDate:"2006"},
      {title:"Princess on the Brink", pubDate:"2006"},
      {title:"Princess Mia", pubDate:"2007"},
      {title:"Forever Princess", pubDate:"2009"},
      {title:"Royal Wedding", pubDate:"2015"},
      {title:"The Quarantine Princess Diaries", pubDate:"March 2023"}
    ]
  },
  {
    name: "A Dickens of a Crime",
    author: "Heather Redmond",
    status: "ongoing",
    dnf: true,
    books: [
      {title:"A Tale of Two Murders", pubDate:"August 2018"},
      {title:"Grave Expectations", pubDate:"2019"},
      {title:"A Christmas Carol Murder"},
      {title:"The Pickwick Murders", pubDate:"October 2021"},
      {title:"A Twist of Murder", pubDate:"November 2022"}
    ]
  }
];

/* Christmas books (christmas: true, or the older subgenre:"Christmas").
   Used by the 🎄 Christmas filters on Books, New Releases and On Screen. */
const isChristmasBook = b => !!(b && (b.christmas || b.subgenre === "Christmas"));
const CHRISTMAS_TITLES = new Set([...books, ...pastReads].filter(isChristmasBook).map(b => b.title));

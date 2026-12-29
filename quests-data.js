/* =========================================================================
   Reading Quests: series and authors Megan is working through in order.
   Used by quests.html (the Quests tab). Loads after reading-data.js.

   Nothing here is ticked off by hand. A book counts as read when the same
   title is logged in `books` or `pastReads` in reading-data.js, so finishing
   a book the usual way checks it off here too. Titles are matched loosely
   (case, punctuation, a leading "The", and anything after a colon don't
   matter), so "Mistborn: The Final Empire" matches "The Final Empire".
   If a logged title still doesn't match, add it to the book's `also` list.

   Each quest:
     id:     short unique key (letters and dashes)
     kind:   "series" or "author"
     name:   what the card is called
     by:     author line shown under the name
     emoji:  one emoji for the card
     color:  the card's accent color
     note:   optional, one or two lines shown under the name
     parts:  the reading order, in groups. Each group has a `name` and `books`.
     main:   true on the one quest to feature at the top as the main quest.
             If none is marked, the page features the quest read most recently.
     abandoned: true to file the quest under the Abandoned tab.

   The page sorts quests into tabs by itself: In progress (a book read),
   Not started (none read), Caught up (every book that's out is read but
   more are coming), and Completed (all read,
   nothing more coming). Only Abandoned is set by hand.

   Each book:
     {title:"..."}                 a book in the path
     also:["..."]                  other titles it might be logged under
     extra:true                    optional side read: shown, but doesn't
                                   count toward the quest's progress
     comingSoon:true or "2027"     not out yet (doesn't count until it is)
     tag:"..."                     a short label like "novella"

   To add a quest, add an entry to QUESTS. Order of QUESTS = order on the page.
   ========================================================================= */
const QUESTS = [
  {
    id: "blood-and-ash",
    kind: "series",
    name: "Blood and Ash / Flesh and Fire",
    by: "Jennifer L. Armentrout",
    emoji: "🥀",
    color: "#9b2d3c",
    note: "The two series alternate, so this is the combined order.",
    parts: [
      { name: "Reading order", books: [
        {title:"From Blood and Ash"},
        {title:"A Kingdom of Flesh and Fire"},
        {title:"The Crown of Gilded Bones"},
        {title:"A Shadow in the Ember"},
        {title:"The War of Two Queens"},
        {title:"A Light in the Flame"},
        {title:"A Soul of Ash and Blood"},
        {title:"A Fire in the Flesh"},
        {title:"Visions of Flesh and Blood", tag:"companion", extra:true},
        {title:"Born of Blood and Ash"},
        {title:"The Primal of Blood and Bone"},
        {title:"A Crown of Ruin", tag:"novella"}
      ]}
    ]
  },
  {
    id: "shadowhunters",
    kind: "series",
    name: "The Shadowhunter Chronicles",
    by: "Cassandra Clare",
    emoji: "🗡️",
    color: "#3e5a7a",
    note: "Series order. The short story collections and Magnus Bane books are optional extras.",
    parts: [
      { name: "The Mortal Instruments", books: [
        {title:"City of Bones"},
        {title:"City of Ashes"},
        {title:"City of Glass"},
        {title:"City of Fallen Angels"},
        {title:"City of Lost Souls"},
        {title:"City of Heavenly Fire"}
      ]},
      { name: "The Infernal Devices", books: [
        {title:"Clockwork Angel"},
        {title:"Clockwork Prince"},
        {title:"Clockwork Princess"}
      ]},
      { name: "The Dark Artifices", books: [
        {title:"Lady Midnight"},
        {title:"Lord of Shadows"},
        {title:"Queen of Air and Darkness"}
      ]},
      { name: "The Last Hours", books: [
        {title:"Chain of Gold"},
        {title:"Chain of Iron"},
        {title:"Chain of Thorns"}
      ]},
      { name: "The Wicked Powers", books: [
        {title:"The Last King of Faerie"},
        {title:"The Last Prince of Hell", comingSoon:"2027"},
        {title:"The Last Shadowhunter", comingSoon:true}
      ]}
    ]
  },
  {
    id: "cosmere",
    kind: "series",
    name: "The Cosmere",
    by: "Brandon Sanderson",
    emoji: "🌌",
    color: "#4f6f8f",
    note: "Mistborn first, then Stormlight with Warbreaker before Words of Radiance. The rest can go anywhere after that.",
    parts: [
      { name: "Mistborn", books: [
        {title:"The Final Empire", also:["Mistborn"]},
        {title:"The Well of Ascension"},
        {title:"The Hero of Ages"}
      ]},
      { name: "The Stormlight Archive", books: [
        {title:"The Way of Kings"},
        {title:"Warbreaker", tag:"read before Words of Radiance"},
        {title:"Words of Radiance"},
        {title:"Edgedancer", tag:"novella", extra:true},
        {title:"Oathbringer"},
        {title:"Dawnshard", tag:"novella", extra:true},
        {title:"Rhythm of War"},
        {title:"Wind and Truth"}
      ]},
      { name: "Wax and Wayne", books: [
        {title:"The Alloy of Law"},
        {title:"Shadows of Self"},
        {title:"The Bands of Mourning"},
        {title:"The Lost Metal"}
      ]},
      { name: "Anytime after", books: [
        {title:"Tress of the Emerald Sea"},
        {title:"Yumi and the Nightmare Painter"},
        {title:"Elantris"},
        {title:"The Sunlit Man"},
        {title:"Isles of the Emberdark"},
        {title:"Arcanum Unbounded", tag:"short stories", extra:true}
      ]}
    ]
  },
  {
    id: "stephen-king",
    kind: "author",
    name: "Every Stephen King",
    by: "Stephen King",
    emoji: "👑",
    color: "#7a4a2a",
    note: "Grouped like your Notion reading order page. Only the series need to go in order.",
    parts: [
      { name: "The Dark Tower", books: [
        {title:"The Gunslinger"},
        {title:"The Drawing of the Three"},
        {title:"The Waste Lands"},
        {title:"Wizard and Glass"},
        {title:"The Wind Through the Keyhole"},
        {title:"Wolves of the Calla"},
        {title:"Song of Susannah"},
        {title:"The Dark Tower"}
      ]},
      { name: "Bill Hodges and Holly Gibney", books: [
        {title:"Mr. Mercedes"},
        {title:"Finders Keepers"},
        {title:"End of Watch"},
        {title:"The Outsider"},
        {title:"If It Bleeds", tag:"title novella has Holly"},
        {title:"Holly"},
        {title:"Never Flinch"}
      ]},
      { name: "The Talisman", books: [
        {title:"The Talisman"},
        {title:"Black House"},
        {title:"Other Worlds Than These"}
      ]},
      { name: "The Shining", books: [
        {title:"The Shining"},
        {title:"Doctor Sleep"}
      ]},
      { name: "Gwendy", books: [
        {title:"Gwendy's Button Box"},
        {title:"Gwendy's Magic Feather"},
        {title:"Gwendy's Final Task"}
      ]},
      { name: "Classic era", books: [
        {title:"Carrie"},
        {title:"'Salem's Lot"},
        {title:"The Stand"},
        {title:"The Dead Zone"},
        {title:"Firestarter"},
        {title:"Cujo"},
        {title:"The Running Man"},
        {title:"Christine"},
        {title:"Pet Sematary"},
        {title:"It"},
        {title:"Misery"},
        {title:"The Tommyknockers"},
        {title:"The Dark Half"},
        {title:"Needful Things"},
        {title:"Gerald's Game"},
        {title:"Dolores Claiborne"},
        {title:"Insomnia"},
        {title:"Rose Madder"},
        {title:"Desperation"},
        {title:"The Regulators"},
        {title:"Bag of Bones"},
        {title:"The Girl Who Loved Tom Gordon"},
        {title:"The Green Mile"}
      ]},
      { name: "Modern era", books: [
        {title:"Dreamcatcher"},
        {title:"From a Buick 8"},
        {title:"Cell"},
        {title:"Lisey's Story"},
        {title:"Duma Key"},
        {title:"Under the Dome"},
        {title:"11/22/63"},
        {title:"Joyland"},
        {title:"Revival"},
        {title:"The Institute"},
        {title:"Billy Summers"},
        {title:"Fairy Tale"}
      ]},
      { name: "Story collections", books: [
        {title:"Night Shift"},
        {title:"Different Seasons"},
        {title:"Skeleton Crew"},
        {title:"Four Past Midnight"},
        {title:"Nightmares & Dreamscapes"},
        {title:"Everything's Eventual"},
        {title:"Just After Sunset"},
        {title:"Full Dark, No Stars"},
        {title:"The Bazaar of Bad Dreams"},
        {title:"You Like It Darker"}
      ]},
      { name: "Nonfiction", books: [
        {title:"Danse Macabre"},
        {title:"On Writing", also:["On Writing: A Memoir of the Craft"]},
        {title:"Faithful"}
      ]}
    ]
  },
  {
    id: "freida-mcfadden",
    kind: "author",
    name: "Every Freida McFadden",
    by: "Freida McFadden",
    emoji: "🔪",
    color: "#5b3a5e",
    note: "Grouped like your Notion reading order page. Only the series need to go in order, so pick the standalones by vibe.",
    parts: [
      { name: "The Housemaid", books: [
        {title:"The Housemaid"},
        {title:"The Housemaid's Secret"},
        {title:"The Housemaid Is Watching"},
        {title:"The Housemaid's Wedding", tag:"novella"}
      ]},
      { name: "Dr. Jane McGill", books: [
        {title:"The Devil Wears Scrubs"},
        {title:"The Devil You Know"}
      ]},
      { name: "Prescription: Murder", books: [
        {title:"Dead Med", also:["Suicide Med"]},
        {title:"Brain Damage"}
      ]},
      { name: "Standalones", books: [
        {title:"Baby City"},
        {title:"The Surrogate Mother"},
        {title:"The Ex"},
        {title:"The Perfect Son"},
        {title:"The Wife Upstairs"},
        {title:"One by One"},
        {title:"Want to Know a Secret?"},
        {title:"The Locked Door"},
        {title:"Do Not Disturb"},
        {title:"Do You Remember?"},
        {title:"The Inmate"},
        {title:"Never Lie"},
        {title:"Ward D"},
        {title:"The Coworker"},
        {title:"The Teacher"},
        {title:"The Boyfriend"},
        {title:"The Crash"},
        {title:"The Tenant"},
        {title:"The Intruder"},
        {title:"Dear Debbie"},
        {title:"The Divorce"},
        {title:"The Witch"},
        {title:"The Sleepwalker", comingSoon:"2027"}
      ]},
      { name: "Short stories and novellas", books: [
        {title:"11 out of 10", tag:"short stories"},
        {title:"The Gift", tag:"short story"},
        {title:"The Widow's Husband's Secret Lie", tag:"novella"},
        {title:"Death Row", tag:"short story"},
        {title:"The Dinner Party", also:["The Dinner Party: A Pick Your Poison Adventure"], tag:"short story"}
      ]}
    ]
  },
  {
    id: "grishaverse",
    kind: "series",
    name: "The Grishaverse",
    by: "Leigh Bardugo",
    emoji: "☀️",
    color: "#8a6a2f",
    note: "Release order, which is the usual way in. Each duology builds on the trilogy before it.",
    parts: [
      { name: "Shadow and Bone", books: [
        {title:"Shadow and Bone"},
        {title:"Siege and Storm"},
        {title:"Ruin and Rising"}
      ]},
      { name: "Six of Crows", books: [
        {title:"Six of Crows"},
        {title:"Crooked Kingdom"}
      ]},
      { name: "King of Scars", books: [
        {title:"King of Scars"},
        {title:"Rule of Wolves"}
      ]},
      { name: "Anytime after", books: [
        {title:"The Language of Thorns", tag:"fairy tales", extra:true},
        {title:"The Lives of Saints", tag:"companion", extra:true}
      ]}
    ]
  },
  {
    id: "elfhame",
    kind: "series",
    name: "Elfhame",
    by: "Holly Black",
    emoji: "🍄",
    color: "#4e6b3a",
    note: "Every book set in the world of Faerie, in release order. The Cruel Prince is the usual way in, and the earlier books add backstory.",
    parts: [
      { name: "Modern Faerie Tales", books: [
        {title:"Tithe"},
        {title:"Valiant"},
        {title:"Ironside"}
      ]},
      { name: "Standalone", books: [
        {title:"The Darkest Part of the Forest"}
      ]},
      { name: "The Folk of the Air", books: [
        {title:"The Cruel Prince"},
        {title:"The Lost Sisters", tag:"novella", extra:true},
        {title:"The Wicked King"},
        {title:"The Queen of Nothing"},
        {title:"How the King of Elfhame Learned to Hate Stories", tag:"companion", extra:true}
      ]},
      { name: "The Stolen Heir", books: [
        {title:"The Stolen Heir"},
        {title:"The Prisoner's Throne"}
      ]}
    ]
  },
  {
    id: "camp-half-blood",
    kind: "series",
    name: "Camp Half-Blood",
    by: "Rick Riordan",
    emoji: "⚡",
    color: "#2f6f8f",
    note: "The Greek and Roman demigod books in release order. Written for younger readers.",
    parts: [
      { name: "Percy Jackson and the Olympians", books: [
        {title:"The Lightning Thief"},
        {title:"The Sea of Monsters"},
        {title:"The Titan's Curse"},
        {title:"The Battle of the Labyrinth"},
        {title:"The Last Olympian"}
      ]},
      { name: "The Heroes of Olympus", books: [
        {title:"The Lost Hero"},
        {title:"The Son of Neptune"},
        {title:"The Mark of Athena"},
        {title:"The House of Hades"},
        {title:"The Blood of Olympus"}
      ]},
      { name: "The Trials of Apollo", books: [
        {title:"The Hidden Oracle"},
        {title:"The Dark Prophecy"},
        {title:"The Burning Maze"},
        {title:"The Tyrant's Tomb"},
        {title:"The Tower of Nero"}
      ]},
      { name: "Percy's senior year", books: [
        {title:"The Chalice of the Gods"},
        {title:"Wrath of the Triple Goddess"}
      ]},
      { name: "Nico di Angelo", books: [
        {title:"The Sun and the Star"},
        {title:"The Court of the Dead"}
      ]},
      { name: "Camp Half-Blood", books: [
        {title:"The Wild Zone"}
      ]}
    ]
  },
  {
    id: "shades-of-magic",
    kind: "series",
    name: "Shades of Magic",
    by: "V.E. Schwab",
    emoji: "🪄",
    color: "#9b3434",
    note: "Red, Grey and White London. The Threads of Power picks up seven years later.",
    parts: [
      { name: "Shades of Magic", books: [
        {title:"A Darker Shade of Magic"},
        {title:"A Gathering of Shadows"},
        {title:"A Conjuring of Light"}
      ]},
      { name: "Threads of Power", books: [
        {title:"The Fragile Threads of Power"},
        {title:"Threads of Power book 2", comingSoon:true}
      ]}
    ]
  },
  {
    id: "elderlings",
    kind: "series",
    name: "Realm of the Elderlings",
    by: "Robin Hobb",
    emoji: "🐉",
    color: "#5a4a7a",
    note: "Read in this order. Fitz narrates the Farseer books, and the Liveship and Rain Wild books fill in the wider world.",
    parts: [
      { name: "The Farseer Trilogy", books: [
        {title:"Assassin's Apprentice"},
        {title:"Royal Assassin"},
        {title:"Assassin's Quest"}
      ]},
      { name: "The Liveship Traders", books: [
        {title:"Ship of Magic"},
        {title:"The Mad Ship"},
        {title:"Ship of Destiny"}
      ]},
      { name: "The Tawny Man", books: [
        {title:"Fool's Errand"},
        {title:"The Golden Fool"},
        {title:"Fool's Fate"}
      ]},
      { name: "The Rain Wild Chronicles", books: [
        {title:"Dragon Keeper"},
        {title:"Dragon Haven"},
        {title:"City of Dragons"},
        {title:"Blood of Dragons"}
      ]},
      { name: "Fitz and the Fool", books: [
        {title:"Fool's Assassin"},
        {title:"Fool's Quest"},
        {title:"Assassin's Fate"}
      ]}
    ]
  },
  {
    id: "middle-earth",
    kind: "series",
    name: "Middle-earth",
    by: "J.R.R. Tolkien",
    emoji: "💍",
    color: "#6b5a2f",
    note: "The Hobbit and The Lord of the Rings first, then the older ages of Middle-earth.",
    parts: [
      { name: "The Hobbit", books: [
        {title:"The Hobbit"}
      ]},
      { name: "The Lord of the Rings", books: [
        {title:"The Fellowship of the Ring"},
        {title:"The Two Towers"},
        {title:"The Return of the King"}
      ]},
      { name: "The Elder Days", books: [
        {title:"The Silmarillion"},
        {title:"Unfinished Tales"},
        {title:"The Children of Húrin", also:["The Children of Hurin"]},
        {title:"Beren and Lúthien", also:["Beren and Luthien"]},
        {title:"The Fall of Gondolin"}
      ]},
      { name: "Anytime after", books: [
        {title:"The Fall of Númenor", also:["The Fall of Numenor"], extra:true},
        {title:"The Adventures of Tom Bombadil", extra:true}
      ]}
    ]
  },
  {
    id: "caraval-world",
    kind: "series",
    name: "The Caraval World",
    by: "Stephanie Garber",
    emoji: "🎪",
    color: "#a33a5c",
    note: "Caraval first, then Once Upon a Broken Heart, which brings back Jacks and Legendary.",
    parts: [
      { name: "Caraval", books: [
        {title:"Caraval"},
        {title:"Legendary"},
        {title:"Finale"},
        {title:"Spectacular", tag:"novella"}
      ]},
      { name: "Once Upon a Broken Heart", books: [
        {title:"Once Upon a Broken Heart"},
        {title:"The Ballad of Never After"},
        {title:"A Curse for True Love"},
        {title:"The Mirror of Infinite Endings"}
      ]}
    ]
  },
  {
    id: "solaria",
    kind: "series",
    name: "Solaria",
    by: "Caroline Peckham & Susanne Valenti",
    emoji: "♈",
    color: "#7a3d8f",
    main: true,
    note: "Every series set in Solaria. Sins of the Zodiac is the newest, with a new cast.",
    parts: [
      { name: "Zodiac Academy", books: [
        {title:"Origins of an Academy Bully", tag:"novella"},
        {title:"The Awakening"},
        {title:"Ruthless Fae"},
        {title:"The Reckoning"},
        {title:"Shadow Princess"},
        {title:"Cursed Fates"},
        {title:"The Big A.S.S. Party", tag:"novella"},
        {title:"Fated Throne"},
        {title:"The Awakening as Told by the Boys"},
        {title:"Heartless Sky"},
        {title:"Sorrow and Starlight"},
        {title:"Beyond the Veil"},
        {title:"Live and Let Lionel", tag:"bonus stories"},
        {title:"Restless Stars"},
        {title:"On the Cursed Day of Christmas"}
      ]},
      { name: "Ruthless Boys of the Zodiac", books: [
        {title:"Dark Fae"},
        {title:"Savage Fae"},
        {title:"Vicious Fae"},
        {title:"Broken Fae"},
        {title:"Warrior Fae"}
      ]},
      { name: "Darkmore Penitentiary", books: [
        {title:"Caged Wolf"},
        {title:"Alpha Wolf"},
        {title:"Feral Wolf"},
        {title:"Wild Wolf"}
      ]},
      { name: "Sins of the Zodiac", books: [
        {title:"Never Keep"},
        {title:"Echo Fort"},
        {title:"Cinder Vale"},
        {title:"Oracle Bay", comingSoon:"2027"}
      ]}
    ]
  },
  {
    id: "peckham-valenti-beyond-solaria",
    kind: "author",
    name: "The Sisters Beyond Solaria",
    by: "Caroline Peckham & Susanne Valenti",
    emoji: "👭",
    color: "#2f6f73",
    note: "Every book they wrote together outside Solaria, for after the Solaria quest. Fantasy first, then their contemporary dark romance. The three Anarchy world series share one world (the United States of Anarchy), so they're in the authors' timeline order. Every other series is its own world.",
    parts: [
      { name: "Age of Vampires", books: [
        {title:"Eternal Reign"},
        {title:"Eternal Shade", also:["Immortal Prince"]},
        {title:"Eternal Curse", also:["Infernal Creatures"]},
        {title:"Eternal Vow", also:["Wrathful Mortals"]},
        {title:"Eternal Night", also:["Forsaken Relic"]},
        {title:"Eternal Storm", also:["Ravaged Souls"]},
        {title:"Eternal Love", also:["Devious Gods"]}
      ]},
      { name: "Forbidden Fairytales", books: [
        {title:"Kingdom of Thieves"},
        {title:"Kingdom of Wishes"},
        {title:"Kingdom of Shadows"}
      ]},
      { name: "A Game of Malice and Greed", books: [
        {title:"A Game of Malice and Greed"},
        {title:"A Kingdom of Gods and Ruin"}
      ]},
      { name: "Crown of Hearts & Chaos", books: [
        {title:"Hollow"},
        {title:"Lightwing"},
        {title:"Moonsinger", comingSoon:"2027"}
      ]},
      { name: "Anarchy world · Brutal Boys of Everlake Prep", books: [
        {title:"Kings of Quarantine"},
        {title:"Kings of Lockdown"},
        {title:"Kings of Anarchy"},
        {title:"Queen of Quarantine"}
      ]},
      { name: "Anarchy world · Dead Men Walking", books: [
        {title:"The Death Club"},
        {title:"Society of Psychos"}
      ]},
      { name: "Anarchy world · The Harlequin Crew", books: [
        {title:"Devil's Pass", tag:"prequel novella"},
        {title:"Sinners' Playground"},
        {title:"Dead Man's Isle"},
        {title:"Carnival Hill"},
        {title:"Paradise Lagoon"},
        {title:"Gallows Bridge"}
      ]},
      { name: "Mafia standalones", books: [
        {title:"Beautiful Carnage", tag:"Boys of Sinners Bay 1"},
        {title:"Beautiful Savage", tag:"Boys of Sinners Bay 2"},
        {title:"Forget-Me-Not Bombshell", tag:"Mafia Wars"}
      ]}
    ]
  },
  {
    id: "gregory-maguire",
    kind: "author",
    name: "Every Gregory Maguire",
    by: "Gregory Maguire",
    emoji: "🧹",
    color: "#3f6b3a",
    note: "The Oz books in story order first, then his other fairy tale retellings. His books for younger readers are optional extras.",
    parts: [
      { name: "The Wicked Years", books: [
        {title:"Wicked", also:["Wicked: The Life and Times of the Wicked Witch of the West"]},
        {title:"Son of a Witch"},
        {title:"A Lion Among Men"},
        {title:"Out of Oz"}
      ]},
      { name: "Another Day", books: [
        {title:"The Brides of Maracoor"},
        {title:"The Oracle of Maracoor"},
        {title:"The Witch of Maracoor"}
      ]},
      { name: "Wicked prequels", books: [
        {title:"Elphie: A Wicked Childhood"},
        {title:"Galinda: A Charmed Childhood"}
      ]},
      { name: "Other novels", books: [
        {title:"Confessions of an Ugly Stepsister"},
        {title:"Lost"},
        {title:"Mirror, Mirror"},
        {title:"The Next Queen of Heaven"},
        {title:"After Alice"},
        {title:"Hiddensee"},
        {title:"A Wild Winter Swan"}
      ]},
      { name: "For younger readers", books: [
        {title:"What-the-Dickens", extra:true},
        {title:"Egg and Spoon", extra:true},
        {title:"Cress Watercress", extra:true}
      ]}
    ]
  },
  {
    id: "maasverse",
    kind: "series",
    name: "The Maasverse",
    by: "Sarah J. Maas",
    emoji: "🌙",
    color: "#7a2f4f",
    note: "Throne of Glass, ACOTAR and Crescent City, in release order. House of Flame and Shadow ties all three together.",
    parts: [
      { name: "Throne of Glass", books: [
        {title:"The Assassin's Blade", tag:"prequel novellas"},
        {title:"Throne of Glass"},
        {title:"Crown of Midnight"},
        {title:"Heir of Fire"},
        {title:"Queen of Shadows"},
        {title:"Empire of Storms"},
        {title:"Tower of Dawn"},
        {title:"Kingdom of Ash"}
      ]},
      { name: "A Court of Thorns and Roses", books: [
        {title:"A Court of Thorns and Roses"},
        {title:"A Court of Mist and Fury"},
        {title:"A Court of Wings and Ruin"},
        {title:"A Court of Frost and Starlight", tag:"novella"},
        {title:"A Court of Silver Flames"},
        {title:"A Court of Splintered Harmony"},
        {title:"A Court of Forgotten Melody", comingSoon:"January 2027"}
      ]},
      { name: "Crescent City", books: [
        {title:"House of Earth and Blood"},
        {title:"House of Sky and Breath"},
        {title:"House of Flame and Shadow"},
        {title:"Crescent City book 4", comingSoon:true}
      ]}
    ]
  },
  {
    id: "carissa-broadbent",
    kind: "author",
    name: "Every Carissa Broadbent",
    by: "Carissa Broadbent",
    emoji: "🦇",
    color: "#8a2c3c",
    note: "The Nyaxia world in her reading order, then the War of Lost Hearts trilogy. Her early books are optional.",
    parts: [
      { name: "Crowns of Nyaxia", books: [
        {title:"The Serpent and the Wings of Night"},
        {title:"Six Scorched Roses", tag:"novella"},
        {title:"The Ashes & the Star-Cursed King"},
        {title:"Slaying the Vampire Conqueror", tag:"standalone"},
        {title:"The Songbird & the Heart of Stone"},
        {title:"The Fallen & the Kiss of Dusk"},
        {title:"The Lion & the Deathless Dark"},
        {title:"Crowns of Nyaxia book 6", comingSoon:"2027"}
      ]},
      { name: "The War of Lost Hearts", books: [
        {title:"Ashen Son", tag:"prequel novella"},
        {title:"Daughter of No Worlds"},
        {title:"Children of Fallen Gods"},
        {title:"Mother of Death and Dawn"}
      ]},
      { name: "Early books", books: [
        {title:"Shrouds of Silver", extra:true},
        {title:"A Palace Fractured", extra:true},
        {title:"A Crown in Shadows", extra:true}
      ]}
    ]
  }
];

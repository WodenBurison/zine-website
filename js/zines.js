/* ============================================================
   EDIT THIS FILE to change the site text and add your zines.
   ============================================================ */

window.SITE = {
  title: "Folds & Fables",            // big masthead title + browser tab
  kicker: "Woden's RPG zines",       // little yellow label above the title
  tagline: "Small, strange, photocopied adventures for your table. Free to download, print and play.",
  author: "Woden Burison",
  links: [
    // { label: "itch.io", url: "https://yourname.itch.io" },
    // { label: "Bluesky", url: "https://bsky.app/profile/you" },
  ],
  about: [
    "Replace this with a little about you: who makes these, what you like to run, and why you make zines.",
    "Everything here is free. If you play one, I'd love to hear how it went.",
  ],
  // footer: "© 2026 Woden Burison.",
};

/* ------------------------------------------------------------
   One entry per zine. Copy a block, paste it, change the values.

   Required:  slug, title, cover, file
   Optional:  everything else (leave it out and it won't show)

   slug        short id used in links, e.g. yoursite/#zine/drowned-abbey
   cover       image in the covers/ folder (jpg, png, webp or svg)
   file        the PDF in the files/ folder, OR a cloud share link
               (Google Drive / Dropbox links are turned into direct downloads;
               the file must be shared as "Anyone with the link")
   printFile   optional second PDF, e.g. an imposed print-and-fold version
   released    "YYYY-MM" — newest shows first
   previews    optional list of interior page images
   extraLinks  optional buttons, e.g. an itch.io or DriveThru page
   ------------------------------------------------------------ */

/*
example
{
    slug: "drowned-abbey",
    title: "The Drowned Abbey",
    tagline: "A flooded monastery and the bell that still rings below.",
    cover: "covers/drowned-abbey.svg",
    file: "files/drowned-abbey.pdf",
    printFile: "files/drowned-abbey-print.pdf",
    pages: 16,
    format: "A5 booklet",
    system: "OSR / system-neutral",
    released: "2026-09",
    license: "CC BY 4.0",
    tags: ["adventure", "dungeon"],
    description: [
      "Twenty-two keyed rooms across three tide levels. The water rises every turn the bell is rung, so the dungeon changes shape while the party is still inside it.",
      "Includes a tide clock, six drowned monks with their own agendas, and a reliquary nobody should open.",
    ],
    extraLinks: [
      // { label: "itch.io page", url: "https://yourname.itch.io/drowned-abbey" },
    ],
  }
*/

window.ZINES = [
  {
    slug: "drowned-abbey",
    title: "The Drowned Abbey",
    tagline: "A flooded monastery and the bell that still rings below.",
    cover: "covers/drowned-abbey.svg",
    file: "files/drowned-abbey.pdf",
    printFile: "files/drowned-abbey-print.pdf",
    pages: 16,
    format: "A5 booklet",
    system: "OSR / system-neutral",
    released: "2026-09",
    license: "CC BY 4.0",
    tags: ["adventure", "dungeon"],
    description: [
      "Twenty-two keyed rooms across three tide levels. The water rises every turn the bell is rung, so the dungeon changes shape while the party is still inside it.",
      "Includes a tide clock, six drowned monks with their own agendas, and a reliquary nobody should open.",
    ],
    extraLinks: [
      // { label: "itch.io page", url: "https://yourname.itch.io/drowned-abbey" },
    ],
  },
  {
    slug: "road-weather",
    title: "Road Weather",
    tagline: "d66 weather and omens for hexcrawls.",
    cover: "covers/road-weather.svg",
    file: "files/road-weather.pdf",
    pages: 8,
    format: "One-page fold (mini zine)",
    system: "System-neutral",
    released: "2026-06",
    license: "CC BY 4.0",
    tags: ["tables", "hexcrawl", "system-neutral"],
    description: [
      "One sheet of paper, eight tiny pages. Roll each morning of travel to see what the sky is doing and what the locals think it means.",
    ],
  },
  {
    slug: "tavern-rumours",
    title: "Tavern Rumours",
    tagline: "A hundred things overheard over a pint, half of them true.",
    cover: "covers/tavern-rumours.svg",
    file: "files/tavern-rumours.pdf",
    pages: 12,
    format: "A6 booklet",
    system: "System-neutral",
    released: "2026-02",
    license: "CC BY-NC 4.0",
    tags: ["tables", "town", "system-neutral"],
    description: [
      "A d100 table of rumours, each with a note on whether it's true and what the truth actually is. Drop it into any town and the players will have more leads than they can chase.",
    ],
  },
];

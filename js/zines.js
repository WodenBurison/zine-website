/* ============================================================
   EDIT THIS FILE to change the site text and add your zines.
   ============================================================ */

window.SITE = {
  title: "Folds & Fables",            // big masthead title + browser tab
  kicker: "Woden's RPG zines",       // little yellow label above the title
  tagline: "Lets all have fun and roll dice together in group hallucinations!",
  author: "Woden Burison",
  links: [
    { label: "Message me on Discord", url: "https://discord.com/users/174327022984626177" },
    { label: "Bluesky", url: "https://bsky.app/profile/wodenburison.bsky.social" },
    { label: "Kofi", url: "https://ko-fi.com/wodenburison" }
  ],
  about: [
    "I'm just an AuDHD Geeky Nerd writing zines about tabletop role-playing games. If you like my content, please consider supporting my work on Kofi!",
    "Kofi is better than Patreon.",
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
    slug: "finding-your-ttrpgs",
    title: "Finding Your TTRPGs",
    tagline: "A guide to discovering games you might love.",
    cover: "covers/finding-your-ttrpgs-cover.webp",
    file: "https://drive.google.com/file/d/1LHINR8hfTIdlBoUHzN5DvWBHlueTRElz/view?usp=sharing",
    pages: 6,
    format: "Letter-sized minizine",
    system: "none",
    released: "2026-12",
    license: "CC BY 4.0",
    tags: ["guides", "Hobby"],
    description: [
      "A short minizine to help you find the TTRPGs you'll love.",
    ],
    extraLinks: [
      // { label: "itch.io page", url: "https://yourname.itch.io/drowned-abbey" },
    ],
  },
  {
    slug: "learning-ttrpgs-is-easy-1",
    title: "Learning TTRPGs Is Easy #1",
    tagline: "A beginner's guide to learning other TTRPGs.",
    cover: "covers/learning-ttrpgs-is-easy-1-cover.webp",
    file: "https://drive.google.com/file/d/1ca02HS1OnQYH0heelWES78ijkbWpddb5/view?usp=sharing",
    pages: 6,
    format: "Letter-sized minizine",
    system: "none",
    released: "2026-12",
    license: "CC BY 4.0",
    tags: ["guides", "Hobby"],
    description: [
      "A short minizine to help you learn about different TTRPGs.",
    ],
  },
];

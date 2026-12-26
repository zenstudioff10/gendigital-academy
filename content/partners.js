/* ------------------------------------------------------------------
   PARTNERS AND PRESS. Logos live in assets/img/partners/ and come from
   the official media kit (June 2026). They sit on a light background,
   so save new ones as transparent WebP or PNG.
   ------------------------------------------------------------------ */
window.GEND = window.GEND || {};

/* The big names on the homepage: the first two are wide, the other four share a row.
   logos:   [name, file]. No file = the name is set as type.
   project: the id of a project in work.js. */
GEND.majors = [
  { logos: [["Microsoft", "microsoft.webp"], ["Komdigi", "komdigi.webp"]], project: "elevaite",
    text: "Official partner of elevAIte, their programme to bring AI skills to 1 million Indonesians. We developed an accredited AI curriculum for it." },
  { logos: [["Hacktiv8", "hacktiv8.webp"], ["Skystar Capital", "skystar.webp"]], project: "code-the-future",
    text: "Code the Future 2026, our first AI hackathon. Two months of workshops, then a summit in front of judges in Jakarta." },
  { logos: [["KPMG", "kpmg.webp"]], project: "kpmg",
    text: "AI, search engines and chatbots, taught to children at ISCO Foundation." },
  { logos: [["Sido Muncul", "sidomuncul.webp"]], project: "sidomuncul-2025",
    text: "Digital marketing and Google Workspace for farmers, factory workers and small businesses in Semarang." },
  { logos: [["Apple Developer Academy @ BINUS", "apple.webp"]], project: "tech-with-purpose",
    text: "Tech With Purpose, an AI workshop for high school and university students." },
  { logos: [["ASEAN"]], project: "asean",
    text: "Our work presented to the region at the 2023 Youth Symposium, and an MoU signed." }
];

/* Every other partner, in the row that slides. */
GEND.logos = [
  { name: "Indomobil Finance",                img: "imfi.webp" },
  { name: "Universitas Multimedia Nusantara", img: "umn.webp" },
  { name: "Tokopedia",                        img: "tokopedia.webp" },
  { name: "Sinarmas",                         img: "sinarmas.webp" },
  { name: "Global Shapers Community",         img: "global-shapers.webp" },
  { name: "Wahana Visi Indonesia",            img: "wahana-visi.webp" },
  { name: "ISCO Foundation",                  img: "isco.webp" },
  { name: "Rumah Faye",                       img: "rumah-faye.webp" },
  { name: "Yayasan Saluran Berkat Mandiri",   img: "ysbm.webp" },
  { name: "UCPRUK",                           img: "ucpruk.webp" },
  { name: "Saab Shares",                      img: "saab-shares.webp" },
  { name: "Street Smart Society",             img: "street-smart.webp" },
  { name: "Tinlit",                           img: "tinlit.webp" },
  { name: "Anak Edukasih",                    img: "anak-edukasih.webp" },
  { name: "One World",                        img: "one-world.webp" }
];

/* Results on the partner page, biggest first, four in a row. project: the id of a project in work.js. */
GEND.results = [
  { partner: "Indomobil Finance", number: "4,521", text: "Students in one online lesson, from over 200 schools. A MURI national record.", project: "imfi" },
  { partner: "Wahana Visi Indonesia", number: "360+", text: "Children and teenagers across East Nusa Tenggara, West Kalimantan and Jakarta.", project: "independence-2024" },
  { partner: "Hacktiv8 and Skystar Capital", number: "95+", text: "Young people who built AI solutions to problems they see around them.", project: "code-the-future" },
  { partner: "Apple Developer Academy @ BINUS", number: "50+", text: "Students from across Jabodetabek at a day of AI and teamwork challenges.", project: "tech-with-purpose" }
];

GEND.press = [
  { outlet: "Kompas TV",        date: "May 2026",    text: "On Code the Future AI Summit 2026 and our plan to reach 5,000 new learners.", url: "https://www.kompas.tv/advertorial/670920/gendigital-academy-gelar-code-the-future-ai-summit-2026-dorong-anak-muda-bangun-solusi-ai" },
  { outlet: "Jawa Pos",         date: "May 2026",    text: "On students building working AI products without a coding background.", url: "https://www.jawapos.com/teknologi/2605240149/tanpa-coding-anak-muda-indonesia-bisa-bangun-produk-ai-keren" },
  { outlet: "Fortune Indonesia", date: "2023",       text: "On youth-led initiatives launched around the ASEAN summit.", url: "https://www.fortuneidn.com/news/felicia/asean-youth-led-collaboration-initiative-diluncurkan-pada-ktt-asean?page=all" },
  { outlet: "Bisnis.com",       date: "August 2022", text: "On the MURI record set with Indomobil Finance.", url: "https://finansial.bisnis.com/read/20220829/89/1572056/dorong-generasi-siap-digital-indomobil-finance-imfi-cetak-rekor-muri" },
  { outlet: "The Jakarta Post", date: "August 2019", text: "On our first coding classes in Jatinegara's low-cost apartments.", url: "https://www.thejakartapost.com/news/2019/08/26/coding-learning-movement-reaches-children-in-jatinegara-low-cost-apartments.html" }
];

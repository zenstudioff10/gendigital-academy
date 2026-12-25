/* ------------------------------------------------------------------
   PARTNER LOGOS AND PRESS.
   Logos live in assets/img/partners/. Add a line to add a partner.
   ------------------------------------------------------------------ */
window.GEND = window.GEND || {};

GEND.logos = [
  { name: "KPMG",                   img: "kpmg.webp" },
  { name: "Sido Muncul",            img: "sidomuncul.webp", fill: true },
  { name: "Indomobil Finance",      img: "imfi.webp", fill: true },
  { name: "Tokopedia Academy",      img: "tokopedia-academy.webp" },
  { name: "Wahana Visi Indonesia",  img: "wahana-visi.webp" },
  { name: "elevAIte",               img: "elevalte.webp" },
  { name: "Rumah Faye",             img: "rumah-faye.webp" },
  { name: "Sahabat Indonesia Maju", img: "sima.webp" },
  { name: "Street Smart Society",   img: "street-smart.webp", fill: true },
  { name: "Off The Tables",         img: "off-the-tables.webp" },
  { name: "Tinlit",                 img: "tinlit.webp", fill: true },
  { name: "Anak Edukasih",          img: "anak-edukasih.webp", fill: true }
];

/* Results on the partner page, biggest first, four in a row. project: the id of a project in work.js.
   kit: true keeps a result for the PDF only, because the homepage already opens with it. */
GEND.results = [
  { partner: "Indomobil Finance", number: "4,000+", text: "Students from 208 cities in one 90-minute class, recognised as a MURI national record.", project: "imfi", kit: true },
  { partner: "Wahana Visi Indonesia", number: "360+", text: "Children and teenagers across East Nusa Tenggara, West Kalimantan and Jakarta.", project: "independence-2024" },
  { partner: "Rumah Faye", number: "12", text: "Weekly classes for children recovering from trafficking and exploitation.", project: "rumah-faye" },
  { partner: "Sido Muncul", number: "3", text: "Communities in Semarang: local vendors, a youth group and young farmers.", project: "sidomuncul-2023" },
  { partner: "Universitas Multimedia Nusantara", number: "2024", text: "First year of a partnership covering Train the Trainer and student sessions.", project: "umn" }
];

/* Shown as text beside the logos. */
GEND.partnerNames = [
  "Microsoft", "Kemenkomdigi", "Apple Developer Academy @ BINUS", "Skystar Capital", "Hacktiv8 Indonesia",
  "Universitas Multimedia Nusantara", "DSN", "ISCO Foundation", "Saab Shares", "YSBM",
  "Sahabat Anak", "Payon Citi Foundation", "Global Shapers", "Kawan Bestari", "Kaura Bali", "Bandung Independent Living Center"
];

GEND.press = [
  { outlet: "Kompas TV",        date: "May 2026",    text: "On Code the Future AI Summit 2026 and our plan to reach 5,000 new learners.", url: "https://www.kompas.tv/advertorial/670920/gendigital-academy-gelar-code-the-future-ai-summit-2026-dorong-anak-muda-bangun-solusi-ai" },
  { outlet: "Jawa Pos",         date: "May 2026",    text: "On students building working AI products without a coding background.", url: "https://www.jawapos.com/teknologi/2605240149/tanpa-coding-anak-muda-indonesia-bisa-bangun-produk-ai-keren" },
  { outlet: "Fortune Indonesia", date: "2023",       text: "On youth-led initiatives launched around the ASEAN summit.", url: "https://www.fortuneidn.com/news/felicia/asean-youth-led-collaboration-initiative-diluncurkan-pada-ktt-asean?page=all" },
  { outlet: "Bisnis.com",       date: "August 2022", text: "On the MURI record set with Indomobil Finance.", url: "https://finansial.bisnis.com/read/20220829/89/1572056/dorong-generasi-siap-digital-indomobil-finance-imfi-cetak-rekor-muri" },
  { outlet: "The Jakarta Post", date: "August 2019", text: "On our first coding classes in Jatinegara's low-cost apartments.", url: "https://www.thejakartapost.com/news/2019/08/26/coding-learning-movement-reaches-children-in-jatinegara-low-cost-apartments.html" }
];

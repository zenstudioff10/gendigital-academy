/* ------------------------------------------------------------------
   THE MAP. Each place is one stop. lon / lat come from Google Maps
   (right-click a spot, the first number is lat, the second is lon).
   A place with no lon / lat zooms out to the whole island.
   ------------------------------------------------------------------ */
window.GEND = window.GEND || {};

GEND.places = [
  { name: "Jakarta", lon: 106.83, lat: -6.2, date: "Since November 2018",
    text: "Our first class was 15 primary school students in West Jakarta, learning on borrowed tablets. Jakarta is still where most of our sessions run.",
    facts: [["15", "students in the first class"], ["599", "learners taught in 2025"]],
    img: "assets/img/work/independence-2024.webp", alt: "Children gathered under a red canopy in Jakarta" },
  { name: "Bandung", lon: 107.61, lat: -6.92, date: "Our first regional chapter",
    text: "Orphanages, a reading park, and an inclusive session at the Bandung Independent Living Center.",
    facts: [["560+", "learners in year one, webinar included"], ["10+", "community partners"]], img: "", alt: "" },
  { name: "Semarang", lon: 110.42, lat: -6.99, date: "With Sido Muncul, since 2023",
    text: "Local vendors, youth groups and young farmers, taught online first and then in person at the factory and village hall.",
    facts: [["3", "communities"], ["2023", "partnership began"]],
    img: "assets/img/work/sidomuncul-2025.webp", alt: "Mentors and participants with a GenDigital x Sido Muncul banner" },
  { name: "Yogyakarta", lon: 110.37, lat: -7.8, date: "Our newest chapter",
    text: "AI study tools at Pondok Pesantren Khodijah, deepfakes and privacy at Jogjakarta Montessori, and digital wellbeing at Rumah Yatim Monjali.",
    facts: [["124", "learners in 2025, its first year"], ["290+", "sign-ups for the webinar run with Bandung"]], img: "", alt: "" },
  { name: "Past Java", date: "Online and abroad",
    text: "Forum Anak in East Nusa Tenggara and West Kalimantan, an Independence Day class in Medan, and mentors in Phnom Penh, Cambodia.",
    facts: [["250+", "students in Cambodia"], ["120+", "students in East Nusa Tenggara"]],
    img: "assets/img/work/wvi-ntt.webp", alt: "Video call with Forum Anak members from East Nusa Tenggara" }
];

/* Homepage, "How we got here". {learners} shows the live number. */
GEND.timeline = [
  { year: "2018", big: "15 learners",          text: "Primary school students in West Jakarta take our first class, on borrowed tablets." },
  { year: "2019", big: "First headline",       text: "Coding classes reach children in Jatinegara's low-cost apartments. The Jakarta Post covers it." },
  { year: "2021", big: "A free video course",  text: "Made with Tokopedia Academy for adults starting from zero." },
  { year: "2022", big: "4,000+ in one class",  text: "208 cities, one lesson with Indomobil Finance, and a MURI record." },
  { year: "2023", big: "First work abroad",    text: "ASEAN Youth Summit in Jakarta, then mentors and students in Phnom Penh." },
  { year: "2025", big: "Three cities",         text: "Bandung and Yogyakarta open. AI workshops with KPMG run through the year. 46 sessions, 953 people." },
  { year: "2026", big: "{learners} learners",  text: "Code the Future brings our first AI hackathon to Jakarta, and we turn eight." }
];

/* Impact page. The numbers for one year; cities are drawn as shares of the total. */
GEND.year = {
  title: "2025", total: 953, sessions: 46,
  cities: [["Jakarta", 599], ["Bandung", 230], ["Yogyakarta", 124]]
};

GEND.chapters = [
  { city: "Jakarta", role: "Home base", text: "Curriculum, partnerships and the largest teaching team.",
    facts: [["2018", "founded"], ["599", "learners in 2025"]], img: "assets/img/work/independence-2025.webp", alt: "A classroom of students and mentors after a KOLA80RASI session" },
  { city: "Bandung", role: "First chapter outside Jakarta", text: "Sessions with Panti Kuncup Harapan, Panti Al-Amin, Mizan Amanah Gedebage and the Bandung Independent Living Center, an AI and IoT class for SMK 1 Garut, and a donation drive that collected over 180 items for Taman Bacaan Balebat.",
    facts: [["560+", "learners in year one, webinar included"], ["10+", "community partners"]], img: "", alt: "", url: "https://www.instagram.com/gendigital.bandung/" },
  { city: "Yogyakarta", role: "Newest chapter", text: "NotebookLM and social media manners at Pondok Pesantren Khodijah, digital wellbeing with IASS LC UGM at Rumah Yatim Monjali, deepfakes and voice cloning at Jogjakarta Montessori Secondary School, and a national webinar with Bandung.",
    facts: [["124", "learners in 2025"], ["290+", "webinar sign-ups, with Bandung"]], img: "", alt: "", url: "https://www.instagram.com/gendigital.yogyakarta/" }
];

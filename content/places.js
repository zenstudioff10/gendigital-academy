/* ------------------------------------------------------------------
   THE MAP. Each place is one stop. lon / lat come from Google Maps
   (right-click a spot, the first number is lat, the second is lon).
   wide:  how much of the map to show at that stop, in degrees.
          4 = one city, 10 = a province, 50 = the whole country.
   also:  smaller pins shown at the same stop: ["Name", lon, lat]
   tab:   short name for the buttons under the map.
   pin:   name written on the map, if it differs from the card.
   A place with no lon / lat zooms out to all of Indonesia.
   ------------------------------------------------------------------ */
window.GEND = window.GEND || {};

GEND.places = [
  { name: "Jakarta", lon: 106.83, lat: -6.2, wide: 4, date: "Since November 2018",
    also: [["Tangerang", 106.63, -6.18], ["Bogor", 106.8, -6.6]],
    text: "Our first class was 15 primary school students in West Jakarta, learning on borrowed tablets. Most sessions still run here, with others in Bogor and Tangerang.",
    facts: [["15", "students in the first class"], ["599", "learners taught in 2025"]],
    img: "assets/img/work/independence-2024.webp", alt: "Children gathered under a red canopy in Jakarta" },
  { name: "Bandung", lon: 107.61, lat: -6.92, wide: 4, date: "Our first regional chapter",
    also: [["Garut", 107.9, -7.21]],
    text: "Orphanages, a reading park, an inclusive session at the Bandung Independent Living Center, and an online class for a vocational school in Garut.",
    facts: [["560+", "learners in year one, webinar included"], ["10+", "community partners"]], img: "", alt: "" },
  { name: "Semarang", lon: 110.42, lat: -6.99, wide: 4, date: "With Sido Muncul, since 2023",
    also: [["Salatiga", 110.5, -7.33]],
    text: "Local vendors, youth groups and young farmers, taught online first and then in person. Our first in-person Hour of Code was nearby in Salatiga, in July 2022.",
    facts: [["3", "communities"], ["2023", "partnership began"]],
    img: "assets/img/work/sidomuncul-2025.webp", alt: "Mentors and participants with a GenDigital x Sido Muncul banner" },
  { name: "Yogyakarta", lon: 110.37, lat: -7.8, wide: 4, date: "Our newest chapter",
    text: "AI study tools at Pondok Pesantren Khodijah, deepfakes and privacy at Jogjakarta Montessori, and digital wellbeing at Rumah Yatim Monjali.",
    facts: [["124", "learners in 2025, its first year"], ["290+", "sign-ups for the webinar run with Bandung"]], img: "", alt: "" },
  { name: "Bali", lon: 115.52, lat: -8.49, wide: 6, date: "Online, 2024 to 2025",
    text: "Weekly classes for the children of Kaura Bali. They started with typing and digital art, then moved on to digital footprints and Google Docs.",
    facts: [["11", "weeks of classes"]], img: "", alt: "" },
  { name: "East Nusa Tenggara", tab: "Nusa Tenggara", lon: 121.4, lat: -8.72, wide: 12, date: "Online, with Wahana Visi Indonesia",
    text: "Four 90-minute sessions on digital literacy, etiquette, security and safety for Forum Anak, the province's children's forum.",
    facts: [["120+", "students"], ["4", "sessions"]],
    img: "assets/img/work/wvi-ntt.webp", alt: "Video call with Forum Anak members from East Nusa Tenggara" },
  { name: "West Kalimantan", tab: "Kalimantan", lon: 110.6, lat: -.1, wide: 13, date: "Online, with Wahana Visi Indonesia",
    text: "The same four-part course for Forum Anak Kalimantan Barat, called Selangkah Menuju Merdeka Teknologi.",
    facts: [["120+", "students"], ["4", "sessions"]],
    img: "assets/img/work/merdeka-teknologi.webp", alt: "Opening slide of an online class with Wahana Visi Indonesia" },
  { name: "Medan", lon: 98.67, lat: 3.59, wide: 9, date: "Independence Day 2023",
    text: "Digital literacy, online manners and coding at the Putra Bangsa Berbudi school, in the same month as classes in Jakarta and Bandung.",
    facts: [["3", "cities in one month"]], img: "", alt: "" },
  { name: "Kuala Lumpur and Phnom Penh", tab: "Abroad", pin: "Kuala Lumpur", lon: 101.69, lat: 3.14, wide: 24, date: "Beyond Indonesia, 2023 to 2024",
    also: [["Phnom Penh", 104.92, 11.56]], centre: [103.6, 6.4],
    text: "A three-week course for refugee youth with Global Shapers Kuala Lumpur. In Cambodia we introduced the programme to mentors who teach it in Phnom Penh.",
    facts: [["3 weeks", "in Kuala Lumpur"], ["250+", "students in Cambodia"]], img: "", alt: "" },
  { name: "208 cities at once", tab: "All Indonesia", date: "17 August 2022, online",
    text: "On Independence Day 2022, students across the country joined one 90-minute class with Indomobil Finance. It set a MURI national record.",
    facts: [["4,000+", "students at once"], ["300", "schools, approximately"]],
    img: "assets/img/work/imfi.webp", alt: "A video call grid showing dozens of classrooms joining at once" }
];

/* COMING UP, on the homepage under the map. Add an event and the section appears;
   it hides itself the day after "date", and stays hidden while the list is empty.
   { date: "2027-03-20", title: "Name", place: "City or online", text: "One sentence.", url: "https://..." } */
GEND.next = [
];

/* Homepage, "How we got here". {learners} shows the live number. */
GEND.timeline = [
  { year: "2018", big: "15 learners",          text: "Primary school students in West Jakarta take our first class, on borrowed tablets." },
  { year: "2019", big: "First headline",       text: "Coding classes reach children in Jatinegara's low-cost apartments. The Jakarta Post covers it." },
  { year: "2021", big: "A free video course",  text: "Made with Tokopedia Academy for adults starting from zero." },
  { year: "2022", big: "4,000+ in one class",  text: "208 cities, one lesson with Indomobil Finance, and a MURI record." },
  { year: "2023", big: "First work abroad",    text: "ASEAN Youth Summit in Jakarta, then mentors and students in Phnom Penh." },
  { year: "2024", big: "Bali to Kuala Lumpur", text: "Weekly online classes for children in Bali, and a three-week course for refugee youth in Malaysia." },
  { year: "2025", big: "Three cities",         text: "Bandung and Yogyakarta open. AI workshops with KPMG run through the year. 46 sessions, 953 people." },
  { year: "2026", big: "{learners} learners",  text: "Code the Future brings our first AI hackathon to Jakarta, and we turn eight." },
  { year: "2027", big: "5,000 more",           text: "The goal we set in May 2026: 5,000 new learners in Jakarta, Bandung and Yogyakarta within a year." }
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

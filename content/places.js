/* ------------------------------------------------------------------
   THE MAP. Each place is one stop. lon / lat come from Google Maps
   (right-click a spot, the first number is lat, the second is lon).
   wide:  how much of the map to show at that stop, in degrees.
          4 = one city, 10 = a province, 50 = the whole country.
   also:  smaller pins shown at the same stop: ["Name", lon, lat]
   tab:   short name for the buttons under the map.
   pin:   name written on the map, if it differs from the card.
   A place with no lon / lat zooms out to all of Indonesia.
   link:  optional button on the card: ["Label", "address"].
   ------------------------------------------------------------------ */
window.GEND = window.GEND || {};

GEND.places = [
  { name: "Jakarta", lon: 106.83, lat: -6.2, wide: 4, date: "Since November 2018",
    also: [["Tangerang", 106.63, -6.18], ["Bogor", 106.8, -6.6]],
    text: "Where we started, and where most sessions still run, with others in Bogor and Tangerang.",
    facts: [],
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
    facts: [["290+", "young people at the webinar run with Bandung"]], img: "", alt: "" },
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
  { name: "Where next?", tab: "Your city", date: "Online or in person",
    text: "Tell us about a community you want to reach, in any city.",
    facts: [], img: "", alt: "", link: ["Suggest a place", "contact.html?about=class#form"] }
];

/* COMING UP, on the homepage under the map. Add an event and the section appears;
   it hides itself the day after "date", and stays hidden while the list is empty.
   { date: "2027-03-20", title: "Name", place: "City or online", text: "One sentence.", url: "https://..." } */
GEND.next = [
];

/* Impact page, "Our latest impact". Four items look best: wide, narrow, narrow, wide.
   big: up to 5 characters. img: leave "" and the number fills the space. project: an id from work.js. */
GEND.recent = [
  { big: "95+", title: "Code the Future AI hackathon", when: "May 2026", project: "code-the-future",
    text: "Young people spent two months building AI answers to everyday problems. The best teams presented to judges in Jakarta.",
    img: "assets/img/work/code-the-future-finalists.webp", alt: "Participants, judges and organisers on stage at Code the Future 2026, some holding certificates" },
  { big: "290+", title: "First national webinar", when: "May 2026", project: "national-webinar",
    text: "Young people from more than 150 institutions joined to learn about digital majors and digital careers.", img: "", alt: "" },
  { big: "460+", title: "AI-themed Independence Days", when: "August 2024 and 2025", project: "independence-2025",
    text: "Learners at AI untuk Anak Indonesia and KOLA80RASI AI, across Jakarta, Bandung and Yogyakarta.",
    img: "assets/img/work/ai-independence.webp", focus: "50% 45%", alt: "Children in red shirts and their mentor waving in a hallway" },
  { big: "UMN", title: "Train the Trainer", when: "Since 2024", project: "umn",
    text: "Students at Universitas Multimedia Nusantara learned our curriculum, then hosted their own teaching sessions.",
    img: "assets/img/work/umn-class.webp", alt: "Three UMN students leading an activity with children in a classroom" }
];

/* Impact page, "How we got here". {learners} shows the live number. */
GEND.timeline = [
  { year: "2018", big: "15 learners",          text: "Primary school students in West Jakarta take our first class, on borrowed tablets." },
  { year: "2019", big: "First headline",       text: "Coding classes reach children in Jatinegara's low-cost apartments. The Jakarta Post covers it." },
  { year: "2021", big: "A free video course",  text: "Made with Tokopedia Academy for adults starting from zero." },
  { year: "2022", big: "A national record",    text: "4,521 students in one Independence Day lesson with Indomobil Finance, recognised by MURI." },
  { year: "2023", big: "First work abroad",    text: "We present at the ASEAN Youth Symposium, then introduce the programme to mentors in Phnom Penh." },
  { year: "2024", big: "Training trainers",     text: "Students at Universitas Multimedia Nusantara learn to teach our classes. Online courses reach Bali and Kuala Lumpur." },
  { year: "2025", big: "Three cities",         text: "Bandung and Yogyakarta open, and AI workshops with KPMG run through the year." },
  { year: "2026", big: "First AI hackathon",   text: "Code the Future and our first national webinar, both in May. In November we turn eight." }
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
    facts: [["124", "learners in 2025"], ["290+", "at the national webinar, with Bandung"]], img: "", alt: "", url: "https://www.instagram.com/gendigital.yogyakarta/" }
];

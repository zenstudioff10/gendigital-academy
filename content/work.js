/* ------------------------------------------------------------------
   PROJECTS. To add one: copy a block { ... }, paste it at the top of
   the list, change the text. The Work page, the project page and the
   filters update by themselves.

   type:     "corporate"  = companies and large NGOs
             "outreach"   = service and outreach
             "community"  = community engagement
   img:      file inside assets/img/work/ (leave "" if there is no photo)
   facts:    [number, label]. With no photo, the first one becomes the picture.
             The first two projects of each group get the wide cards.
   ------------------------------------------------------------------ */
window.GEND = window.GEND || {};

GEND.workTypes = {
  community: "Community engagement",
  corporate: "Corporate and NGO partners",
  outreach:  "Service and outreach"
};

GEND.work = [
  {
    id: "code-the-future", type: "community", year: 2026,
    title: "Code the Future AI Summit",
    partner: "Skystar Capital, Hacktiv8 Indonesia",
    img: "code-the-future-stage.webp", alt: "Three speakers on stage in front of a full audience at Code the Future 2026",
    short: "Our first AI hackathon. Two months of building, then a demo day in Jakarta.",
    body: [
      "Code the Future asked high school and university students to build an AI answer to a problem they could see around them, with no coding experience required.",
      "After two months of workshops and mentoring, the best teams presented to judges and guests at TCC Batavia Tower One in Jakarta on 23 May 2026. Projects ranged from an IoT system that works out how much water a plant needs to a multi-agent tool for safer online lending decisions.",
      "More than 95 young people built AI-powered solutions along the way."
    ],
    facts: [["95+", "young people building with AI"], ["2 months", "of building and mentoring"], ["2 tracks", "high school and university"]],
    links: [
      ["Kompas TV coverage", "https://www.kompas.tv/advertorial/670920/gendigital-academy-gelar-code-the-future-ai-summit-2026-dorong-anak-muda-bangun-solusi-ai"],
      ["Jawa Pos coverage", "https://www.jawapos.com/teknologi/2605240149/tanpa-coding-anak-muda-indonesia-bisa-bangun-produk-ai-keren"]
    ]
  },
  {
    id: "asean", type: "community", year: 2023,
    title: "ASEAN Youth Summit",
    partner: "ASEAN Youth Symposium",
    img: "asean-youth.webp", alt: "Five GenDigital representatives in batik at the ASEAN Youth Summit 2023 in Jakarta",
    short: "Presenting digital inclusion to the region, and signing an MoU.",
    body: [
      "In September 2023 Flavia Gabriella and Jove Pendapotan presented GenDigital's work at the ASEAN Youth Symposium in Jakarta, where we signed a Memorandum of Understanding.",
      "It led to our first work outside Indonesia, in Cambodia and Malaysia. With Global Shapers and Circular Digital Lab Cambodia we introduced the programme to mentors in Phnom Penh, covering personal information, safe passwords and Canva, with over 40 mentors and more than 250 students aged 12 to 17."
    ],
    facts: [["250+", "students in Cambodia"], ["40+", "mentors in Cambodia"]],
    links: [["Fortune Indonesia coverage", "https://www.fortuneidn.com/news/felicia/asean-youth-led-collaboration-initiative-diluncurkan-pada-ktt-asean?page=all"]]
  },
  {
    id: "imfi", type: "corporate", year: 2022,
    title: "A national record in one sitting",
    partner: "Indomobil Finance (IMFI)",
    img: "imfi.webp", alt: "A video call grid showing dozens of classrooms joining at once",
    short: "4,521 students taught at the same time. A MURI record.",
    body: [
      "On 17 August 2022, Indonesia's 77th Independence Day, over 200 schools across Indonesia joined one online class as part of Indomobil Finance's CSR programme.",
      "Over 90 minutes we taught 4,521 students about digital safety and etiquette. MURI, Indonesia's record museum, recognised it as the most students taught digital literacy simultaneously in Indonesia."
    ],
    facts: [["4,521", "students at once"], ["200+", "schools"], ["90 minutes", "in one online lesson"]],
    links: [["Bisnis.com coverage", "https://finansial.bisnis.com/read/20220829/89/1572056/dorong-generasi-siap-digital-indomobil-finance-imfi-cetak-rekor-muri"]]
  },
  {
    id: "elevaite", type: "corporate", year: 2024,
    title: "An accredited AI curriculum",
    partner: "Microsoft, Komdigi",
    img: "", alt: "",
    short: "Official partner of the national AI skills programme by Microsoft and Komdigi.",
    body: [
      "elevAIte is the programme Microsoft and Komdigi, Indonesia's Ministry of Communication and Digital Affairs, launched in December 2024 to equip 1 million Indonesians with AI skills.",
      "As an official partner, we developed an accredited AI curriculum and used it to help reach that goal. The curriculum is still part of our teaching sessions today, beyond the programme."
    ],
    facts: [["elevAIte", "with Microsoft and Komdigi"], ["1 million", "Indonesians, the programme's goal"], ["Accredited", "AI curriculum"]], links: []
  },
  {
    id: "sidomuncul-2025", type: "corporate", year: 2025,
    title: "Sido Muncul, in person",
    partner: "Sido Muncul",
    img: "sidomuncul-2025.webp", alt: "Mentors and participants holding a GenDigital x Sido Muncul banner on the steps of a building",
    short: "Online students met their mentors at the factory in Semarang.",
    body: [
      "After a run of online sessions, our mentors travelled to Semarang to teach the same students in person at the Sido Muncul factory and the village hall.",
      "Across the partnership we have taught farmers, factory workers and small business owners. Topics include digital marketing, Google Workspace, content creation and design."
    ],
    facts: [["Since 2023", "partnership"], ["Semarang", "Central Java"]], links: []
  },
  {
    id: "kpmg", type: "corporate", year: 2025,
    title: "KPMG x ISCO teaching sessions",
    partner: "KPMG Indonesia, ISCO Foundation",
    img: "kpmg.webp", alt: "A mentor showing a laptop to six children gathered around a yellow chair",
    short: "In-person sessions on chatbots, search engines and LLMs.",
    body: [
      "Throughout 2025 we worked with KPMG on a series of teaching sessions. The KPMG x ISCO classes, held in person in late 2025, covered chatbots, search engines and large language models."
    ],
    facts: [["2025", "ongoing series"], ["In person", "with ISCO Foundation"]], links: []
  },
  {
    id: "tokopedia", type: "corporate", year: 2021,
    title: "Coding basics on video",
    partner: "Tokopedia Academy",
    img: "", alt: "",
    short: "A free video course for adults starting from zero.",
    body: ["From March to July 2021 we made video courses with Tokopedia Academy for older beginners, covering data types, operators, conditions, loops, input and output, and where coding is used."],
    facts: [["5", "videos"], ["Free", "on YouTube"]],
    links: [["Watch lesson one", "https://www.youtube.com/watch?v=x4yJPsRJZ-A"]]
  },
  {
    id: "independence-2025", type: "community", year: 2025,
    title: "KOLA80RASI AI roadshow",
    partner: "Independence Day 2025",
    img: "independence-2025.webp", alt: "A classroom full of students and mentors after a KOLA80RASI session",
    short: "Nine locations in Jakarta, Bandung and Yogyakarta in one week.",
    body: [
      "For Indonesia's 80th Independence Day our teams took the KOLA80RASI AI roadshow to 9 locations in Jakarta, Bandung and Yogyakarta from 16 to 23 August 2025.",
      "It made August our busiest month of the year, with 341 students taught."
    ],
    facts: [["341", "students taught that month"], ["9", "locations"], ["3", "cities"]], links: []
  },
  {
    id: "tech-with-purpose", type: "community", year: 2026,
    title: "Tech With Purpose",
    partner: "Apple Developer Academy @ BINUS",
    img: "", alt: "",
    short: "An alumni talk, an AI workshop and team challenges for 50+ students.",
    body: [
      "Together with Apple Developer Academy @ BINUS, we welcomed more than 50 high school and university students from across Jabodetabek.",
      "The day opened with an alumni sharing session, moved into an AI workshop on designing solutions to everyday problems, and closed with teamwork challenges."
    ],
    facts: [["50+", "students"], ["Jabodetabek", "reach"]], links: []
  },
  {
    id: "independence-2024", type: "community", year: 2024,
    title: "AI for Indonesia's children",
    partner: "Wahana Visi Indonesia, Ruang Aksara Pengetahuan",
    img: "independence-2024.webp", alt: "Dozens of children sitting together under a red canopy in Jakarta",
    short: "A week, three areas of Jakarta, over 120 children.",
    body: [
      "From 17 to 24 August 2024 we taught over 120 children at Rumah Baca Cahaya Ilmu in North Jakarta, Taman Baca Carita in West Jakarta and RPTRA Jaka Teratai in East Jakarta.",
      "Children drew robots that could help with their daily lives, presented them to the class, and tried programming with mBlock."
    ],
    facts: [["120+", "children"], ["3", "areas of Jakarta"]], links: []
  },
  {
    id: "national-webinar", type: "community", year: 2026,
    title: "Raising a Generation of Digital Learners",
    partner: "GenDigital Bandung and Yogyakarta",
    img: "", alt: "",
    short: "Our first national webinar, run by our two newest chapters.",
    body: [
      "On 2 May 2026 the Bandung and Yogyakarta chapters ran GenDigital's first national webinar, free to join, on digital majors and digital careers.",
      "Theo Immanuel, an Information Technology student at UGM, spoke about choosing and preparing for a digital major. Gagas P. Bahar, a software engineer at GoTo Group, spoke about getting from the classroom to a first job."
    ],
    facts: [["290+", "young people"], ["150+", "institutions"], ["5+", "islands"]],
    links: []
  },
  {
    id: "kuala-lumpur", type: "community", year: 2024,
    title: "Three weeks in Kuala Lumpur",
    partner: "Global Shapers Kuala Lumpur",
    img: "", alt: "",
    short: "A digital literacy course for refugee youth in Malaysia.",
    body: [
      "With Global Shapers Kuala Lumpur we ran a three-week digital literacy training for refugee youth in the city.",
      "It started with the basics and ended with students making their own designs in Canva. It finished in March 2024 and was our second programme outside Indonesia, after Cambodia."
    ],
    facts: [["3 weeks", "for refugee youth"]],
    links: [["Post on Instagram", "https://www.instagram.com/p/C4sJ1SQxMhZ/"]]
  },
  {
    id: "sidomuncul-2023", type: "corporate", year: 2023,
    title: "Getting local sellers online",
    partner: "Sido Muncul",
    img: "sidomuncul-2023.webp", alt: "Participants and mentors at a GenDigital and Sido Muncul training day",
    short: "Three programmes for vendors, youth groups and young farmers.",
    body: [
      "Sido Muncul asked us to raise digital awareness in three communities: the Mbok Jajan vendors, Karang Taruna Dharma Remaja and the Kridoyuwono young farmers.",
      "Vendors aged 30 to 50 learned about privacy, search engine optimisation and video editing. The youth group worked on YouTube promotion, social media and building a website."
    ],
    facts: [["3", "communities"], ["Semarang", "Central Java"]], links: []
  },
  {
    id: "umn", type: "corporate", year: 2024,
    title: "Train the Trainer",
    partner: "Universitas Multimedia Nusantara (UMN)",
    img: "umn.webp", alt: "Schoolchildren and UMN students posing together in a bright green classroom",
    short: "University students learn our curriculum, then teach it themselves.",
    body: [
      "We partner with universities so their students can make a difference in the communities around them.",
      "Students of Universitas Multimedia Nusantara received our curriculum and training in how to teach it, then hosted their own sessions. We have worked together since 2024."
    ],
    facts: [["2024", "working together since"]], links: []
  },
  {
    id: "rumah-faye", type: "corporate", year: 2023,
    title: "Twelve Saturdays",
    partner: "Rumah Faye",
    img: "", alt: "",
    short: "Weekly online classes for children recovering from exploitation.",
    body: [
      "Rumah Faye protects children and gives victims of trafficking a safe place to recover. From 28 January to 15 April 2023 we taught twelve weekly sessions covering digital safety, content creation and Google Workspace."
    ],
    facts: [["12", "weekly sessions"]], links: []
  },
  {
    id: "wvi-ntt", type: "corporate", year: 2022,
    title: "Forum Anak, East Nusa Tenggara",
    partner: "Wahana Visi Indonesia",
    img: "wvi-ntt.webp", alt: "Video call with Forum Anak members from East Nusa Tenggara",
    short: "Four 90-minute classes for over 120 students.",
    body: ["With Wahana Visi Indonesia we ran four 90-minute sessions on digital literacy, etiquette, security and safety for over 120 students from Forum Anak Nusa Tenggara Timur."],
    facts: [["120+", "students"], ["4", "sessions"]], links: []
  },
  {
    id: "merdeka-teknologi", type: "corporate", year: 2022,
    title: "Forum Anak, West Kalimantan",
    partner: "Wahana Visi Indonesia",
    img: "merdeka-teknologi.webp", alt: "Opening slide of an online class with Wahana Visi Indonesia",
    short: "The same four-part course, for West Kalimantan.",
    body: ["Selangkah Menuju Merdeka Teknologi brought four 90-minute sessions to over 120 students from Forum Anak Kalimantan Barat."],
    facts: [["120+", "students"], ["4", "sessions"]], links: []
  },
  {
    id: "isco", type: "outreach", year: 2023,
    title: "From Canva to a first CV",
    partner: "ISCO Foundation",
    img: "isco.webp", alt: "A large group of ISCO Foundation students and mentors in a classroom",
    short: "Two weeks of practical digital skills for grades 9 to 11.",
    body: [
      "In week one, students designed ID cards in Canva. In week two they built to-do lists in Google Sheets, then wrote CVs, first for celebrities and then for themselves."
    ],
    facts: [["2 weeks", ""], ["Grades 9 to 11", ""]], links: []
  },
  {
    id: "kaura-bali", type: "outreach", year: 2024,
    title: "Weekly classes in Bali",
    partner: "Kaura Bali",
    img: "", alt: "",
    short: "Eleven weeks online, from typing to Google Docs.",
    body: [
      "Our mentors taught the children of Kaura Bali online every week from late 2024 into 2025.",
      "The first eight weeks covered computer basics: typing, then digital art in a paint program. After that came digital footprints and writing in Google Docs."
    ],
    facts: [["11 weeks", "of online classes"]],
    links: [["Weeks 1 to 8", "https://www.instagram.com/p/DDestJVTa6V/"], ["Weeks 9 to 11", "https://www.instagram.com/p/DGiWM9BzUlH/"]]
  },
  {
    id: "ysbm", type: "outreach", year: 2024,
    title: "First time at a keyboard",
    partner: "Yayasan Saluran Berkat Mandiri (YSBM)",
    img: "ysbm.webp", alt: "Children at YSBM posing with their mentors in front of a blue door",
    short: "Computer basics for children in West Jakarta's slum areas.",
    body: [
      "From September to October 2024 we taught children living in slum areas of West Jakarta, many with little or no exposure to technology.",
      "Every two weeks they learned what a computer is, the difference between hardware and software, and how to type, with TypeRacer to build speed."
    ],
    facts: [["Sep to Oct 2024", "every two weeks"], ["West Jakarta", ""]], links: []
  },
  {
    id: "prompt-it-right", type: "outreach", year: 2026,
    title: "Prompt It Right",
    partner: "ISCO Foundation",
    img: "", alt: "",
    short: "A hands-on AI literacy day at Bupeta, Ragunan.",
    body: [
      "On 18 July 2026 we ran an AI literacy session with ISCO Foundation. Participants learned how prompts guide AI, and how adding a subject, action, setting or style changes the result."
    ],
    facts: [["18 July 2026", "Bupeta, Ragunan"]], links: []
  },
  {
    id: "sahabat-anak", type: "outreach", year: 2024,
    title: "Sahabat Anak",
    partner: "Sahabat Anak",
    img: "sahabat-anak.webp", alt: "Two mentors presenting to students in a small library classroom",
    short: "Three months with a volunteer-run child protection foundation.",
    body: [
      "From March to May 2024 we worked with Sahabat Anak, a volunteer-run foundation that advocates for the rights of marginalised children."
    ],
    facts: [["Mar to May 2024", ""]], links: []
  },
  {
    id: "payon-citi", type: "outreach", year: 2024,
    title: "Four weeks of Python",
    partner: "Payon Citi Foundation",
    img: "payon-citi.webp", alt: "Students and mentors at Payon Citi Foundation in a decorated classroom",
    short: "Learning to code at Payon Citi Foundation.",
    body: [
      "Over four weeks we taught children at Payon Citi Foundation to code with Python. The foundation provides education for underprivileged children."
    ],
    facts: [["4 weeks", "of Python"]], links: []
  },
  {
    id: "genera81-digital", type: "outreach", year: 2026,
    title: "GENERA81 DIGITAL roadshow",
    partner: "Three orphanages",
    img: "", alt: "",
    short: "Independence Day 2026: three orphanages and more than 110 children.",
    body: [
      "For Indonesia's 81st Independence Day, mentors visited Panti Asuhan Berkat Kasih Immanuel, LDKS Pondok Kasih Agape and Panti Asuhan GRAY Cempaka Putih in August 2026.",
      "Sessions covered responsible AI use, spotting AI-generated images and typing skills, with games in between."
    ],
    facts: [["110+", "children"], ["3", "orphanages"]], links: []
  },
  {
    id: "kawan-bestari", type: "outreach", year: 2026,
    title: "Search or Prompt?",
    partner: "Kawan Bestari",
    img: "", alt: "",
    short: "When to search and when to ask an AI, at KBA Muara Angke.",
    body: [
      "On 24 October 2026 we joined Kawan Bestari for a hands-on day at KBA Muara Angke in Jakarta.",
      "Children compared search engines, AI chatbots and large language models, then practised writing prompts with clear keywords and instructions."
    ],
    facts: [["24 October 2026", "KBA Muara Angke"]],
    links: []
  },
  {
    id: "rumah-baca-zhaffa", type: "outreach", year: 2026,
    title: "Learning with Paint",
    partner: "Panti Rumah Baca Zhaffa",
    img: "", alt: "",
    short: "A first step into computers, with Microsoft Paint.",
    body: ["On 26 September 2026 we visited Panti Rumah Baca Zhaffa to teach the basics of Microsoft Paint. Children learned to open the program, draw, and save their work properly."],
    facts: [["26 September 2026", ""]],
    links: []
  },
  {
    id: "monjali", type: "outreach", year: 2026,
    title: "Who controls your phone?",
    partner: "IASS LC UGM, Rumah Yatim Monjali",
    img: "", alt: "",
    short: "Digital wellbeing for children in Yogyakarta.",
    body: ["On 20 September 2026 our Yogyakarta chapter and IASS LC UGM spent a Sunday at Rumah Yatim Monjali. Children looked at their own daily digital habits and trained their focus with short challenges."],
    facts: [["20 September 2026", "Yogyakarta"]],
    links: []
  },
  {
    id: "mizan-amanah", type: "outreach", year: 2026,
    title: "The internet has manners too",
    partner: "Panti Asuhan Mizan Amanah Gedebage",
    img: "", alt: "",
    short: "Online manners and strong passwords in Bandung.",
    body: ["On 26 September 2026 our Bandung chapter taught at Panti Asuhan Mizan Amanah Gedebage. The session covered how to treat people online, from group chats to game lobbies, and how to keep passwords strong."],
    facts: [["26 September 2026", "Bandung"]],
    links: []
  },
  {
    id: "merdeka-belajar", type: "outreach", year: 2026,
    title: "Merdeka Belajar Digital",
    partner: "Panti Kuncup Harapan, Panti Al-Amin",
    img: "", alt: "",
    short: "Two orphanages in one Independence Day weekend, trying AI first hand.",
    body: ["On 29 and 30 August 2026 our Bandung chapter visited Panti Kuncup Harapan and Panti Al-Amin. Children tried AI tools themselves and used them to solve challenges."],
    facts: [["29 and 30 August 2026", "Bandung"], ["2", "orphanages"]],
    links: []
  },
  {
    id: "smk-garut", type: "outreach", year: 2026,
    title: "AI and IoT for an IT club",
    partner: "SMK 1 Garut",
    img: "", alt: "",
    short: "An online class for vocational students in Garut.",
    body: ["Our Bandung chapter taught the IT Club at SMK 1 Garut online, covering artificial intelligence, the Internet of Things and where both show up in everyday life."],
    facts: [["Online", "with SMK 1 Garut"]],
    links: []
  },
  {
    id: "jogja-montessori", type: "outreach", year: 2026,
    title: "Digital detectives",
    partner: "Jogjakarta Montessori Secondary School",
    img: "", alt: "",
    short: "Two visits on scams, deepfakes and voice cloning.",
    body: [
      "Our Yogyakarta chapter first visited to talk about scrolling habits, scam links and privacy.",
      "The second session went into AI deepfakes and voice cloning. Students played digital detective and worked through cases close to their own lives."
    ],
    facts: [["2", "sessions in 2026"], ["Yogyakarta", ""]],
    links: []
  },
  {
    id: "bilic", type: "outreach", year: 2026,
    title: "AI with BILiC",
    partner: "Bandung Independent Living Center",
    img: "", alt: "",
    short: "An inclusive AI session with Bandung's disability community.",
    body: ["Our Bandung chapter visited the Bandung Independent Living Center (BILiC), an organisation that empowers people with disabilities, to share how AI can be used day to day."],
    facts: [["2026", "Bandung"]],
    links: []
  },
  {
    id: "khodijah", type: "outreach", year: 2025,
    title: "A teaching season at Khodijah",
    partner: "Pondok Pesantren Khodijah",
    img: "", alt: "",
    short: "Safety, manners and NotebookLM at an Islamic boarding school.",
    body: ["Our Yogyakarta chapter returned to Pondok Pesantren Khodijah over a full teaching season. Students learned to use NotebookLM for summaries, charts and practice quizzes, then covered privacy, harmful content and social media manners."],
    facts: [["2025", "teaching season"], ["Yogyakarta", ""]],
    links: []
  },
  {
    id: "gendigital-peduli", type: "outreach", year: 2025,
    title: "GenDigital Peduli",
    partner: "Taman Bacaan Balebat",
    img: "", alt: "",
    short: "Our first donation drive, for a reading park in Bandung.",
    body: ["From 29 November to 13 December 2025 our Bandung chapter collected books, stationery and sensory toys for the children of Taman Bacaan Balebat, where it also teaches."],
    facts: [["180+", "items collected"], ["Bandung", ""]],
    links: []
  },
  {
    id: "medan", type: "outreach", year: 2023,
    title: "Independence Day in Medan",
    partner: "Putra Bangsa Berbudi",
    img: "", alt: "",
    short: "Digital literacy and coding at a school in North Sumatra.",
    body: ["For Independence Day 2023 we taught digital literacy, digital etiquette and coding at the Putra Bangsa Berbudi school in Medan. Children in Jakarta and Bandung had their own sessions the same month."],
    facts: [["3 cities", "in one month"]],
    links: [["Post on Instagram", "https://www.instagram.com/p/CwaMfnKoPWr/"]]
  },
  {
    id: "sss-ucpruk", type: "outreach", year: 2022,
    title: "Office skills for students with cerebral palsy",
    partner: "Street Smart Society, UCPRUK",
    img: "sss-ucpruk.webp", alt: "Screen share of a spreadsheet lesson",
    short: "Forms, spreadsheets and formal email as a route to income.",
    body: ["With Street Smart Society and UCPRUK we set out to teach students with cerebral palsy to use Google Forms and Sheets and to write formal emails, skills they can use to earn."],
    facts: [], links: []
  },
  {
    id: "bimbel", type: "outreach", year: 2022,
    title: "Weekly Bimbel classes",
    partner: "GenDigital",
    img: "bimbel.webp", alt: "Three girls in matching shirts holding a tablet",
    short: "Thirty children per batch, from Scratch to robotics and VR.",
    body: ["Weekly classes for groups of 30, split into beginner and advanced, teaching programming basics with Scratch, robotics and virtual reality."],
    facts: [["30", "children per batch"]], links: []
  },
  {
    id: "hour-of-code", type: "outreach", year: 2022,
    title: "Hour of Code",
    partner: "NGO partners",
    img: "hour-of-code.webp", alt: "Children holding an Hour of Code banner with mentors",
    short: "One-hour coding events with partner NGOs, still running today.",
    body: ["Hour of Code brings children their first hour of programming through hands-on activities such as Lightbot and Scratch. Our first in-person edition was at Panti Asuhan Salib Putih in Salatiga on 3 July 2022. Later editions included an orphanage in Bogor."],
    facts: [["1 hour", "is enough to start"]], links: []
  }
];

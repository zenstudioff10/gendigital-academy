/* ------------------------------------------------------------------
   SITE SETTINGS. Edit the text between the quotes, save, refresh.
   ------------------------------------------------------------------ */
window.GEND = window.GEND || {};

GEND.site = {
  email: "gendigital.academy@gmail.com",

  /* Contact form. Leave empty and the form opens the visitor's email app.
     To receive messages directly, create a form at formspree.io (or similar)
     and paste its address here, e.g. "https://formspree.io/f/abcdwxyz". */
  formEndpoint: "",

  social: [
    { name: "Instagram", url: "https://www.instagram.com/gendigital.academy/" },
    { name: "LinkedIn",  url: "https://www.linkedin.com/company/gendigitallearners/about/" },
    { name: "YouTube",   url: "https://www.youtube.com/channel/UCyV_4BVnfFVGvsptAQPwxJg" }
  ],

  /* Media kit. "about" shows on the page; everything together is what "Save as PDF" prints.
     {learners} in a text shows the live number. Update "updated" whenever a number changes. */
  kit: {
    legal: "Yayasan Gerakan Generasi Digital",
    updated: "December 2026",
    about: "GenDigital Academy is a digital literacy organisation run by students in Jakarta, Bandung and Yogyakarta. Since November 2018 its mentors have taught digital and AI literacy to {learners} learners, from children in orphanages to local vendors and young farmers. In 2022 it set a MURI national record with Indomobil Finance, teaching more than 4,000 elementary students from 208 cities at the same time.",
    year: { label: "2025 in numbers", facts: [["953", "learners taught"], ["46", "teaching sessions"], ["599", "in Jakarta"], ["230", "in Bandung"], ["124", "in Yogyakarta"]] },
    proof: [
      ["ASEAN Youth Summit 2023", "Presented in Jakarta and signed an MoU on digital inclusion. Led to work in Cambodia and Malaysia."],
      ["MURI national record, 2022", "Most students taught digital literacy at the same time in Indonesia, with Indomobil Finance."],
      ["Code the Future AI Summit 2026", "Two-month national AI hackathon with Skystar Capital and Hacktiv8 Indonesia. 120+ participants."],
      ["Curriculum partners", "Microsoft, the Ministry of Communication and Digital Affairs (Kemenkomdigi) and Tokopedia Academy."]
    ],
    goal: "5,000 new digital learners in Jakarta, Bandung and Yogyakarta within a year of Code the Future 2026, with a focus on AI literacy."
  },

  /* Ways to work together: the list on the partner page and the choices in its form. key links the two. */
  ways: [
    { key: "tools", title: "Give access to tools", text: "AI credits, software and devices go straight into workshops and student projects." },
    { key: "teach", title: "Teach a series with us", text: "Your specialists and our mentors, one class at a time. KPMG and ISCO Foundation did this in 2025." },
    { key: "event", title: "Back one large event", text: "A national webinar, a hackathon or a class that sets a record. You bring the stage, we bring the mentors." },
    { key: "class", title: "Reach a community you care about", text: "Children, teenagers, local vendors or young farmers. We have taught all of them, online and in person." }
  ],

  /* The menu. "more" is the list that folds out under a page: the words people see, then the
     id of the place on that page. Leave "more" out and that page has no list. */
  nav: [
    { label: "Home", url: "index.html", more: [
      ["Three big moments", "bangs"], ["Who we are", "about"], ["In the press", "press"],
      ["Who we work with", "logos"], ["Map of our work", "places"]] },
    { label: "Work", url: "work.html", more: [
      ["Community engagement", "community"], ["Corporate and NGO partners", "corporate"], ["Service and outreach", "outreach"]] },
    { label: "Impact", url: "impact.html", more: [
      ["How we got here", "road"], ["One year, three cities", "year"], ["What students built", "solutions"]] },
    { label: "What We Teach", url: "teach.html", more: [
      ["AI and prompting", "ai-and-prompting"], ["Safety and etiquette", "safety-and-etiquette"], ["Coding", "coding"],
      ["Everyday tools", "everyday-tools"], ["Selling online", "selling-online"], ["Building with AI", "building-with-ai"],
      ["Free lessons", "videos"]] },
    { label: "Team", url: "team.html", more: [
      ["Our founder", "founder"], ["Jakarta", "jakarta"], ["Bandung", "bandung"], ["Yogyakarta", "yogyakarta"]] },
    { label: "Media Kit", url: "media-kit.html", more: [
      ["Logos", "brand"], ["Colours", "colours"], ["About us in one paragraph", "wording"]] }
  ],

  /* The white button at the end of the menu. */
  partner: { label: "Partner with us", url: "contact.html", more: [
    ["Ways to work together", "ways"], ["What partners made happen", "results"], ["Write to us", "form"]] },

  /* Brand colours on the media kit page. Click one there to copy its code. */
  colours: [["Night", "#101922"], ["Deep", "#194766"], ["Steel", "#719CBC"], ["Mist", "#ABBFD6"], ["White", "#FFFFFF"]],

  /* LIVE NUMBERS. Paste the CSV link of a published Google Sheet and the learner,
     collaboration and location numbers follow the sheet on every page, with no
     upload. Steps are in README.md. Empty = the numbers in "stats" below are used. */
  liveSheet: "",

  /* The three full-screen proofs after the opening. big: up to 6 characters looks best.
     project: the id of a project in work.js.
     focus: which part of the photo to keep, across and down. */
  bangs: [
    { big: "4,000+", line: "students in one class", project: "imfi", link: "How it worked",
      text: "In 2022 students in 208 cities joined a single 90-minute lesson with Indomobil Finance. It set a MURI national record.",
      img: "assets/img/work/imfi.webp", zoom: 1.34, alt: "A video call grid showing dozens of classrooms joining at once" },
    { big: "ASEAN", line: "Youth Summit 2023", project: "asean", link: "What came of it",
      text: "We presented our work to the region in Jakarta and signed an MoU on digital inclusion. Work in Cambodia and Malaysia followed.",
      img: "assets/img/work/asean-youth.webp", alt: "Five GenDigital representatives in batik at the ASEAN Youth Summit 2023" },
    { big: "120+", line: "people at our first AI hackathon", project: "code-the-future", link: "See the hackathon",
      text: "Code the Future 2026, with Skystar Capital and Hacktiv8 Indonesia. Two months of building, then a demo day in Jakarta.",
      img: "assets/img/work/code-the-future.webp", focus: "50% 8%", alt: "Organisers and guests at Code the Future 2026" }
  ],

  /* Photo stack beside the form on the partner page. Not shown on phones. */
  contactPhotos: [
    { img: "assets/img/work/contact-3.webp", alt: "Mentors helping children around laptops at a long table" },
    { img: "assets/img/work/contact-2.webp", alt: "A crowd in red cheering at an Independence Day event" },
    { img: "assets/img/work/ysbm.webp", alt: "Children at YSBM posing with their mentors" },
    { img: "assets/img/work/hour-of-code.webp", alt: "Children holding an Hour of Code banner" }
  ],

  /* The three folders under the homepage headline, also printed in the media kit. */
  stats: [
    { key: "learners",       value: 8300, suffix: "+", label: "learners",       img: "assets/img/stat-learners.webp",      focus: "50% 82%", alt: "Dozens of children sitting together under a red canopy in Jakarta" },
    { key: "collaborations", value: 50,   suffix: "+", label: "collaborations", img: "assets/img/stat-collaborations.webp", alt: "Mentors and participants holding a GenDigital x Sido Muncul banner" },
    { key: "locations",      value: 200,  suffix: "+", label: "locations",      img: "assets/img/stat-locations.webp",     alt: "A classroom full of students and mentors after a KOLA80RASI session" }
  ]
};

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

  /* Ways to work together: the homepage list and the choices in the contact form. key links the two. */
  ways: [
    { key: "tools", title: "Give access to tools", text: "AI credits, software and devices go straight into workshops and student projects." },
    { key: "teach", title: "Teach a series with us", text: "Your specialists and our mentors, one class at a time. KPMG and ISCO Foundation did this in 2025." },
    { key: "event", title: "Back one large event", text: "Indomobil Finance reached 208 cities in 90 minutes. Skystar Capital helped launch a national hackathon." },
    { key: "class", title: "Reach a community you care about", text: "Sido Muncul brought us to vendors and young farmers in Semarang, and we came back." }
  ],

  nav: [
    { label: "Home",          url: "index.html" },
    { label: "Work",          url: "work.html" },
    { label: "Impact",        url: "impact.html" },
    { label: "What We Teach", url: "teach.html" },
    { label: "Team",          url: "team.html" },
    { label: "Media Kit",     url: "media-kit.html" }
  ],

  /* The white button at the end of the menu. */
  partner: { label: "Partner with us", url: "contact.html" },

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
      img: "assets/img/work/code-the-future.webp", blue: true, focus: "50% 8%", alt: "Organisers and guests at Code the Future 2026" }
  ],

  /* Photo stack on the Contact page. */
  contactPhotos: [
    { img: "assets/img/work/contact-3.webp", alt: "Mentors helping children around laptops at a long table" },
    { img: "assets/img/work/contact-2.webp", alt: "A crowd in red cheering at an Independence Day event" },
    { img: "assets/img/work/ysbm.webp", alt: "Children at YSBM posing with their mentors" },
    { img: "assets/img/work/hour-of-code.webp", alt: "Children holding an Hour of Code banner" }
  ],

  /* The three folders under the homepage headline, also printed in the media kit. blue: true means the photo is already tinted. */
  stats: [
    { key: "learners",       value: 8300, suffix: "+", label: "learners",       blue: true, img: "assets/img/stat-learners.webp",      alt: "A large class of children cheering with their GenDigital mentors" },
    { key: "collaborations", value: 50,   suffix: "+", label: "collaborations", blue: true, img: "assets/img/work/code-the-future.webp", alt: "The GenDigital team with guests at Code the Future 2026" },
    { key: "locations",      value: 200,  suffix: "+", label: "locations",      blue: true, img: "assets/img/stat-locations.webp",     alt: "Students and mentors filling a hall after a workshop" }
  ]
};

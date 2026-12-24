/* ------------------------------------------------------------------
   TEAM. img: file inside assets/img/team/. No photo yet? Leave img ""
   and the person's initials are shown. name: "" shows "Name to be added".
   note is optional: one line under the city name.
   focus / zoom are optional: which point of the photo to keep, and how close.
   ------------------------------------------------------------------ */
window.GEND = window.GEND || {};

GEND.team = {
  founder: { name: "Isaac Winoto", role: "Founder", img: "isaac.webp", links: [["LinkedIn", "https://www.linkedin.com/in/isaac-winoto-355699b4/"], ["Instagram", "https://www.instagram.com/zacwinoto"]] },

  chapters: [
    { city: "Jakarta", people: [
      { name: "Puti Hezarfena Chandra",       role: "President",               img: "puti.webp", focus: "80% 46%", zoom: 1.7 },
      { name: "Laurentia Fay Wongsugoro",     role: "Vice President",          img: "fay.webp" },
      { name: "Heidi Ellin Susilo",           role: "Head of Growth and Development",    img: "heidi.webp" },
      { name: "Venusza Eugene Neha Suresh",   role: "Co-Head of Growth and Development", img: "venusza.webp", focus: "55% 42%", zoom: 1.9 },
      { name: "Danzel Adyson",                role: "Head of Curriculum",      img: "danzel.webp", focus: "50% 72%", zoom: 1.25 },
      { name: "Gisella Adelyn Harris",        role: "Co-Head of Curriculum",   img: "gisella.webp" },
      { name: "Adrianna Isanto",              role: "Head of Social Media",    img: "adrianna.webp" },
      { name: "Evangelia Karisa",             role: "Co-Head of Social Media", img: "evangelia.webp" }
    ]},
    { city: "Bandung", instagram: "https://www.instagram.com/gendigital.bandung/", note: "The team that built our Bandung chapter in its first year.", people: [
      { name: "Nathania Daniswara",  role: "President",      img: "" },
      { name: "Nathaniel Jonathan",  role: "Vice President", img: "" },
      { name: "Peter Wongsoredjo",   role: "Head of Curriculum", img: "" },
      { name: "Nadya Revalina",      role: "Head of Growth and Development", img: "" },
      { name: "Davina Felisiana",    role: "Head of Social Media", img: "" }
    ]},
    { city: "Yogyakarta", instagram: "https://www.instagram.com/gendigital.yogyakarta/", people: [
      { name: "Polar Osaka",         role: "President",      img: "" },
      { name: "Alia Hafida R.",      role: "Head of Curriculum", img: "" },
      { name: "Eva Nur Safitri",     role: "Head of Growth and Development", img: "" },
      { name: "Charolin Louisa A.",  role: "Head of Social Media", img: "" },
      { name: "Muh. Jendra",         role: "Head of Design", img: "" }
    ]}
  ],

  /* Everyone else. city: "" keeps the row under the city above it. */
  divisions: [
    { city: "Jakarta", name: "Curriculum", people: ["Velica Natania", "Kayleen Renee Soetirto", "Dave Smith Pendapotan", "Stevanny Finanda Kirani", "Derwin Aubade", "Cherish Valerie Lau", "Afiyah Khanza Kamila", "Bianca Hendrata", "Rafaela Miracle Jade", "Chloe Arleanna Theopan", "Mazaya Shazia Fajar", "Dave Alexander Jayadi", "Rissa Nadia Adyvka", "Fathaya Agisna Saputri"] },
    { name: "Growth and Development", people: ["Kazvin Rauly Azka Tjakradinata", "Ervina Aulia Situmorang", "Madelaine Claire Soesanto", "Hana Gracia", "Angelina Raelynn Tahir", "Samantha Grace Tan", "Aurelia Nathanaya Budianto", "Ni Made Ayu Kinarya Larassati", "Audrey Lefline Enge"] },
    { name: "Social Media", people: ["Airin Azaria Helma Putri", "Renata Aurelia Natalis", "Isabelle Chairunnisa Alinandita", "Hazel Mischa Pangestu", "Lidzie Aulia Asranti", "Arianna Abigail Yapranadi", "Edeline Salim", "Eureka Faradilla Calmeria", "Serafina Aleyza Naiara", "Alisha Evelyn Yohana Putri Ginting", "Cheng Yat Chun Douglas", "Eugenia Joanna Alexandria", "Jansen Thoe", "Laetizia Kayla Ngadio", "Savanna Wicaksono"] },
    { name: "Student Advisors", people: ["Mischa Alexandra Salim", "Carl Djapardi", "Jove Winston", "Flavia Gabriella", "Keshia Gunawan", "Varick Janiro Hasim", "Natally Agnesia", "Lauren Lasmana"] },

    { city: "Bandung", name: "Curriculum", people: ["Diva Cherylla", "Maheswara Bayu", "Rasikha Zafiraliya", "Nayla Izzati", "Nicholas Keandre", "Jonathan Valensius"] },
    { name: "Growth and Development", people: ["Mugia Micinta", "Richard Yahya", "Haegen", "Keane Putra Lim", "Jessica Angelina"] },
    { name: "Social Media", people: ["Jessica Allen", "Sheryl", "Joanne Arlyn", "Hawara Ahsan", "Angel", "Faadhilah Latifa", "Ricky Yuswara"] },

    { city: "Yogyakarta", name: "Curriculum", people: ["R.rr Nadinna Aisya P.", "Leanor Lavita B.", "Nabila Alnovera", "Syafa Nabila", "Inesza Zahra Y.", "Jihan Khasna U.", "Hasna Nindar Z.", "Rizka Nurdiana", "Afiqah Salma R."] },
    { name: "Growth and Development", people: ["Zayyan Athaya Y.", "Moh. Abil Pramudya", "Shabrina Daanis N."] },
    { name: "Social Media", people: ["Dzikra Riski A.", "Berliana Putri A.", "Larasati Mandriva P.", "Selly Fianty S.", "Qotunada A.", "Muh. Ryuichi N."] }
  ]
};

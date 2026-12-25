/* ------------------------------------------------------------------
   TEAM. img: file inside assets/img/team/. No photo yet? Leave img ""
   and the person appears in the list of names. name: "" shows "Name to be added".
   note is optional: one line under the city name.
   focus / zoom are optional: which point of the photo to keep, and how close.
   Portraits look best at 4:5 with the face in the upper middle.
   ------------------------------------------------------------------ */
window.GEND = window.GEND || {};

GEND.team = {
  founder: { name: "Isaac Winoto", role: "Founder", img: "isaac.webp", links: [["LinkedIn", "https://www.linkedin.com/in/isaac-winoto-355699b4/"], ["Instagram", "https://www.instagram.com/zacwinoto"]] },

  chapters: [
    { city: "Jakarta", people: [
      { name: "Puti Hezarfena Chandra",       role: "President",               img: "puti.webp" },
      { name: "Laurentia Fay Wongsugoro",     role: "Vice President",          img: "fay.webp" },
      { name: "Heidi Ellin Susilo",           role: "Head of Growth and Development",    img: "heidi.webp" },
      { name: "Venusza Eugene Neha Suresh",   role: "Co-Head of Growth and Development", img: "venusza.webp" },
      { name: "Danzel Adyson",                role: "Head of Curriculum",      img: "danzel.webp" },
      { name: "Gisella Adelyn Harris",        role: "Co-Head of Curriculum",   img: "gisella.webp" },
      { name: "Adrianna Isanto",              role: "Head of Social Media",    img: "adrianna.webp" },
      { name: "Evangelia Karisa",             role: "Co-Head of Social Media", img: "evangelia.webp" }
    ]},
    { city: "Bandung", instagram: "https://www.instagram.com/gendigital.bandung/", note: "The team that built our Bandung chapter in its first year.", people: [
      { name: "Nathania Daniswara",  role: "President",      img: "nathania-daniswara.webp" },
      { name: "Nathaniel Jonathan",  role: "Vice President", img: "nathaniel-jonathan.webp" },
      { name: "Peter Wongsoredjo",   role: "Head of Curriculum", img: "peter-wongsoredjo.webp" },
      { name: "Nadya Revalina",      role: "Head of Growth and Development", img: "nadya-revalina.webp" },
      { name: "Davina Felisiana",    role: "Head of Social Media", img: "davina-felisiana.webp" }
    ]},
    { city: "Yogyakarta", instagram: "https://www.instagram.com/gendigital.yogyakarta/", people: [
      { name: "Polar Osaka",         role: "President",      img: "polar-osaka.webp" },
      { name: "Alia Hafida R.",      role: "Head of Curriculum", img: "alia-hafida.webp" },
      { name: "Eva Nur Safitri",     role: "Head of Growth and Development", img: "eva-nur-safitri.webp" },
      { name: "Charolin Louisa A.",  role: "Head of Social Media", img: "charolin-louisa.webp" },
      { name: "Muh. Jendra",         role: "Head of Design", img: "" }
    ]}
  ],

  /* Everyone else. A person with a photo is a line { name, role, img }; without one, just the name.
     city: "" keeps the row under the city above it. */
  divisions: [
    { city: "Jakarta", name: "Curriculum", people: [
      { name: "Velica Natania",          role: "Curriculum Developer",  img: "velica-natania.webp" },
      { name: "Kayleen Renee Soetirto",  role: "Curriculum Developer",  img: "kayleen-renee-soetirto.webp" },
      { name: "Dave Smith Pendapotan",   role: "Curriculum Developer",  img: "dave-smith-pendapotan.webp" },
      { name: "Stevanny Finanda Kirani", role: "Curriculum Developer",  img: "stevanny-finanda-kirani.webp" },
      { name: "Derwin Aubade",           role: "Curriculum Developer",  img: "derwin-aubade.webp" },
      { name: "Cherish Valerie Lau",     role: "Curriculum Mentor",     img: "cherish-valerie-lau.webp" },
      { name: "Afiyah Khanza Kamila",    role: "Curriculum Mentor",     img: "afiyah-khanza-kamila.webp" },
      { name: "Bianca Hendrata",         role: "Curriculum Mentor",     img: "bianca-hendrata.webp" },
      { name: "Rafaela Miracle Jade",    role: "Curriculum Mentor",     img: "rafaela-miracle-jade.webp" },
      { name: "Chloe Arleanna Theopan",  role: "Curriculum Mentor",     img: "chloe-arleanna-theopan.webp" },
      { name: "Mazaya Shazia Fajar",     role: "Curriculum Mentor",     img: "mazaya-shazia-fajar.webp" },
      { name: "Dave Alexander Jayadi",   role: "Curriculum Mentor",     img: "dave-alexander-jayadi.webp" },
      { name: "Rissa Nadia Adyvka",      role: "Curriculum Mentor",     img: "rissa-nadia-adyvka.webp" },
      { name: "Fathaya Agisna Saputri",  role: "Curriculum Mentor",     img: "fathaya-agisna-saputri.webp" }
    ] },
    { name: "Growth and Development", people: [
      { name: "Kazvin Rauly Azka Tjakradinata", role: "Development Officer",   img: "kazvin-rauly-azka-tjakradinata.webp" },
      { name: "Ervina Aulia Situmorang",        role: "Development Officer",   img: "ervina-aulia-situmorang.webp" },
      { name: "Madelaine Claire Soesanto",      role: "Development Officer",   img: "madelaine-claire-soesanto.webp" },
      { name: "Hana Gracia",                    role: "Development Officer",   img: "hana-gracia.webp" },
      { name: "Angelina Raelynn Tahir",         role: "Development Officer",   img: "angelina-raelynn-tahir.webp" },
      { name: "Samantha Grace Tan",             role: "Finance",               img: "samantha-grace-tan.webp" },
      { name: "Aurelia Nathanaya Budianto",     role: "Finance",               img: "aurelia-nathanaya-budianto.webp" },
      { name: "Ni Made Ayu Kinarya Larassati",  role: "Finance",               img: "ni-made-ayu-kinarya-larassati.webp" },
      { name: "Audrey Lefline Enge",            role: "Finance",               img: "audrey-lefline-enge.webp" }
    ] },
    { name: "Social Media", people: [
      { name: "Airin Azaria Helma Putri",           role: "Graphic Designer",      img: "airin-azaria-helma-putri.webp" },
      { name: "Renata Aurelia Natalis",             role: "Graphic Designer",      img: "renata-aurelia-natalis.webp" },
      { name: "Isabelle Chairunnisa Alinandita",    role: "Graphic Designer",      img: "isabelle-chairunnisa-alinandita.webp" },
      { name: "Hazel Mischa Pangestu",              role: "Graphic Designer",      img: "hazel-mischa-pangestu.webp" },
      { name: "Lidzie Aulia Asranti",               role: "PR Officer",            img: "lidzie-aulia-asranti.webp" },
      { name: "Arianna Abigail Yapranadi",          role: "PR Officer",            img: "arianna-abigail-yapranadi.webp" },
      { name: "Edeline Salim",                      role: "Content Writer",        img: "edeline-salim.webp" },
      { name: "Eureka Faradilla Calmeria",          role: "Content Writer",        img: "eureka-faradilla-calmeria.webp" },
      { name: "Serafina Aleyza Naiara",             role: "Content Writer",        img: "serafina-aleyza-naiara.webp" },
      { name: "Alisha Evelyn Yohana Putri Ginting", role: "Content Writer",        img: "alisha-evelyn-yohana-putri-ginting.webp" },
      { name: "Cheng Yat Chun Douglas",             role: "Video Editor",          img: "cheng-yat-chun-douglas.webp" },
      { name: "Eugenia Joanna Alexandria",          role: "Video Editor",          img: "eugenia-joanna-alexandria.webp" },
      { name: "Jansen Thoe",                        role: "Video Editor",          img: "jansen-thoe.webp" },
      { name: "Laetizia Kayla Ngadio",              role: "Social Media Manager",  img: "laetizia-kayla-ngadio.webp" },
      { name: "Savanna Wicaksono",                  role: "Website Developer",     img: "savanna-wicaksono.webp" }
    ] },
    { name: "Student Advisors", people: [
      { name: "Mischa Alexandra Salim", role: "Student Advisor",       img: "mischa-alexandra-salim.webp" },
      { name: "Carl Djapardi",          role: "Student Advisor",       img: "carl-djapardi.webp" },
      { name: "Jove Winston",           role: "Student Advisor",       img: "jove-winston.webp" },
      { name: "Flavia Gabriella",       role: "Student Advisor",       img: "flavia-gabriella.webp" },
      { name: "Keshia Gunawan",         role: "Student Advisor",       img: "keshia-gunawan.webp" },
      { name: "Varick Janiro Hasim",    role: "Student Advisor",       img: "varick-janiro-hasim.webp" },
      { name: "Natally Agnesia",        role: "Student Advisor",       img: "natally-agnesia.webp" },
      { name: "Lauren Lasmana",         role: "Student Advisor",       img: "lauren-lasmana.webp" }
    ] },

    { city: "Bandung", name: "Curriculum", people: ["Diva Cherylla", "Maheswara Bayu", "Rasikha Zafiraliya", "Nayla Izzati", "Nicholas Keandre", "Jonathan Valensius"] },
    { name: "Growth and Development", people: ["Mugia Micinta", "Richard Yahya", "Haegen", "Keane Putra Lim", "Jessica Angelina"] },
    { name: "Social Media", people: ["Jessica Allen", "Sheryl", "Joanne Arlyn", "Hawara Ahsan", "Angel", "Faadhilah Latifa", "Ricky Yuswara"] },

    { city: "Yogyakarta", name: "Curriculum", people: ["R.rr Nadinna Aisya P.", "Leanor Lavita B.", "Nabila Alnovera", "Syafa Nabila", "Inesza Zahra Y.", "Jihan Khasna U.", "Hasna Nindar Z.", "Rizka Nurdiana", "Afiqah Salma R."] },
    { name: "Growth and Development", people: ["Zayyan Athaya Y.", "Moh. Abil Pramudya", "Shabrina Daanis N."] },
    { name: "Social Media", people: ["Dzikra Riski A.", "Berliana Putri A.", "Larasati Mandriva P.", "Selly Fianty S.", "Qotunada A.", "Muh. Ryuichi N."] }
  ]
};

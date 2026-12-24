# GenDigital Academy website

Live: https://zenstudioff10.github.io/gendigital-academy/

Plain HTML, CSS and JavaScript. No build step. Open `index.html`, or run a small server so videos play inside the page:

```bash
python3 -m http.server 4173
```

Then visit http://localhost:4173. Pushing to `main` updates the live site after a minute or two. The folder also works on any other static host.

## What to edit, and where

Everything that changes often is in `content/`. Edit the text between the quotes, save, refresh.

| To change | Open |
| --- | --- |
| Projects, homepage "In the classroom" list | `content/work.js` |
| Team, chapter leaders, division lists | `content/team.js` |
| Partner logos, partner names, partner results (`GEND.results`), press | `content/partners.js` |
| Subjects, videos, student ideas, articles | `content/teach.js` |
| Map stops, timeline, chapters | `content/places.js` |
| Headline numbers, menu, email, socials, contact photos, ways to work together (`ways`), media kit text (`kit`) | `content/site.js` |

The long headline, vision, mission and the four large homepage cards change rarely, so they are written straight into `index.html`.

### Add a project
1. Save the photo as `assets/img/work/my-project.webp` (JPG and PNG also work; about 1400px wide is plenty).
2. In `content/work.js`, copy one `{ ... },` block, paste it where it should appear, and change the text. Give it a new `id`.
3. Its card, filter and own page appear automatically. `featured: true` also lists it on the homepage.
4. With no photo, the card shows the first number in `facts` instead, so put the strongest one first.
5. On the Our Work page the first two projects of each group get the large cards. Order them by importance.

### Add or replace a person
Save the photo in `assets/img/team/`, then set `name`, `role` and `img` in `content/team.js`. With `img: ""` the page shows their initials. Mentors without a photo go in `divisions` lower in the same file, grouped by city.

If a page looks empty after an edit, a comma or quote is missing in the file you just changed.

### Media kit
`media-kit.html` builds itself from the same files, so new numbers, results, press and leaders appear there too. Update the date in `kit` when you change it. "Save as PDF" opens the print window and gives two A4 pages.

### Links that fill in the contact form
`contact.html?about=teach#form` opens the form with a subject chosen (the keys are in `ways`), and `contact.html?project=imfi#form` starts it from a project. Useful in emails to partners.

### Headline photos
The three photos in the homepage folder sit in `site.js` under the headline numbers. `blue: true` means the photo is already tinted blue; leave it out for a normal photo and the page tints it.

## Fonts
Headings use Inter Tight as a free stand-in for TT Interphases. To switch, save your licensed TT Interphases files over `assets/fonts/heading-bold.woff2` and `assets/fonts/heading-regular.woff2`. Body text is Poppins. Italic accents are Newsreader.

## Contact form
Until `formEndpoint` in `content/site.js` has an address, the form opens the visitor's own email app with the message filled in. To receive messages directly, create a form with a service such as Formspree and paste its address there.

## Animation
All scroll animation is in `assets/js/motion.js`, the moving background in `assets/js/sky.js`, the map in `assets/js/java.js`. None of them needs touching to change content. Visitors who ask their device for reduced motion get a still version.

Libraries: GSAP (standard no-charge licence) and Lenis (MIT), both stored in `assets/js/vendor/`.

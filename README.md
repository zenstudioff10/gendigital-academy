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
| Map stops, homepage timeline ("How we got here"), year in numbers, chapters | `content/places.js` |
| Headline numbers, live number link, the three full-screen proofs (`bangs`), menu, email, socials, contact photos, ways to work together (`ways`), media kit text (`kit`) | `content/site.js` |

The headline, vision and mission change rarely, so they are written straight into `index.html`. The headline is the `<h1>` near the top.

### Pages
| Page | Answers |
| --- | --- |
| Home | The proof first, then how we got here, then who works with us |
| Work | What we have done, project by project |
| Impact | What it added up to: the learner number, one year counted, people reached per project, student projects, three cities |
| What We Teach | A short summary and one block of free lessons |

"People reached" on the Impact page is built from `facts` in `content/work.js`: any fact with a number and a word like students, children, learners or participants. The old `growth.html` address forwards to `impact.html`.

### Loading screen and slogan pixels
The loading screen (`assets/js/load.js`) shows once per visit, only when the site is opened on the homepage. It follows what has really loaded, never waits longer than about six seconds, and a click or a key skips it. To change the word or the timing, edit `WORD`, `SHORTEST` and `LIMIT` at the top of the file. To show it only once ever on each device, replace both `sessionStorage` words in `load.js` and the one in `shell.js` with `localStorage`. To remove it, delete the `load.js` line from `index.html`.

The slogan breaks into pixels under the cursor (`assets/js/pixels.js`). It reads the headline from the page, so changing the slogan in `index.html` is enough. `SIZE`, `REACH`, `HOLD` and `THROW` at the top set how big the squares are, how wide the trail is, how long it stays and how far loose squares fly.

People who ask their device for less motion see neither.

### Map stops and upcoming events
Both live in `content/places.js`. Add a place to `GEND.places` with its longitude and latitude and the map flies there by itself. Add an event to `GEND.next` and a "Coming up" section appears on the homepage; it hides itself once the date has passed.

### Live learner number
The learner, collaboration and location numbers can follow a Google Sheet, on every page, without uploading anything.

1. Make a Google Sheet and import `content/live-numbers.csv` to get the two columns, `name` and `value`.
2. File > Share > Publish to web. Pick that tab and "Comma-separated values (.csv)", publish, copy the link.
3. Paste the link in `liveSheet` in `content/site.js` and upload that file once.

After that, change the number in the sheet. Google refreshes a published sheet about every five minutes and open pages check every minute. Numbers appear exactly as typed, so `8300+` shows as 8,300+ and `8342` as 8,342. A small "Live numbers" label appears only while the sheet is being read; if it cannot be reached, the numbers in `site.js` stay. Anyone can read a published tab, so keep private information out of it.

In any content text, write `{learners}`, `{collaborations}` or `{locations}` to show the current number.

### Add a project
1. Save the photo as `assets/img/work/my-project.webp` (JPG and PNG also work; about 1400px wide is plenty).
2. In `content/work.js`, copy one `{ ... },` block, paste it where it should appear, and change the text. Give it a new `id`.
3. Its card, filter and own page appear automatically. `featured: true` also lists it on the homepage.
4. With no photo, the card shows the first number in `facts` instead, so put the strongest one first.
5. On the Work page the first two projects of each group get the large cards. Order them by importance.

### Add or replace a person
Save the photo in `assets/img/team/`, then set `name`, `role` and `img` in `content/team.js`. With `img: ""` the page shows their initials. Mentors without a photo go in `divisions` lower in the same file, grouped by city.

If a page looks empty after an edit, a comma or quote is missing in the file you just changed.

### Media kit
`media-kit.html` builds itself from the same files, so new numbers, results, press and leaders appear there too. Update the date in `kit` when you change it. "Save as PDF" opens the print window and gives two A4 pages.

### Links that fill in the contact form
`contact.html?about=teach#form` opens the form with a subject chosen (the keys are in `ways`), and `contact.html?project=imfi#form` starts it from a project. Useful in emails to partners.

### Headline photos
The three photos in the homepage folders sit in `site.js` under the headline numbers. `blue: true` means the photo is already tinted blue; leave it out for a normal photo and the page tints it.

## Fonts
Headings use Inter Tight as a free stand-in for TT Interphases. To switch, save your licensed TT Interphases files over `assets/fonts/heading-bold.woff2` and `assets/fonts/heading-regular.woff2`. Body text is Poppins. Italic accents are Newsreader.

## Contact form
Until `formEndpoint` in `content/site.js` has an address, the form opens the visitor's own email app with the message filled in. To receive messages directly, create a form with a service such as Formspree and paste its address there.

## Animation
All scroll animation is in `assets/js/motion.js`, the moving background and its colours in `assets/js/sky.js` (the `skies` table), live numbers in `assets/js/live.js`, the map in `assets/js/map.js`. None of them needs touching to change content. Visitors who ask their device for reduced motion get a still version.

Libraries: GSAP (standard no-charge licence) and Lenis (MIT), both stored in `assets/js/vendor/`.

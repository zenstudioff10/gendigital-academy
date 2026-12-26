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
| Projects | `content/work.js` |
| Team, chapter leaders, division lists | `content/team.js` |
| The big partners on the homepage (`GEND.majors`), the sliding logos (`GEND.logos`), partner results (`GEND.results`), press | `content/partners.js` |
| Subjects, videos, student ideas, articles | `content/teach.js` |
| Map stops, "Our latest impact" (`GEND.recent`), the timeline on Impact ("How we got here"), year in numbers, chapters | `content/places.js` |
| Headline numbers, live number link, the three full-screen proofs (`bangs`), menu, email, socials, the "Partner with us" button (`partner`), contact photos, ways to work together (`ways`), brand colours (`colours`), media kit text (`kit`) | `content/site.js` |

The headline, vision and mission change rarely, so they are written straight into `index.html`. The headline is the `<h1>` near the top.

### Pages
| Page | Answers |
| --- | --- |
| Home | Three proofs, who we are, what the press says, who works with us, how to join in, where we have been |
| Work | What we have done, project by project |
| Impact | What it added up to: the learner number, the latest results, year by year, one year counted by city, what students built |
| What We Teach | Six subjects and the free lessons |
| Team | Everyone, city by city |
| Media Kit | The official media kit to read or download, then logo files and colours |
| Partner with us (`contact.html`) | Everything a partner needs in one place: ways to work together, results with partners, then the form |

Each fact has one home, so nothing is told twice. The closing "Reach out" and the footer come from `assets/js/shell.js` and appear on every page.

### Project pop-up
A click on any project opens it on top of the page (`assets/js/project.js`). The address changes to `?project=its-id`, so a partner can be sent straight to it, for example `work.html?project=imfi`. `project.html?id=imfi` still works as a full page.

### Menu lists
Every page in the menu has a list of its main parts. They are the `more` lines in `nav` and `partner` in `content/site.js`: the words people see, then the id of the place on that page. A subject on What We Teach has its title as id, in small letters with dashes ("Building with AI" is `building-with-ai`), so change both when you rename one. The project types on Work use the names from `workTypes` in `content/work.js`.

### "Scroll down" cue
Opening screens that hide what comes next (Home, Impact, Partner) show "Scroll down" at the foot of the screen. In the sections that stay still while the page scrolls, "Keep scrolling" appears when someone stops for about two seconds. A click moves the page on. The words, the wait and the places are in `assets/js/shell.js`, the look is `.cue` in `assets/css/site.css`.

### Loading screen and slogan pixels
The loading screen (`assets/js/load.js`) shows every time someone enters the site, on whichever page they open first, and after a reload. Moving between pages inside the site, and Back or Forward, does not show it again. It follows what has really loaded, is always gone within six seconds, the closing animation included, and a click or a key skips it. Visitors who ask for reduced motion never see it. To change the word or the timing, edit `WORD`, `SHORTEST` (seconds to fill the word at best) and `LIMIT` (the longest the whole screen may stay) at the top of the file. To remove it from a page, delete the `load.js` line from that page.

The slogan breaks into pixels under the cursor (`assets/js/pixels.js`). It reads the headline from the page, so changing the slogan in `index.html` is enough. `SIZE`, `REACH`, `HOLD` and `THROW` at the top set how big the squares are, how wide the trail is, how long it stays and how far loose squares fly.

People who ask their device for less motion see neither.

### Map stops and upcoming events
Both live in `content/places.js`. Add a place to `GEND.places` with its longitude and latitude and the map flies there by itself. Add an event to `GEND.next` and a "Coming up" section appears on the homepage; it hides itself once the date has passed. On a computer the page scrolls through the stops; on a phone the cards under the map are swiped sideways.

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
3. Its card, filter and pop-up appear automatically.
4. With no photo, the card shows the first number in `facts` instead, so put the strongest one first.
5. On the Work page the first two projects of each group get the large cards. Order them by importance.

### Add or replace a person
Save the photo in `assets/img/team/` (upright, 4:5, for example 560 x 700 pixels, face in the upper middle), then set `name`, `role` and `img` in `content/team.js`. Photos show in their own colours.

Division members sit lower in the same file, grouped by city. Someone with a photo is `{ name: "...", role: "...", img: "..." }`; someone without is just `"Name"` and appears in the list of names. The Bandung and Yogyakarta portraits come from the teams' own Instagram posts. They are 420 x 420 pixels; replace them with bigger ones the same way when you have them.

If a page looks empty after an edit, a comma or quote is missing in the file you just changed.

### Media kit
The page shows the official media kit page by page, offers it as a PDF, and below that has the logo files and the brand colours (click to copy).

To use a new edition:
1. Save the new PDF over `assets/gendigital-academy-media-kit.pdf`. Keep it under about 15 MB, so it opens quickly on a phone.
2. Export its pages as pictures into `assets/img/kit/`: `01.webp`, `02.webp` and so on at 2400 pixels wide, and `01-s.webp`, `02-s.webp` at 1100.
3. In `content/site.js`, under `kit`, update `details` (date, number of pages, size) and the titles in `pages`.

### Links that fill in the contact form
`contact.html?about=teach#form` opens the form with a subject chosen (the keys are in `ways`), and `contact.html?like=imfi#form` starts it from a project. Useful in emails to partners.

### Headline photos
The three photos in the homepage folders sit in `site.js` under the headline numbers. Photos show in their own colours.

## Fonts
Headings use Inter Tight as a free stand-in for TT Interphases. To switch, save your licensed TT Interphases files over `assets/fonts/heading-bold.woff2` and `assets/fonts/heading-regular.woff2`. Body text is Poppins. Italic accents are Newsreader.

### One home for each fact
To keep pages from repeating each other, each kind of information has one place: the three big proofs, press and logos on Home, every project on Work, growth, latest results and yearly numbers on Impact, ways to work together and partner results on Partner with us, logos and colours on Media Kit.

### After changing a CSS or JS file
Browsers keep files for about ten minutes. The pages load them with `?v=24` at the end; raise that number in every `.html` file when you change a file in `assets/`, and visitors get the new version straight away. Changes in `content/` show up by themselves within ten minutes.

## Contact form
Until `formEndpoint` in `content/site.js` has an address, the form opens the visitor's own email app with the message filled in. To receive messages directly, create a form with a service such as Formspree and paste its address there.

## Animation
All scroll animation is in `assets/js/motion.js`, the moving background and its colours in `assets/js/sky.js` (the `skies` table), live numbers in `assets/js/live.js`, the map in `assets/js/map.js`. None of them needs touching to change content. Visitors who ask their device for reduced motion get a still version.

### Backgrounds
Each section picks its background in the HTML:

- `data-sky` is the colour: `dawn`, `night`, `slate`, `royal`, `deep` (dark, white text) or `pale`, `mist` (light; add the class `light` too).
- `data-shape` is the gradient: `glow` (the homepage hero, from the "Background Colors" page of the Creative Aid), `open`, `edge` (the default), `tiles`, `doors`, `sunrise`, `disc` or `folds`. It builds up while the section scrolls by.
- `data-light` turns the light down, from 1 to 0, where text needs a calmer background.

Libraries: GSAP (standard no-charge licence) and Lenis (MIT), both stored in `assets/js/vendor/`.

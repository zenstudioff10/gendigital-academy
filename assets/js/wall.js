/* Team page opening: a wall of portraits that flows around the words and breaks into pixels at its edge.
   Everyone in content/team.js who has a photo can appear, so there is nothing to edit here.
   Larger screens show more people, not larger photos, so the photos stay sharp.
   The wall is decoration: the same people are listed further down with their names. */
(function () {
  const G = window.GEND, { $, $$, esc } = G, box = $("#wall"); if (!box) return;
  const head = box.parentElement, T = G.team, PIXELS = ["#0c3796", "#1b558f", "#3f7fe6", "#a9cee9"];

  /* Everyone with a photo, except the founder, whose portrait is right below. The smaller chapters are spread between the Jakarta team and always stay on the wall. */
  let city = ""; const all = [];
  T.chapters.forEach((c) => c.people.forEach((p) => all.push(Object.assign({ city: c.city }, p))));
  T.divisions.forEach((d) => { city = d.city || city; d.people.forEach((p) => p.img && all.push(Object.assign({ city }, p))); });
  const main = T.chapters[0].city, seen = all.filter((p) => p.img), few = seen.filter((p) => p.city !== main), many = seen.filter((p) => p.city === main), order = [];
  while (few.length || many.length) { if (few.length) order.push(few.shift()); if (many.length) order.push(many.shift()); }

  const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
  const face = (p) => `<img src="assets/img/team/${p.img}" alt="" decoding="async"${p.focus ? ` style="object-position:${p.focus}"` : ""}>`;
  let tiles = [], queue = [], was = "";

  function build() {
    const W = head.clientWidth, phone = W < 861, key = W + "x" + (phone ? "" : innerHeight); if (key === was) return; was = key;
    const H = head.offsetHeight, from = head.getBoundingClientRect();
    let size, cols, rows, chance;
    if (phone) {
      cols = W < 560 ? 4 : 6; size = Math.ceil(W / cols); rows = W < 560 ? 4 : 3;
      chance = (r) => [.4, .8, 1][Math.min(2, r)];
      box.style.cssText = `height:${rows * size}px`;
    } else {
      const top = $(".head").offsetHeight + 12, room = H - top;
      rows = Math.max(3, Math.round(room / Math.max(130, Math.min(225, H * .18)))); size = Math.ceil(room / rows); cols = Math.ceil(W * .72 / size);
      box.style.cssText = `top:${H - rows * size}px;width:${cols * size}px;height:${rows * size}px`;
      /* The words decide where each row may begin. Above them the wall reaches further left, step by step. */
      const words = [$("h1", head), $(".lead", head), $("#cities")].map((el) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); });
      const first = Array.from({ length: rows }, (_, r) => {
        const y = from.top + H - (rows - r) * size, over = Math.max(0, (words[0].top - y) / H), clear = Math.max(W * (.46 - over * .3), ...words.filter((b) => b.bottom > y - 16 && b.top < y + size + 16).map((b) => b.right - from.left + 36), r === rows - 1 ? W / 2 + 105 : 0); /* the last row leaves room for "Scroll down" */
        return Math.max(0, Math.ceil((clear - (W - cols * size)) / size - .01));
      });
      chance = (r, c) => { const d = c - first[r]; return d < 0 ? -1 : [.34, .74, 1][d] || 1; };
    }
    const people = order.slice(), html = [];
    for (let c = 0; c < cols; c++) {
      let col = "";
      for (let r = 0; r < rows; r++) {
        const p = chance(r, c), luck = hash(c + 1.7, r + 4.3); if (p < 0) continue;
        const at = `top:${r * size}px;--d:${Math.round((phone ? r : cols - c) * 70 + hash(r, c) * 520)}ms`;
        if (luck <= p && people.length) { const who = people.shift(); col += `<div class="tile" data-who="${order.indexOf(who)}" style="${at}"><i>${face(who)}</i><span><b>${esc(who.name)}</b>${esc(who.role)}</span></div>`; }
        else { /* a gap: a few smaller squares, as if the next portrait were still arriving */
          const bits = [0, 1, 2, 3].filter((k) => hash(c * 4 + k, r + 9) < .46).map((k) => `<u style="left:${k % 2 * 50}%;top:${(k >> 1) * 50}%;background:${PIXELS[Math.floor(hash(c + k, r * 3 + 6) * PIXELS.length)]}"></u>`);
          if (bits.length) col += `<div class="tile plain" style="${at}">${bits.join("")}</div>`;
        }
      }
      html.push(`<div class="col" style="left:${c * size}px">${col}</div>`);
    }
    box.style.setProperty("--size", size + "px"); box.innerHTML = html.join("");
    tiles = $$(".tile[data-who]", box); queue = people;
    scroll(size);
  }

  /* While the page scrolls, the columns climb at different speeds and the foot of the wall breaks up too. */
  let st = null;
  function scroll(size) {
    if (G.still || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger); if (st) { st.scrollTrigger.kill(); st.kill(); }
    const climb = [.35, 1.2, .7, 1.7, .5, 1.4, .9, 1.55];
    st = gsap.to($$(".col", box), { y: (i) => -size * climb[i % climb.length], ease: "none", scrollTrigger: { trigger: head, start: "top top", end: "bottom top", scrub: true } });
  }

  /* Now and then someone who is still waiting takes a place on the wall, until everyone has been on it once. */
  let near = true, over = false;
  function swap() {
    if (!queue.length || !near || over || document.hidden || box.dataset.city) return;
    const free = tiles.filter((t) => order[t.dataset.who].city === main && !t.dataset.done); if (!free.length) return tiles.forEach((t) => delete t.dataset.done);
    const t = free[Math.floor(Math.random() * free.length)], who = queue.shift(), hold = $("i", t);
    hold.insertAdjacentHTML("beforeend", face(who)); const im = hold.lastChild; im.className = "next";
    im.decode().then(() => {
      t.dataset.who = order.indexOf(who); t.dataset.done = 1; $("span", t).innerHTML = `<b>${esc(who.name)}</b>${esc(who.role)}`;
      im.classList.add("go"); im.onanimationend = () => { im.className = ""; while (hold.children.length > 1) hold.firstChild.remove(); };
    }).catch(() => im.remove());
  }

  /* Pointing at a city keeps only its people lit. Clicking a face goes to that person in the list. */
  $$("#cities a").forEach((a) => {
    const on = () => { box.dataset.city = a.dataset.city; tiles.forEach((t) => t.classList.toggle("dim", order[t.dataset.who].city !== a.dataset.city)); };
    const off = () => { delete box.dataset.city; tiles.forEach((t) => t.classList.remove("dim")); };
    a.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && on()); a.addEventListener("pointerleave", off);
    a.addEventListener("focus", () => a.matches(":focus-visible") && on()); a.addEventListener("blur", off);
  });
  box.addEventListener("pointerenter", () => { over = true; }); box.addEventListener("pointerleave", () => { over = false; });
  box.addEventListener("click", (e) => {
    const t = e.target.closest("[data-who]"); if (!t) return;
    const im = $$("#team .person img, #founder img").find((i) => i.getAttribute("src").endsWith("/" + order[t.dataset.who].img)); if (!im) return;
    const y = im.getBoundingClientRect().top + scrollY - innerHeight * .2;
    G.lenis ? G.lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: G.still ? "auto" : "smooth" });
  });

  document.fonts.ready.then(() => {
    build(); let wait; addEventListener("resize", () => { clearTimeout(wait); wait = setTimeout(build, 150); });
    if (G.still) return box.classList.add("on");
    (window.GENDopen || Promise.resolve()).then(() => { box.classList.add("on", "enter"); setTimeout(() => { box.classList.remove("enter"); setInterval(swap, 1500); }, 2200); });
    new IntersectionObserver(([e]) => { near = e.intersectionRatio > .25; }, { threshold: [0, .25, .5] }).observe(head);
  });
})();

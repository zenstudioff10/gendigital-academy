/* Header, footer and small helpers shared by every page. */
(function () {
  const G = window.GEND;
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  /* Current numbers, as shown. {learners} in any content text becomes the live number. */
  G.now = {}; G.site.stats.forEach((n) => { G.now[n.key] = n.value.toLocaleString("en") + n.suffix; });
  const text = (s) => esc(s).replace(/\{(\w+)\}/g, (all, k) => G.now[k] ? `<span data-live="${k}">${G.now[k]}</span>` : all);
  G.esc = text; G.$ = $; G.$$ = $$;
  G.still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  G.facts = (list) => !list || !list.length ? "" :
    `<dl class="facts">${list.map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl>`;

  /* Ways to work together: each row opens the contact form on the right subject. */
  const ways = $("#ways");
  if (ways) ways.innerHTML = G.site.ways.map((w) => `<li class="rise"><a href="contact.html?about=${w.key}#form"><h3>${esc(w.title)}</h3><p>${esc(w.text)}</p></a></li>`).join("");

  const file = location.pathname.split("/").pop() || "index.html";
  const here = file === "project.html" ? "work.html" : file;
  const s = G.site;
  const links = s.nav, ask = s.partner;

  $("[data-head]").innerHTML =
    `<a class="brand" href="index.html" aria-label="GenDigital Academy, home"><img src="assets/img/logo.webp" width="460" height="176" alt=""></a>
     ${ask.url === here ? "" : `<a class="button quick" href="${ask.url}">Partner</a>`}
     <button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span><i></i><i></i></span></button>
     <nav class="nav" id="nav" aria-label="Main">${links.map((l) => `<a href="${l.url}"${l.url === here ? ' aria-current="page"' : ""}>${esc(l.label)}</a>`).join("")}<a class="button" href="${ask.url}"${ask.url === here ? ' aria-current="page"' : ""}>${esc(ask.label)}</a></nav>`;

  /* A page opened from inside the site skips the loading screen: see load.js. */
  let went = 0;
  document.addEventListener("click", (e) => { const a = e.target.closest("a[href]"); if (a && !a.target && a.origin === location.origin) went = Date.now(); });
  addEventListener("pagehide", () => { if (Date.now() - went < 3000) try { sessionStorage.setItem("gend-inside", "1"); } catch (e) {} });

  /* The header turns dark on light over pale sections. */
  const tone = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) document.documentElement.classList.toggle("over-light", /^(pale|mist)$/.test(e.target.dataset.sky)); }), { rootMargin: "-44px 0px -94% 0px" });
  requestAnimationFrame(() => $$("[data-sky]").forEach((el) => tone.observe(el)));

  const moved = () => document.documentElement.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", moved, { passive: true }); moved();

  const burger = $(".burger"), nav = $("#nav");
  const toggle = (open) => {
    burger.setAttribute("aria-expanded", open);
    nav.classList.toggle("open", open);
    document.documentElement.style.overflow = open ? "hidden" : "";
    [$("main"), $("[data-foot]")].forEach((el) => { el.inert = open; });
    if (G.lenis) open ? G.lenis.stop() : G.lenis.start();
  };
  burger.onclick = () => toggle(burger.getAttribute("aria-expanded") !== "true");
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { toggle(false); burger.focus(); } });
  matchMedia("(min-width: 861px)").addEventListener("change", () => toggle(false));

  /* "Scroll down": on every opening screen that hides what comes next, and again when someone
     stops for a moment inside a section that stays still while the page scrolls. */
  const cue = document.createElement("button"), first = $("main > section");
  cue.className = "cue"; cue.type = "button"; cue.tabIndex = -1; cue.setAttribute("aria-hidden", "true");
  cue.innerHTML = `<span></span><svg viewBox="0 0 5 5" width="22" height="22">${[[2, 0], [2, 1], [0, 2], [2, 2], [4, 2], [1, 3], [2, 3], [3, 3], [2, 4]].map(([x, y]) => `<rect x="${x + .06}" y="${y + .06}" width=".88" height=".88" style="--i:${y}"/>`).join("")}</svg>`;
  document.body.append(cue);
  let pause, spot = null;
  const atTop = () => scrollY < 12;
  const held = () => $$("main > section").find((el) => { const b = el.getBoundingClientRect(), stage = $("[class$=-stage]", el); return stage && b.top <= 1 && b.bottom > innerHeight * 1.2 && getComputedStyle(stage).position === "sticky"; });
  const point = () => {
    spot = atTop() ? (first.offsetHeight > innerHeight * .85 ? first : null) : held();
    if (!spot) return cue.classList.remove("on");
    const side = spot.matches(".bangs, .map-track");
    cue.firstChild.textContent = spot === first ? "Scroll down" : side && innerWidth < 861 ? "Scroll" : "Keep scrolling";
    cue.classList.toggle("side", side); cue.classList.toggle("dark", /^(pale|mist)$/.test(spot.dataset.sky)); cue.classList.add("on");
  };
  const later = () => { clearTimeout(pause); if (!atTop()) cue.classList.remove("on"); pause = setTimeout(point, atTop() ? 300 : 2200); };
  cue.onclick = () => {
    if (!spot) return;
    const y = spot === first ? scrollY + first.getBoundingClientRect().bottom : scrollY + innerHeight * .9;
    G.lenis ? G.lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: G.still ? "auto" : "smooth" });
  };
  const ready = () => { pause = setTimeout(point, G.still ? 0 : 1900); addEventListener("scroll", later, { passive: true }); addEventListener("resize", later); };
  window.GENDopen ? window.GENDopen.then(ready) : ready();

  /* The footer closes every page with the same invitation, so pages do not repeat it. */
  $("[data-foot]").innerHTML =
    `${here === ask.url ? "" : `<div class="foot-ask"><h2>Reach <em>out</em></h2><a class="button" href="${ask.url}">${esc(ask.label)}</a></div>`}
     <div class="foot-grid">
       <p><a class="textlink" href="mailto:${s.email}">${s.email}</a></p>
       <ul class="foot-pages">${links.map((l) => `<li><a href="${l.url}">${esc(l.label)}</a></li>`).join("")}</ul>
       <ul>${s.social.map((l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.name)}</a></li>`).join("")}</ul>
     </div>
     <div class="mark" aria-hidden="true"><span class="mark-line">GenDigital</span><span class="mark-fill">GenDigital</span><i></i></div>
     <small>© ${new Date().getFullYear()} Yayasan Gerakan Generasi Digital</small>`;
})();

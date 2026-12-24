/* All scroll animation. Pages work without this file. */
(function () {
  const G = window.GEND, { $, $$ } = G, root = document.documentElement;
  const atlas = $("#map") && G.makeMap($("#map"));
  if (G.still || !window.gsap || !window.ScrollTrigger) {
    if (atlas) { const once = () => { atlas.size(); atlas.draw(0); }; document.fonts.ready.then(once); addEventListener("resize", once); }
    return;
  }
  root.classList.add("motion");
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const wide = matchMedia("(min-width: 861px)");

  if (fine && window.Lenis) {
    const lenis = G.lenis = new Lenis({ lerp: .115, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  }

  const watch = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); watch.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  G.watch = () => $$(".rise:not(.in)").forEach((el) => watch.observe(el));
  G.watch();

  const scrub = (trigger, extra) => Object.assign({ trigger, start: "top top", end: "bottom bottom", scrub: true }, extra);

  document.fonts.ready.then(() => {
    /* Headings: capitals rise from behind an edge, the italic word slides out from behind them. */
    $$("main h1, main h2").forEach((h) => {
      if (h.closest(".hero, .kit, .bangs")) return;
      const top = !!h.closest(".page-head"), soft = [], hard = [];
      const split = new SplitText(h, { type: "words", mask: "words", wordsClass: "w" });
      split.words.forEach((w) => (w.closest("em") ? soft : hard).push(w));
      const tl = gsap.timeline({ onComplete: () => split.revert(), delay: top ? .1 : 0, scrollTrigger: top ? null : { trigger: h, start: "top 86%", once: true } });
      tl.from(hard, { yPercent: 142, duration: .95, ease: "expo.out", stagger: .055 }, 0);
      if (soft.length) tl.from(soft, { xPercent: -112, skewX: 14, duration: 1.25, ease: "expo.out", stagger: .08 }, .16);
    });

    if ($(".slide")) slides();
    if ($(".hero")) home();
    if ($(".page-head, .grow-track") && G.star) {
      const S = G.star, o = { on: 0, s: 0 }, set = () => { if (o.s < 1) { S.x = innerWidth > 860 ? .28 : .3; S.y = innerWidth > 860 ? .13 : .34; S.power = .7 * o.on * (1 - o.s); S.rot = 2.3 - o.on * .9 + o.s * 1.2; } };
      gsap.to(o, { on: 1, duration: 2.2, ease: "expo.out", onUpdate: set });
      ScrollTrigger.create({ trigger: ".page-head, .grow-track", start: "top top", end: "bottom 30%", onUpdate: (t) => { o.s = t.progress; if (o.s === 1) S.power = 0; set(); } });
    }
    if ($(".grow-track")) growth();
    wordmark();
    if ($(".invite")) flare($(".invite"), .27, .06, .62);
    ScrollTrigger.refresh();
  });

  /* Partner rows: one slides left, the other right. They follow the scroll a little, slow down under
     the pointer, and can be dragged. The button stops both. */
  function slides() {
    const button = $("#slide-stop"); let stopped = false;
    button.hidden = false;
    button.onclick = () => { stopped = !stopped; button.textContent = stopped ? "Play" : "Pause"; };
    $$(".slide").forEach((box) => {
      const list = $("ul", box), way = +box.dataset.way;
      let size = 0, x = 0, speed = 0, seen = false, over = false, grab = null, lastY = scrollY;
      const fit = () => {
        size = list.getBoundingClientRect().width;
        const need = Math.ceil(innerWidth / size) + 1;
        while (box.children.length < need) {
          const copy = list.cloneNode(true);
          copy.id = ""; copy.setAttribute("aria-hidden", "true");
          box.append(copy);
        }
      };
      $$("img", box).forEach((im) => { im.loading = "eager"; });
      fit(); addEventListener("resize", fit);
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; lastY = scrollY; }, { rootMargin: "15% 0px" }).observe(box);
      gsap.ticker.add((t, ms) => {
        if (!seen) return;
        const dt = Math.min(ms, 50) / 1000, moved = scrollY - lastY; lastY = scrollY;
        if (!grab) {
          const drift = stopped ? 0 : way * (over ? 14 : 52);
          speed += (drift - speed) * (1 - Math.exp(-dt * 4));
          x += speed * dt + (stopped ? 0 : way * gsap.utils.clamp(-60, 60, moved) * .16);
        }
        x = gsap.utils.wrap(-size, 0, x);
        for (const el of box.children) el.style.transform = `translate3d(${x}px,0,0)`;
      });
      box.addEventListener("pointerenter", (e) => { over = e.pointerType === "mouse"; });
      box.addEventListener("pointerleave", () => { over = false; });
      box.addEventListener("pointerdown", (e) => {
        grab = { at: e.clientX, time: e.timeStamp }; speed = 0;
        box.setPointerCapture(e.pointerId); box.classList.add("held");
      });
      box.addEventListener("pointermove", (e) => {
        if (!grab) return;
        const by = e.clientX - grab.at, took = Math.max(8, e.timeStamp - grab.time);
        x += by; speed = gsap.utils.clamp(-1400, 1400, by / took * 1000); grab = { at: e.clientX, time: e.timeStamp };
      });
      const drop = () => { grab = null; box.classList.toggle("held", false); };
      box.addEventListener("pointerup", drop); box.addEventListener("pointercancel", drop);
    });
  }

  /* Footer wordmark: an outline that fills with light under the pointer, or with the scroll. */
  function wordmark() {
    const m = $(".mark"); if (!m) return;
    const o = { x: -20, y: 50 }, set = () => { m.style.setProperty("--mx", o.x + "%"); m.style.setProperty("--my", o.y + "%"); }; set();
    let held = false;
    gsap.from(".mark-line", { clipPath: "inset(0% 100% 0% 0%)", ease: "none", scrollTrigger: { trigger: ".foot", start: "top 85%", end: "bottom bottom+=60", scrub: true } });
    ScrollTrigger.create({ trigger: ".foot", start: "top 60%", end: "bottom bottom", onUpdate: (s) => { if (!held) { o.x = -20 + s.progress * 92; set(); } } });
    if (!fine) return;
    const x = gsap.quickTo(o, "x", { duration: .7, ease: "power3", onUpdate: set }), y = gsap.quickTo(o, "y", { duration: .7, ease: "power3" });
    m.addEventListener("pointermove", (e) => { const b = m.getBoundingClientRect(); held = true; x((e.clientX - b.left) / b.width * 100); y((e.clientY - b.top) / b.height * 100); });
  }

  /* The six-arm star with one long arm: opens the site, closes the site. */
  function flare(el, x, y, power) {
    const S = G.star; if (!S) return;
    ScrollTrigger.create({ trigger: el, start: "top 75%", end: "bottom top", onUpdate: (s) => { const phone = innerWidth < 861; S.x = x; S.y = phone ? .3 : y - s.progress * .1; S.rot = 2.5 - s.progress * 1.1; S.power = power * Math.min(1, s.progress * 3) * Math.min(1, (1 - s.progress) * 2.4); }, onLeaveBack: () => S.power = 0 });
  }

  function home() {
    const mm = gsap.matchMedia();

    opening(); bangs(); road(mm);

    /* 3. Who we are: words light up, one line ties the section together */
    const words = new SplitText(".about-text", { type: "words" }).words;
    gsap.fromTo(words, { opacity: .24 }, { opacity: 1, stagger: .1, ease: "none", scrollTrigger: { trigger: ".about-text", start: "top 78%", end: "bottom 48%", scrub: true } });
    gsap.fromTo(".thread path", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".about", start: "top 60%", end: "bottom 70%", scrub: true } });
    /* Vision and mission: each photo rolls in like a wheel and pulls its card out from behind it. */
    $$(".creed .disc-photo").forEach((d, i) => {
      const side = i ? 1 : -1, card = $$(".creed-card")[i], tl = gsap.timeline({ scrollTrigger: { trigger: d, start: "top 96%", end: "center 58%", scrub: true } });
      tl.fromTo(d, { x: () => side * innerWidth * .55 }, { x: 0, duration: 1, ease: "power1.out" }, 0)
        .fromTo(d, { rotation: side * 200 }, { rotation: 0, duration: 1, ease: "power1.out" }, 0)
        .fromTo(card, { clipPath: i ? "inset(-30% 0% -30% 100% round 28px)" : "inset(-30% 100% -30% 0% round 28px)", x: side * 70 }, { clipPath: i ? "inset(-30% -5% -30% -5% round 28px)" : "inset(-30% -5% -30% -5% round 28px)", x: 0, duration: .6, ease: "power2.out" }, .5);
    });

    /* 5. Bubbles pop from their tails */
    $$(".bubble").forEach((b, i) => gsap.from(b, { scale: 0, rotation: i % 2 ? 9 : -9, transformOrigin: i % 2 ? "calc(100% - 3rem) calc(100% + 1.8rem)" : "3rem calc(100% + 1.8rem)", duration: .75, ease: "back.out(1.35)", delay: (i % 3) * .11, scrollTrigger: { trigger: ".bubbles", start: () => `top+=${b.offsetTop} 88%`, once: true } }));
    gsap.fromTo(".crowd", { yPercent: 24 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".crowd", start: "top bottom", end: "bottom bottom", scrub: true } });

    /* 6. Results: the steps grow out of the floor, smallest first, so the biggest number arrives last */
    mm.add("(min-width: 861px)", () => {
      const steps = $$(".step"), tl = gsap.timeline({ scrollTrigger: { trigger: ".steps", start: "top 82%", end: "bottom 88%", scrub: true } });
      steps.forEach((el, i) => tl.fromTo(el, { yPercent: 101, clipPath: "inset(0% 0% 101% 0% round 24px)" }, { yPercent: 0, clipPath: "inset(0% 0% 0% 0% round 24px)", duration: 1 + (4 - i) * .1, ease: "power2.out" }, (4 - i) * .2));
      return () => gsap.set(steps, { clearProps: "all" });
    });
    mm.add("(max-width: 860px)", () => { $$(".step").forEach((el) => gsap.fromTo(el, { y: 90, scale: .94 }, { y: 0, scale: 1, ease: "power1.out", scrollTrigger: { trigger: el, start: "top 100%", end: "top 72%", scrub: true } })); });

    map(); discs(mm); peek();
  }

  /* 1. Opening. The headline is written, then the three folders land on the page one after another,
        each with its number already counting. The scroll fills their bars and hands over to the proofs. */
  function opening() {
    const S = G.star || {}, phone = innerWidth < 861, stats = $$(".stat"), lit = { v: 0 };
    root.classList.remove("wait");
    const shine = () => { S.x = 0; S.y = phone ? .02 : -.06; S.rot = 0; S.power = lit.v; };
    const sweep = G.pixels && G.pixels($(".hero h1"));
    const tl = gsap.timeline({ paused: !!window.GENDopen, defaults: { ease: "expo.out" }, onComplete: () => sweep && sweep() })
      .from(".hero .line > span", { yPercent: 112, duration: 1.05, stagger: .09 }, 0)
      .from(".hero em", { xPercent: -46, opacity: 0, skewX: 16, duration: 1.15, stagger: .09 }, .18)
      .from(".glass-folder", { opacity: 0, scale: .6, rotation: -24, duration: 1.4 }, .3)
      .from(".hero .lead, .hero .actions", { y: 20, opacity: 0, duration: .8, stagger: .07 }, .45);
    stats.forEach((el, i) => {
      const at = .7 + i * .24, b = $("b", el), key = b.dataset.live, end = G.now[key], n = +end.replace(/\D/g, ""), tail = end.replace(/[\d,]/g, ""), o = { v: 0 };
      b.dataset.busy = "1";
      tl.from(el, { opacity: 0, duration: .12, ease: "none" }, at)
        .from(el, { scale: 1.9, yPercent: -34, rotation: [-13, 5, 14][i], duration: .42, ease: "power3.in" }, at)
        .fromTo(lit, { v: 0 }, { v: .62, duration: .06, ease: "none", onUpdate: shine }, at + .4)
        .to(lit, { v: 0, duration: .5, ease: "power2.out", onUpdate: shine }, at + .46)
        .fromTo(".hero-text", { y: 0 }, { y: 7, duration: .05, ease: "none" }, at + .41)
        .to(".hero-text", { y: 0, duration: .5, ease: "elastic.out(1, .4)" }, at + .46)
        .fromTo(o, { v: 0 }, { v: n, duration: 1.1, ease: "power2.out", onUpdate: () => b.textContent = Math.round(o.v).toLocaleString("en") + tail,
          onComplete: () => { delete b.dataset.busy; b.textContent = G.now[key]; } }, at + .3);
      if (i) tl.to(stats.slice(0, i), { rotation: (k) => (k % 2 ? -1 : 1) * 1.1, duration: .06, ease: "none" }, at + .41).to(stats.slice(0, i), { rotation: 0, duration: .5, ease: "elastic.out(1, .4)" }, at + .47);
    });
    if (scrollY > 40) tl.progress(1); else if (window.GENDopen) window.GENDopen.then(() => tl.play());
    gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: scrub(".hero") })
      .fromTo(".bar i", { scaleX: .06 }, { scaleX: 1, duration: .72, stagger: .07 }, 0)
      .to(".hero-text > :not(svg)", { opacity: 0, duration: .34, stagger: .05 }, .06)
      .to("h1 .line:nth-child(odd)", { xPercent: -7, duration: .5 }, .06).to("h1 .line:nth-child(even)", { xPercent: 7, duration: .5 }, .06)
      .to(".glass-folder", { yPercent: -150, rotation: 16, opacity: 0, duration: .6 }, .05)
      .to(".stats-row", { y: () => -(innerHeight * (phone ? .22 : .2)), scale: phone ? 1.04 : 1.16, duration: .85, ease: "power1.inOut" }, .1)
      .to({}, { duration: .08 });
    if (fine) {
      const f = $(".glass-folder"), x = gsap.quickTo(f, "x", { duration: 1.2, ease: "power3" }), row = gsap.quickTo(".stats-row", "x", { duration: 1.2, ease: "power3" });
      $(".hero").addEventListener("pointermove", (e) => { const k = e.clientX / innerWidth - .5; x(k * -46); row(k * 16); });
    }
  }

  /* 2. Three proofs. Scrolling chooses which one is on; each arrives as one hit:
        a beam of light crosses the screen, opens into the photo, and the number lands on it. */
  function bangs() {
    const S = G.star || {}, all = $$(".bang"), bars = $$(".bang-bars u"), beam = $(".bang-beam"), N = all.length, lit = { v: 0 }; let on = -1;
    const shine = () => { S.x = 0; S.y = .1; S.rot = 0; S.power = lit.v; };
    gsap.set(all, { autoAlpha: 0 });
    const dark = () => { gsap.killTweensOf(lit); if (lit.v) { lit.v = 0; shine(); } };
    const show = (i) => {
      if (i === on) return; dark(); const old = all[on], back = i < on; on = i;
      all.forEach((el) => { gsap.killTweensOf([el, ...el.querySelectorAll("*")]); if (el !== old && el !== all[i]) gsap.set(el, { autoAlpha: 0 }); });
      if (old) gsap.to(old, { autoAlpha: 0, scale: back ? .9 : 1.12, duration: .22, ease: "power2.in" });
      if (i < 0) return;
      const el = all[i], q = (s) => $(s, el), t = old ? .12 : 0;
      gsap.set(el, { autoAlpha: 1, scale: 1 });
      gsap.fromTo(beam, { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: .2, ease: "power2.in", delay: t, overwrite: true });
      gsap.to(beam, { opacity: 0, duration: .5, delay: t + .24, ease: "power2.out" });
      gsap.fromTo(q("figure"), { clipPath: "inset(49.7% 0% 49.7% 0% round 30px)" }, { clipPath: "inset(0% 0% 0% 0% round 30px)", duration: .62, delay: t + .18, ease: "expo.out" });
      gsap.fromTo(q("img"), { scale: 1.38 }, { scale: 1, duration: 1.5, delay: t + .18, ease: "expo.out" });
      gsap.fromTo(q("b"), { scale: 2.3, opacity: 0 }, { scale: 1, opacity: 1, duration: .34, delay: t + .2, ease: "power4.in" });
      gsap.fromTo(el, { y: 0 }, { keyframes: { y: [0, 10, -4, 0] }, duration: .34, delay: t + .53, ease: "power1.out" });
      gsap.to(lit, { v: .8, duration: .07, delay: t + .47, ease: "none", onUpdate: shine });
      gsap.to(lit, { v: 0, duration: .6, delay: t + .55, ease: "power2.out", onUpdate: shine });
      gsap.fromTo([q("h2 span"), q("p"), q(".button")], { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .7, delay: t + .58, stagger: .07, ease: "expo.out" });
    };
    ScrollTrigger.create({ trigger: ".bangs", start: "top 45%", end: "bottom bottom",
      onUpdate: (s) => { const box = $(".bangs"), len = box.offsetHeight - innerHeight, p = Math.max(0, Math.min(1, (scrollY - (box.getBoundingClientRect().top + scrollY)) / len));
        show(Math.min(N - 1, Math.floor(p * N))); bars.forEach((u, i) => u.style.transform = `scaleX(${Math.max(0, Math.min(1, p * N - i))})`); },
      onLeave: dark, onLeaveBack: () => show(-1) });
  }

  /* 3. The road here. One beam runs through the years; each year fills with light as it passes. */
  function road(mm) {
    const line = $("#road"), stops = $$(".stop", line), fill = $(".road-beam i", line);
    mm.add("(min-width: 861px)", () => {
      let W, at;
      const size = () => { line.style.transform = "none"; W = line.scrollWidth; at = stops.map((el) => [el.offsetLeft, $("strong", el).offsetWidth]); };
      size();
      const go = (p) => {
        const run = W * p, head = innerWidth * (.56 + .2 * p); /* where the tip of the beam rests on screen */
        const x = Math.max(innerWidth - W, Math.min(0, head - run));
        line.style.transform = `translate3d(${x}px,0,0)`; fill.style.transform = `scaleX(${p})`;
        stops.forEach((el, i) => { const k = Math.max(0, Math.min(1, (run - at[i][0]) / at[i][1])); el.style.setProperty("--k", k); el.classList.toggle("on", k > .25); });
      };
      $(".road").style.height = `calc(100svh + ${Math.round(W * .82)}px)`;
      const st = ScrollTrigger.create(scrub(".road", { onRefresh: (s) => { size(); go(s.progress); }, onUpdate: (s) => go(s.progress) }));
      go(0);
      return () => { st.kill(); $(".road").style.height = ""; line.style.transform = ""; };
    });
    mm.add("(max-width: 860px)", () => {
      gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: line, start: "top 65%", end: "bottom 65%", scrub: true } });
      stops.forEach((el) => gsap.fromTo(el, { "--k": 0 }, { "--k": 1, ease: "none", scrollTrigger: { trigger: el, start: "top 70%", end: "top 45%", scrub: true, onToggle: (s) => el.classList.toggle("on", s.isActive || s.progress > 0) } }));
    });
  }

  function map() {
    const { cam, wx, wz, stops } = atlas, cards = $$(".place"), dots = $$("#map-dots button"), P = G.places;
    const phone = () => innerWidth < 861;
    /* On a phone the card covers the lower half, so the view is a little wider and the place sits above it. */
    const whole = () => ({ x: 0, z: phone() ? -3 : -.6, d: phone() ? 51 : 82, sx: phone() ? 0 : -.15, tilt: 1.12 });
    const view = (p) => { if (!p.lon) return whole(); const [lon, lat] = p.centre || [p.lon, p.lat], d = p.wide || 5; return { x: wx(lon), z: wz(lat), d: phone() ? d * .8 : d, sx: phone() ? 0 : -.17, tilt: .86 }; };
    gsap.set(cards, { opacity: 0 });
    Object.assign(cam, whole(), { d: phone() ? 51 : 52, sx: 0, sy: phone() ? .16 : 0 });
    let at = -1;
    const mark = () => { const n = Math.min(P.length - 1, Math.floor(tl.time() - .7)); if (n === at) return; at = n;
      dots.forEach((d, k) => k === n ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")); cards.forEach((c, k) => c.style.pointerEvents = k === n ? "auto" : "none"); };
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, onUpdate: mark });
    P.forEach((p, i) => {
      const t = i + .45, k = stops.indexOf(p), to = view(p), from = i ? view(P[i - 1]) : whole();
      /* Long hops pull back first, so the flight crosses the map instead of a blur of squares. */
      const high = Math.max(to.d, from.d, Math.hypot(to.x - from.x, to.z - from.z) * 1.1);
      const lift = i && high > to.d * 1.15 && high > from.d * 1.15;
      tl.to(cam, { x: to.x, z: to.z, sx: to.sx, sy: 0, tilt: to.tilt, duration: .55 }, t);
      if (lift) tl.to(cam, { d: high, duration: .27, ease: "power2.out" }, t).to(cam, { d: to.d, duration: .28, ease: "power2.in" }, t + .27);
      else tl.to(cam, { d: to.d, duration: .55, ease: to.d < from.d ? "power3.out" : "power2.inOut" }, t);
      tl.to(cam, { glow: 0, duration: .2 }, t).set(cam, { active: p.lon ? k : -1 }, t + .22).to(cam, { glow: 1, all: p.lon ? 0 : 1, duration: .3 }, t + .24);
      if (p.lon && k) tl.to(cam, { leg: k, duration: .5 }, t);
      if (i) tl.to(cards[i - 1], { opacity: 0, x: -40, duration: .16, ease: "power2.in" }, t);
      tl.fromTo(cards[i], { opacity: 0, x: 70, rotation: 3 }, { opacity: 1, x: 0, rotation: 0, duration: .26, ease: "power2.out" }, t + .3);
    });
    tl.to({}, { duration: .45 });
    const st = ScrollTrigger.create({ animation: tl, trigger: ".map-track", start: "top top", end: "bottom bottom", scrub: .5 });
    dots.forEach((d, i) => d.onclick = () => { const y = st.start + (st.end - st.start) * ((i + 1.08) / tl.duration()); G.lenis ? G.lenis.scrollTo(y) : scrollTo({ top: y, behavior: "smooth" }); });
    let seen = false; new IntersectionObserver((e) => seen = e[0].isIntersecting).observe($(".map-stage"));
    addEventListener("resize", () => { atlas.size(); tl.invalidate(); });
    gsap.ticker.add((t) => { if (seen) atlas.draw(t); });
  }

  function discs(mm) {
    mm.add("(min-width: 861px)", () => {
      const items = $$(".topic"), n = items.length, v = items.map((el) => $(".vinyl", el)), txt = items.map((el) => $(".topic-text", el));
      const place = (pos) => {
        const W = innerWidth, H = innerHeight, R = Math.max(W * .62, H * .95);
        items.forEach((el, i) => {
          /* the front disc sits on the right; the rest follow the rim of one big wheel */
          const o = i - pos, a = o * .47, near = Math.max(0, 1 - Math.abs(o)), x = W * .21 + Math.sin(a) * R * .46, y = H * .02 + Math.sin(a) * H * .36;
          gsap.set(v[i], { x, y, scale: .62 + near * .72, rotation: o * 58, rotationY: o * -16, transformPerspective: 1100, opacity: Math.max(0, Math.min(1, 2.4 - Math.abs(o))) });
          const k = Math.max(0, 1 - Math.abs(o) * 2.6);
          gsap.set(txt[i], { opacity: Math.min(1, k * 1.8), y: o * 90, filter: k > .5 ? "none" : `blur(${(1 - k) * 9}px)` });
          el.classList.toggle("on", Math.abs(o) < .5); el.style.zIndex = Math.round(9 - Math.abs(o) * 2);
        });
      };
      place(0);
      const ease = gsap.parseEase("power2.inOut");
      const st = ScrollTrigger.create({ trigger: ".discs-track", start: "top top", end: "bottom bottom", scrub: true, onRefresh: (s) => go(s.progress), onUpdate: (s) => go(s.progress) });
      function go(p) { const q = Math.min(n - 1, Math.max(0, p * (n + .2) - .5)), i = Math.floor(q); place(i + ease(q - i)); }
      return () => { st.kill(); gsap.set([...v, ...txt], { clearProps: "all" }); };
    });
    mm.add("(max-width: 860px)", () => { $$(".vinyl").forEach((el) => gsap.fromTo(el, { rotation: -50 }, { rotation: 30, ease: "none", scrollTrigger: { trigger: el, scrub: true } })); });
  }

  function peek() {
    if (!fine) return;
    const box = $(".peek"), imgs = $$("img", box), x = gsap.quickTo(box, "x", { duration: .5, ease: "power3" }), y = gsap.quickTo(box, "y", { duration: .5, ease: "power3" }), r = gsap.quickTo(box, "rotation", { duration: .6, ease: "power3" });
    let last = 0;
    $("#rows").addEventListener("pointermove", (e) => {
      const a = e.target.closest("a"); if (!a) return;
      box.classList.add("on"); imgs.forEach((im, i) => im.classList.toggle("on", i == a.dataset.peek));
      x(Math.min(e.clientX + 28, innerWidth - 360)); y(Math.min(Math.max(20, e.clientY - 130), innerHeight - 270)); r(Math.max(-9, Math.min(9, (e.clientX - last) * .7))); last = e.clientX;
    });
    $("#rows").addEventListener("pointerleave", () => box.classList.remove("on"));
  }

  function growth() {
    const num = $(".counter"), a = $("span", num), b = $("b", num), o = { p: 0 }, goal = () => +G.now.learners.replace(/\D/g, ""); a.dataset.busy = b.dataset.busy = "1";
    const show = () => { const s = Math.round(15 + (goal() - 15) * o.p).toLocaleString("en"); a.textContent = s; b.textContent = s; };
    gsap.timeline({ scrollTrigger: scrub(".grow-track") })
      .fromTo(o, { p: 0 }, { p: 1, duration: 1, ease: "power2.in", onUpdate: show }, 0)
      .fromTo(b, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "none" }, 0)
      .to({}, { duration: .2 });
    gsap.fromTo(".share i", { scaleX: 0 }, { scaleX: 1, ease: "none", stagger: .12, scrollTrigger: { trigger: ".shares", start: "top 88%", end: "top 40%", scrub: true } });
  }
})();

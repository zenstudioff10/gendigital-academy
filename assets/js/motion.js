/* All scroll animation. Pages work without this file. */
(function () {
  const G = window.GEND, { $, $$ } = G, root = document.documentElement;
  const java = $("#java") && G.makeJava($("#java"));
  if (G.still || !window.gsap || !window.ScrollTrigger) {
    if (java) { const once = () => { java.size(); java.draw(0); }; document.fonts.ready.then(once); addEventListener("resize", once); }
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
      if (h.closest(".hero, .kit")) return;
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
    const S = G.star || {}, mm = gsap.matchMedia();
    const slots = $$(".slot"), phone = () => innerWidth < 861;

    /* 1. Opening: the folder comes up, the numbers push out of the top, the headline is written on it.
          Nobody has to wait for it: the page can be scrolled at any point. */
    const lit = { on: 0, open: 0 };
    const shine = () => { const o = lit.open; S.x = 0; S.y = phone() ? .2 : .12; S.rot = 1.9 - o * 1.5; S.power = lit.on * (.25 + .75 * Math.min(1, o * 3.2)) * Math.max(0, Math.min(1, (1 - o) * 2.2)); };
    root.classList.remove("wait");
    const capitals = $$(".hero .line > span"), italics = $$(".hero em");
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(".folder-face", { yPercent: 34, rotationX: -24, transformOrigin: "50% 100%", duration: 1.5 }, 0)
      .from(".folder-back", { yPercent: 42, duration: 1.35 }, 0)
      .from(".slot:nth-child(2) .stat", { yPercent: 95, duration: 1.3, ease: "back.out(1.25)" }, .3)
      .from(".slot:nth-child(1) .stat", { yPercent: 95, rotation: 9, duration: 1.35, ease: "back.out(1.25)" }, .38)
      .from(".slot:nth-child(3) .stat", { yPercent: 95, rotation: -11, duration: 1.4, ease: "back.out(1.25)" }, .5)
      .from(capitals, { yPercent: 112, duration: 1.15, stagger: { each: .11, ease: "power1.out" } }, .1)
      .from(italics, { xPercent: -46, opacity: 0, skewX: 16, duration: 1.3, stagger: { each: .11, ease: "power1.out" } }, .32)
      .from(".hero .lead, .hero .actions", { y: 22, opacity: 0, duration: .9 }, .55)
      .to(lit, { on: 1, duration: 1.8, onUpdate: shine }, .2);

    /* 2. The scroll opens it: the flap falls towards you, the numbers fly out and count up. */
    const parts = slots.map((el) => { const b = $("b", el); return { el, b, bar: $("i", el), img: $(".duo img", el), n: +b.dataset.count, tail: b.textContent.replace(/[\d,]/g, ""), o: { v: 0 } }; });
    const count = (tl, p, at, len) => tl
      .fromTo(p.bar, { scaleX: 0 }, { scaleX: 1, duration: len, ease: "none" }, at)
      .fromTo(p.o, { v: 0 }, { v: p.n, duration: len, ease: "power1.out", onUpdate: () => p.b.textContent = Math.round(p.o.v).toLocaleString("en") + p.tail }, at)
      .fromTo(p.img, { scale: 1.32 }, { scale: 1, duration: len + .5, ease: "none" }, at - .5);
    /* where each number waits inside the closed folder */
    const inside = (el, dx, top) => ({ x: () => innerWidth * (.5 + dx) - (el.offsetLeft + el.offsetWidth / 2), y: () => innerHeight * top - el.offsetTop - $(".stats-row").offsetTop });
    const open = (hold) => {
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: scrub(".hero", { invalidateOnRefresh: true, onUpdate: (s) => { lit.open = s.progress; shine(); } }) });
      return tl.to(".folder-front", { rotationX: -84, duration: 1.05, ease: "power1.in" }, 0)
        .to(".folder-front", { autoAlpha: 0, duration: .12 }, .95)
        .fromTo(".folder-back", { y: 0, scale: 1 }, { y: "95vh", scale: 1.12, duration: 1, ease: "power2.in" }, .45);
    };
    mm.add("(min-width: 861px)", () => {
      const tl = open(), at = [.3, .16, .42], dx = [-.215, 0, .215], lift = [.128, .108, .134], turn = [-7, 1.5, 8], rest = [-1.6, .5, 1.8];
      parts.forEach((p, i) => {
        const from = inside(p.el, dx[i], lift[i]);
        tl.fromTo(p.el, { x: from.x, scale: .8, rotation: turn[i] }, { x: 0, scale: 1, rotation: rest[i], duration: 1.15, ease: "power2.out", immediateRender: true }, at[i])
          .fromTo(p.el, { y: from.y }, { y: 0, duration: 1.15, ease: "power2.inOut", immediateRender: true }, at[i]);
        count(tl, p, .62, [1.05, 1.35, 1.7][i]);
      });
      tl.to({}, { duration: .4 });
    });
    mm.add("(max-width: 860px)", () => {
      const tl = open(), dx = [-.19, 0, .19], lift = [.14, .115, .145], turn = [-10, 2, 11];
      parts.forEach((p, i) => {
        const from = inside(p.el, dx[i], lift[i]), at = .3 + i * 1.15;
        gsap.set(p.el, { zIndex: i });
        tl.fromTo(p.el, { x: from.x, y: from.y, scale: .52, rotation: turn[i] }, { x: 0, y: (i - 1) * 26, scale: 1, rotation: [-3, 2, -1][i], duration: .9, ease: "power2.inOut", immediateRender: true }, at);
        count(tl, p, at + .2, 1);
        /* the ones still waiting sink with the folder and come back from below */
        if (i) tl.fromTo(p.el, { y: from.y }, { y: () => innerHeight * 1.05, duration: .55, ease: "power2.in", immediateRender: false }, .35)
          .fromTo(p.el, { x: 0, y: () => innerHeight * 1.05, rotation: turn[i] * 1.6, scale: .9 }, { y: (i - 1) * 26, rotation: [-3, 2, -1][i], scale: 1, duration: .9, ease: "power2.out", immediateRender: false }, at);
      });
      tl.to({}, { duration: .4 });
    });
    if (fine) {
      const row = $(".stats-row"), rx = gsap.quickTo(row, "x", { duration: 1.1, ease: "power3" }), bx = gsap.quickTo(".folder-face", "x", { duration: 1.4, ease: "power3" });
      $(".hero").addEventListener("pointermove", (e) => { const k = e.clientX / innerWidth - .5; rx(k * 30); bx(k * -8); });
    }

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

    /* 4. Deck: plates land on each other, slightly off square */
    mm.add("(min-width: 861px)", () => {
      const plates = $$(".plate"), tilt = [-1.4, 1.6, -.8, .6];
      const tl = gsap.timeline({ scrollTrigger: scrub(".deck-track") });
      gsap.set(plates[0], { rotation: tilt[0] });
      plates.slice(1).forEach((p, i) => {
        const at = .55 + i * 1.55;
        tl.fromTo(p, { yPercent: 128, rotation: i % 2 ? -15 : 15, rotationX: -48, transformPerspective: 1400, transformOrigin: "50% 100%" }, { yPercent: 0, rotation: tilt[(i + 1) % 4], rotationX: 0, duration: 1, ease: "power2.out" }, at)
          .fromTo($("img", p), { scale: 1.42, yPercent: -9 }, { scale: 1, yPercent: 0, duration: 1.3, ease: "power1.out" }, at);
        /* the pile gives a little under the new one */
        plates.slice(0, i + 1).forEach((q, j) => tl.to(q, { scale: 1 - (i + 1 - j) * .045, yPercent: -(i + 1 - j) * 3.4, rotation: tilt[j] * (1 + (i + 1 - j) * .7), duration: .55, ease: "power2.out" }, at + .45));
      });
      tl.to({}, { duration: .7 });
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

  function map() {
    const { cam, wx, wz, stops } = java, cards = $$(".place"), dots = $$("#map-dots button"), P = G.places;
    const phone = () => innerWidth < 861;
    const view = (p) => p.lon ? { x: wx(p.lon) + (phone() ? 0 : .06), z: wz(p.lat), d: phone() ? 2.6 : 3.3, sx: phone() ? 0 : -.17, tilt: .74 } : { x: 0, z: -.1, d: phone() ? 11.6 : 12, sx: phone() ? 0 : -.13, tilt: .95 };
    gsap.set(cards, { opacity: 0 });
    Object.assign(cam, { x: 0, z: -.1, d: phone() ? 11 : 10.6, sx: 0, tilt: 1.02 });
    let at = -1;
    const mark = () => { const i = Math.round(tl.time() - 1); const n = tl.time() < .6 ? -1 : Math.min(P.length - 1, Math.max(0, i)); if (n === at) return; at = n;
      dots.forEach((d, k) => k === n ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")); cards.forEach((c, k) => c.style.pointerEvents = k === n ? "auto" : "none"); };
    const tl = gsap.timeline({ defaults: { ease: "power2.inOut" }, onUpdate: mark });
    P.forEach((p, i) => {
      const t = i + .45, k = stops.indexOf(p);
      tl.to(cam, { ...view(p), duration: .55 }, t)
        .to(cam, { glow: 0, duration: .2 }, t).set(cam, { active: p.lon ? k : -1 }, t + .22).to(cam, { glow: 1, duration: .3 }, t + .24);
      if (p.lon && k) tl.to(cam, { leg: k, duration: .5 }, t);
      if (i) tl.to(cards[i - 1], { opacity: 0, x: -40, duration: .16, ease: "power2.in" }, t);
      tl.fromTo(cards[i], { opacity: 0, x: 70, rotation: 3 }, { opacity: 1, x: 0, rotation: 0, duration: .26, ease: "power2.out" }, t + .3);
    });
    tl.to({}, { duration: .45 });
    const st = ScrollTrigger.create({ animation: tl, trigger: ".map-track", start: "top top", end: "bottom bottom", scrub: .5 });
    dots.forEach((d, i) => d.onclick = () => { const y = st.start + (st.end - st.start) * ((i + 1.08) / tl.duration()); G.lenis ? G.lenis.scrollTo(y) : scrollTo({ top: y, behavior: "smooth" }); });
    let seen = false; new IntersectionObserver((e) => seen = e[0].isIntersecting).observe($(".map-stage"));
    addEventListener("resize", () => { java.size(); tl.invalidate(); });
    gsap.ticker.add((t) => { if (seen) java.draw(t); });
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
    const num = $(".counter"), a = $("span", num), b = $("b", num), o = { v: 15 };
    const show = () => { const s = Math.round(o.v).toLocaleString("en"); a.textContent = s; b.textContent = s; };
    gsap.timeline({ scrollTrigger: scrub(".grow-track") })
      .fromTo(o, { v: 15 }, { v: 8300, duration: 1, ease: "power2.in", onUpdate: show }, 0)
      .fromTo(b, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "none" }, 0)
      .to({}, { duration: .2 });
    gsap.fromTo(".years i", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".years", start: "top 60%", end: "bottom 60%", scrub: true } });
  }
})();

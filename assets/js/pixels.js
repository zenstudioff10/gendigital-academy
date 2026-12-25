/* The slogan breaks into pixels under the pointer and settles back into letters.
   The real headline stays in the page (selectable, read aloud); while the effect runs
   it turns see-through and this canvas draws it in exactly the same place.
   Every square is one size and fully solid, so the letters stay sharp while they break up.
   Tuning: SIZE = how big the squares are, REACH = how wide the trail is, HOLD = how long it lasts,
   THROW = how far loose squares fly. */
(function () {
  const G = window.GEND, SIZE = 1, REACH = .5, HOLD = 1.1, THROW = 1;
  const TINTS = ["#fff", "#fff", "#cfe5f8", "#a9cee9", "#7fa6f0", "#0b4a9f"];
  /* The order in which squares let go: an even dot pattern instead of random noise. */
  const DOTS = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + .5) / 16);
  const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };

  G.pixels = function (h) {
    const cv = document.createElement("canvas"), c = cv.getContext("2d");
    const src = document.createElement("canvas"), s = src.getContext("2d", { willReadFrequently: true });
    cv.className = "pix"; cv.setAttribute("aria-hidden", "true"); h.append(cv);
    let D, U, B, pad, fs, nx, ny, cov, heat, vx, vy, stale = true, on = false, last = 0, at = null, ghost = null, used = false;

    function build() {
      const css = getComputedStyle(h), box = h.getBoundingClientRect();
      D = Math.min(innerWidth < 861 ? 3 : 2, devicePixelRatio || 1); fs = parseFloat(css.fontSize);
      U = Math.max(Math.round(1.5 * D), Math.round(fs * D * SIZE / 34)); B = U * 2; pad = Math.ceil(fs * .32 * D / B) * B;
      nx = Math.ceil((box.width * D + pad * 2) / B); ny = Math.ceil((box.height * D + pad * 2) / B);
      cv.width = src.width = nx * B; cv.height = src.height = ny * B;
      cv.style.cssText = `width:${nx * B / D}px;height:${ny * B / D}px;left:${-pad / D}px;top:${-pad / D}px`;
      heat = new Float32Array(nx * ny); vx = new Float32Array(nx * ny); vy = new Float32Array(nx * ny);
      /* Draw every letter where the browser put it, on the same baseline. */
      s.setTransform(D, 0, 0, D, pad - box.left * D, pad - box.top * D);
      s.fillStyle = css.color; s.textBaseline = "alphabetic";
      const walk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = []; while (walk.nextNode()) if (walk.currentNode.data.trim()) nodes.push(walk.currentNode);
      const range = document.createRange(), foot = document.createElement("i"); foot.style.cssText = "display:inline-block;width:0;height:0";
      nodes.forEach((n) => {
        const st = getComputedStyle(n.parentNode), caps = st.textTransform === "uppercase", xs = [];
        for (let i = 0; i < n.length; i++) { range.setStart(n, i); range.setEnd(n, i + 1); xs.push(range.getBoundingClientRect().left); }
        n.after(foot); const base = foot.getBoundingClientRect().bottom; foot.remove();
        s.font = `${st.fontStyle} ${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
        xs.forEach((x, i) => s.fillText(caps ? n.data[i].toUpperCase() : n.data[i], x, base));
      });
      s.setTransform(1, 0, 0, 1, 0, 0);
      /* Which squares hold ink. */
      const px = s.getImageData(0, 0, src.width, src.height).data, W = nx * 2, sum = new Float32Array(W * ny * 2);
      for (let y = 0; y < src.height; y++) for (let x = 0, r = (y / U | 0) * W, o = y * src.width * 4 + 3; x < src.width; x++, o += 4) sum[r + (x / U | 0)] += px[o];
      cov = Uint8Array.from(sum, (v) => v > 255 * U * U * .46 ? 1 : 0);
      stale = false;
    }

    function stamp(x, y, dx, dy) {
      const R = fs * REACH * D / B, cx = x / B, cy = y / B;
      for (let j = Math.max(0, cy - R | 0); j < Math.min(ny, cy + R + 1); j++) for (let i = Math.max(0, cx - R | 0); i < Math.min(nx, cx + R + 1); i++) {
        const d = Math.hypot(i + .5 - cx, j + .5 - cy) / R, k = j * nx + i, v = 1 - d * d;
        if (v > heat[k]) { heat[k] = v; vx[k] = vx[k] * .6 + dx * .4; vy[k] = vy[k] * .6 + dy * .4; }
      }
    }
    /* Follow the path between two pointer positions so a fast swipe leaves no gaps. */
    function move(x, y) {
      const from = at || { x, y }, dx = x - from.x, dy = y - from.y, n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (B * 1.2)));
      const lim = (v) => Math.max(-5, Math.min(5, v / U * .4));
      for (let i = 1; i <= n; i++) stamp(from.x + dx * i / n, from.y + dy * i / n, lim(dx), lim(dy));
      at = { x, y };
      if (!on) { on = true; h.classList.add("pix-on"); last = performance.now(); requestAnimationFrame(frame); }
    }

    function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000), tick = now / 95 | 0; last = now;
      if (ghost) ghost(now);
      if (at) stamp(at.x, at.y, 0, 0);
      const fade = Math.exp(-dt * 3 / HOLD), hot = [];
      for (let k = 0; k < heat.length; k++) { heat[k] *= fade; if (heat[k] > .09) hot.push(k); }
      if (away() || (!hot.length && !at && !ghost)) return stop();
      c.clearRect(0, 0, cv.width, cv.height); c.drawImage(src, 0, 0);
      /* Only squares that let go are cut out of the letters; everything else stays real type. */
      const loose = [];
      hot.forEach((k) => {
        const e = heat[k] * 1.12 - .1, i = k % nx * 2, j = (k / nx | 0) * 2;
        for (let q = 0; q < 4; q++) {
          const x = i + (q & 1), y = j + (q >> 1), free = e - DOTS[(y & 3) * 4 + (x & 3)];
          if (free <= 0) continue;
          c.clearRect(x * U, y * U, U, U); if (cov[y * nx * 2 + x]) loose.push(x, y, free, k);
        }
      });
      /* Each one is carried along by the pointer, spreads a little and flickers between the brand blues. */
      for (let n = 0; n < loose.length; n += 4) {
        const x = loose[n], y = loose[n + 1], k = loose[n + 3], f = hash(x, y), g = THROW * loose[n + 2] * (.5 + f), a = hash(y, x) * 6.283;
        c.fillStyle = TINTS[(f * 97 + tick * (f > .7) | 0) % TINTS.length];
        c.fillRect((x + Math.round((vx[k] * 1.3 + Math.cos(a) * 2.6) * g)) * U, (y + Math.round((vy[k] * 1.3 + Math.sin(a) * 2.6) * g)) * U, U, U);
      }
      requestAnimationFrame(frame);
    }
    /* Once the page scrolls the lines start to drift apart, so the letters take over again. */
    const away = () => stale || scrollY > innerHeight * .045;
    function stop() { on = false; at = ghost = null; heat.fill(0); vx.fill(0); vy.fill(0); h.classList.remove("pix-on"); c.clearRect(0, 0, cv.width, cv.height); }

    /* The letters are copied once and then reused, so never copy them while they are still moving:
       during the opening, or while the lines slide back after a scroll. */
    const parts = [...h.querySelectorAll("*")].filter((n) => n !== cv);
    const settled = () => parts.every((n) => {
      const t = getComputedStyle(n).transform; if (t === "none") return true;
      const m = new DOMMatrixReadOnly(t); return Math.abs(m.e) + Math.abs(m.f) < .4 && Math.abs(m.b) + Math.abs(m.c) < .004;
    });

    const hero = h.closest("section");
    const spot = (e) => { const b = h.getBoundingClientRect(); return { x: (e.clientX - b.left) * D + pad, y: (e.clientY - b.top) * D + pad }; };
    const touch = (e) => {
      if (scrollY > innerHeight * .045 || (!on && !settled())) return; if (stale) build();
      const p = spot(e), m = pad * .5;
      if (p.x < m || p.y < m || p.x > cv.width - m || p.y > cv.height - m) { if (!ghost) at = null; return; }
      if (ghost) { ghost = null; at = null; } used = true; move(p.x, p.y);
    };
    hero.addEventListener("pointermove", touch, { passive: true });
    hero.addEventListener("pointerdown", (e) => { touch(e); if (e.pointerType !== "mouse") setTimeout(() => { at = null; }, 260); }, { passive: true });
    ["pointerleave", "pointerup", "pointercancel"].forEach((n) => hero.addEventListener(n, (e) => { if (n === "pointerleave" || e.pointerType !== "mouse") at = null; }));
    addEventListener("resize", () => { stale = true; });
    document.fonts.addEventListener("loadingdone", () => { stale = true; });

    /* One pass by itself after the opening, so people notice it. On phones a tap does the same. */
    return function sweep() {
      if (used || scrollY > 10 || !settled()) return; if (stale) build();
      const t0 = performance.now(), T = 1250;
      ghost = (now) => { const t = Math.min(1, (now - t0) / T), e = t * t * (3 - 2 * t); move(cv.width * (-.04 + 1.08 * e), cv.height * (.5 + .27 * Math.sin(e * 7.2 - 1.5))); if (t === 1) { ghost = null; at = null; } };
      ghost(t0);
    };
  };
})();

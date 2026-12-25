/* Team page opening: a drift of blue pixels beside the title. Decoration only, nothing to edit.
   The canvas holds one dot per square and the browser enlarges it, so it costs almost nothing to draw. */
(function () {
  const G = window.GEND, { $ } = G, cv = $("#wall"); if (!cv) return;
  const head = cv.parentElement, c = cv.getContext("2d");
  const COLOURS = [[12, 55, 150], [20, 74, 176], [40, 98, 208], [63, 127, 230], [127, 176, 224], [195, 220, 242]];

  const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
  const noise = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
    return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
  };
  const clamp = (v) => Math.max(0, Math.min(1, v));
  let cols, rows, size, phone, free = [], heat = [], born = G.still ? 1 : 0;

  function build() {
    const W = head.clientWidth, H = head.offsetHeight, top = $(".head").offsetHeight + 8; phone = W < 861;
    size = Math.round(phone ? W / 13 : Math.max(30, W / 34)); cols = Math.ceil(W / size); rows = Math.floor((H - top) / size);
    cv.width = cols; cv.height = rows; cv.style.width = cols * size + "px"; cv.style.height = rows * size + "px";
    /* Squares never sit behind words or behind "Scroll down". */
    const from = cv.getBoundingClientRect(), pad = size * .6;
    const words = [$("h1", head), $(".lead", head), $("#cities")].map((el) => { const r = document.createRange(); r.selectNodeContents(el); const b = r.getBoundingClientRect(); return [b.left - from.left - pad, b.top - from.top - pad, b.right - from.left + pad, b.bottom - from.top + pad]; });
    if (!phone) words.push([cols * size - W / 2 - 120, rows * size - 70, cols * size - W / 2 + 120, rows * size]);
    free = Array.from({ length: cols * rows }, (_, n) => { const x = n % cols * size, y = Math.floor(n / cols) * size; return !words.some((b) => x < b[2] && x + size > b[0] && y < b[3] && y + size > b[1]); });
    heat = new Float32Array(cols * rows);
  }

  function draw(t) {
    const im = c.createImageData(cols, rows), d = im.data, gone = clamp(scrollY / head.offsetHeight);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const n = y * cols + x; if (!free[n]) continue;
      const u = (x + .5) / cols, v = (y + .5) / rows;
      /* Dense at the right edge, loose towards the words. On a phone it gathers under them instead. */
      const near = phone ? v * 1.6 + u * .35 - 1 - Math.max(0, v - .76) * 5.5 : u * 1.75 - .98 - Math.abs(v - .42) * .28;
      const cloud = noise(x * .21 + t * .05, y * .21 - t * .035), grit = hash(x + 3.1, y + 7.7);
      const s = near + (cloud - .5) * 1.25 + (grit - .5) * .5 - (1 - born) * 1.5 - gone * .9 + heat[n];
      if (s < .34) continue;
      const k = Math.min(5, Math.floor((s - .34) * 4.6 + hash(x * 1.7, y * 2.3) * 1.3)), o = n * 4, q = COLOURS[k];
      d[o] = q[0]; d[o + 1] = q[1]; d[o + 2] = q[2]; d[o + 3] = 255;
    }
    c.putImageData(im, 0, 0);
  }

  build(); draw(8);
  document.fonts.ready.then(() => { build(); draw(8); });
  let wait; addEventListener("resize", () => { clearTimeout(wait); wait = setTimeout(() => { build(); draw(8); }, 150); });
  if (G.still) return;

  /* Twelve steps a second: it should click over like pixels, not glide. */
  let seen = true, last = 0, start = 0, go = !window.GENDopen;
  if (window.GENDopen) window.GENDopen.then(() => { go = true; });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(head);
  (function step(now) {
    requestAnimationFrame(step);
    if (!go || !seen || document.hidden || !now || now - last < 82) return;
    last = now; start = start || now; born = 1 - Math.pow(1 - clamp((now - start) / 1700), 3);
    for (let n = 0; n < heat.length; n++) heat[n] = heat[n] < .03 ? 0 : heat[n] * .9;
    draw(8 + (now - start) / 1000);
  })();

  /* The cursor lights the squares it passes; they fade out behind it. */
  head.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / size, y = (e.clientY - b.top) / size;
    for (let j = Math.floor(y) - 2; j <= y + 2; j++) for (let i = Math.floor(x) - 2; i <= x + 2; i++) {
      if (i < 0 || j < 0 || i >= cols || j >= rows) continue;
      const far = Math.hypot(i + .5 - x, j + .5 - y); if (far < 2.3) heat[j * cols + i] = Math.max(heat[j * cols + i], 1.1 - far * .42);
    }
  }, { passive: true });
})();

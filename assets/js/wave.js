/* A quiet wave of light, used as decoration: <div class="wave" aria-hidden="true"></div>.
   Nothing to edit here, and no text belongs on it. It is drawn as thin upright strips of
   ready-made gradients, so it costs very little. */
(function () {
  const G = window.GEND, box = document.querySelector(".wave"); if (!box) return;
  const cv = document.createElement("canvas"), c = cv.getContext("2d"); box.append(cv);
  const clamp = (v) => Math.max(0, Math.min(1, v));
  let W, H, q, sheets;

  /* One sheet of light from top to bottom: a faint halo, a bright edge, strong blue, then gone. */
  function sheet(edge, body, halo, depth) {
    const s = document.createElement("canvas"); s.width = 1; s.height = Math.max(2, Math.round(halo + depth));
    const x = s.getContext("2d"), g = x.createLinearGradient(0, 0, 0, s.height), at = halo / (halo + depth);
    [[0, body, 0], [at * .7, body, .1], [at * .97, body, .45], [at, edge, 1], [at + (1 - at) * .1, body, .95], [at + (1 - at) * .42, "30 75 106", .85], [1, "19 33 46", 0]]
      .forEach(([p, colour, a]) => g.addColorStop(p, `rgb(${colour} / ${a})`));
    x.fillStyle = g; x.fillRect(0, 0, 1, s.height); return { s, halo };
  }
  function build() {
    W = box.clientWidth; H = box.clientHeight; q = Math.min(.6, 820 / W);
    cv.width = Math.round(W * q); cv.height = Math.round(H * q);
    const h = cv.height;
    sheets = [
      Object.assign(sheet("78 120 152", "53 95 127", h * .16, h * .5), { y: .24, a: .1, f: 4.6, v: .16, o: .6, k: 1.3 }),
      Object.assign(sheet("131 167 196", "79 121 153", h * .16, h * .52), { y: .34, a: .085, f: 5.4, v: -.2, o: 2.4, k: 1.7 }),
      Object.assign(sheet("198 211 227", "96 139 171", h * .16, h * .44), { y: .45, a: .07, f: 3.7, v: .24, o: 4.4, k: 2.2 })
    ];
  }
  function draw(t) {
    const top = box.getBoundingClientRect().top, k = G.still ? 1 : clamp((innerHeight - top) / (innerHeight * .55)), up = 1 - Math.pow(1 - k, 3);
    c.clearRect(0, 0, cv.width, cv.height); c.globalAlpha = up;
    sheets.forEach((s) => {
      for (let i = 0; i < cv.width; i++) {
        const x = i / cv.width, y = s.y + s.a * (.4 + .6 * up) * (Math.sin(x * s.f + s.o + t * s.v) + .35 * Math.sin(x * s.f * 2.1 - t * s.v * 1.4 + s.o * 2)) + (1 - up) * .12 * s.k;
        c.drawImage(s.s, i, y * cv.height - s.halo);
      }
    });
  }
  let seen = false, last = 0, ly = -1;
  build(); draw(8);
  new ResizeObserver(() => { if (box.clientWidth !== W || box.clientHeight !== H) { build(); draw(8); } }).observe(box);
  if (G.still) return;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { rootMargin: "80px" }).observe(box);
  (function step(now) {
    requestAnimationFrame(step); if (!seen || !now || document.hidden) return;
    const moved = scrollY !== ly; ly = scrollY; if (!moved && now - last < 32) return; /* at rest, half the frames are enough */
    last = now; draw(now / 1000);
  })();
})();

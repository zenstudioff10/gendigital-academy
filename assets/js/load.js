/* Loading screen. Shows whenever someone enters the site, on any page, and on a reload.
   Moving from page to page inside the site, and Back or Forward, never shows it.
   The word is the progress bar: it starts as large squares and sharpens from left to right
   as fonts, scripts and the first photos arrive. Then the screen breaks up into squares.
   A click or a key skips it. Reduced motion never sees it. The whole screen, with
   the way it breaks up at the end, is gone LIMIT seconds after it appears, ready or not. */
(function () {
  const WORD = "GENDIGITAL", SHORTEST = 1.7, LIMIT = 6, LEAVE = 1, born = performance.now();
  const how = (performance.getEntriesByType("navigation")[0] || {}).type;
  let inside = document.referrer.startsWith(location.origin + "/") && how !== "reload";
  try { inside = inside || (!!sessionStorage.getItem("gend-inside") && how !== "reload"); sessionStorage.removeItem("gend-inside"); } catch (e) {}
  if (inside || how === "back_forward" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const box = document.createElement("div"); box.className = "load"; box.setAttribute("aria-hidden", "true");
  box.innerHTML = "<canvas></canvas><p>0%</p>"; document.body.prepend(box);
  const cv = box.firstChild, label = box.lastChild, c = cv.getContext("2d");
  let open; window.GENDopen = new Promise((r) => { open = r; });
  ["wheel", "touchmove"].forEach((n) => box.addEventListener(n, (e) => { e.preventDefault(); e.stopPropagation(); }, { passive: false }));

  /* What we wait for. */
  let ready = 0, skip = false, font = false;
  const got = (n) => () => { ready += n; };
  const face = (f) => document.fonts.load(f, WORD).catch(() => {});
  face("700 90px Heading").then(() => { font = true; mips = null; ready += .15; });
  face("italic 400 90px Accent").then(got(.1)); face("400 16px Poppins").then(got(.05));
  document.addEventListener("DOMContentLoaded", () => {
    ready += .3; const im = [...document.querySelectorAll(".stat img")];
    if (!im.length) ready += .4;
    im.forEach((i) => i.decode().catch(() => {}).then(got(.4 / im.length)));
  });
  const leave = () => { skip = true; };
  box.addEventListener("pointerdown", leave); addEventListener("keydown", leave);

  const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
  const RAMP = [[17, 25, 33], [31, 80, 112], [108, 152, 184], [223, 232, 242]];
  const shade = (v) => { v = Math.max(0, Math.min(2.999, v * 3)); const i = v | 0, f = v - i; return `rgb(${RAMP[i].map((a, k) => Math.round(a + (RAMP[i + 1][k] - a) * f))})`; };
  const INK = ["#fff", "#fff", "#f5f8fa", "#dde4ee", "#bbcbde", "#91afca"];
  let W, H, D, C, nx, ny, mips, top, rows, far;

  function size() {
    D = Math.min(2, devicePixelRatio || 1); W = cv.width = Math.round(innerWidth * D); H = cv.height = Math.round(innerHeight * D);
    C = Math.max(32, Math.round(W / (innerWidth < 861 ? 20 : 44) / 32) * 32);
    far = Math.round(Math.log2((innerWidth < 861 ? 4 : 13) * D)); /* the coarsest size of the word */
    nx = Math.ceil(W / C); ny = Math.ceil(H / C); mips = null;
  }
  /* The word at six resolutions, each half as fine as the one before. */
  function draw() {
    const edge = Math.max(20, Math.min(72, innerWidth * .042)) * D, t = document.createElement("canvas"), x = t.getContext("2d");
    x.font = "700 100px Heading, sans-serif"; const fs = (W - edge * 2) / (x.measureText(WORD).width - 100 * .012 * WORD.length) * 100;
    rows = Math.ceil(fs * .8 / C) + 1; top = Math.max(0, Math.round((ny - rows) / 2)); t.width = nx * C; t.height = rows * C;
    x.font = `700 ${fs}px Heading, sans-serif`; x.fillStyle = "#fff"; let px = edge; const base = rows * C / 2 + fs * .36;
    for (const ch of WORD) { x.fillText(ch, px, base); px += x.measureText(ch).width - fs * .012; }
    mips = [t];
    for (let i = 1; i < 6; i++) { const p = mips[i - 1], m = document.createElement("canvas"), g = m.getContext("2d"); m.width = p.width / 2; m.height = p.height / 2; g.drawImage(p, 0, 0, m.width, m.height); mips.push(m); }
/* Solid squares only: each one is either on or off, never half see-through. */
    mips.forEach((m, i) => {
      const g = m.getContext("2d");
      if (i > 1) { const d = g.getImageData(0, 0, m.width, m.height), a = d.data; for (let k = 3; k < a.length; k += 4) a[k] = a[k] > 112 ? 255 : 0; g.putImageData(d, 0, 0); }
      g.globalCompositeOperation = "source-in"; g.fillStyle = INK[Math.round(i * 5 / far)] || INK[5]; g.fillRect(0, 0, m.width, m.height);
    });
  }

  let p = 0, last = 0, out = -1, told = false, over = false;
  const show = () => { if (!told) { told = true; open(); } };
  const done = () => { if (over) return; over = true; show(); box.remove(); removeEventListener("keydown", leave); removeEventListener("resize", size); };
  setTimeout(done, LIMIT * 1000 - (performance.now() - born));
  function frame(now) {
    if (over) return;
    const dt = last ? Math.min(.25, (now - last) / 1000) : 0; last = now;
    const left = LIMIT - LEAVE - (now - born) / 1000; /* real time left to fill the word, so a slow computer never waits longer */
    if (out < 0) {
      const hurry = left < 1, goal = skip || hurry ? 1 : Math.min(1, ready + .001);
      p = Math.min(goal, p + Math.max(dt / (skip ? .25 : SHORTEST), hurry ? (1 - p) * dt / Math.max(left, dt, .001) : 0)); if (left <= 0) p = 1; label.textContent = Math.round(p * 100) + "%";
      if (p >= 1) { out = 0; box.classList.add("out"); }
    } else out += dt;
    if (font && !mips) draw();
    c.clearRect(0, 0, W, H); c.imageSmoothingEnabled = false;
    const tick = now / 140 | 0;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const u = (i + .5) / nx, v = (j + .5) / ny, r = hash(i + 1, j + 7);
      /* leaving: squares go in a loose wave from the left, each one lighting up first */
      const go = out < 0 ? -1 : out - (u * .42 + Math.abs(v - .5) * .16 + r * .26);
      if (go > .1) continue;
      const rim = Math.max(0, Math.hypot((u - .22) * .95, (v - .5) * 1.2) - .5) * 1.9;
      c.fillStyle = go > 0 ? (r > .5 ? "#bbcbde" : "#6c97b7") : shade(rim * (.3 + .7 * p) + (hash(i * 9 + j, tick + (i * 7 + j) % 6) - .5) * .05);
      c.fillRect(i * C, j * C, C, C);
      if (mips && go <= 0 && j >= top && j < top + rows) {
        const lv = Math.max(0, Math.min(far, Math.floor(far + 1.4 - (p * 1.75 - u * .75) * (far + 1.4) + (r - .5) * .9))), z = C >> lv;
        c.drawImage(mips[lv], i * z, (j - top) * z, z, z, i * C, j * C, C, C);
      }
    }
    if (out > .2) show();
    if (out > .98) return done();
    requestAnimationFrame(frame);
  }
  size(); addEventListener("resize", size); requestAnimationFrame(frame);
})();

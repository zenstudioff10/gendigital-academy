/* Java as a field of light. Coastline points are [lon, lat]; the island is
   sampled into dots and drawn through a small perspective camera. */
(function () {
  const G = window.GEND;
  const java = [105.22,-6.78,105.37,-6.65,105.6,-6.5,105.82,-6.45,105.82,-6.2,105.9,-6,106,-5.89,106.1,-5.9,106.2,-6,106.35,-5.97,106.5,-6.03,106.7,-6.02,106.72,-6.1,106.85,-6.11,107,-6.07,107.02,-5.93,107.2,-5.96,107.4,-6.1,107.6,-6.2,107.85,-6.22,108,-6.28,108.2,-6.25,108.37,-6.3,108.52,-6.48,108.57,-6.72,108.7,-6.8,108.85,-6.83,109.1,-6.85,109.4,-6.85,109.7,-6.88,110,-6.9,110.2,-6.93,110.42,-6.95,110.6,-6.85,110.67,-6.57,110.75,-6.43,110.93,-6.4,111.05,-6.55,111.1,-6.68,111.35,-6.7,111.6,-6.65,111.9,-6.78,112.05,-6.89,112.4,-6.87,112.55,-6.88,112.65,-7.05,112.75,-7.2,112.85,-7.35,112.8,-7.55,113,-7.65,113.2,-7.73,113.5,-7.72,113.8,-7.7,114,-7.62,114.2,-7.75,114.45,-7.8,114.45,-8,114.38,-8.2,114.4,-8.45,114.55,-8.7,114.35,-8.75,114.2,-8.65,113.95,-8.6,113.7,-8.52,113.4,-8.37,113.2,-8.28,112.9,-8.38,112.6,-8.4,112.3,-8.32,111.9,-8.28,111.7,-8.35,111.4,-8.28,111.1,-8.23,110.8,-8.2,110.5,-8.1,110.3,-8.02,110,-7.88,109.7,-7.78,109.4,-7.72,109.1,-7.7,108.95,-7.73,108.8,-7.7,108.65,-7.75,108.5,-7.82,108.2,-7.8,107.9,-7.72,107.6,-7.52,107.3,-7.5,107,-7.45,106.7,-7.42,106.4,-7.38,106.38,-7.2,106.5,-7,106.3,-6.95,106,-6.85,105.8,-6.85,105.5,-6.85,105.3,-6.85];
  const madura = [112.7,-7.15,112.72,-6.95,112.9,-6.88,113.3,-6.88,113.7,-6.88,114,-6.9,114.1,-6.98,113.95,-7.1,113.7,-7.12,113.5,-7.22,113.2,-7.22,112.95,-7.18];
  const inside = (x, y, p) => {
    let c = false;
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2)
      if ((p[i + 1] > y) !== (p[j + 1] > y) && x < (p[j] - p[i]) * (y - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) c = !c;
    return c;
  };
  const wx = (lon) => lon - 109.9, wz = (lat) => (lat + 7.3) * 1.01;

  G.makeJava = function (cv) {
    const ctx = cv.getContext("2d"), stops = G.places.filter((p) => p.lon);
    const pts = [], step = innerWidth < 861 ? .062 : .05;
    for (let r = 0, la = -8.85; la < -5.8; la += step * .87, r++)
      for (let lo = 105.1 + (r & 1) * step / 2; lo < 114.7; lo += step)
        if (inside(lo, la, java) || inside(lo, la, madura)) pts.push(wx(lo), wz(la));
    const cam = { x: 0, z: -.1, d: 11, tilt: 1.02, sx: 0, glow: 0, active: -1, leg: 0 };
    let W, H, dpr;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; };
    const shade = ["#1c5487", "#2f7db9", "#5fa6da", "#a9cee9", "#ffffff"];

    function draw(t) {
      if (!W) size();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const phone = W < 861, f = phone ? W * 1.12 : W * .98;
      const cx = W * (.5 + cam.sx), cy = H * (phone ? .36 : .55), s = Math.sin(cam.tilt), c = Math.cos(cam.tilt);
      const pro = (x, z, h) => { const dx = x - cam.x, dz = z - cam.z, k = f / Math.max(.4, cam.d + dz * c - h * s); return [cx + dx * k, cy - (dz * s + h * c) * k, k]; };
      const near = stops[cam.active], nx = near ? wx(near.lon) : 0, nz = near ? wz(near.lat) : 0;
      const layers = [[], [], [], [], []];
      for (let i = 0; i < pts.length; i += 2) {
        const x = pts[i], z = pts[i + 1], p = pro(x, z, 0);
        if (p[0] < -9 || p[0] > W + 9 || p[1] < -9 || p[1] > H + 9) continue;
        let b = .2 + .2 * Math.sin(x * 1.5 + z * 2.2 - t * .8);
        if (near) { const d = Math.hypot(x - nx, z - nz); b += cam.glow * (1.15 * Math.exp(-d * d * 16) + .5 * Math.exp(-Math.pow((d - (t * .42 % 1.5)) * 8, 2)) * Math.exp(-d * 1.4)); }
        layers[Math.max(0, Math.min(4, b * 4 | 0))].push(p[0], p[1], Math.max(.8, p[2] * .0145));
      }
      layers.forEach((l, i) => {
        ctx.fillStyle = shade[i]; ctx.beginPath();
        for (let j = 0; j < l.length; j += 3) { ctx.moveTo(l[j] + l[j + 2], l[j + 1]); ctx.arc(l[j], l[j + 1], l[j + 2], 0, 6.283); }
        ctx.fill();
      });
      /* route */
      ctx.lineCap = "round"; ctx.lineWidth = 2.5; ctx.strokeStyle = "#dfe9f3";
      for (let i = 0; i < stops.length - 1; i++) {
        const k = Math.max(0, Math.min(1, cam.leg - i)); if (!k) continue;
        const a = stops[i], b = stops[i + 1], far = Math.hypot(a.lon - b.lon, a.lat - b.lat);
        ctx.beginPath();
        for (let j = 0; j <= 36 * k; j++) {
          const q = j / 36, p = pro(wx(a.lon) + (b.lon - a.lon) * q, wz(a.lat) + (wz(b.lat) - wz(a.lat)) * q, Math.sin(q * Math.PI) * (.12 + far * .16));
          j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
        }
        ctx.stroke();
      }
      /* beams of light standing on each city */
      stops.forEach((p, i) => {
        const on = i === cam.active ? cam.glow : 0, seen = cam.active < 0 ? .5 : Math.max(on, i <= cam.leg + .01 ? .32 : .12);
        const a = pro(wx(p.lon), wz(p.lat), 0), b = pro(wx(p.lon), wz(p.lat), .3 + on * .85), w = Math.max(2, a[2] * (.012 + on * .022));
        const g = ctx.createLinearGradient(0, a[1], 0, b[1]);
        g.addColorStop(0, `rgba(255,255,255,${seen})`); g.addColorStop(1, "rgba(120,180,226,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(a[0] - w, a[1]); ctx.lineTo(b[0] - w * 2.6, b[1]); ctx.lineTo(b[0] + w * 2.6, b[1]); ctx.lineTo(a[0] + w, a[1]); ctx.fill();
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(a[0], a[1], w * 1.5, w * 1.5 * s, 0, 0, 6.283); ctx.fill();
        if (i !== cam.active) {
          ctx.shadowColor = "#101922"; ctx.shadowBlur = 9; ctx.font = `600 ${phone ? 13 : 17}px Heading, sans-serif`; ctx.fillStyle = "#fff";
          const jog = p.name === "Yogyakarta" ? 26 : p.name === "Bandung" ? 24 : 0;
          ctx.textAlign = "center"; ctx.fillText(p.name, a[0], a[1] + 22 + w * 1.5 + (cam.active < 0 ? jog * .2 : 0)); ctx.shadowBlur = 0;
        }
      });
    }
    return { cam, draw, size, wx, wz, stops };
  };
})();

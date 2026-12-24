/* Live numbers. Reads the published Google Sheet set as "liveSheet" in content/site.js,
   checks it again every minute while the page is open, and updates every [data-live].
   Sheet columns: name, value. Names: learners, collaborations, locations.
   If the sheet cannot be read, the numbers written in site.js stay. */
(function () {
  const G = window.GEND, { $$ } = G, url = G.site.liveSheet, digits = (s) => +String(s).replace(/\D/g, "");
  if (!url) return;
  const put = (key, shown) => {
    const from = digits(G.now[key]), to = digits(shown), tail = shown.replace(/[\d,.\s]/g, "");
    G.now[key] = shown;
    $$(`[data-live="${key}"]`).forEach((el) => {
      if (el.dataset.busy) return; /* a scroll scene is counting it and reads G.now itself */
      if (G.still || !window.gsap || from === to) { el.textContent = shown; return; }
      const o = { v: from };
      gsap.to(o, { v: to, duration: 1.4, ease: "expo.out", overwrite: true, onUpdate: () => el.textContent = Math.round(o.v).toLocaleString("en") + tail });
    });
  };
  const read = async () => {
    if (document.hidden) return;
    try {
      const r = await fetch(url + (url.includes("?") ? "&" : "?") + "t=" + Math.floor(Date.now() / 60000), { credentials: "omit", referrerPolicy: "no-referrer" });
      const csv = await r.text(); if (!r.ok || /^\s*</.test(csv)) throw new Error("the link did not return a CSV");
      let ok = false;
      csv.split(/\r?\n/).forEach((line) => {
        const m = line.match(/^"?([a-z]+)"?\s*,\s*"?([\d.,\s]*\d)\s*(\+?)"?/i), key = m && m[1].toLowerCase();
        if (!m || !G.now[key] || !digits(m[2])) return;
        ok = true; const shown = digits(m[2]).toLocaleString("en") + m[3];
        if (shown !== G.now[key]) put(key, shown);
      });
      if (ok) $$("[data-live-on]").forEach((el) => { el.hidden = false; });
    } catch (e) { console.info("Live numbers not loaded, built-in numbers stay: " + e.message); }
  };
  read(); setInterval(read, 60000); document.addEventListener("visibilitychange", read);
})();

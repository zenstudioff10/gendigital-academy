/* Fills the homepage from the content files. No animation in here. */
(function () {
  const G = window.GEND, { $, esc, facts } = G;
  $("#stats").setAttribute("aria-label", "Our reach");
  $("#stats").innerHTML = G.site.stats.map((s) =>
    `<div class="slot"><div class="stat"><div class="stat-paper"></div><div class="stat-front"><div class="duo${s.blue ? " done" : ""}"><img src="${s.img}" alt="${esc(s.alt)}"></div>
     <b class="fade" data-live="${s.key}">${G.now[s.key]}</b><span class="fade">${esc(s.label)}</span><div class="bar"><i></i></div></div></div></div>`).join("")
    + `<p class="live" data-live-on hidden>Live numbers</p>`;

  $("#bangs").innerHTML = G.site.bangs.map((b) =>
    `<article class="bang"><figure class="duo${b.blue ? " done" : ""}"><span class="crop"${b.zoom ? ` style="scale:${b.zoom}"` : ""}><img src="${b.img}" alt="${esc(b.alt)}"${b.focus ? ` style="object-position:${b.focus}"` : ""}></span></figure>
     <div class="bang-text"><h2><b>${esc(b.big)}</b> <span>${esc(b.line)}</span></h2><p>${esc(b.text)}</p><a class="button glass" href="project.html?id=${b.project}">${esc(b.link)}</a></div></article>`).join("")
    + `<div class="bang-bars" aria-hidden="true">${G.site.bangs.map(() => "<i><u></u></i>").join("")}</div><div class="bang-beam" aria-hidden="true"></div>`;

  $("#road").innerHTML = `<li class="road-beam" aria-hidden="true"><i></i></li>` + G.timeline.map((t) =>
    `<li class="stop"><strong>${esc(t.year)}</strong><div><h3>${esc(t.big)}</h3><p>${esc(t.text)}</p></div></li>`).join("");

  $("#press").innerHTML = G.press.map((p) =>
    `<a class="bubble" href="${p.url}" target="_blank" rel="noopener"><strong>${esc(p.outlet)}</strong><span>${esc(p.text)}</span><small>${esc(p.date)}</small></a>`).join("");

  $("#results").innerHTML = G.results.map((r, i) =>
    `<a class="step" style="--i:${i}" href="project.html?id=${r.project}"><b class="tone">${esc(r.number)}</b><div><h3>${esc(r.partner)}</h3><p>${esc(r.text)}</p></div></a>`).join("");
  $("#logos").innerHTML = G.logos.map((l) => `<li${l.fill ? ` class="fill"` : ""}><img src="assets/img/partners/${l.img}" alt="${esc(l.name)}" loading="lazy"></li>`).join("");
  $("#names").innerHTML = G.partnerNames.map((n) => `<li class="glass">${esc(n)}</li>`).join("");

  $("#places").innerHTML = G.places.map((p) =>
    `<article class="place glass">${p.img ? `<img src="${p.img}" alt="${esc(p.alt)}" loading="lazy">` : ""}<h3>${esc(p.name)}</h3><p class="quiet">${esc(p.date)}</p><p>${esc(p.text)}</p>${facts(p.facts)}</article>`).join("");
  $("#map-dots").innerHTML = G.places.map((p, i) => `<button type="button" data-stop="${i}">${esc(p.tab || p.name)}</button>`).join("");

  /* Coming up: only events that have not passed yet, soonest first. */
  const today = new Date(), day = (d) => { const [y, m, n] = d.split("-").map(Number); return new Date(y, m - 1, n); };
  today.setHours(0, 0, 0, 0);
  const soon = (G.next || []).filter((e) => day(e.date) >= today).sort((a, b) => day(a.date) - day(b.date));
  $("#next").hidden = !soon.length;
  if (soon.length) $("#next").innerHTML = `<h2>Coming <em>up</em></h2>` + soon.map((e) =>
    `<${e.url ? `a href="${esc(e.url)}" target="_blank" rel="noopener"` : "div"} class="next-row"><time datetime="${e.date}"><b>${day(e.date).getDate()}</b> ${day(e.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</time><div><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div><span>${esc(e.place)}</span></${e.url ? "a" : "div"}>`).join("");

  $("#topics").innerHTML = G.topics.map((t) =>
    `<article class="topic"><div class="vinyl"><img src="${t.img}" alt="" loading="lazy"></div><div class="topic-text"><h3>${esc(t.title)}</h3><p class="lead">${esc(t.text)}</p><small>${esc(t.seen)}</small></div></article>`).join("");

  const list = G.work.filter((w) => w.featured);
  $("#rows").innerHTML = list.map((w, i) =>
    `<a class="rise" href="project.html?id=${w.id}" data-peek="${i}"><img src="assets/img/work/${w.img}" alt="" loading="lazy"><strong>${esc(w.title)}</strong><span>${esc(w.short)}</span><time>${w.year}</time></a>`).join("");
  const peek = document.createElement("div");
  peek.className = "peek"; peek.setAttribute("aria-hidden", "true");
  peek.innerHTML = list.map((w) => `<img src="assets/img/work/${w.img}" alt="" loading="lazy">`).join("");
  document.body.append(peek);

  /* A room full of people, seen from the back row. */
  const cv = $(".crowd");
  const crowd = () => {
    const d = Math.min(devicePixelRatio, 1.5), W = cv.clientWidth, H = cv.clientHeight, c = cv.getContext("2d");
    cv.width = W * d; cv.height = H * d; c.scale(d, d);
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    [[.42, "#1f659f", 5, 36], [.6, "#123c68", 3, 54], [.84, "#060a14", 2, 92]].forEach(([base, col, blur, r]) => {
      r *= Math.min(1, .6 + W / 3600); c.filter = `blur(${blur}px)`; c.fillStyle = col;
      for (let x = -r * rnd(); x < W + r * 2; x += r * (1.75 + rnd() * .75)) {
        const q = r * (.86 + rnd() * .24), y = H * base + rnd() * r * .7, lean = (rnd() - .5) * r * .35;
        c.beginPath(); c.ellipse(x + lean, y - q * .22, q * .58, q * .74, 0, 0, 6.29); c.fill();
        if (rnd() > .5) { c.beginPath(); c.ellipse(x + lean, y - q * .12, q * .68, q * .8, 0, 0, 6.29); c.fill(); }
        c.beginPath(); c.moveTo(x - q * 1.3, H + 9); c.bezierCurveTo(x - q * 1.35, y + q * .7, x - q * .85, y + q * .5, x - q * .34, y + q * .3);
        c.lineTo(x + q * .34, y + q * .3); c.bezierCurveTo(x + q * .85, y + q * .5, x + q * 1.35, y + q * .7, x + q * 1.3, H + 9); c.fill();
      }
    });
  };
  crowd(); let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(crowd, 200); });
})();

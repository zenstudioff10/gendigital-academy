/* Fills the homepage from the content files. No animation in here. */
(function () {
  const G = window.GEND, { $, esc, facts } = G;
  $("#stats").setAttribute("aria-label", "Our reach");
  $("#stats").innerHTML = G.site.stats.map((s) =>
    `<div class="slot"><div class="stat"><div class="stat-paper"></div><div class="stat-front"><div class="photo"><img src="${s.img}" alt="${esc(s.alt)}"${s.focus ? ` style="object-position:${s.focus}"` : ""}></div>
     <b class="fade" data-live="${s.key}">${G.now[s.key]}</b><span class="fade">${esc(s.label)}</span><div class="bar"><i></i></div></div></div></div>`).join("")
    + `<p class="live" data-live-on hidden>Live numbers</p>`;

  $("#bangs").innerHTML = G.site.bangs.map((b) =>
    `<article class="bang"><figure class="photo"><span class="crop"${b.zoom ? ` style="scale:${b.zoom}"` : ""}><img src="${b.img}" alt="${esc(b.alt)}"${b.focus ? ` style="object-position:${b.focus}"` : ""}></span></figure>
     <div class="bang-text"><h2><b>${esc(b.big)}</b> <span>${esc(b.line)}</span></h2><p>${esc(b.text)}</p><a class="button soft" href="project.html?id=${b.project}">${esc(b.link)}</a></div></article>`).join("")
    + `<div class="bang-bars" aria-hidden="true">${G.site.bangs.map(() => "<i><u></u></i>").join("")}</div>`;

  $("#press").innerHTML = G.press.map((p) =>
    `<a class="quote" href="${p.url}" target="_blank" rel="noopener"><strong>${esc(p.outlet)}</strong><span>${esc(p.text)}</span><small>${esc(p.date)}</small></a>`).join("");

  const logo = (name, img) => `<img src="assets/img/partners/${img}" alt="${esc(name)}" loading="lazy">`;
  $("#majors").innerHTML = G.majors.map((m) =>
    `<li class="rise"><a href="project.html?id=${m.project}"><span class="major-logos">${m.logos.map(([n, img]) => img ? logo(n, img) : `<b>${esc(n)}</b>`).join("")}</span><p>${esc(m.text)}</p><span class="textlink">View project</span></a></li>`).join("");
  $("#logos").innerHTML = G.logos.map((l) => `<li>${logo(l.name, l.img)}</li>`).join("");

  $("#places").innerHTML = G.places.map((p) =>
    `<article class="place">${p.img ? `<img src="${p.img}" alt="${esc(p.alt)}" loading="lazy">` : ""}<h3>${esc(p.name)}</h3><p class="quiet">${esc(p.date)}</p><p>${esc(p.text)}</p>${facts(p.facts)}${p.link ? `<p><a class="button" href="${p.link[1]}">${esc(p.link[0])}</a></p>` : ""}</article>`).join("");
  $("#map-dots").innerHTML = G.places.map((p, i) => `<button type="button" data-stop="${i}">${esc(p.tab || p.name)}</button>`).join("");

  /* Coming up: only events that have not passed yet, soonest first. */
  const today = new Date(), day = (d) => { const [y, m, n] = d.split("-").map(Number); return new Date(y, m - 1, n); };
  today.setHours(0, 0, 0, 0);
  const soon = (G.next || []).filter((e) => day(e.date) >= today).sort((a, b) => day(a.date) - day(b.date));
  $("#next").hidden = !soon.length;
  if (soon.length) $("#next").innerHTML = `<h2>Coming <em>up</em></h2>` + soon.map((e) =>
    `<${e.url ? `a href="${esc(e.url)}" target="_blank" rel="noopener"` : "div"} class="next-row"><time datetime="${e.date}"><b>${day(e.date).getDate()}</b> ${day(e.date).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</time><div><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div><span>${esc(e.place)}</span></${e.url ? "a" : "div"}>`).join("");
})();

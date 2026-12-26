/* Fills the inner pages from the content files. Each block runs only on its own page. */
(function () {
  const G = window.GEND, { $, $$, esc, facts } = G;
  const on = (s, f) => { const el = $(s); if (el) f(el); };
  const count = (n) => /^[\d,]+\+?$/.test(n) ? +n.replace(/\D/g, "") : 0;
  const photo = (w) => {
    const top = w.facts.find(([n, l]) => count(n) && l); /* the result, printed on the photo */
    if (w.img) return `<figure><img src="assets/img/work/${w.img}" alt="${esc(w.alt)}" loading="lazy">${top ? `<figcaption><b>${esc(top[0])}</b> ${esc(top[1])}</figcaption>` : ""}</figure>`;
    const [n, l] = w.facts[0] || [w.year, ""]; /* no photo: the number is the picture */
    return `<div class="no-photo" aria-hidden="true"><b class="tone" style="--n:${String(n).length}">${esc(n)}</b><span>${esc(l)}</span></div>`;
  };
  const row = (w) => `<a class="rise" href="project.html?id=${w.id}"><strong>${esc(w.title)}</strong><span>${esc(w.short)}</span><time>${w.year}</time></a>`;
  const card = (w, i) => `<a class="card rise" style="--i:${i % 3}" href="project.html?id=${w.id}">${photo(w)}<h3>${esc(w.title)}</h3><p>${esc(w.short)}</p><p class="quiet">${esc(w.partner)}, ${w.year}</p></a>`;

  /* ---- Work ---- */
  on("#cards", (box) => {
    const bar = $("#filters"), types = Object.entries(G.workTypes);
    bar.innerHTML = [["all", "Everything"], ...types].map(([k, l]) => `<button type="button" data-type="${k}">${esc(l)} <small>${G.work.filter((w) => k === "all" || w.type === k).length}</small></button>`).join("");
    const show = (type) => {
      if (!G.workTypes[type]) type = "all";
      const list = G.work.filter((w) => type === "all" || w.type === type);
      const group = ([k, label]) => {
        const own = list.filter((w) => w.type === k); if (!own.length) return "";
        const cards = own.filter((w) => w.img || k !== "outreach"), rows = own.filter((w) => !cards.includes(w));
        const words = label.split(" "), last = words.pop();
        return `<div class="group"><h2>${esc(words.join(" "))} <em>${esc(last)}</em></h2><div class="cards">${cards.map(card).join("")}</div>${rows.length ? `<div class="rows">${rows.map(row).join("")}</div>` : ""}</div>`;
      };
      $$("button", bar).forEach((b) => b.setAttribute("aria-pressed", b.dataset.type === type));
      box.innerHTML = types.map(group).join("");
      $("#count").textContent = `${list.length} projects`;
      if (G.watch) G.watch();
    };
    bar.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; history.replaceState(null, "", b.dataset.type === "all" ? location.pathname : "#" + b.dataset.type); show(b.dataset.type);
      /* The row of filters stays in view on a phone, so bring the start of the new list back under it. */
      const top = box.getBoundingClientRect().top; if (top < 0) scrollBy({ top: top - 150, behavior: "instant" }); };
    show(location.hash.slice(1));
  });

  /* ---- One project ---- */
  on("#project-head", (head) => {
    const id = new URLSearchParams(location.search).get("id"), at = G.work.findIndex((w) => w.id === id), w = G.work[at], body = $("#project-body");
    if (!w) { head.innerHTML = `<h1>Not <em>found</em></h1><p class="lead">That project is not on the list any more.</p>`; body.innerHTML = `<a class="button" href="work.html">All projects</a>`; return; }
    document.title = `${w.title} | GenDigital Academy`;
    $('meta[name="description"]').content = w.short;
    head.innerHTML = `<h1 style="font-size:clamp(2.7rem,7.6vw,8.4rem)">${esc(w.title)}</h1><p class="lead">With ${esc(w.partner)}, ${w.year}</p>`;
    const next = G.work[(at + 1) % G.work.length];
    body.innerHTML = `${w.img ? `<figure class="cover"><img src="assets/img/work/${w.img}" alt="${esc(w.alt)}"></figure>` : ""}
      <div class="article"><div class="article-body">${w.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      <aside>${facts(w.facts)}${w.links.map(([l, u]) => `<p><a class="textlink" href="${u}" target="_blank" rel="noopener">${esc(l)}</a></p>`).join("")}<p style="margin-top:2rem"><a class="button" href="contact.html?like=${w.id}#form">Plan something similar</a></p></aside></div>
      <div class="actions" style="margin-top:4rem"><a class="button soft" href="project.html?id=${next.id}">Next: ${esc(next.title)}</a><a class="button soft" href="work.html">All projects</a></div>`;
  });

  /* ---- What We Teach ---- */
  on("#videos", (box) => {
    $("#topics").innerHTML = G.topics.map((t) => `<article class="topic" id="${esc(t.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}"><div class="vinyl"><img src="${t.img}" alt="" loading="lazy"></div><div class="topic-text"><h2>${esc(t.title)}</h2><p class="lead">${esc(t.text)}</p><small>${esc(t.seen)}</small></div></article>`).join("");
    /* One row at a time: a button per video set, then the articles. */
    const bar = $("#sets"), sets = G.videoSets.map((v) => v.title).concat("Articles");
    const show = (i) => {
      $$("button", bar).forEach((b, k) => b.setAttribute("aria-pressed", k === i));
      box.innerHTML = G.videoSets[i]
        ? `<div class="video-row">${G.videoSets[i].videos.map((v) => `<a class="video" data-id="${v.id}" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" width="320" height="180" alt=""><span>${esc(v.title)}</span></a>`).join("")}</div>`
        : `<div class="rows" style="margin-top:0">${G.articles.map((a) => `<a style="grid-template-columns:1fr auto" href="${a.url}" target="_blank" rel="noopener"><strong>${esc(a.title)}</strong><span>${esc(a.date)}</span></a>`).join("")}</div>`;
    };
    bar.innerHTML = sets.map((t) => `<button type="button">${esc(t)}</button>`).join("");
    $$("button", bar).forEach((b, i) => b.onclick = () => show(i)); show(0);
    const box2 = $("#player");
    box.onclick = (e) => {
      const a = e.target.closest(".video");
      if (!a || e.metaKey || e.ctrlKey || !location.protocol.startsWith("http")) return; /* opened as a file: go to YouTube */
      e.preventDefault();
      box2.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.id}?autoplay=1" title="${esc(a.textContent)}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><button type="button">Close</button>`;
      $("button", box2).onclick = () => box2.close();
      box2.showModal();
    };
    box2.addEventListener("close", () => box2.innerHTML = "");
    box2.addEventListener("click", (e) => { if (e.target === box2) box2.close(); });
  });

  /* ---- Impact ---- */
  on("#road", (list) => {
    $("#recent").innerHTML = G.recent.map((r) =>
      `<li class="rise${r.img ? "" : " bare"}"><a href="project.html?id=${r.project}">${r.img ? `<figure><img src="${r.img}" alt="${esc(r.alt)}" loading="lazy"${r.focus ? ` style="object-position:${r.focus}"` : ""}></figure>` : ""}<b>${esc(r.big)}</b><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p><p class="when">${esc(r.when)}</p></a></li>`).join("");
    list.innerHTML = `<li class="road-beam" aria-hidden="true"><i></i></li>` + G.timeline.map((t) =>
      `<li class="stop"><strong>${esc(t.year)}</strong><div><h3>${esc(t.big)}</h3><p>${esc(t.text)}</p></div></li>`).join("");
    const y = G.year, most = Math.max(...y.cities.map((c) => c[1])), more = (city) => G.chapters.find((c) => c.city === city) || {};
    $("#year").innerHTML = `<div class="year-total"><b class="fade">${y.total.toLocaleString("en")}</b><p>people taught in <strong>${y.sessions} sessions</strong> during ${esc(y.title)}</p></div>
      <ul class="shares">${y.cities.map(([city, n]) => { const c = more(city); return `<li class="share"><h3>${esc(city)}</h3><b>${n.toLocaleString("en")}</b><div style="--w:${(n / most * 100).toFixed(1)}%"><i></i></div><p>${esc(c.text)}${c.url ? ` <a class="textlink" href="${c.url}" target="_blank" rel="noopener">Instagram</a>` : ""}</p></li>`; }).join("")}</ul>`;
    $("#solutions").innerHTML = G.studentProjects.map((t) => `<li class="rise">${esc(t)}</li>`).join("");
  });

  /* ---- Team: city by city, leaders first, then every division ---- */
  on("#founder", (box) => {
    const T = G.team, f = T.founder;
    const face = (p) => `<img src="assets/img/team/${p.img}" alt="${esc(p.name)}" loading="lazy" width="560" height="700"${p.focus ? ` style="object-position:${p.focus};transform-origin:${p.focus};scale:${p.zoom || 1}"` : ""}>`;
    const person = (p, i) => `<li class="person rise" style="--i:${i % 6}"><figure>${face(p)}</figure><h4>${esc(p.name)}</h4><p>${esc(p.role)}</p></li>`;
    /* People with a photo get a portrait. People without one are listed by name, with no empty frame. */
    const group = (people, cls) => {
      const all = people.map((p) => typeof p === "string" ? { name: p } : p), seen = all.filter((p) => p.img), rest = all.filter((p) => !p.img);
      /* The number of columns that leaves the last row fullest. */
      const cols = [8, 7, 6, 5].map((c) => [((c - seen.length % c) % c) * 2 - c, c]).sort((a, b) => a[0] - b[0])[0][1];
      return (seen.length ? `<ul class="people ${cls}" style="--cols:${cols};--lead:${seen.length === 5 ? 5 : 4}">${seen.map(person).join("")}</ul>` : "") + (rest.length ? `<ul class="names-only ${cls}">${rest.map((p) => `<li>${esc(p.name || "Name to be added")}${p.role ? `<span>${esc(p.role)}</span>` : ""}</li>`).join("")}</ul>` : "");
    };
    box.innerHTML = `<figure>${face(f)}</figure><div><blockquote>“Let's build a future where equal access to technology is a reality for all of us, together!”</blockquote><p><strong>${esc(f.name)}</strong>, ${esc(f.role)}</p><p>${f.links.map(([l, u]) => `<a class="textlink" href="${u}" target="_blank" rel="noopener">${esc(l)}</a>`).join(" &nbsp; ")}</p></div>`;
    let city = ""; const own = {};
    T.divisions.forEach((d) => { city = d.city || city; (own[city] = own[city] || []).push(d); });
    $("#cities").innerHTML = T.chapters.map((c) => `<a href="#${esc(c.city.toLowerCase())}">${esc(c.city)}</a>`).join("");
    $("#team").innerHTML = T.chapters.map((c) => `<div class="city" id="${esc(c.city.toLowerCase())}"><div class="people-head"><h2>${esc(c.city)}</h2>${c.instagram ? `<a class="textlink" href="${c.instagram}" target="_blank" rel="noopener">${esc(c.city)} on Instagram</a>` : ""}</div>${c.note ? `<p class="people-note">${esc(c.note)}</p>` : ""}${group(c.people, "lead-row")}
      ${(own[c.city] || []).map((d) => `<div class="division"><h3>${esc(d.name)}</h3>${group(d.people, "small")}</div>`).join("")}</div>`).join("");
  });

  /* ---- Media kit. #deck shows the official PDF page by page, #brand has the logos and colours. ---- */
  on("#deck", (box) => {
    const s = G.site, k = s.kit, last = k.pages.length - 1, file = (i, small) => `assets/img/kit/${String(i + 1).padStart(2, "0")}${small ? "-s" : ""}.webp`;
    $("#kit-file").href = k.file; $("#kit-details").textContent = k.details;
    box.innerHTML = `<h2>Read it <em>here</em></h2>
      <div class="deck"><ol class="deck-strip" tabindex="0" aria-label="Pages of the media kit">${k.pages.map(([t, alt, links = []], i) => `<li><a href="${file(i)}" target="_blank" rel="noopener" aria-label="${esc(t)}, open page ${i + 1} full size"><img src="${file(i, true)}" srcset="${file(i, true)} 1100w, ${file(i)} 2400w" sizes="(max-width: 860px) 92vw, 80vw" width="2400" height="1350" alt="${esc(alt)}"${i ? ' loading="lazy"' : ""}></a>${links.map(([, url, [x, y, w, h]]) => `<a class="deck-link" href="${esc(url)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></a>`).join("")}</li>`).join("")}</ol>
      <div class="deck-bar"><div><p role="status"><b>1</b> of ${last + 1}<span></span></p><p class="deck-more"></p></div><div class="deck-steps"><button class="button soft" type="button" data-step="-1">Previous</button><button class="button" type="button" data-step="1">Next</button></div></div></div>
      <ol class="deck-list">${k.pages.map(([t], i) => `<li><button type="button" data-page="${i}">${esc(t)}</button></li>`).join("")}</ol>`;
    const strip = $(".deck-strip", box), slides = [...strip.children], list = $$("[data-page]", box), steps = $$("[data-step]", box); let now = -1;
    const show = (i) => { if (i === now) return; now = i; $(".deck-bar b", box).textContent = i + 1; $(".deck-bar span", box).textContent = k.pages[i][0];
      $(".deck-more", box).innerHTML = (k.pages[i][2] || []).map(([t, url]) => `<a class="textlink" href="${esc(url)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("");
      list.forEach((b, n) => n === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")); steps[0].disabled = !i; steps[1].disabled = i === last;
      const next = $$("img", strip)[i + 1]; if (next) next.loading = "eager"; };
    /* Measured, not calculated from a rounded width: that drifts and shows a sliver of the next page. */
    const left = (i) => slides[i].getBoundingClientRect().left - slides[0].getBoundingClientRect().left;
    const go = (i, far) => strip.scrollTo({ left: left(Math.max(0, Math.min(last, i))), behavior: G.still || far ? "auto" : "smooth" });
    strip.addEventListener("scroll", () => show(Math.round(strip.scrollLeft / left(1))), { passive: true });
    strip.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(now + d); } };
    steps.forEach((b) => b.onclick = () => go(now + +b.dataset.step));
    list.forEach((b, i) => b.onclick = () => { go(i, Math.abs(i - now) > 1); if (strip.getBoundingClientRect().top < 0) strip.scrollIntoView({ block: "center" }); });
    /* Keep the same page in view when the window changes size. */
    let w = strip.clientWidth; new ResizeObserver(() => { if (strip.clientWidth !== w) { w = strip.clientWidth; strip.scrollTo({ left: left(now), behavior: "auto" }); } }).observe(strip);
    show(0);
    $("#brand").innerHTML = `<div class="logos-pair">
        <div class="on-dark"><img src="assets/img/gendigital-logo-white.png" width="460" height="176" alt="GenDigital Academy logo in white"><a class="textlink" href="assets/img/gendigital-logo-white.png" download>White logo, PNG</a></div>
        <div class="on-light"><img src="assets/img/gendigital-logo-dark.png" width="460" height="176" alt="GenDigital Academy logo in black"><a class="textlink" href="assets/img/gendigital-logo-dark.png" download>Black logo, PNG</a></div>
      </div>
      <ul class="colours" id="colours">${s.colours.map(([n, c]) => `<li><button type="button" data-hex="${c}" style="--c:${c}"${parseInt(c.slice(1, 3), 16) > 100 ? ' class="bright"' : ""}><span>${esc(n)}</span><b>${c}</b></button></li>`).join("")}</ul>
      <p class="status" role="status" id="kit-say"></p>`;
    const copy = async (b, text, el, back) => { let ok = true; try { await navigator.clipboard.writeText(text); } catch { ok = false; } el.textContent = ok ? "Copied" : "Copy did not work"; $("#kit-say").textContent = ok ? `Copied ${back}` : ""; setTimeout(() => el.textContent = back, 1600); };
    $$("[data-hex]").forEach((b) => b.onclick = () => copy(b, b.dataset.hex, $("b", b), b.dataset.hex));
  });

  /* ---- Contact ---- */
  on("#form", (form) => {
    const s = G.site, say = $(".status", form);
    $("#choices").innerHTML = [...s.ways, { key: "press", title: "Press" }, { key: "other", title: "Something else" }].map((w, i) => `<label><input type="radio" name="subject" value="${esc(w.title)}" data-key="${w.key}"${i ? "" : " checked"}><span>${esc(w.title)}</span></label>`).join("");
    /* Links elsewhere on the site can open the form on the right subject. */
    const ask = new URLSearchParams(location.search), pick = (k) => { const o = $(`input[data-key="${k}"]`, form); if (o) o.checked = true; };
    if (ask.has("about")) pick(ask.get("about"));
    /* Same page: picking a way fills in the first question and goes down to the form. */
    $("#ways").addEventListener("click", (e) => {
      const a = e.target.closest("a"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); pick(new URL(a.href).searchParams.get("about")); brief();
      G.lenis ? G.lenis.scrollTo(form, { offset: -110 }) : form.scrollIntoView({ behavior: G.still ? "auto" : "smooth" });
      $("input:checked", form).focus({ preventScroll: true });
    });
    $("#results").innerHTML = G.results.map((r) =>
      `<li class="rise"><h3>${esc(r.partner)}</h3><b>${esc(r.number)}</b><p>${esc(r.text)}</p><a class="textlink" href="project.html?id=${r.project}" aria-label="View project: ${esc(r.partner)}">View project</a></li>`).join("");
    const seen = ask.has("like") && G.work && G.work.find((w) => w.id === ask.get("like"));
    if (seen) { pick("teach"); form.message.value = `We read about "${seen.title}" with ${seen.partner} and would like to plan something similar.\n\n`; }

    /* The brief: a file that fills up as the form does. */
    const need = ["first", "last", "email", "organisation", "message"], paper = $("#brief");
    const lines = () => { const d = Object.fromEntries(new FormData(form)); return { d, text: `Subject: ${d.subject}\nFrom: ${[d.first, d.last].filter(Boolean).join(" ")}${d.organisation ? `, ${d.organisation}` : ""}\nEmail: ${d.email}\n\n${d.message}` }; };
    function brief() {
      const { d } = lines(), done = need.filter((k) => k === "email" ? form.email.value && form.email.validity.valid : d[k].trim()).length, pc = Math.round(done / need.length * 100);
      $("h3", paper).textContent = `${d.organisation.trim() || "Partnership"} brief.txt`;
      $("[data-about]", paper).textContent = d.subject; $("[data-pc]", paper).textContent = pc + "%";
      $("[data-say]", paper).textContent = pc === 100 ? "Ready to send" : `${done} of ${need.length} parts filled in`;
      paper.style.setProperty("--done", pc / 100);
    }
    form.addEventListener("input", brief); brief();
    $("[data-copy]", form).onclick = async (e) => {
      const b = e.currentTarget; try { await navigator.clipboard.writeText(lines().text); b.textContent = "Copied"; } catch { b.textContent = "Copy did not work"; }
      setTimeout(() => b.textContent = "Copy as text", 1800);
    };
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { say.textContent = "Please fill in your name, a valid email and a message."; form.reportValidity(); return; }
      const d = Object.fromEntries(new FormData(form));
      if (!s.formEndpoint) {
        const text = `${d.message}\n\n${d.first} ${d.last}${d.organisation ? "\n" + d.organisation : ""}\n${d.email}`;
        location.href = `mailto:${s.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(text)}`;
        say.textContent = `Your email app should now be open with the message ready to send. If not, use "Copy as text" and send it to ${s.email}.`;
        return;
      }
      const b = $("button", form); b.disabled = true; say.textContent = "Sending…";
      try {
        const r = await fetch(s.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
        if (!r.ok) throw 0;
        form.reset(); say.textContent = "Thank you. Your message has been sent.";
      } catch { say.textContent = `That did not go through. Your message is still here, or write to ${s.email}.`; }
      b.disabled = false;
    };
    const pics = s.contactPhotos, stack = $("#stack"); let top = 0;
    stack.innerHTML = pics.map((p) => `<img src="${p.img}" alt="${esc(p.alt)}">`).join("");
    const lay = () => $$("img", stack).forEach((im, i) => { const d = (i - top + pics.length) % pics.length; im.style.zIndex = pics.length - d; im.style.opacity = d > 2 ? 0 : 1; im.style.transform = `translate(${d * 3.5}%, ${d * -3}%) rotate(${d * 3.4 - 1.5}deg) scale(${1 - d * .05})`; im.toggleAttribute("aria-hidden", d > 0); });
    lay();
    $$("[data-turn]").forEach((b) => b.onclick = () => { top = (top + +b.dataset.turn + pics.length) % pics.length; lay(); });
  });
})();

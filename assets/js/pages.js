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
    bar.innerHTML = [["all", "Everything"], ...types].map(([k, l]) => `<button type="button" class="glass" data-type="${k}">${esc(l)} <small>${G.work.filter((w) => k === "all" || w.type === k).length}</small></button>`).join("");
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
    bar.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; history.replaceState(null, "", b.dataset.type === "all" ? location.pathname : "#" + b.dataset.type); show(b.dataset.type); };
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
      <aside>${facts(w.facts)}${w.links.map(([l, u]) => `<p><a class="textlink" href="${u}" target="_blank" rel="noopener">${esc(l)}</a></p>`).join("")}<p style="margin-top:2rem"><a class="button" href="contact.html?project=${w.id}#form">Plan something similar</a></p></aside></div>
      <div class="actions" style="margin-top:4rem"><a class="button glass" href="project.html?id=${next.id}">Next: ${esc(next.title)}</a><a class="button glass" href="work.html">All projects</a></div>`;
  });

  /* ---- What We Teach ---- */
  on("#videos", (box) => {
    $("#topics").innerHTML = G.topics.map((t) => `<article class="topic rise"><div class="vinyl"><img src="${t.img}" alt="" loading="lazy"></div><div><h2 class="topic-title">${esc(t.title)}</h2><p class="lead">${esc(t.text)}</p><small>${esc(t.seen)}</small></div></article>`).join("");
    /* One row at a time: a button per video set, then the articles. */
    const bar = $("#sets"), sets = G.videoSets.map((v) => v.title).concat("Articles");
    const show = (i) => {
      $$("button", bar).forEach((b, k) => b.setAttribute("aria-pressed", k === i));
      box.innerHTML = G.videoSets[i]
        ? `<div class="video-row">${G.videoSets[i].videos.map((v) => `<a class="video" data-id="${v.id}" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" width="320" height="180" alt=""><span>${esc(v.title)}</span></a>`).join("")}</div>`
        : `<div class="rows" style="margin-top:0">${G.articles.map((a) => `<a style="grid-template-columns:1fr auto" href="${a.url}" target="_blank" rel="noopener"><strong>${esc(a.title)}</strong><span>${esc(a.date)}</span></a>`).join("")}</div>`;
    };
    bar.innerHTML = sets.map((t) => `<button type="button" class="glass">${esc(t)}</button>`).join("");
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
  on("#year", (box) => {
    const y = G.year, most = Math.max(...y.cities.map((c) => c[1]));
    box.innerHTML = `<div class="year-total"><b class="fade">${y.total.toLocaleString("en")}</b><p>people taught in <strong>${y.sessions} sessions</strong> during ${esc(y.title)}</p></div>
      <ul class="shares">${y.cities.map(([city, n]) => `<li class="share"><h3>${esc(city)}</h3><b>${n.toLocaleString("en")}</b><div style="--w:${(n / most * 100).toFixed(1)}%"><i></i></div></li>`).join("")}</ul>`;
    /* The largest group of people in each project's facts. */
    const people = /student|children|participant|learner|sign-up|people/i;
    $("#ledger").innerHTML = G.work.map((w) => [w, w.facts.filter(([n, l]) => count(n) && people.test(l)).sort((a, b) => count(b[0]) - count(a[0]))[0]])
      .filter(([, f]) => f).sort((a, b) => count(b[1][0]) - count(a[1][0]))
      .map(([w, [n, l]]) => `<a class="rise" href="project.html?id=${w.id}"><b>${esc(n)}</b><div><strong>${esc(w.title)}</strong><span>${esc(l)}. ${esc(w.partner)}</span></div><time>${w.year}</time></a>`).join("");
    $("#solutions").innerHTML = G.studentProjects.map((t) => `<li class="rise">${esc(t)}</li>`).join("");
    $("#chapters").innerHTML = G.chapters.map((c) => `<article class="chapter glass rise"><div><h3>${esc(c.city)}</h3><p class="quiet">${esc(c.role)}</p><p>${esc(c.text)}</p>${c.img ? facts(c.facts) : ""}${c.url ? `<p><a class="textlink" href="${c.url}" target="_blank" rel="noopener">${esc(c.city)} on Instagram</a></p>` : ""}</div>${c.img ? `<figure class="duo"><img src="${c.img}" alt="${esc(c.alt)}" loading="lazy"></figure>` : `<div class="numbers"><dl class="facts" style="margin:0;gap:2rem 3.5rem">${c.facts.map(([n, l]) => `<div><dt>${esc(n)}</dt><dd>${esc(l)}</dd></div>`).join("")}</dl></div>`}</article>`).join("");
  });

  /* ---- Team ---- */
  on("#founder", (box) => {
    const T = G.team, f = T.founder;
    const face = (p) => p.img ? `<img src="assets/img/team/${p.img}" alt="${esc(p.name)}" loading="lazy"${p.focus ? ` style="object-position:${p.focus};transform-origin:${p.focus};scale:${p.zoom || 1}"` : ""}>` : `<b aria-hidden="true">${p.name ? esc(p.name.split(" ").map((s) => s[0]).slice(0, 2).join("")) : "?"}</b>`;
    box.innerHTML = `<figure>${face(f)}</figure><div><blockquote>“Let's build a future where equal access to technology is a reality for all of us, together!”</blockquote><p><strong>${esc(f.name)}</strong>, ${esc(f.role)}</p><p>${f.links.map(([l, u]) => `<a class="textlink" href="${u}" target="_blank" rel="noopener">${esc(l)}</a>`).join(" &nbsp; ")}</p></div>`;
    $("#chapters-team").innerHTML = T.chapters.map((c) => `<div class="people-head"><h2>${esc(c.city)}</h2>${c.instagram ? `<a class="textlink" href="${c.instagram}" target="_blank" rel="noopener">Instagram</a>` : ""}</div>${c.note ? `<p class="quiet people-note">${esc(c.note)}</p>` : ""}<ul class="people">${c.people.map((p, i) => `<li class="person rise" style="--i:${i % 4}"><figure>${face(p)}</figure><h3>${p.name ? esc(p.name) : "Name to be added"}</h3><p class="quiet">${esc(p.role)}</p></li>`).join("")}</ul>`).join("");
    $("#divisions").innerHTML = T.divisions.map((d) => `${d.city ? `<h3 class="division-city">${esc(d.city)}</h3>` : ""}<div class="division rise"><h4>${esc(d.name)}</h4><ul>${d.people.map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>`).join("");
  });

  /* ---- Media kit: written entirely from the content files ---- */
  on("#kit", (box) => {
    const s = G.site, k = s.kit, dl = (list) => `<dl class="kit-list">${list.map(([a, b, n]) => `<div><dt>${esc(a)}${n ? `<b>${esc(n)}</b>` : ""}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
    const block = (title, html, cls) => `<section class="${cls || ""}"><h2>${title}</h2>${html}</section>`;
    const lead = (c) => c.people.filter((p) => /^(Vice )?President$/.test(p.role)).map((p) => `${esc(p.name)} (${esc(p.role)})`).join(", ");
    box.innerHTML = `<header><img src="assets/img/logo.webp" width="460" height="176" alt="GenDigital Academy"><p>${esc(k.legal)}<br>Updated ${esc(k.updated)}</p></header>
      <ul class="kit-numbers">${s.stats.map((n) => `<li><b class="fade" data-live="${n.key}">${G.now[n.key]}</b><span>${esc(n.label)}</span></li>`).join("")}</ul>`
      + block("About", `<p id="kit-about">${esc(k.about)}</p><button class="button glass" type="button" id="kit-copy">Copy this paragraph</button>`, "wide")
      + block("Recognition", dl(k.proof.map(([a, b]) => [a, esc(b)])))
      + block("Results with partners", dl(G.results.map((r) => [r.partner, esc(r.text), r.number])))
      + block(esc(k.year.label), facts(k.year.facts), "wide")
      + block("What we teach", dl(G.topics.map((t) => [t.title, esc(t.text)])))
      + block("How to support us", dl(s.ways.map((w) => [w.title, esc(w.text)])) + `<p class="kit-goal"><strong>Next goal.</strong> ${esc(k.goal)}</p>`)
      + block("Partners", `<p>${G.logos.map((l) => l.name).concat(G.partnerNames).map(esc).join(", ")}.</p>`, "wide")
      + block("In the press", dl(G.press.map((p) => [p.outlet, `<a href="${p.url}" target="_blank" rel="noopener">${esc(p.text)}</a> ${esc(p.date)}`])))
      + block("People", dl([[G.team.founder.name, esc(G.team.founder.role)], ...G.team.chapters.map((c) => [c.city, lead(c)])]) + `<p class="kit-goal"><strong>Contact.</strong> <a href="mailto:${s.email}">${s.email}</a></p>`);
    $("#kit-save").onclick = () => print();
    $("#kit-copy").onclick = async (e) => { const b = e.currentTarget; try { await navigator.clipboard.writeText($("#kit-about").textContent); b.textContent = "Copied"; } catch { b.textContent = "Copy did not work"; } setTimeout(() => b.textContent = "Copy this paragraph", 1800); };
  });

  /* ---- Contact ---- */
  on("#form", (form) => {
    const s = G.site, say = $(".status", form);
    $("#channels").innerHTML = [{ name: s.email, url: "mailto:" + s.email }, ...s.social].map((c) => `<a href="${c.url}"${c.url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(c.name)}</a>`).join("");
    /* Links elsewhere on the site can open the form on the right subject. */
    const ask = new URLSearchParams(location.search), pick = (k) => { const o = $(`option[data-key="${k}"]`, form); if (o) o.selected = true; };
    if (ask.has("about")) pick(ask.get("about"));
    const seen = ask.has("project") && G.work && G.work.find((w) => w.id === ask.get("project"));
    if (seen) { pick("teach"); form.message.value = `We read about "${seen.title}" with ${seen.partner} and would like to plan something similar.\n\n`; }
    $("#ways").onclick = (e) => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); pick(new URL(a.href).searchParams.get("about")); brief(); form.scrollIntoView({ block: "start" }); form.first.focus({ preventScroll: true }); };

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
    $("[data-copy]", paper).onclick = async (e) => {
      const b = e.currentTarget; try { await navigator.clipboard.writeText(lines().text); b.textContent = "Copied"; } catch { b.textContent = "Copy did not work"; }
      setTimeout(() => b.textContent = "Copy the brief", 1800);
    };
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { say.textContent = "Please fill in your name, a valid email and a message."; form.reportValidity(); return; }
      const d = Object.fromEntries(new FormData(form));
      if (!s.formEndpoint) {
        const text = `${d.message}\n\n${d.first} ${d.last}${d.organisation ? "\n" + d.organisation : ""}\n${d.email}`;
        location.href = `mailto:${s.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(text)}`;
        say.textContent = `Your email app should now be open with the message ready to send. If not, copy the brief and send it to ${s.email}.`;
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

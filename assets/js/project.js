/* Projects open as a pop-up on the page you are on. The links keep their normal
   address (project.html?id=...), so a new tab, a shared link and a browser without
   JavaScript still work. The address bar gets ?project=id, and Back closes it. */
(function () {
  const G = window.GEND, { $, esc, facts } = G, root = document.documentElement;
  if (!G.work || !window.HTMLDialogElement) return;
  const box = document.createElement("dialog");
  box.className = "sheet"; box.setAttribute("aria-labelledby", "sheet-title");
  document.body.append(box);
  const find = (id) => G.work.find((w) => w.id === id);
  const now = () => find(new URLSearchParams(location.search).get("project"));
  const url = (id) => { const u = new URL(location.href); id ? u.searchParams.set("project", id) : u.searchParams.delete("project"); return u.pathname + u.search + u.hash; };
  let from = null, pushed = false;

  function fill(w, turn) {
    const at = G.work.indexOf(w), next = G.work[(at + 1) % G.work.length], last = G.work[(at - 1 + G.work.length) % G.work.length];
    const [n, l] = w.facts[0] || [w.year, ""];
    box.innerHTML = `<div class="sheet-in${turn ? " turn" : ""}" data-lenis-prevent tabindex="-1">
      <div class="sheet-side">${w.img ? `<figure><img src="assets/img/work/${w.img}" alt="${esc(w.alt)}"></figure>` : ""}${w.img && !w.facts.length ? "" : `<div class="sheet-number"><b class="tone" style="--n:${Math.max(3, String(n).length)}">${esc(n)}</b><span>${esc(l)}</span></div>`}</div>
      <div class="sheet-text">
        <h2 id="sheet-title">${esc(w.title)}</h2>
        <p class="sheet-by">With ${esc(w.partner)}, ${w.year}</p>
        ${w.body.map((p) => `<p>${esc(p)}</p>`).join("")}
        ${facts(w.facts.slice(1))}
        <div class="actions"><a class="button" href="contact.html?project=${w.id}#form">Plan something similar</a>${w.links.map(([t, u]) => `<a class="textlink" href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}</div>
        <div class="sheet-turn"><button type="button" data-go="${last.id}"><span>Previous</span>${esc(last.title)}</button><button type="button" data-go="${next.id}"><span>Next</span>${esc(next.title)}</button></div>
      </div></div>
      <button class="sheet-close" type="button" data-close>Close</button>`;
  }
  function show(w, opener) {
    from = opener || from; fill(w);
    if (!box.open) { const bar = innerWidth - root.clientWidth; box.showModal(); root.classList.add("sheet-on"); document.body.style.paddingRight = bar ? bar + "px" : ""; if (G.lenis) G.lenis.stop(); }
    $(".sheet-in", box).focus({ preventScroll: true });
  }
  function hide() {
    if (!box.open || box.classList.contains("bye")) return;
    const done = () => { box.classList.remove("bye"); box.close(); root.classList.remove("sheet-on"); document.body.style.paddingRight = ""; if (G.lenis) G.lenis.start(); if (from && from.isConnected) from.focus({ preventScroll: true }); from = null; };
    if (G.still) return done();
    box.classList.add("bye"); setTimeout(done, 240);
  }
  /* Closing by hand also cleans the address. */
  const leave = () => { if (pushed) { pushed = false; history.back(); } else { history.replaceState(null, "", url()); hide(); } };

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="project.html?id="]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || $("#project-head")) return;
    const w = find(new URL(a.href).searchParams.get("id")); if (!w) return;
    e.preventDefault(); history.pushState({ sheet: 1 }, "", url(w.id)); pushed = true; show(w, a);
  });
  box.addEventListener("click", (e) => {
    if (e.target === box || e.target.closest("[data-close]")) return leave();
    const go = e.target.closest("[data-go]"); if (!go) return;
    history.replaceState(history.state, "", url(go.dataset.go)); fill(find(go.dataset.go), true); $(".sheet-in", box).focus({ preventScroll: true });
  });
  box.addEventListener("cancel", (e) => { e.preventDefault(); leave(); });
  addEventListener("popstate", () => { const w = now(); if (w) { pushed = true; show(w); } else { pushed = false; hide(); } });
  if (now() && !$("#form")) show(now());
})();

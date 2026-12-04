(() => {
  "use strict";
  const { SITE, CABANAS, ESPACIOS_COMUNES } = window.INTI;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const todo = (t) => `<span class="todo">Completar: ${t}</span>`;
  const val = (v, label, suf = "") => (v === null || v === undefined || v === "" ? todo(label) : esc(v) + suf);
  const base = (c) => `img/cabanas/${c.id}/`;
  const specs = (c) => `<dl class="specs">
      <div><dt>Huéspedes</dt><dd>${val(c.capacidad, "capacidad")}${c.capacidadConfirmada ? "" : todo("confirmar")}</dd></div>
      <div><dt>Habitac.</dt><dd>${val(c.habitaciones, "n.º")}</dd></div>
      <div><dt>Baños</dt><dd>${val(c.banos, "n.º")}</dd></div></dl>`;

  /* ---------- Modo revisión (datos faltantes resaltados) ---------- */
  if (SITE.modoRevision) {
    document.body.classList.add("review");
    document.body.insertAdjacentHTML("afterbegin",
      `<div class="review-banner">MODO REVISIÓN: lo marcado en amarillo son datos por completar. Ponelo en <b>false</b> en js/data.js antes de publicar.</div>`);
  }

  /* ---------- Contacto desactivado en esta vista de prueba ---------- */
  let demoNoticeTimer;
  function showDemoNotice() {
    let notice = $("#contact-demo-notice");
    if (!notice) {
      notice = document.createElement("div");
      notice.id = "contact-demo-notice";
      notice.className = "contact-demo-notice";
      notice.setAttribute("role", "status");
      document.body.append(notice);
    }
    notice.textContent = "WhatsApp se habilitará cuando se confirme el número.";
    notice.classList.add("visible");
    clearTimeout(demoNoticeTimer);
    demoNoticeTimer = setTimeout(() => notice.classList.remove("visible"), 4000);
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-contact-demo]")) showDemoNotice();
  });

  /* ---------- Tarjetas de cabañas ---------- */
  const cabanas = CABANAS.filter((c) => c.activa !== false);
  $("#cabanas-grid").innerHTML = cabanas.map((c) => `
    <article class="card">
      ${c.fotos.length ? `<button class="card-media" data-cabana="${esc(c.id)}" aria-label="Ver fotos y detalles de ${esc(c.nombre)}">
        <img src="${base(c)}${esc(c.portada)}" alt="${esc(c.nombre)}: foto principal" width="750" height="564" loading="lazy">
        ${c.servicios && c.servicios.length ? `<span class="badge-feature">${c.servicios.map(esc).join(" · ")}</span>` : ""}
        <span class="badge">${c.fotos.length} fotos</span>
      </button>` : `<div class="card-media card-media--empty" role="img" aria-label="${esc(c.nombre)}: fotos pendientes">
        <span class="empty-media-brand">Inti Kunak</span><span>Fotos pendientes</span>
      </div>`}
      <div class="card-body">
        <h3>${esc(c.nombre)}</h3>
        ${specs(c)}
        <div class="row">
          ${c.fotos.length ? `<button class="btn btn-light" data-cabana="${esc(c.id)}">Ver fotos y detalles</button>` : `<span class="photo-pending">Galería pendiente</span>`}
          <button class="btn btn-wa" type="button" data-contact-demo>Consultar disponibilidad</button>
        </div>
      </div>
    </article>`).join("");

  /* ---------- Galería de espacios comunes ---------- */
  $("#comunes-grid").innerHTML = ESPACIOS_COMUNES.map((f, i) => `
    <button data-comun="${i}" aria-label="Ampliar: ${esc(f.alt)}"><img src="img/espacios-comunes/${esc(f.file)}" alt="${esc(f.alt)}" width="640" height="481" loading="lazy"></button>`).join("");

  /* ---------- Visor (cada cabaña abre SOLO sus fotos) ---------- */
  const dlg = $("#visor"), img = $("#v-img"), thumbs = $("#v-thumbs"), info = $("#v-info"), count = $("#v-count");
  let cur = { dir: "", fotos: [], i: 0 };

  function show(i) {
    const n = cur.fotos.length;
    cur.i = (i + n) % n;
    const f = cur.fotos[cur.i];
    img.src = cur.dir + f.file; img.alt = f.alt;
    count.textContent = `${cur.i + 1} / ${n}`;
    [...thumbs.children].forEach((b, k) => b.setAttribute("aria-current", k === cur.i));
    thumbs.children[cur.i].scrollIntoView({ block: "nearest", inline: "center" });
  }
  function open(dir, fotos, html, start = 0) {
    cur = { dir, fotos, i: start };
    thumbs.innerHTML = fotos.map((f, k) => `<button data-t="${k}" aria-label="Foto ${k + 1}"><img src="${dir}${esc(f.file)}" alt="" width="76" height="57" loading="lazy"></button>`).join("");
    info.innerHTML = html;
    dlg.querySelectorAll(".nav").forEach((b) => (b.hidden = fotos.length < 2));
    document.body.classList.add("no-scroll");
    dlg.showModal(); dlg.scrollTop = 0; show(start);
  }
  function openCabana(id) {
    const c = cabanas.find((x) => x.id === id); if (!c || !c.fotos.length) return;
    const fotos = c.fotos.map((file, k) => ({ file, alt: `${c.nombre}, foto ${k + 1}` }));
    open(base(c), fotos, `
      <p class="eyebrow dark">Nuestras cabañas</p>
      <h2 id="v-title">${esc(c.nombre)}</h2>
      <p>${c.descripcion ? esc(c.descripcion) : todo("descripción de esta cabaña")}</p>
      ${specs(c)}
      <h3>Servicios y comodidades</h3>
      ${c.servicios && c.servicios.length ? `<ul class="chips">${c.servicios.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : todo("servicios de esta cabaña")}
      <button class="btn btn-wa" type="button" data-contact-demo>Consultar disponibilidad de la ${esc(c.nombre)}</button>`);
  }
  function openComun(i) {
    open("img/espacios-comunes/", ESPACIOS_COMUNES, `
      <p class="eyebrow dark">Para todos los huéspedes</p>
      <h2 id="v-title">Espacios compartidos</h2>
      <p>Piscina exterior, espacios verdes y estacionamiento, comunes a todo el complejo.</p>
      <button class="btn btn-wa" type="button" data-contact-demo>Consultar por WhatsApp</button>`, i);
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-cabana],[data-comun],[data-t],[data-close],.prev,.next");
    if (e.target === dlg || (t && t.hasAttribute("data-close"))) return dlg.close();
    if (!t) return;
    if (t.dataset.cabana) openCabana(t.dataset.cabana);
    else if (t.dataset.comun) openComun(+t.dataset.comun);
    else if (t.dataset.t) show(+t.dataset.t);
    else if (t.classList.contains("prev")) show(cur.i - 1);
    else if (t.classList.contains("next")) show(cur.i + 1);
  });
  dlg.addEventListener("close", () => document.body.classList.remove("no-scroll"));
  dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(cur.i - 1); if (e.key === "ArrowRight") show(cur.i + 1); });
  let x0 = null;
  $(".stage").addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  $(".stage").addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 40) show(cur.i + (dx < 0 ? 1 : -1));
  });

  /* ---------- Menú móvil y año ---------- */
  const toggle = $(".nav-toggle"), nav = $("#nav");
  toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", nav.classList.toggle("open")));
  nav.addEventListener("click", (e) => { if (e.target.tagName === "A") { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); } });
  $("#year").textContent = new Date().getFullYear();
})();

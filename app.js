(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TOTAL = 24;

  /* ---------- Dates ---------- */
  function now() {
    if (CONFIG.allowPreview) {
      const p = new URLSearchParams(location.search).get("date");
      if (p) {
        const d = new Date(p + "T12:00:00");
        if (!isNaN(d)) return d;
      }
    }
    return new Date();
  }
  const unlockDate = (n) => new Date(CONFIG.year, 11, n, 0, 0, 0);
  const isUnlocked = (n) => now() >= unlockDate(n);
  function availableCount() {
    let c = 0;
    for (let i = 1; i <= TOTAL; i++) if (isUnlocked(i)) c = i;
    return c;
  }
  function isTodayDoor(n) {
    const d = now();
    return d.getFullYear() === CONFIG.year && d.getMonth() === 11 && d.getDate() === n;
  }
  const dateLabel = (n) =>
    unlockDate(n).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }).replace(/^1 /, "1er ");

  /* ---------- Cases déjà ouvertes (mémorisé sur son appareil) ---------- */
  const KEY = "avent-" + CONFIG.year;
  let viewed = new Set();
  if (new URLSearchParams(location.search).has("reset")) {
    try { localStorage.removeItem(KEY); } catch (e) {}
    history.replaceState(null, "", location.pathname);
  }
  try { viewed = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch (e) {}
  const saveViewed = () => { try { localStorage.setItem(KEY, JSON.stringify([...viewed])); } catch (e) {} };

  /* ---------- Textes d'en-tête ---------- */
  document.title = CONFIG.siteTitle;
  $("#brandText").textContent = CONFIG.siteTitle;
  $("#title").textContent = CONFIG.siteTitle;
  $("#sub").textContent = (CONFIG.forName ? `Pour ${CONFIG.forName}. ` : "") + CONFIG.subtitle;
  $("#footerText").textContent = CONFIG.footer;
  if (CONFIG.backgroundImage) document.documentElement.style.setProperty("--hero-img", `url("${CONFIG.backgroundImage}")`);

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  /* ---------- Grille des 24 cases ---------- */
  function renderGrid() {
    const avail = availableCount();
    const grid = $("#grid");
    grid.innerHTML = "";
    for (let n = 1; n <= TOTAL; n++) {
      const day = DAYS[n] || {};
      const unlocked = n <= avail;
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.n = n;
      b.className = `door tint-${n % 3} ${unlocked ? "unlocked" : "locked"}${viewed.has(n) && unlocked ? " viewed" : ""}${isTodayDoor(n) ? " today" : ""}`;
      b.setAttribute("aria-label", unlocked ? `Ouvrir la case ${n}` : `Case ${n}, pas encore disponible`);
      const back = day.cover
        ? `<img src="${esc(day.cover)}" alt="" loading="lazy">`
        : `<span class="door-emoji">${esc(day.emoji || "🎁")}</span>`;
      b.innerHTML = `<span class="door-back">${back}</span>
        <span class="door-front"><span class="door-num">${n}</span>${unlocked ? "" : '<span class="door-lock" aria-hidden="true">🔒</span>'}</span>`;
      grid.appendChild(b);
    }
    $("#navCount").textContent = `${avail} / ${TOTAL}`;
    const left = [...Array(avail).keys()].filter((i) => !viewed.has(i + 1)).length;
    $("#legend").textContent = avail === 0
      ? "La première case s'ouvre le 1er décembre à minuit."
      : left > 0 ? `${left} case${left > 1 ? "s" : ""} à ouvrir.` : "Tout est ouvert pour l'instant, reviens demain.";
  }

  $("#grid").addEventListener("click", (e) => {
    const door = e.target.closest(".door");
    if (!door) return;
    const n = +door.dataset.n;
    if (!isUnlocked(n)) {
      door.classList.remove("shake"); void door.offsetWidth; door.classList.add("shake");
      toast(`Patience… la case ${n} s'ouvre le ${dateLabel(n)} à minuit.`);
      return;
    }
    if (reduceMotion) return go(n);
    door.classList.add("opening");
    setTimeout(() => { go(n); door.classList.remove("opening"); }, 450);
  });

  /* ---------- Compte à rebours ---------- */
  function tickCountdown() {
    const avail = availableCount();
    const el = $("#countdown");
    if (avail >= TOTAL) { el.textContent = "Toutes les cases sont ouvertes."; return; }
    const diff = unlockDate(avail + 1) - now();
    const p = (x) => String(x).padStart(2, "0");
    const s = Math.max(0, Math.floor(diff / 1000));
    const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    const t = (d ? d + " j " : "") + `${p(h)}:${p(m)}:${p(sec)}`;
    el.textContent = `Prochaine case (${avail + 1}) dans ${t}`;
  }
  let lastAvail = availableCount();
  setInterval(() => {
    if (!new URLSearchParams(location.search).get("date")) tickCountdown();
    const a = availableCount();
    if (a !== lastAvail) { lastAvail = a; renderGrid(); toast("Une nouvelle case vient de s'ouvrir !"); }
  }, 1000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { renderGrid(); tickCountdown(); } });

  /* ---------- Contenus ---------- */
  const normPhotos = (day) => (day.photos || []).filter(Boolean).map((p) => (typeof p === "string" ? { src: p, caption: "" } : p));
  const normVideos = (day) => [].concat(day.videos || day.video || []).filter(Boolean);
  const paragraphs = (t) => (t ? String(t).split(/\n+/).filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join("") : "");

  function videoEl(url) {
    let m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    if (m) return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="Vidéo" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
    m = url.match(/vimeo\.com\/(\d+)/);
    if (m) return `<div class="video"><iframe src="https://player.vimeo.com/video/${m[1]}" title="Vidéo" allow="picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
    return `<div class="video"><video controls playsinline preload="metadata" src="${esc(url)}"></video></div>`;
  }
  const img = (p, extra = "") => `<img class="zoom" ${extra} src="${esc(p.src)}" alt="${esc(p.caption || "")}" loading="lazy">`;
  const videosHTML = (vs) => vs.map(videoEl).join("");

  const LAYOUTS = {
    letter(d, ph, vs) {
      const sig = d.signature ? `<p class="signature">${esc(d.signature)}</p>` : "";
      return (d.text ? `<article class="paper">${paragraphs(d.text)}${sig}</article>` : "") +
        (ph.length ? `<div class="photo-grid">${ph.map((p) => img(p)).join("")}</div>` : "") + videosHTML(vs);
    },
    polaroid(d, ph, vs) {
      const rot = [-3, 2.5, -1.5, 3.5];
      return (ph.length ? `<div class="polaroids">${ph.map((p, i) => `<figure class="polaroid" style="--r:${rot[i % 4]}deg">${img(p)}<figcaption>${esc(p.caption || "")}</figcaption></figure>`).join("")}</div>` : "") +
        (d.text ? `<article class="note">${paragraphs(d.text)}</article>` : "") + videosHTML(vs);
    },
    gallery(d, ph, vs) {
      const car = ph.length ? `<div class="carousel"><div class="track">${ph.map((p) => `<figure class="slide">${img(p)}${p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : ""}</figure>`).join("")}</div>${ph.length > 1 ? '<button class="car-btn prev" type="button" aria-label="Précédent">‹</button><button class="car-btn next" type="button" aria-label="Suivant">›</button>' : ""}</div>` : "";
      return car + (d.text ? `<article class="note">${paragraphs(d.text)}</article>` : "") + videosHTML(vs);
    },
    cinema(d, ph, vs) {
      const lead = vs.length ? videoEl(vs[0]) : ph.length ? `<div class="lead-photo">${img(ph[0])}</div>` : "";
      const rest = vs.slice(1).map(videoEl).join("");
      const more = (vs.length ? ph : ph.slice(1));
      return `<div class="cinema">${lead}<div class="cinema-body">${paragraphs(d.text)}${rest}${more.length ? `<div class="photo-grid">${more.map((p) => img(p)).join("")}</div>` : ""}</div></div>`;
    },
    split(d, ph, vs) {
      const media = (ph.length || vs.length) ? `<div class="split-media">${videosHTML(vs)}${ph.map((p) => img(p)).join("")}</div>` : "";
      const txt = d.text ? `<article class="note">${paragraphs(d.text)}</article>` : "";
      return `<div class="split${media && txt ? "" : " single"}">${media}${txt}</div>`;
    },
    mosaic(d, ph, vs) {
      return (d.text ? `<article class="note">${paragraphs(d.text)}</article>` : "") +
        (ph.length ? `<div class="mosaic">${ph.map((p) => img(p)).join("")}</div>` : "") + videosHTML(vs);
    },
  };

  /* ---------- Vue d'un jour ---------- */
  let current = 0;
  function showDay(n) {
    current = n;
    const d = DAYS[n] || {};
    const ph = normPhotos(d), vs = normVideos(d);
    const body = (LAYOUTS[d.layout] || LAYOUTS.letter)(d, ph, vs);
    const empty = !d.text && !ph.length && !vs.length;
    $("#day").innerHTML = `
      <header class="day-head">
        <p class="day-date">${esc(dateLabel(n))}</p>
        <h2>${esc(d.title || `Case n°${n}`)}</h2>
      </header>
      ${empty ? `<div class="placeholder"><span>${esc(d.emoji || "🎁")}</span><p>La surprise de ce jour arrive très bientôt.</p></div>` : `<div class="day-body layout-${esc(d.layout || "letter")}">${body}</div>`}`;
    $("#modalScroll").scrollTop = 0;
    $("#mPrev").disabled = n <= 1;
    $("#mNext").disabled = n >= availableCount();
    $("#modal").hidden = false;
    document.body.classList.add("no-scroll");
    if (!viewed.has(n)) { viewed.add(n); saveViewed(); renderGrid(); }
  }
  function hideModal() {
    $("#modal").hidden = true;
    document.body.classList.remove("no-scroll");
    document.querySelectorAll("#day video").forEach((v) => v.pause());
    $("#day").innerHTML = "";
  }

  let pushed = false;
  function go(n) { pushed = true; location.hash = "jour-" + n; }
  function route() {
    const m = location.hash.match(/^#jour-(\d+)$/);
    if (m) {
      const n = +m[1];
      if (n >= 1 && n <= TOTAL && isUnlocked(n)) return showDay(n);
      if (n >= 1 && n <= TOTAL) toast(`La case ${n} n'est pas encore disponible.`);
    }
    hideModal();
  }
  window.addEventListener("hashchange", route);
  function closeDay() {
    if (pushed) { pushed = false; history.back(); }
    else { history.replaceState(null, "", location.pathname + location.search); hideModal(); }
  }
  function step(delta) {
    const n = current + delta;
    if (n < 1 || !isUnlocked(n)) return;
    history.replaceState(null, "", "#jour-" + n);
    showDay(n);
  }

  $("#mClose").addEventListener("click", closeDay);
  $("#mPrev").addEventListener("click", () => step(-1));
  $("#mNext").addEventListener("click", () => step(1));

  document.addEventListener("keydown", (e) => {
    if (!$("#lightbox").hidden) { if (e.key === "Escape") closeLightbox(); return; }
    if ($("#modal").hidden) return;
    if (e.key === "Escape") closeDay();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* Carrousel + zoom photo (délégation d'événements) */
  $("#day").addEventListener("click", (e) => {
    const btn = e.target.closest(".car-btn");
    if (btn) {
      const track = btn.parentElement.querySelector(".track");
      track.scrollBy({ left: (btn.classList.contains("next") ? 1 : -1) * track.clientWidth, behavior: "smooth" });
      return;
    }
    const z = e.target.closest("img.zoom");
    if (z) { $("#lightbox img").src = z.src; $("#lightbox").hidden = false; }
  });
  function closeLightbox() { $("#lightbox").hidden = true; $("#lightbox img").removeAttribute("src"); }
  $("#lightbox").addEventListener("click", closeLightbox);

  /* ---------- Navbar ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const burger = $("#burger");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open);
  });
  $("#links").addEventListener("click", () => { nav.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); });

  function openToday() {
    const a = availableCount();
    if (a === 0) { $("#calendrier").scrollIntoView({ behavior: "smooth" }); return toast("La première case s'ouvre le 1er décembre à minuit."); }
    go(a);
  }
  $("#navToday").addEventListener("click", openToday);
  $("#ctaToday").addEventListener("click", openToday);

  /* ---------- Neige (page d'accueil) ---------- */
  function snow() {
    const c = $("#snow");
    if (!c || reduceMotion) return;
    const ctx = c.getContext("2d");
    let w, h, flakes = [];
    const size = () => { const r = c.parentElement.getBoundingClientRect(); w = c.width = r.width; h = c.height = r.height; };
    size(); addEventListener("resize", size);
    const N = innerWidth < 600 ? 35 : 80;
    for (let i = 0; i < N; i++) flakes.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: 1 + Math.random() * 2.6, s: 0.3 + Math.random() * 0.9, d: Math.random() * 6 });
    (function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,.85)";
      for (const f of flakes) {
        f.y += f.s; f.d += 0.01; f.x += Math.sin(f.d) * 0.4;
        if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
      }
      requestAnimationFrame(tick);
    })();
  }

  /* ---------- Démarrage ---------- */
  renderGrid();
  tickCountdown();
  snow();
  route();
})();

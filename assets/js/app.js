/* =============================================================================
   app.js — Logika interaktif portofolio (edit KONTEN di data.js, bukan di sini)
   Tanpa dependency eksternal (aman untuk CSP ketat). Menghormati reduced-motion.
   ============================================================================= */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) { console.error("data.js belum termuat."); return; }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --------------------------------------------------- Label UI dwibahasa -- */
  var UI = {
    "nav.webgis": { id: "WebGIS", en: "WebGIS" },
    "nav.maps": { id: "Peta", en: "Maps" },
    "nav.data": { id: "Data Analyst", en: "Data Analyst" },
    "nav.exp": { id: "Pengalaman", en: "Experience" },
    "nav.about": { id: "Tentang", en: "About" },
    "nav.contact": { id: "Kontak", en: "Contact" },
    "hero.cta1": { id: "Lihat Portofolio", en: "See Portfolio" },
    "hero.cv": { id: "Unduh CV", en: "Download CV" },
    "webgis.eyebrow": { id: "WebGIS Showcase", en: "WebGIS Showcase" },
    "webgis.title": { id: "Aplikasi peta yang saya bangun", en: "Map applications I've built" },
    "maps.eyebrow": { id: "Peta", en: "Maps" },
    "maps.title": { id: "Kartografi dan peta tematik", en: "Cartography and thematic maps" },
    "data.eyebrow": { id: "Data Analyst", en: "Data Analyst" },
    "data.title": { id: "Dashboard dan tata kelola data", en: "Dashboards and data governance" },
    "filter.all": { id: "Semua", en: "All" },
    "lb.tableau": { id: "Buka di Tableau Public", en: "Open in Tableau Public" },
    "exp.eyebrow": { id: "Pengalaman", en: "Experience" },
    "exp.title": { id: "Pemerintah, BUMN, dan swasta", en: "Government, state-owned, and private sector" },
    "exp.more": { id: "Rincian", en: "Details" },
    "about.eyebrow": { id: "Tentang", en: "About" },
    "about.edu": { id: "Pendidikan", en: "Education" },
    "about.certs": { id: "Sertifikasi", en: "Certifications" },
    "contact.eyebrow": { id: "Kontak", en: "Contact" },
    "contact.title": { id: "Mari bicara soal WebGIS dan data spasial", en: "Let's talk WebGIS and spatial data" },
    "contact.copy": { id: "Salin email", en: "Copy email" },
    "contact.copied": { id: "Tersalin!", en: "Copied!" },
    "contact.updated": { id: "Diperbarui", en: "Updated" },
    "card.live": { id: "Live demo", en: "Live demo" },
    "card.detail": { id: "Detail", en: "Details" },
    "card.private": { id: "Data rahasia · demo atas permintaan", en: "Confidential data · demo on request" },
    "card.academic": { id: "Akademik", en: "Academic" },
    "modal.contribution": { id: "Peran dan kontribusi", en: "Role & contribution" },
    "modal.mechanisms": { id: "Mekanisme implementasi", en: "Implementation approach" },
    "modal.features": { id: "Fitur utama", en: "Key features" },
    "modal.arch": { id: "Arsitektur", en: "Architecture" },
    "modal.tools": { id: "Stack", en: "Stack" },
    "modal.evidence": { id: "Bukti dukung", en: "Evidence" },
    "modal.private": { id: "Aplikasi ini memuat data pertanahan rahasia, sehingga tautan publik tidak disediakan. Demo dapat ditunjukkan saat wawancara.", en: "This app holds confidential land data, so no public link is provided. A demo can be shown during an interview." },
    "evi.soon": { id: "Gambar belum tersedia", en: "Image not available yet" },
    "link.live": { id: "Buka aplikasi", en: "Open app" },
    "link.github": { id: "GitHub", en: "GitHub" },
    "link.tableau": { id: "Tableau Public", en: "Tableau Public" },
    "link.doc": { id: "Dokumen", en: "Document" },
    "link.link": { id: "Kunjungi", en: "Visit" }
  };

  var lang = "id";
  var filters = { maps: "all", data: "all" };
  function t(k) { return (UI[k] && UI[k][lang]) || k; }
  function tv(o) { return o == null ? "" : (typeof o === "string" ? o : (o[lang] || o.id || o.en || "")); }
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function thumbOf(src) { return src ? src.replace("assets/img/", "assets/img/thumbs/") : ""; }

  var P = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  var ICON = {
    pin: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    mail: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4"/></svg>',
    tree: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 3v18M12 8l5-3M12 8L7 5M12 14l5-3M12 14l-5-3"/></svg>',
    github: '<svg viewBox="0 0 24 24" ' + P + '><path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.5a3 3 0 0 0-.9-2.6c3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.5 1.3a12 12 0 0 0-6 0C6.2 1.6 5.1 1.9 5.1 1.9a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.6 9c0 5 3 6.2 6 6.5a3 3 0 0 0-.9 2.4V21"/></svg>',
    ext: '<svg viewBox="0 0 24 24" ' + P + '><path d="M14 5h5v5M19 5l-9 9M11 5H5v14h14v-6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" ' + P + '><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 4v12M6 10l6 6 6-6M5 20h14"/></svg>',
    lock: '<svg viewBox="0 0 24 24" ' + P + '><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    img: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>',
    layers: '<svg viewBox="0 0 24 24" ' + P + '><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
    cert: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="9" r="6"/><path d="M9 14l-1 7 4-2 4 2-1-7"/></svg>',
    webgis: '<svg viewBox="0 0 24 24" ' + P + '><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M7 13l3-3 2 2 4-4"/></svg>',
    map: '<svg viewBox="0 0 24 24" ' + P + '><path d="M9 4l6 2 6-2v14l-6 2-6-2-6 2V6z"/><path d="M9 4v14M15 6v14"/></svg>',
    chart: '<svg viewBox="0 0 24 24" ' + P + '><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" ' + P + '><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
  };
  function ico(name) { return '<span class="ico" aria-hidden="true">' + (ICON[name] || "") + '</span>'; }

  /* Gambar dengan cadangan: bila file tidak ada, tampilkan sampul grafis. */
  function imgOr(src, alt, fallbackHTML, cls) {
    var wrap = document.createElement("div");
    wrap.className = cls || "";
    wrap.innerHTML = fallbackHTML;
    if (!src) return wrap;
    var img = new Image();
    img.alt = alt || ""; img.decoding = "async";
    img.onload = function () { wrap.innerHTML = ""; wrap.appendChild(img); wrap.classList.add("has-img"); };
    img.src = src;
    return wrap;
  }
  function imgChain(srcs, alt, fallbackHTML, cls) {
    var wrap = document.createElement("div");
    wrap.className = cls || "";
    wrap.innerHTML = fallbackHTML;
    var list = srcs.filter(Boolean), i = 0;
    (function next() {
      if (i >= list.length) return;
      var img = new Image();
      img.alt = alt || ""; img.decoding = "async";
      img.onload = function () { wrap.innerHTML = ""; wrap.appendChild(img); wrap.classList.add("has-img"); };
      img.onerror = function () { i++; next(); };
      img.src = list[i];
    })();
    return wrap;
  }
  function coverArt(title) {
    var words = String(title).replace(/[^A-Za-z0-9\s–-]/g, "").split(/[\s–-]+/).filter(Boolean);
    var ini = (words.length > 1 ? words[0][0] + words[1][0] : String(title).slice(0, 2)).toUpperCase();
    return '<div class="cover-art"><span class="ca-ini">' + esc(ini) + '</span><span class="ca-pin">' + ICON.pin + '</span></div>';
  }

  /* ================================================================ HERO -- */
  function renderHero() {
    var p = S.profile;
    el("hero-role").textContent = tv(p.role);
    el("hero-tagline").textContent = tv(p.tagline);
    el("hero-meta").innerHTML =
      '<span>' + ico("pin") + esc(tv(p.location)) + '</span>' +
      '<a href="mailto:' + esc(p.email) + '">' + ico("mail") + esc(p.email) + '</a>' +
      '<a href="' + esc(p.linkedin) + '" target="_blank" rel="noopener noreferrer">' + ico("linkedin") + 'LinkedIn</a>' +
      (p.github ? '<a href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">' + ico("github") + 'GitHub</a>' : '');

    // Tombol CV: utamakan bahasa yang sedang aktif, cadangkan ke bahasa lain.
    var cv = p.cv || {}, url = cv[lang] || cv.en || cv.id, cvLang = cv[lang] ? lang : (cv.en ? "en" : "id");
    el("hero-cv").innerHTML = url
      ? '<a class="btn btn-outline" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + ICON.down + '<span>' + t("hero.cv") + (cvLang !== lang ? ' (' + cvLang.toUpperCase() + ')' : '') + '</span></a>'
      : '';

    var ph = el("hero-photo");
    if (p.photo && !ph.querySelector("img")) {
      var im = new Image();
      im.alt = p.name;
      im.onload = function () { ph.innerHTML = ""; ph.appendChild(im); ph.removeAttribute("aria-hidden"); };
      im.src = p.photo;
    }
  }

  function renderStats() {
    el("hero-stats").innerHTML = (S.stats || []).map(function (s) {
      return '<div class="stat">' +
        '<span class="stat-ico">' + (ICON[s.icon] || "") + '</span>' +
        '<div><div class="num" data-count="' + s.value + '"' + (s.suffix ? ' data-suffix="' + esc(s.suffix) + '"' : '') + '>' +
          (reduce ? s.value + (s.suffix || "") : "0") + '</div>' +
        '<div class="lbl">' + esc(tv(s.label)) + '</div></div>' +
      '</div>';
    }).join("");
    countUp();
  }

  /* ====================================================== WEBGIS SHOWCASE -- */
  function renderWebgis() {
    var grid = el("wg-grid"); grid.innerHTML = "";
    S.webgis.forEach(function (w) {
      var title = tv(w.title);
      var live = (w.links || []).filter(function (l) { return l.type === "live" && l.url; })[0];
      var card = document.createElement("article");
      card.className = "wg-card" + (w.academic ? " wg-card--academic" : "");

      // Coba thumbnail dulu, lalu gambar penuh, lalu sampul grafis.
      var media = imgChain([thumbOf(w.cover), w.cover], title, coverArt(title), "wg-media");

      var badges = '';
      if (w.academic) badges += '<span class="badge badge--muted">' + t("card.academic") + '</span>';
      if (w.confidential) badges += '<span class="badge badge--lock">' + ICON.lock + t("card.private") + '</span>';

      var tools = (w.tools || []).slice(0, 4).map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join("");
      var body = document.createElement("div");
      body.className = "wg-body";
      body.innerHTML =
        '<div class="wg-meta">' + esc(tv(w.client)) + (w.year ? ' · ' + esc(w.year) : '') + '</div>' +
        '<h3>' + esc(title) + '</h3>' +
        '<p class="wg-short">' + esc(tv(w.short)) + '</p>' +
        (badges ? '<div class="wg-badges">' + badges + '</div>' : '') +
        (tools ? '<div class="tools">' + tools + '</div>' : '') +
        '<div class="wg-actions">' +
          (live ? '<a class="btn btn-primary btn-sm" href="' + esc(live.url) + '" target="_blank" rel="noopener noreferrer">' + ICON.ext + '<span>' + t("card.live") + '</span></a>' : '') +
          '<button class="btn btn-outline btn-sm" type="button" data-open="' + esc(w.id) + '"><span>' + t("card.detail") + '</span>' + ICON.arrow + '</button>' +
        '</div>';

      card.appendChild(media);
      card.appendChild(body);
      card.querySelector('[data-open]').addEventListener("click", function () { openWebgis(w); });
      media.addEventListener("click", function () { openWebgis(w); });
      grid.appendChild(card);
    });
  }

  /* ======================================================= GALERI (PETA & DATA) -- */
  /* key: 'maps' | 'data'. Setiap gambar tampil sebagai tile sendiri. */
  var GAL = {
    maps: function () { return { items: S.maps || [], cats: S.mapCategories || [] }; },
    data: function () { return { items: S.dashboards || [], cats: S.dashCategories || [] }; }
  };
  function catLabel(cats, id) { var c = cats.filter(function (x) { return x.id === id; })[0]; return c ? tv(c.label) : ""; }

  function renderGallery(key) {
    var g = GAL[key](), f = filters[key];
    var bar = el(key + "-filter");
    var chips = [{ id: "all", label: null }].concat(g.cats);
    bar.innerHTML = chips.map(function (c) {
      var n = c.id === "all" ? g.items.length : g.items.filter(function (i) { return i.cat === c.id; }).length;
      return '<button class="chip' + (c.id === f ? " active" : "") + '" type="button" data-cat="' + esc(c.id) + '">' +
        esc(c.id === "all" ? t("filter.all") : tv(c.label)) + ' <span class="chip-n">' + n + '</span></button>';
    }).join("");
    bar.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () { filters[key] = b.getAttribute("data-cat"); renderGallery(key); });
    });

    var cat = g.cats.filter(function (c) { return c.id === f; })[0];
    el(key + "-note").textContent = cat && cat.note ? tv(cat.note) : "";

    var list = g.items.filter(function (i) { return f === "all" || i.cat === f; });
    var grid = el(key + "-grid"); grid.innerHTML = "";
    list.forEach(function (it, idx) {
      var title = tv(it.title);
      var tile = document.createElement("button");
      tile.type = "button"; tile.className = "tile";
      var media = imgChain([thumbOf(it.src), it.src], title, '<div class="evi-ph">' + ICON.img + '</div>', "tile-media");
      tile.appendChild(media);
      var cap = document.createElement("div"); cap.className = "tile-cap";
      cap.innerHTML = '<span class="tile-cat">' + esc(catLabel(g.cats, it.cat)) + '</span><span class="tile-title">' + esc(title) + '</span>';
      tile.appendChild(cap);
      tile.addEventListener("click", function () { openLightboxList(list.map(function (x) {
        return { src: x.src, title: tv(x.title), sub: [x.org, catLabel(g.cats, x.cat)].filter(Boolean).join(" · "), tableau: x.tableau };
      }), idx); });
      grid.appendChild(tile);
    });
  }

  /* ========================================================== EXPERIENCE -- */
  function renderExperience() {
    var wrap = el("timeline"); wrap.innerHTML = "";
    S.experience.forEach(function (x) {
      var it = document.createElement("div"); it.className = "tl-item";
      var pts = (x.points || []).map(function (p) { return '<li>' + esc(tv(p)) + '</li>'; }).join("");
      it.innerHTML =
        '<div class="when">' + esc(tv(x.period)) + '</div>' +
        '<div class="body">' +
          '<h4>' + esc(tv(x.role)) + '</h4>' +
          '<div class="org">' + esc(x.org) + (x.location ? ' · ' + esc(x.location) : '') + '</div>' +
          '<p class="note">' + esc(tv(x.short)) + '</p>' +
          (pts ? '<details><summary>' + t("exp.more") + '</summary><ul>' + pts + '</ul></details>' : '') +
        '</div>';
      wrap.appendChild(it);
    });
  }

  /* =============================================================== ABOUT -- */
  function renderAbout() {
    el("about-intro").textContent = tv(S.profile.intro);
    var e = S.profile.education;
    function row(k, v) { return '<div class="row"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v) + '</span></div>'; }
    el("edu-body").innerHTML =
      '<div class="edu-school">' + esc(e.school) + '</div>' +
      '<div class="edu-degree">' + esc(tv(e.degree)) + '</div>' +
      row(lang === "id" ? "Periode" : "Period", e.period) +
      row("IPK / GPA", e.gpa) +
      row(lang === "id" ? "Skripsi" : "Thesis", tv(e.thesis));

    el("skills-grid").innerHTML = S.skills.map(function (s) {
      return '<div class="skill-row"><h4>' + esc(tv(s.group)) + '</h4><div class="tags">' +
        s.items.map(function (i) { return '<span class="tag">' + esc(i) + '</span>'; }).join("") + '</div></div>';
    }).join("");

    el("cert-list").innerHTML = S.certifications.map(function (c) {
      return '<li class="' + (c.highlight ? "hl" : "") + '"><span class="badge-ico">' + ICON.cert + '</span><div><strong>' + esc(c.name) +
        '</strong><span>' + esc(c.issuer) + ' · ' + esc(c.year) + '</span></div></li>';
    }).join("");
  }

  /* ============================================================== FOOTER -- */
  function renderFooter() {
    var p = S.profile;
    el("footer-email").textContent = p.email;
    var links = [];
    if (p.linkedin) links.push('<a href="' + esc(p.linkedin) + '" target="_blank" rel="noopener noreferrer">' + ICON.linkedin + 'LinkedIn</a>');
    if (p.github) links.push('<a href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer">' + ICON.github + 'GitHub</a>');
    if (p.linktree) links.push('<a href="' + esc(p.linktree) + '" target="_blank" rel="noopener noreferrer">' + ICON.tree + 'Linktree</a>');
    links.push('<a href="mailto:' + esc(p.email) + '">' + ICON.mail + 'Email</a>');
    el("footer-links").innerHTML = links.join("");
    el("copy-text").textContent = "© " + new Date().getFullYear() + " " + p.name;
    el("updated-text").textContent = p.lastUpdated ? t("contact.updated") + " " + p.lastUpdated : "";
  }

  /* =============================================================== MODAL -- */
  function block(label) { var d = document.createElement("div"); d.className = "blk-label"; d.textContent = label; return d; }
  function para(text) { var p = document.createElement("p"); p.textContent = text; return p; }
  function tagsNode(list) { var d = document.createElement("div"); d.className = "modal-tools"; d.innerHTML = list.map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join(""); return d; }

  function linksNode(links) {
    links = (links || []).filter(function (l) { return l.url; });
    if (!links.length) return null;
    var d = document.createElement("div"); d.className = "modal-links";
    d.innerHTML = links.map(function (l) {
      var i = l.type === "github" ? ICON.github : ICON.ext;
      return '<a class="btn ' + (l.type === "live" ? "btn-primary" : "btn-outline") + '" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + i + '<span>' + esc(l.label ? tv(l.label) : t("link." + (l.type || "link"))) + '</span></a>';
    }).join("");
    return d;
  }
  function evidenceNode(ev) {
    var item = document.createElement("figure"); item.className = "evi-item";
    if (ev.kind === "tableau" && ev.url) {
      item.innerHTML = '<iframe class="evi-frame" src="' + esc(ev.url.split("?")[0] + "?:embed=y&:showVizHome=no&:tabs=no&:toolbar=yes") + '" loading="lazy" title="' + esc(tv(ev.label)) + '"></iframe>';
    } else if (ev.kind === "link") {
      item.innerHTML = '<a class="evi-link" href="' + esc(ev.url || "#") + '" target="_blank" rel="noopener noreferrer">' + esc(tv(ev.label)) + ICON.ext + '</a>';
      return item;
    } else {
      var holder = imgOr(ev.src, tv(ev.label), '<div class="evi-ph">' + ICON.img + '<span>' + esc(t("evi.soon")) + '</span></div>', "evi-media");
      holder.addEventListener("click", function () { var im = holder.querySelector("img"); if (im) openLightbox(im.src, im.alt); });
      item.appendChild(holder);
    }
    var cap = document.createElement("figcaption"); cap.textContent = tv(ev.label); item.appendChild(cap);
    return item;
  }
  function evidenceGrid(list) {
    var d = document.createElement("div"); d.className = "evi";
    list.forEach(function (ev) { d.appendChild(evidenceNode(ev)); });
    return d;
  }
  function showModal(title, sub, nodes) {
    el("modal-title").textContent = title;
    el("modal-sub").textContent = sub || "";
    var body = el("modal-body"); body.innerHTML = "";
    nodes.forEach(function (n) { if (n) body.appendChild(n); });
    el("modal").classList.add("open"); document.body.style.overflow = "hidden";
    el("modal").scrollTop = 0;
    el("modal-close").focus();
  }

  function openWebgis(w) {
    var nodes = [para(tv(w.summary))];
    if (w.confidential) { var c = para(t("modal.private")); c.className = "note-private"; nodes.push(c); }
    nodes.push(linksNode(w.links));
    if (w.contribution) {
      nodes.push(block(t("modal.contribution")));
      nodes.push(para(tv(w.contribution)));
    }
    if (w.mechanisms && w.mechanisms.length) {
      nodes.push(block(t("modal.mechanisms")));
      var ml = document.createElement("ul"); ml.className = "feat";
      ml.innerHTML = w.mechanisms.map(function (m) { return '<li>' + esc(tv(m)) + '</li>'; }).join("");
      nodes.push(ml);
    }
    if (w.features && w.features.length) {
      nodes.push(block(t("modal.features")));
      var ul = document.createElement("ul"); ul.className = "feat";
      ul.innerHTML = w.features.map(function (f) { return '<li>' + esc(tv(f)) + '</li>'; }).join("");
      nodes.push(ul);
    }
    if (w.architecture) { nodes.push(block(t("modal.arch"))); var a = para(tv(w.architecture)); a.className = "arch"; nodes.push(a); }
    if (w.tools && w.tools.length) { nodes.push(block(t("modal.tools"))); nodes.push(tagsNode(w.tools)); }
    if (w.evidence && w.evidence.length) { nodes.push(block(t("modal.evidence"))); nodes.push(evidenceGrid(w.evidence)); }
    showModal(tv(w.title), [tv(w.client), w.via, w.year].filter(Boolean).join(" · "), nodes);
  }
  function closeModal() { el("modal").classList.remove("open"); document.body.style.overflow = ""; }
  /* Lightbox dengan keterangan dan navigasi sebelumnya/berikutnya. */
  var lbList = [], lbIdx = 0;
  function lbShow() {
    var it = lbList[lbIdx]; if (!it) return;
    var img = el("lightbox-img"); img.src = it.src; img.alt = it.title || "";
    el("lb-cap").innerHTML = '<strong>' + esc(it.title || "") + '</strong>' +
      (it.sub ? '<span>' + esc(it.sub) + '</span>' : '') +
      (lbList.length > 1 ? '<span class="lb-count">' + (lbIdx + 1) + ' / ' + lbList.length + '</span>' : '') +
      (it.tableau ? '<a href="' + esc(it.tableau) + '" target="_blank" rel="noopener noreferrer">' + t("lb.tableau") + '</a>' : '');
    el("lightbox").classList.toggle("single", lbList.length < 2);
  }
  function openLightboxList(list, idx) {
    lbList = list; lbIdx = idx || 0; lbShow();
    el("lightbox").classList.add("open"); document.body.style.overflow = "hidden";
    el("lb-close").focus();
  }
  function openLightbox(src, alt) { openLightboxList([{ src: src, title: alt }], 0); }
  function lbStep(d) { if (lbList.length < 2) return; lbIdx = (lbIdx + d + lbList.length) % lbList.length; lbShow(); }
  function closeLightbox() {
    el("lightbox").classList.remove("open"); el("lightbox-img").src = "";
    if (!el("modal").classList.contains("open")) document.body.style.overflow = "";
  }

  /* ================================================================ i18n -- */
  function applyStaticI18n() {
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var k = n.getAttribute("data-i18n"); if (UI[k]) n.textContent = UI[k][lang];
    });
    document.documentElement.lang = lang;
  }

  /* ============================================================== REVEAL -- */
  var io;
  function observeReveal() {
    var nodes = document.querySelectorAll("[data-reveal]:not(.in)");
    if (reduce || !("IntersectionObserver" in window)) { nodes.forEach(function (n) { n.classList.add("in"); }); return; }
    if (!io) io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function countUp() {
    var nums = document.querySelectorAll(".stat .num");
    function run(n) {
      var target = parseFloat(n.getAttribute("data-count")) || 0, suf = n.getAttribute("data-suffix") || "";
      if (reduce) { n.textContent = target + suf; return; }
      var start = null, dur = 1200;
      (function tick(ts) {
        if (ts == null) return requestAnimationFrame(tick);
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        n.textContent = Math.round(target * e) + suf;
        if (p < 1) requestAnimationFrame(tick);
      })();
    }
    if ("IntersectionObserver" in window) {
      var o = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { run(e.target); o.unobserve(e.target); } }); }, { threshold: .4 });
      nums.forEach(function (n) { o.observe(n); });
    } else nums.forEach(run);
  }

  function renderAll() {
    applyStaticI18n();
    renderHero(); renderStats(); renderWebgis(); renderGallery("maps"); renderGallery("data");
    renderExperience(); renderAbout(); renderFooter();
    observeReveal();
  }

  /* ============================================================== EVENTS -- */
  function setLang(l) {
    lang = l === "en" ? "en" : "id";
    document.querySelectorAll(".lang-toggle button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("active", on); b.setAttribute("aria-pressed", String(on));
    });
    try { localStorage.setItem("wck3_lang", lang); } catch (e) {}
    renderAll();
  }
  function copyEmail() {
    var lbl = el("copy-email-label");
    function done() { lbl.textContent = t("contact.copied"); setTimeout(function () { lbl.textContent = t("contact.copy"); }, 1600); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(S.profile.email).then(done, done);
    else done();
  }

  function bind() {
    document.querySelectorAll(".lang-toggle button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); }); });
    el("modal-close").addEventListener("click", closeModal);
    el("modal").addEventListener("click", function (e) { if (e.target === el("modal")) closeModal(); });
    el("lightbox").addEventListener("click", function (e) { if (e.target === el("lightbox") || e.target.classList.contains("lb-fig")) closeLightbox(); });
    el("lb-close").addEventListener("click", closeLightbox);
    el("lb-prev").addEventListener("click", function () { lbStep(-1); });
    el("lb-next").addEventListener("click", function () { lbStep(1); });
    document.addEventListener("keydown", function (e) {
      var lbOpen = el("lightbox").classList.contains("open");
      if (lbOpen && e.key === "ArrowRight") return lbStep(1);
      if (lbOpen && e.key === "ArrowLeft") return lbStep(-1);
      if (e.key !== "Escape") return;
      if (lbOpen) closeLightbox(); else closeModal();
    });
    // geser (swipe) di HP
    var x0 = null;
    el("lightbox").addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el("lightbox").addEventListener("touchend", function (e) {
      if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
    }, { passive: true });
    el("copy-email").addEventListener("click", copyEmail);
    var burger = el("burger"), links = el("nav-links");
    burger.addEventListener("click", function () { var show = links.classList.toggle("show"); burger.setAttribute("aria-expanded", String(show)); });
    document.querySelectorAll(".nav-links a").forEach(function (a) { a.addEventListener("click", function () { links.classList.remove("show"); burger.setAttribute("aria-expanded", "false"); }); });
    var prog = el("scroll-progress"), nav = el("nav");
    window.addEventListener("scroll", function () {
      var h = document.documentElement, top = h.scrollTop || document.body.scrollTop || 0, max = h.scrollHeight - h.clientHeight;
      prog.style.width = (max > 0 ? top / max * 100 : 0).toFixed(2) + "%";
      nav.classList.toggle("scrolled", top > 8);
    }, { passive: true });
  }

  function init() {
    try { var sl = localStorage.getItem("wck3_lang"); if (sl) lang = sl; } catch (e) {}
    bind();
    setLang(lang);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

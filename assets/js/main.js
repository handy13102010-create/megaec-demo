/* MEGA EC — site script (no dependencies). Song ngữ: trang tiếng Anh nằm trong thư mục /en/ */
(function () {
  "use strict";
  var EN = (document.documentElement.lang || "vi").indexOf("en") === 0;
  var BASE = EN ? "../" : "";
  var IMG = BASE + "assets/img/";
  var CONTACT = {
    phone: "+84 28 3636 2821", tel: "+842836362821", email: "info@megaec.com.vn",
    address: EN
      ? "LK3-2, N1-2 Street, Saigon Mystery Villas, Binh Trung Ward, Ho Chi Minh City, Vietnam"
      : "LK3-2, Đường N1-2, KDC Saigon Mystery Villas, Phường Bình Trưng, TP. Hồ Chí Minh"
  };
  var T = EN ? {
    nav: ["Home", "About", "Services", "Projects", "Company profile", "Careers", "Contact"],
    home: "MEGA EC – Home", menu: "Main menu", openMenu: "Open menu", quote: "Request a quote",
    company: "MEGA EC CO., LTD.", tagline: "Construction & installation · Maintenance & repair · Equipment supply for the power and oil & gas industries.",
    tax: "Tax code", explore: "Explore", fields: "What we do", contact: "Contact",
    svc: ["Construction & installation", "Maintenance & repair", "Equipment trading", "Engineering solutions"],
    big: "MEGA EC · REPUTABLE · PROFESSIONAL · DEDICATED", rights: "MEGA EC Co., Ltd. All rights reserved.", motto: "Reputable – Professional – Dedicated",
    scene: "SCENE", play: "Play", pause: "Pause",
    view: "View project", featured: "Featured", details: "View project details", all: "All",
    none: "No projects match these filters.", showing: function (a, b) { return "Showing " + a + " of " + b + " projects"; },
    close: "Close", eyebrow: "PROJECT", loc: "Location", client: "Client", year: "Year", field: "Field",
    overview: "Project overview", result: "Results", scope: "Scope of work", photos: "SITE PHOTOS", similar: "Discuss a similar project"
  } : {
    nav: ["Trang chủ", "Giới thiệu", "Dịch vụ", "Dự án", "Hồ sơ năng lực", "Tuyển dụng", "Liên hệ"],
    home: "MEGA EC – Trang chủ", menu: "Menu chính", openMenu: "Mở menu", quote: "Yêu cầu báo giá",
    company: "CÔNG TY TNHH MEGA EC", tagline: "Thi công lắp đặt · Bảo dưỡng sửa chữa · Cung cấp thiết bị cho ngành điện lực và dầu khí.",
    tax: "MST", explore: "Khám phá", fields: "Lĩnh vực", contact: "Liên hệ",
    svc: ["Thi công lắp đặt", "Bảo dưỡng sửa chữa", "Thương mại thiết bị", "Giải pháp kỹ thuật"],
    big: "MEGA EC · UY TÍN · CHUYÊN NGHIỆP · TẬN TÂM", rights: "Công ty TNHH MEGA EC. Bảo lưu mọi quyền.", motto: "Uy tín – Chuyên nghiệp – Tận tâm",
    scene: "CẢNH", play: "Phát", pause: "Tạm dừng",
    view: "Xem dự án", featured: "Nổi bật", details: "Xem chi tiết dự án", all: "Tất cả",
    none: "Chưa có dự án phù hợp bộ lọc.", showing: function (a, b) { return "Đang hiển thị " + a + " / " + b + " dự án và hạng mục"; },
    close: "Đóng", eyebrow: "DỰ ÁN TIÊU BIỂU", loc: "Địa điểm", client: "Chủ đầu tư", year: "Năm", field: "Lĩnh vực",
    overview: "Tổng quan dự án", result: "Kết quả đạt được", scope: "Phạm vi công việc", photos: "HÌNH ẢNH THỰC TẾ", similar: "Trao đổi về dự án tương tự"
  };
  var PAGES = ["index.html", "gioi-thieu.html", "dich-vu.html", "du-an.html", "ho-so-nang-luc.html", "tuyen-dung.html", "lien-he.html"];
  var NAV = PAGES.map(function (p, k) { return [p, T.nav[k]]; });
  var page = (location.pathname.split("/").pop() || "index.html");
  if (page.indexOf(".") === -1) page = "index.html";
  var other = (EN ? "../" : "en/") + page;

  /* ---------- Header & footer ---------- */
  var header = document.querySelector("div[data-header]");
  if (header) {
    header.outerHTML =
      '<header class="site-header' + (header.dataset.header === "light" ? " light" : "") + '" id="siteHeader"><div class="wrap bar">' +
      '<a class="brand" href="index.html" aria-label="' + T.home + '"><span class="mark"><img src="' + BASE + 'assets/logo-mark.png" alt=""></span><span><b>MEGA EC</b><small>ENGINEERING · CONSTRUCTION</small></span></a>' +
      '<nav class="nav" id="mainNav" aria-label="' + T.menu + '">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === page ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") +
      "</nav>" +
      '<div class="lang" aria-label="Ngôn ngữ / Language">' +
      (EN ? '<a href="' + other + '" lang="vi" hreflang="vi">VI</a><b aria-current="true">EN</b>' : '<b aria-current="true">VI</b><a href="' + other + '" lang="en" hreflang="en">EN</a>') +
      "</div>" +
      '<a class="header-cta" href="lien-he.html">' + T.quote + ' <span class="arrow">→</span></a>' +
      '<button class="menu-btn" aria-label="' + T.openMenu + '" aria-expanded="false" aria-controls="mainNav"><span></span><span></span><span></span></button>' +
      "</div></header>";
  }
  var footer = document.querySelector("[data-footer]");
  if (footer) {
    var anchors = ["thi-cong", "bao-duong", "thuong-mai", "giai-phap"];
    footer.outerHTML =
      '<footer class="site-footer"><div class="wrap"><div class="f-grid">' +
      '<div class="f-brand"><div class="mark"><img src="' + BASE + 'assets/logo-mark.png" alt="MEGA EC"></div><p><b style="color:#fff">' + T.company + "</b><br>" + T.tagline + '</p><p style="font-size:.85rem">' + T.tax + ": 0304600231</p></div>" +
      "<div><h4>" + T.explore + "</h4><ul>" + NAV.slice(1).map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h4>" + T.fields + "</h4><ul>" + anchors.map(function (a, k) { return '<li><a href="dich-vu.html#' + a + '">' + T.svc[k] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h4>" + T.contact + "</h4><ul><li>" + CONTACT.address + '</li><li><a href="tel:' + CONTACT.tel + '">' + CONTACT.phone + '</a></li><li><a href="mailto:' + CONTACT.email + '">' + CONTACT.email + "</a></li></ul></div>" +
      '</div><div class="f-big" aria-hidden="true">' + T.big + "</div>" +
      '<div class="f-bottom"><span>© ' + new Date().getFullYear() + " " + T.rights + "</span><span>" + T.motto + "</span></div></div></footer>";
  }

  var hdr = document.getElementById("siteHeader");
  var menuBtn = hdr && hdr.querySelector(".menu-btn");
  var nav = document.getElementById("mainNav");
  function onScroll() {
    if (!hdr || hdr.classList.contains("light")) return;
    hdr.classList.toggle("solid", window.scrollY > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  if (menuBtn) menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    hdr.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", open);
  });

  /* ---------- Reveal on scroll ---------- */
  function observeReveal(root) {
    var els = [].slice.call((root || document).querySelectorAll(".reveal:not(.in)")).filter(function (e) {
      if (e.getBoundingClientRect().top < window.innerHeight) { e.classList.add("in"); return false; }
      return true;
    });
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Hero film (~20s loop) ---------- */
  var hero = document.querySelector("[data-film]");
  if (hero) {
    var shots = [].slice.call(hero.querySelectorAll(".film-shot"));
    var bars = hero.querySelector(".film-progress");
    var cap = hero.querySelector(".film-caption");
    var timeEl = hero.querySelector("[data-time]");
    var toggle = hero.querySelector(".film-toggle");
    var dur = parseFloat(hero.dataset.shot || "3.4");
    hero.style.setProperty("--shot", dur + "s");
    bars.innerHTML = shots.map(function () { return "<i></i>"; }).join("");
    var ticks = [].slice.call(bars.children), i = -1, timer = null, paused = false, started = Date.now(), elapsed = 0;
    var total = dur * shots.length;
    function show(n) {
      i = n % shots.length;
      shots.forEach(function (s, k) { s.classList.toggle("on", k === i); });
      ticks.forEach(function (t, k) {
        t.classList.remove("on"); t.classList.toggle("done", k < i);
        if (k === i) { void t.offsetWidth; t.classList.add("on"); }
      });
      var im = shots[i].querySelector("img"); void im.offsetWidth;
      cap.innerHTML = "<small>" + T.scene + " " + String(i + 1).padStart(2, "0") + " / " + String(shots.length).padStart(2, "0") + "</small><strong>" + shots[i].dataset.caption + "</strong>";
      elapsed = i * dur; started = Date.now();
    }
    function next() { show(i + 1); }
    function play() { clearInterval(timer); timer = setInterval(next, dur * 1000); }
    show(0); play();
    setInterval(function () {
      if (paused) return;
      var t = Math.min(total, elapsed + (Date.now() - started) / 1000);
      timeEl.textContent = "00:" + String(Math.floor(t)).padStart(2, "0") + " / 00:" + String(Math.round(total)).padStart(2, "0");
    }, 250);
    toggle.addEventListener("click", function () {
      paused = !paused; hero.classList.toggle("paused", paused);
      toggle.innerHTML = paused ? "▶" : "❚❚"; toggle.setAttribute("aria-label", paused ? T.play : T.pause);
      if (paused) { clearInterval(timer); } else { show(i); play(); }
    });
  }

  /* ---------- Projects ---------- */
  var L0 = window.MEGA_LABELS || { field: {}, type: {} };
  var L = EN && L0.en ? L0.en : L0;
  var P = (window.MEGA_PROJECTS || []).map(function (p) {
    if (!EN || !p.en) return p;
    var q = {}; Object.keys(p).forEach(function (k) { q[k] = p[k]; });
    Object.keys(p.en).forEach(function (k) { q[k] = p.en[k]; });
    return q;
  });
  function img(name) { return IMG + name + ".webp"; }
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function card(p) {
    return '<button class="proj reveal" data-id="' + p.id + '" aria-label="' + T.view + ": " + esc(p.title) + '">' +
      '<div class="ph"><img src="' + img(p.images[0]) + '" alt="' + esc(p.title) + '" loading="lazy">' +
      '<div class="tag">' + (p.featured ? '<span class="hot">' + T.featured + "</span>" : "") + "<span>" + L.field[p.field] + "</span></div></div>" +
      '<div class="body"><div class="meta">' + (p.location ? "<span>📍 " + esc(p.location) + "</span>" : "") + (p.year ? "<span>🗓 " + esc(p.year) + "</span>" : "") + "</div>" +
      "<h3>" + esc(p.title) + '</h3><span class="meta">' + L.type[p.type] + '</span><span class="go">' + T.details + ' <span class="arrow">→</span></span></div></button>';
  }
  var featuredEl = document.querySelector("[data-featured]");
  if (featuredEl) {
    featuredEl.innerHTML = P.filter(function (p) { return p.featured; }).slice(0, 6).map(card).join("");
  }
  document.querySelectorAll("[data-project-count]").forEach(function (e) { e.textContent = P.length; });

  var grid = document.querySelector("[data-projects]");
  if (grid) {
    var state = { field: "all", type: "all" };
    var params = new URLSearchParams(location.search);
    if (params.get("linh-vuc")) state.field = params.get("linh-vuc");
    if (params.get("loai")) state.type = params.get("loai");
    var chips = function (key, labels) {
      var el = document.querySelector('[data-filter="' + key + '"]');
      var all = [["all", T.all]].concat(Object.keys(labels).map(function (k) { return [k, labels[k]]; }));
      el.innerHTML = el.innerHTML + all.map(function (o) { return '<button class="chip" data-v="' + o[0] + '">' + o[1] + "</button>"; }).join("");
      el.addEventListener("click", function (e) {
        var b = e.target.closest(".chip"); if (!b) return;
        state[key] = b.dataset.v; render();
      });
    };
    var render = function () {
      document.querySelectorAll("[data-filter]").forEach(function (g) {
        g.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("on", c.dataset.v === state[g.dataset.filter]); });
      });
      var list = P.filter(function (p) { return (state.field === "all" || p.field === state.field) && (state.type === "all" || p.type === state.type); });
      grid.innerHTML = list.length ? list.map(card).join("") : '<p class="empty">' + T.none + "</p>";
      document.querySelector("[data-count]").textContent = T.showing(list.length, P.length);
      observeReveal(grid);
    };
    chips("field", L.field); chips("type", L.type);
    render();
  }

  /* modal */
  var modal = document.createElement("div");
  modal.className = "modal"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
  modal.innerHTML = '<div class="scrim" data-close></div><div class="sheet"><button class="close" data-close aria-label="' + T.close + '">×</button><div class="m-content"></div></div>';
  document.body.appendChild(modal);
  var lb = document.createElement("div"); lb.className = "lightbox"; lb.innerHTML = "<img alt=''>"; document.body.appendChild(lb);
  lb.addEventListener("click", function () { lb.classList.remove("open"); });
  var lastFocus = null;
  function openProject(id) {
    var p = P.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    var side = p.images.slice(1, 3);
    var facts = [[T.loc, p.location], [T.client, p.client], [T.year, p.year], [T.field, L.field[p.field] + " · " + L.type[p.type]]]
      .filter(function (f) { return f[1]; });
    modal.querySelector(".m-content").innerHTML =
      '<div class="m-gallery"><img class="main" src="' + img(p.images[0]) + '" alt="' + esc(p.title) + '">' +
      (side.length ? '<div class="side">' + side.map(function (s) { return '<img src="' + img(s) + '" alt="" loading="lazy">'; }).join("") + "</div>" : "") + "</div>" +
      '<div class="m-body"><span class="eyebrow">' + T.eyebrow + '</span><h2 id="mTitle">' + esc(p.title) + "</h2>" +
      '<div class="m-facts">' + facts.map(function (f) { return "<div><small>" + f[0] + "</small><b>" + esc(f[1]) + "</b></div>"; }).join("") + "</div>" +
      '<div class="m-cols"><div><h4>' + T.overview + "</h4><p>" + esc(p.overview) + "</p>" + (p.result ? "<h4>" + T.result + "</h4><p>" + esc(p.result) + "</p>" : "") + "</div>" +
      "<div><h4>" + T.scope + "</h4><ul>" + p.scope.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div></div>" +
      (p.images.length > 3 ? '<h4 style="margin-top:30px;font-size:.8rem;letter-spacing:.16em;color:var(--blue)">' + T.photos + '</h4><div class="m-gallery" style="grid-template-columns:repeat(3,1fr);padding:0">' + p.images.slice(3).map(function (s) { return '<img src="' + img(s) + '" alt="" loading="lazy" style="aspect-ratio:4/3">'; }).join("") + "</div>" : "") +
      '<p style="margin-top:34px"><a class="btn btn-primary" href="lien-he.html">' + T.similar + ' <span class="arrow">→</span></a></p></div>';
    modal.setAttribute("aria-labelledby", "mTitle");
    lastFocus = document.activeElement;
    modal.classList.add("open"); document.body.style.overflow = "hidden";
    modal.querySelector(".close").focus();
    history.replaceState(null, "", "#" + p.id);
  }
  function closeModal() {
    modal.classList.remove("open"); document.body.style.overflow = "";
    history.replaceState(null, "", location.pathname + location.search);
    if (lastFocus) lastFocus.focus();
  }
  modal.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) return closeModal();
    var im = e.target.closest(".m-gallery img");
    if (im) { lb.querySelector("img").src = im.src; lb.classList.add("open"); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (lb.classList.contains("open")) lb.classList.remove("open"); else if (modal.classList.contains("open")) closeModal();
  });
  document.addEventListener("click", function (e) {
    var c = e.target.closest(".proj[data-id]"); if (c) openProject(c.dataset.id);
  });
  if (location.hash && P.some(function (p) { return "#" + p.id === location.hash; })) openProject(location.hash.slice(1));

  /* ---------- Forms (static demo: opens email client) ---------- */
  document.querySelectorAll("form[data-mailto]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(f), lines = [];
      data.forEach(function (v, k) { lines.push(k + ": " + v); });
      window.location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(f.dataset.mailto) + "&body=" + encodeURIComponent(lines.join("\n"));
      var ok = f.querySelector(".form-ok"); if (ok) ok.classList.add("show");
    });
  });

  /* ---------- Count-up ---------- */
  document.querySelectorAll("[data-countup]").forEach(function (el) {
    var target = parseInt(el.dataset.countup, 10), done = false;
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting || done) return; done = true;
      var t0 = performance.now();
      (function step(t) { var k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + (el.dataset.suffix || ""); if (k < 1) requestAnimationFrame(step); })(t0);
    });
    io.observe(el);
  });

  observeReveal();
})();

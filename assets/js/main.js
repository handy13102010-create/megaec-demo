/* MEGA EC — site script (no dependencies) */
(function () {
  "use strict";
  var IMG = "assets/img/";
  var CONTACT = {
    phone: "+84 28 3636 2821", tel: "+842836362821", email: "info@megaec.com.vn",
    address: "LK3-2, Đường N1-2, KDC Saigon Mystery Villas, Phường Bình Trưng, TP. Hồ Chí Minh"
  };
  var NAV = [
    ["index.html", "Trang chủ"], ["gioi-thieu.html", "Giới thiệu"], ["dich-vu.html", "Dịch vụ"],
    ["du-an.html", "Dự án"], ["ho-so-nang-luc.html", "Hồ sơ năng lực"], ["tuyen-dung.html", "Tuyển dụng"], ["lien-he.html", "Liên hệ"]
  ];
  var page = (location.pathname.split("/").pop() || "index.html");
  if (page.indexOf(".") === -1) page = "index.html";

  /* ---------- Header & footer ---------- */
  var header = document.querySelector("div[data-header]");
  if (header) {
    header.outerHTML =
      '<header class="site-header' + (header.dataset.header === "light" ? " light" : "") + '" id="siteHeader"><div class="wrap bar">' +
      '<a class="brand" href="index.html" aria-label="MEGA EC – Trang chủ"><span class="mark"><img src="assets/logo-mark.png" alt=""></span><span><b>MEGA EC</b><small>ENGINEERING · CONSTRUCTION</small></span></a>' +
      '<nav class="nav" id="mainNav" aria-label="Menu chính">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === page ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") +
      "</nav>" +
      '<a class="header-cta" href="lien-he.html">Yêu cầu báo giá <span class="arrow">→</span></a>' +
      '<button class="menu-btn" aria-label="Mở menu" aria-expanded="false" aria-controls="mainNav"><span></span><span></span><span></span></button>' +
      "</div></header>";
  }
  var footer = document.querySelector("[data-footer]");
  if (footer) {
    footer.outerHTML =
      '<footer class="site-footer"><div class="wrap"><div class="f-grid">' +
      '<div class="f-brand"><div class="mark"><img src="assets/logo-mark.png" alt="MEGA EC"></div><p><b style="color:#fff">CÔNG TY TNHH MEGA EC</b><br>Thi công lắp đặt · Bảo dưỡng sửa chữa · Cung cấp thiết bị cho ngành điện lực và dầu khí.</p><p style="font-size:.85rem">MST: 0304600231</p></div>' +
      '<div><h4>Khám phá</h4><ul>' + NAV.slice(1).map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + "</a></li>"; }).join("") + "</ul></div>" +
      '<div><h4>Lĩnh vực</h4><ul><li><a href="dich-vu.html#thi-cong">Thi công lắp đặt</a></li><li><a href="dich-vu.html#bao-duong">Bảo dưỡng sửa chữa</a></li><li><a href="dich-vu.html#thuong-mai">Thương mại thiết bị</a></li><li><a href="dich-vu.html#giai-phap">Giải pháp kỹ thuật</a></li></ul></div>' +
      '<div><h4>Liên hệ</h4><ul><li>' + CONTACT.address + '</li><li><a href="tel:' + CONTACT.tel + '">' + CONTACT.phone + '</a></li><li><a href="mailto:' + CONTACT.email + '">' + CONTACT.email + "</a></li></ul></div>" +
      '</div><div class="f-big" aria-hidden="true">MEGA EC · UY TÍN · CHUYÊN NGHIỆP · TẬN TÂM</div>' +
      '<div class="f-bottom"><span>© ' + new Date().getFullYear() + " Công ty TNHH MEGA EC. Bảo lưu mọi quyền.</span><span>Uy tín – Chuyên nghiệp – Tận tâm</span></div></div></footer>";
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
      var img = shots[i].querySelector("img"); void img.offsetWidth;
      cap.innerHTML = "<small>CẢNH " + String(i + 1).padStart(2, "0") + " / " + String(shots.length).padStart(2, "0") + "</small><strong>" + shots[i].dataset.caption + "</strong>";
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
      toggle.innerHTML = paused ? "▶" : "❚❚"; toggle.setAttribute("aria-label", paused ? "Phát" : "Tạm dừng");
      if (paused) { clearInterval(timer); } else { show(i); play(); }
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) toggle.click();
  }

  /* ---------- Projects ---------- */
  var P = window.MEGA_PROJECTS || [], L = window.MEGA_LABELS || { field: {}, type: {} };
  function img(name) { return IMG + name + ".webp"; }
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function card(p) {
    return '<button class="proj reveal" data-id="' + p.id + '" aria-label="Xem dự án ' + esc(p.title) + '">' +
      '<div class="ph"><img src="' + img(p.images[0]) + '" alt="' + esc(p.title) + '" loading="lazy">' +
      '<div class="tag">' + (p.featured ? '<span class="hot">Nổi bật</span>' : "") + "<span>" + L.field[p.field] + "</span></div></div>" +
      '<div class="body"><div class="meta">' + (p.location ? "<span>📍 " + esc(p.location) + "</span>" : "") + (p.year ? "<span>🗓 " + esc(p.year) + "</span>" : "") + "</div>" +
      "<h3>" + esc(p.title) + '</h3><span class="meta">' + L.type[p.type] + '</span><span class="go">Xem chi tiết dự án <span class="arrow">→</span></span></div></button>';
  }
  var featuredEl = document.querySelector("[data-featured]");
  if (featuredEl) {
    featuredEl.innerHTML = P.filter(function (p) { return p.featured; }).slice(0, 6).map(card).join("");
  }
  var countEls = document.querySelectorAll("[data-project-count]");
  countEls.forEach(function (e) { e.textContent = P.length; });

  var grid = document.querySelector("[data-projects]");
  if (grid) {
    var state = { field: "all", type: "all" };
    var params = new URLSearchParams(location.search);
    if (params.get("linh-vuc")) state.field = params.get("linh-vuc");
    if (params.get("loai")) state.type = params.get("loai");
    function chips(key, labels) {
      var el = document.querySelector('[data-filter="' + key + '"]');
      var all = [["all", "Tất cả"]].concat(Object.keys(labels).map(function (k) { return [k, labels[k]]; }));
      el.innerHTML = el.innerHTML + all.map(function (o) { return '<button class="chip" data-v="' + o[0] + '">' + o[1] + "</button>"; }).join("");
      el.addEventListener("click", function (e) {
        var b = e.target.closest(".chip"); if (!b) return;
        state[key] = b.dataset.v; render();
      });
    }
    chips("field", L.field); chips("type", L.type);
    function render() {
      document.querySelectorAll("[data-filter]").forEach(function (g) {
        g.querySelectorAll(".chip").forEach(function (c) { c.classList.toggle("on", c.dataset.v === state[g.dataset.filter]); });
      });
      var list = P.filter(function (p) { return (state.field === "all" || p.field === state.field) && (state.type === "all" || p.type === state.type); });
      grid.innerHTML = list.length ? list.map(card).join("") : '<p class="empty">Chưa có dự án phù hợp bộ lọc.</p>';
      document.querySelector("[data-count]").textContent = "Đang hiển thị " + list.length + " / " + P.length + " dự án và hạng mục";
      observeReveal(grid);
    }
    render();
  }

  /* modal */
  var modal = document.createElement("div");
  modal.className = "modal"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
  modal.innerHTML = '<div class="scrim" data-close></div><div class="sheet"><button class="close" data-close aria-label="Đóng">×</button><div class="m-content"></div></div>';
  document.body.appendChild(modal);
  var lb = document.createElement("div"); lb.className = "lightbox"; lb.innerHTML = "<img alt=''>"; document.body.appendChild(lb);
  lb.addEventListener("click", function () { lb.classList.remove("open"); });
  var lastFocus = null;
  function openProject(id) {
    var p = P.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    var side = p.images.slice(1, 3);
    var facts = [["Địa điểm", p.location], ["Chủ đầu tư", p.client], ["Năm", p.year], ["Lĩnh vực", L.field[p.field] + " · " + L.type[p.type]]]
      .filter(function (f) { return f[1]; });
    modal.querySelector(".m-content").innerHTML =
      '<div class="m-gallery"><img class="main" src="' + img(p.images[0]) + '" alt="' + esc(p.title) + '">' +
      (side.length ? '<div class="side">' + side.map(function (s) { return '<img src="' + img(s) + '" alt="" loading="lazy">'; }).join("") + "</div>" : "") + "</div>" +
      '<div class="m-body"><span class="eyebrow">DỰ ÁN TIÊU BIỂU</span><h2 id="mTitle">' + esc(p.title) + "</h2>" +
      '<div class="m-facts">' + facts.map(function (f) { return "<div><small>" + f[0] + "</small><b>" + esc(f[1]) + "</b></div>"; }).join("") + "</div>" +
      '<div class="m-cols"><div><h4>Tổng quan dự án</h4><p>' + esc(p.overview) + "</p>" + (p.result ? "<h4>Kết quả đạt được</h4><p>" + esc(p.result) + "</p>" : "") + "</div>" +
      "<div><h4>Phạm vi công việc</h4><ul>" + p.scope.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div></div>" +
      (p.images.length > 3 ? '<h4 style="margin-top:30px;font-size:.8rem;letter-spacing:.16em;color:var(--blue)">HÌNH ẢNH THỰC TẾ</h4><div class="m-gallery" style="grid-template-columns:repeat(3,1fr);padding:0">' + p.images.slice(3).map(function (s) { return '<img src="' + img(s) + '" alt="" loading="lazy" style="aspect-ratio:4/3">'; }).join("") + "</div>" : "") +
      '<p style="margin-top:34px"><a class="btn btn-primary" href="lien-he.html">Trao đổi về dự án tương tự <span class="arrow">→</span></a></p></div>';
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
      var subject = f.dataset.mailto;
      window.location.href = "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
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

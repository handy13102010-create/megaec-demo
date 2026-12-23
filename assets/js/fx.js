/* MEGA EC — hiệu ứng chuyển động: thanh tiến trình, tiêu đề chữ bay lên, vòng dự án 3D, câu chuyện dự án cuộn dính,
   danh sách dịch vụ mở/đóng, ảnh trôi chậm (parallax). Không dùng thư viện. */
(function () {
  "use strict";
  var M = window.MEGA || {}; var EN = !!M.EN;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Thanh tiến trình đọc + header ẩn khi cuộn xuống ---------- */
  var bar = document.createElement("div"); bar.className = "read-progress"; bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  var hdr = document.getElementById("siteHeader"), lastY = 0;
  var scrollers = [];
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    if (hdr && !hdr.classList.contains("menu-open")) hdr.classList.toggle("hide", y > lastY && y > 300);
    lastY = y;
    scrollers.forEach(function (fn) { fn(); });
  }
  window.addEventListener("scroll", function () { requestAnimationFrame(onScroll); }, { passive: true });
  window.addEventListener("resize", onScroll);

  /* ---------- Tiêu đề: từng chữ trượt lên ---------- */
  function splitWords(el) {
    if (el.dataset.split) return; el.dataset.split = 1;
    var i = 0;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var o = document.createElement("span"); o.className = "w";
            var s = document.createElement("span"); s.textContent = w; s.style.transitionDelay = (i++ * 45) + "ms";
            o.appendChild(s); frag.appendChild(o);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== "BR") walk(n);
      });
    })(el);
  }
  if (!reduce) {
    $$(".hero h1, .page-hero h1, .sec-head h2, .split h2, .story-title, .contact-big h2, .cta h2").forEach(splitWords);
    var hio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("words-in"); hio.unobserve(e.target); } });
    }, { threshold: .2 });
    $$("[data-split]").forEach(function (e) { hio.observe(e); });
  }

  /* ---------- Ảnh hiện dần theo đường cắt ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("clip-in"); cio.unobserve(e.target); } });
    }, { threshold: .15 });
    $$(".split .media, .svc-row .media, .acc-photo, .news img, .gallery-strip img, .proj .ph").forEach(function (e) { e.classList.add("clip"); cio.observe(e); });
    new MutationObserver(function () {
      $$(".proj .ph:not(.clip)").forEach(function (e) { e.classList.add("clip"); cio.observe(e); });
    }).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- Ảnh nền trang trôi chậm ---------- */
  var pbg = $(".page-hero img.bg");
  if (pbg && !reduce) scrollers.push(function () { var y = window.scrollY; if (y < innerHeight) pbg.style.transform = "translateY(" + y * .3 + "px) scale(1.08)"; });

  /* ---------- Băng chuyền dự án 3D: tự chạy, bấm mũi tên, vuốt hoặc kéo (không giữ trang khi cuộn) ---------- */
  var orbit = $("[data-orbit]");
  if (orbit && M.P) {
    var list = M.P.filter(function (p) { return p.featured; }).slice(0, 8);
    var ring = $(".orbit-ring", orbit), N = list.length, DUR = 5000;
    ring.innerHTML = list.map(function (p, k) {
      return '<button class="orbit-card" data-k="' + k + '" aria-label="' + esc(p.title) + '"><img src="' + M.img(p.images[0]) + '" alt="" loading="lazy" draggable="false"><span>' + esc(p.location || "") + (p.year ? " · " + esc(p.year) : "") + "</span></button>";
    }).join("");
    var cards = $$(".orbit-card", ring), dots = $(".orbit-dots", orbit);
    dots.innerHTML = list.map(function (p, k) { return '<button aria-label="' + esc(p.title) + '" data-k="' + k + '">' + String(k + 1).padStart(2, "0") + "</button>"; }).join("");
    orbit.style.setProperty("--dur", DUR / 1000 + "s");
    var tTitle = $(".orbit-title", orbit), tText = $(".orbit-text", orbit), tKick = $(".orbit-kicker", orbit), tNum = $(".orbit-num", orbit), tLink = $(".orbit-link", orbit);
    var cur = 0, timer = null, visible = false, hover = false;
    function layout() {
      var mobile = innerWidth < 920;
      cards.forEach(function (c, k) {
        var d = ((k - cur) % N + N) % N; if (d > N / 2) d -= N;
        var ad = Math.abs(d), show = ad <= 2;
        c.style.transform = "translateX(" + d * (mobile ? 46 : 58) + "%) translateZ(" + (-ad * 220) + "px) rotateY(" + (-Math.sign(d) * Math.min(ad, 2) * 28) + "deg)";
        c.style.opacity = show ? (ad === 0 ? 1 : ad === 1 ? .55 : .2) : 0;
        c.style.filter = ad ? "brightness(.6)" : "none";
        c.style.zIndex = 10 - ad;
        c.style.pointerEvents = show ? "auto" : "none";
        c.classList.toggle("front", ad === 0);
        c.tabIndex = ad === 0 ? 0 : -1;
      });
      var p = list[cur], box = $(".orbit-copy-in", orbit);
      box.classList.remove("swap"); void box.offsetWidth; box.classList.add("swap");
      tKick.textContent = (M.L.field[p.field] || "") + " / " + (M.L.type[p.type] || "");
      tTitle.textContent = p.title; tText.textContent = p.overview;
      tNum.textContent = String(cur + 1).padStart(2, "0") + " / " + String(N).padStart(2, "0");
      $$("button", dots).forEach(function (b, j) { b.classList.remove("on"); void b.offsetWidth; b.classList.toggle("on", j === cur); });
    }
    function go(k) { cur = ((k % N) + N) % N; layout(); restart(); }
    function restart() {
      clearTimeout(timer);
      var run = visible && !hover && !reduce;
      orbit.classList.toggle("paused", !run);
      if (run) timer = setTimeout(function () { go(cur + 1); }, DUR);
    }
    ring.addEventListener("click", function (e) {
      if (moved) return;
      var c = e.target.closest(".orbit-card"); if (!c) return;
      var k = +c.dataset.k; if (k === cur) M.open(list[k].id); else go(k);
    });
    tLink.addEventListener("click", function () { M.open(list[cur].id); });
    dots.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) go(+b.dataset.k); });
    $(".orbit-prev", orbit).addEventListener("click", function () { go(cur - 1); });
    $(".orbit-next", orbit).addEventListener("click", function () { go(cur + 1); });
    orbit.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") go(cur - 1); if (e.key === "ArrowRight") go(cur + 1); });
    var stage = $(".orbit-stage", orbit);
    stage.addEventListener("mouseenter", function () { hover = true; restart(); });
    stage.addEventListener("mouseleave", function () { hover = false; restart(); });
    var x0 = null, moved = false;
    stage.addEventListener("pointerdown", function (e) { x0 = e.clientX; moved = false; });
    stage.addEventListener("pointermove", function (e) { if (x0 !== null && Math.abs(e.clientX - x0) > 12) moved = true; });
    stage.addEventListener("pointerup", function (e) {
      if (x0 === null) return; var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
      setTimeout(function () { moved = false; }, 0);
    });
    stage.addEventListener("pointercancel", function () { x0 = null; });
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; restart(); }, { threshold: .35 }).observe(orbit);
    window.addEventListener("resize", layout);
    layout();
  }

  /* ---------- Câu chuyện dự án: ảnh toàn màn hình, cuộn dính ---------- */
  var story = $("[data-story]");
  if (story) {
    var slides = $$(".story-slide", story), texts = $$(".story-text", story), bars = $$(".story-progress i", story), counter = $(".story-counter", story);
    var S = slides.length;
    scrollers.push(function () {
      var r = story.getBoundingClientRect(), total = story.offsetHeight - innerHeight;
      var pr = clamp(-r.top / Math.max(1, total), 0, .9999), k = Math.floor(pr * S), local = pr * S - k;
      slides.forEach(function (s, j) { s.classList.toggle("on", j === k); if (j === k) s.style.setProperty("--z", (1.12 - local * .1).toFixed(3)); });
      texts.forEach(function (s, j) { s.classList.toggle("on", j === k); });
      bars.forEach(function (b, j) { b.style.setProperty("--p", j < k ? 1 : j === k ? local : 0); });
      if (counter) counter.textContent = String(k + 1).padStart(2, "0") + " / " + String(S).padStart(2, "0");
    });
  }

  /* ---------- Dịch vụ: mở/đóng, đổi ảnh ---------- */
  $$("[data-accordion]").forEach(function (acc) {
    var items = $$(".acc-item", acc), photos = $$(".acc-photo img", acc.parentNode);
    function open(k) {
      items.forEach(function (it, j) { it.classList.toggle("open", j === k); $("button", it).setAttribute("aria-expanded", j === k); });
      photos.forEach(function (im, j) { im.classList.toggle("on", j === k); });
    }
    items.forEach(function (it, k) { $("button", it).addEventListener("click", function () { open(k); }); });
    open(0);
  });

  /* ---------- Thẻ dự án nghiêng nhẹ theo chuột ---------- */
  if (!reduce && matchMedia("(hover: hover)").matches) {
    document.addEventListener("mousemove", function (e) {
      var c = e.target.closest && e.target.closest(".proj .ph");
      $$(".proj .ph.tilt").forEach(function (x) { if (x !== c) { x.classList.remove("tilt"); x.style.transform = ""; } });
      if (!c) return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.classList.add("tilt"); c.style.transform = "perspective(900px) rotateY(" + x * 6 + "deg) rotateX(" + -y * 6 + "deg)";
    });
  }

  onScroll();
})();

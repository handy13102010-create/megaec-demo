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

  /* ---------- Vòng dự án 3D (cuộn để xoay) ---------- */
  var orbit = $("[data-orbit]");
  if (orbit && M.P) {
    var list = M.P.filter(function (p) { return p.featured; }).slice(0, 8);
    var ring = $(".orbit-ring", orbit), N = list.length, step = 360 / N;
    ring.innerHTML = list.map(function (p, k) {
      return '<button class="orbit-card" data-id="' + p.id + '" style="--i:' + k + '"><img src="' + M.img(p.images[0]) + '" alt="' + esc(p.title) + '" loading="lazy"><span>' + esc(p.location || "") + (p.year ? " · " + esc(p.year) : "") + "</span></button>";
    }).join("");
    var cards = $$(".orbit-card", ring);
    var dots = $(".orbit-dots", orbit);
    dots.innerHTML = list.map(function (p, k) { return '<button aria-label="' + esc(p.title) + '" data-k="' + k + '">' + String(k + 1).padStart(2, "0") + "</button>"; }).join("");
    var tTitle = $(".orbit-title", orbit), tText = $(".orbit-text", orbit), tKick = $(".orbit-kicker", orbit), tNum = $(".orbit-num", orbit), tLink = $(".orbit-link", orbit);
    var cur = -1;
    function setCopy(k) {
      if (k === cur) return; cur = k; var p = list[k];
      var box = $(".orbit-copy-in", orbit); box.classList.remove("swap"); void box.offsetWidth; box.classList.add("swap");
      tKick.textContent = (M.L.field[p.field] || "") + " / " + (M.L.type[p.type] || "");
      tTitle.textContent = p.title; tText.textContent = p.overview; tNum.textContent = String(k + 1).padStart(2, "0") + " / " + String(N).padStart(2, "0");
      tLink.dataset.id = p.id;
      $$("button", dots).forEach(function (b, j) { b.classList.toggle("on", j === k); });
    }
    function spin() {
      var r = orbit.getBoundingClientRect(), total = orbit.offsetHeight - innerHeight;
      var pr = clamp(-r.top / Math.max(1, total), 0, 1);
      var a = pr * (N - 1) * step;
      var R = Math.min(560, Math.max(300, ring.offsetWidth * .62));
      cards.forEach(function (c, k) {
        var ang = k * step - a, rad = ang * Math.PI / 180, front = (Math.cos(rad) + 1) / 2;
        c.style.transform = "rotateY(" + ang + "deg) translateZ(" + R + "px)";
        c.style.opacity = (.18 + front * .82).toFixed(3);
        c.style.zIndex = Math.round(front * 100);
        c.classList.toggle("front", front > .97);
      });
      setCopy(clamp(Math.round(pr * (N - 1)), 0, N - 1));
    }
    scrollers.push(spin); spin();
    ring.addEventListener("click", function (e) { var c = e.target.closest(".orbit-card"); if (c) M.open(c.dataset.id); });
    tLink.addEventListener("click", function () { M.open(tLink.dataset.id); });
    dots.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var total = orbit.offsetHeight - innerHeight, top = orbit.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top + total * (+b.dataset.k / (N - 1)) + 2, behavior: "smooth" });
    });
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

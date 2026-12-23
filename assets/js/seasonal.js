/* MEGA EC — hiệu ứng mùa lễ, tự bật theo lịch:
     Noel      15/12 – 26/12   tuyết rơi có chiều sâu + dây đèn nhấp nháy trên đầu trang
     Tết Tây   27/12 – 05/01   pháo hoa màu MEGA EC ở màn hình đầu + đếm ngược tới 00:00 ngày 1/1
     Tết Ta    23 tháng Chạp – mùng 10 tháng Giêng   hoa mai, hoa đào bay + đèn lồng đỏ
   Xem thử bất kỳ ngày nào: thêm ?le=noel, ?le=tet-tay hoặc ?le=tet-ta vào địa chỉ. ?le=tat để tắt.
   Người xem tắt được bằng nút trên lời chúc (nhớ trong trình duyệt). */
(function () {
  "use strict";
  var EN = (document.documentElement.lang || "vi").indexOf("en") === 0;
  var TET = { 2027: "2027-02-06", 2028: "2028-01-26", 2029: "2029-02-13", 2030: "2030-02-03", 2031: "2031-01-23" };
  var CAN_CHI = { 2027: ["Đinh Mùi", "Year of the Goat"], 2028: ["Mậu Thân", "Year of the Monkey"], 2029: ["Kỷ Dậu", "Year of the Rooster"], 2030: ["Canh Tuất", "Year of the Dog"], 2031: ["Tân Hợi", "Year of the Pig"] };
  var now = new Date();
  var q = (location.search.match(/[?&]le=([a-z-]+)/) || [])[1];
  function day(s) { var d = new Date(s + "T00:00:00"); return d; }
  function inRange(a, b) { return now >= a && now < b; }
  function pick() {
    var y = now.getFullYear(), m = now.getMonth() + 1;
    for (var ty in TET) { var t = day(TET[ty]); if (inRange(new Date(t - 7 * 864e5), new Date(+t + 10 * 864e5))) return ["tet-ta", +ty]; }
    if (m === 12 && now.getDate() >= 15 && now.getDate() <= 26) return ["noel", y];
    if ((m === 12 && now.getDate() >= 27) || (m === 1 && now.getDate() <= 5)) return ["tet-tay", m === 12 ? y + 1 : y];
    return null;
  }
  var mode = q === "tat" ? null : q ? [q, q === "tet-tay" && now.getMonth() === 11 ? now.getFullYear() + 1 : q === "tet-ta" ? (+Object.keys(TET).filter(function (y) { return day(TET[y]) > now - 20 * 864e5; })[0] || 2027) : now.getFullYear()] : pick();
  if (!mode) return;
  var KIND = mode[0], YEAR = mode[1];
  if (!q && localStorage.getItem("megaSeasonOff") === KIND + YEAR) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- lời chúc ---------- */
  var TXT = {
    "noel": [EN ? "Merry Christmas" : "Giáng sinh an lành", EN ? "Warm wishes from everyone at MEGA EC for a safe and peaceful season." : "MEGA EC chúc Quý khách hàng, đối tác một mùa Giáng sinh an lành, ấm áp."],
    "tet-tay": [EN ? "Happy New Year " + YEAR : "Chúc mừng năm mới " + YEAR, EN ? "Thank you for building with us. Here's to a safe, successful " + YEAR + "." : "Cảm ơn Quý đối tác đã đồng hành. Chúc một năm " + YEAR + " an toàn, thành công."],
    "tet-ta": [EN ? "Happy Lunar New Year" : "Chúc mừng năm mới " + (CAN_CHI[YEAR] ? CAN_CHI[YEAR][0] : ""), EN ? (CAN_CHI[YEAR] ? CAN_CHI[YEAR][1] + " · " : "") + "Wishing you health, peace and prosperity." : "An khang thịnh vượng · Vạn sự như ý. MEGA EC kính chúc Quý khách hàng, đối tác năm mới bình an."]
  }[KIND];
  if (!TXT) return;
  var root = document.createElement("div"); root.className = "season season-" + KIND; root.setAttribute("aria-hidden", "true");
  document.body.appendChild(root);
  var card = document.createElement("div"); card.className = "season-card season-card-" + KIND; card.setAttribute("role", "status");
  card.innerHTML = '<span class="season-mark">' + (KIND === "noel" ? "✦" : KIND === "tet-tay" ? YEAR : (EN ? "春" : "Tết")) + '</span><div><b>' + TXT[0] + '</b><p>' + TXT[1] + '</p><span class="season-count"></span></div><button type="button" aria-label="' + (EN ? "Turn off holiday effect" : "Tắt hiệu ứng lễ") + '" title="' + (EN ? "Turn off" : "Tắt hiệu ứng") + '">×</button>';
  document.body.appendChild(card);
  setTimeout(function () { card.classList.add("in"); }, 1200);
  var hideT = setTimeout(function () { card.classList.add("mini"); }, 11000);
  card.addEventListener("mouseenter", function () { card.classList.remove("mini"); clearTimeout(hideT); });
  card.querySelector("button").addEventListener("click", function () {
    localStorage.setItem("megaSeasonOff", KIND + YEAR); card.remove(); root.remove(); stop = true;
  });
  var stop = false;

  /* đếm ngược tới giao thừa dương lịch */
  if (KIND === "tet-tay") {
    var target = new Date(YEAR, 0, 1), cnt = card.querySelector(".season-count");
    (function tick() {
      var s = Math.floor((target - new Date()) / 1000);
      if (s > 0) { var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60;
        cnt.textContent = (EN ? "Countdown: " : "Còn ") + (d ? d + (EN ? "d " : " ngày ") : "") + String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(ss).padStart(2, "0"); setTimeout(tick, 1000); }
      else cnt.textContent = "";
    })();
  }
  if (reduce) return;

  /* ---------- canvas dùng chung ---------- */
  var cv = document.createElement("canvas"); cv.className = "season-canvas"; root.appendChild(cv);
  var ctx = cv.getContext("2d"), W = 0, H = 0, DPR = Math.min(1.5, window.devicePixelRatio || 1);
  function size() { W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  size(); addEventListener("resize", size);
  var mouseX = .5; addEventListener("pointermove", function (e) { mouseX = e.clientX / W; }, { passive: true });
  var R = Math.random, last = performance.now(), loop;
  function run(fn) { loop = fn; requestAnimationFrame(function f(t) { if (stop) return; if (!document.hidden) { var dt = Math.min(50, t - last); fn(dt, t); } last = t; requestAnimationFrame(f); }); }
  var small = W < 720;

  /* ================= NOEL: tuyết 3 lớp + dây đèn ================= */
  if (KIND === "noel") {
    var flakes = [], NF = small ? 70 : 150;
    for (var i = 0; i < NF; i++) flakes.push(newFlake(true));
    function newFlake(any) { var z = R(); return { x: R() * W, y: any ? R() * H : -10, z: z, r: .8 + z * 2.6, v: 20 + z * 55, ph: R() * 6.28, sw: .4 + R() }; }
    run(function (dt, t) {
      ctx.clearRect(0, 0, W, H);
      var wind = (mouseX - .5) * 40;
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v * dt / 1000; f.x += (Math.sin(t / 1000 * f.sw + f.ph) * 14 + wind * f.z) * dt / 1000;
        if (f.y > H + 10) flakes[i] = newFlake(false); if (f.x < -10) f.x = W + 10; if (f.x > W + 10) f.x = -10;
        ctx.globalAlpha = .35 + f.z * .55;
        if (f.z > .85) { var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 2.2); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(1, "rgba(200,225,255,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 2.2, 0, 6.283); ctx.fill(); }
        else { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    });
    /* dây đèn treo ở mép trên màn hình đầu tiên */
    var lights = document.createElement("div"); lights.className = "season-lights";
    var n = Math.round(innerWidth / 46), cols = ["#ffcf4a", "#5aa9ff", "#ff5d5d", "#7cf0b0", "#ffffff"], html = '<svg viewBox="0 0 1000 40" preserveAspectRatio="none"><path d="M0,6 Q250,34 500,8 T1000,6" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>';
    for (var k = 0; k < n; k++) { var x = (k + .5) / n, y = 6 + Math.abs(Math.sin(x * Math.PI * 2)) * 18; html += '<i style="left:' + (x * 100) + '%;top:' + y + 'px;--c:' + cols[k % cols.length] + ';animation-delay:' + (R() * 2).toFixed(2) + 's"></i>'; }
    lights.innerHTML = html; var hero = document.querySelector(".hero, .page-hero"); if (hero) hero.appendChild(lights);
  }

  /* ================= TẾT TÂY: pháo hoa ở màn hình đầu ================= */
  if (KIND === "tet-tay") {
    var rockets = [], sparks = [], nextAt = 0, COL = ["#5aa9ff", "#1450e6", "#ffcf4a", "#ffffff", "#9fd0ff", "#ff7a59"];
    function launch() {
      var x = W * (.15 + R() * .7);
      rockets.push({ x: x, y: H, vx: (R() - .5) * 60, vy: -(H * .9 + R() * H * .35), ty: H * (.12 + R() * .3), c: COL[Math.floor(R() * COL.length)], trail: [] });
    }
    function burst(r) {
      var n = small ? 50 : 90, ring = R() < .35, c2 = COL[Math.floor(R() * COL.length)];
      for (var i = 0; i < n; i++) {
        var a = i / n * 6.283, sp = ring ? 210 : 60 + R() * 200;
        sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, decay: .45 + R() * .35, c: i % 3 ? r.c : c2, tw: R() < .3 });
      }
    }
    run(function (dt, t) {
      var dts = dt / 1000, onHero = scrollY < H * .9;
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      if (onHero && t > nextAt) { launch(); if (R() < .3) launch(); nextAt = t + 700 + R() * 1100; }
      for (var i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i]; r.vy += 520 * dts; r.x += r.vx * dts; r.y += r.vy * dts;
        ctx.fillStyle = r.c; ctx.beginPath(); ctx.arc(r.x, r.y, 2, 0, 6.283); ctx.fill();
        if (r.vy >= 0 || r.y <= r.ty) { burst(r); rockets.splice(i, 1); }
      }
      for (var j = sparks.length - 1; j >= 0; j--) {
        var s = sparks[j]; s.vx *= .985; s.vy = s.vy * .985 + 90 * dts; s.x += s.vx * dts; s.y += s.vy * dts; s.life -= s.decay * dts;
        if (s.life <= 0) { sparks.splice(j, 1); continue; }
        ctx.globalAlpha = s.tw ? s.life * (.5 + .5 * Math.sin(t / 40 + j)) : s.life;
        ctx.fillStyle = s.c; ctx.beginPath(); ctx.arc(s.x, s.y, 1.6, 0, 6.283); ctx.fill();
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    });
  }

  /* ================= TẾT TA: hoa mai, hoa đào + đèn lồng ================= */
  if (KIND === "tet-ta") {
    function flowerSprite(petal, center) {
      var c = document.createElement("canvas"); c.width = c.height = 64; var g = c.getContext("2d"); g.translate(32, 32);
      for (var i = 0; i < 5; i++) { g.rotate(6.283 / 5); g.beginPath(); g.ellipse(0, -13, 9, 14, 0, 0, 6.283); var gr = g.createLinearGradient(0, -27, 0, 0); gr.addColorStop(0, petal[0]); gr.addColorStop(1, petal[1]); g.fillStyle = gr; g.fill(); }
      g.fillStyle = center; g.beginPath(); g.arc(0, 0, 5, 0, 6.283); g.fill();
      for (var k = 0; k < 10; k++) { var a = k / 10 * 6.283; g.fillStyle = "#b8860b"; g.beginPath(); g.arc(Math.cos(a) * 8, Math.sin(a) * 8, 1.3, 0, 6.283); g.fill(); }
      return c;
    }
    function petalSprite(col) { var c = document.createElement("canvas"); c.width = 40; c.height = 40; var g = c.getContext("2d"); g.translate(20, 20); g.beginPath(); g.ellipse(0, 0, 8, 14, 0, 0, 6.283); g.fillStyle = col; g.fill(); return c; }
    var SPR = [flowerSprite(["#ffe680", "#ffc107"], "#e08a00"), flowerSprite(["#ffd9e6", "#ff8fb3"], "#d94c7c"), petalSprite("#ffd34d"), petalSprite("#ffb3c9")];
    var items = [], NI = small ? 26 : 48;
    function newItem(any) { var z = R(); return { x: R() * W, y: any ? R() * H : -30, z: z, s: 12 + z * 22, v: 28 + z * 48, rot: R() * 6.28, vr: (R() - .5) * 1.6, ph: R() * 6.28, sp: SPR[Math.floor(R() * SPR.length)] }; }
    for (var i = 0; i < NI; i++) items.push(newItem(true));
    run(function (dt, t) {
      ctx.clearRect(0, 0, W, H); var wind = (mouseX - .5) * 30 + 12;
      for (var i = 0; i < items.length; i++) {
        var p = items[i]; p.y += p.v * dt / 1000; p.x += (Math.sin(t / 900 + p.ph) * 22 + wind * p.z) * dt / 1000; p.rot += p.vr * dt / 1000;
        if (p.y > H + 30) items[i] = newItem(false); if (p.x > W + 30) p.x = -30; if (p.x < -30) p.x = W + 30;
        ctx.save(); ctx.globalAlpha = .55 + p.z * .45; ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, .75 + .25 * Math.sin(t / 400 + p.ph)); ctx.drawImage(p.sp, -p.s / 2, -p.s / 2, p.s, p.s); ctx.restore();
      }
    });
    var hero2 = document.querySelector(".hero, .page-hero");
    if (hero2) {
      var lan = document.createElement("div"); lan.className = "season-lanterns";
      lan.innerHTML = [0, 1, 2].map(function (k) { return '<span class="lantern l' + k + '"><i></i><b>' + (EN ? ["福", "春", "安"][k] : ["Phúc", "Xuân", "An"][k]) + "</b></span>"; }).join("");
      hero2.appendChild(lan);
    }
  }
})();

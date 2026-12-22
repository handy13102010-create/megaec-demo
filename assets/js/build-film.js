/* MEGA EC – Phim dựng TBA 220kV Vĩnh Lộc (Bà Quẹo): từ bãi đất trống đến đóng điện.
   Vẽ bằng canvas, lặp 33 giây. Không cần thư viện.
   Trang dùng: <canvas data-build-film data-photo="assets/img/vinh-loc-1.webp"></canvas>
   Hàm MegaBuildFilm.create(canvas, {lang, photo, fixed}) trả về {render(t), start(), stop()}. */
(function (root) {
  "use strict";
  var W = 1920, H = 1080, TOTAL = 33;
  var COLS = [1040, 1300, 1560, 1820], TOP = 390, MID = 520, BASE = 722, FY = 880;
  var TXT = {
    vi: {
      tag: "TBA 220kV VĨNH LỘC · BÀ QUẸO", banner: "MEGA EC · ENGINEERING · CONSTRUCTION", banner2: "CÔNG TRƯỜNG TBA 220kV VĨNH LỘC",
      sign: "NHÀ GIS 220/110kV", progress: "Tiến độ",
      stages: ["Hiện trạng: bãi đất trống (ảnh thực tế)", "Khảo sát, định vị mặt bằng", "Đào móng, đổ bê tông móng",
        "Dựng cột và xà thép 220kV", "Lắp máy biến áp 220kV", "Xây nhà GIS, lắp thiết bị GIS", "Kéo dây, đấu nối thiết bị", "Đóng điện thành công", "Hoàn thành TBA 220kV Vĩnh Lộc"],
      kc: "Lễ khởi công 02/04/2024 · ảnh thực tế", ec: "Ép cọc móng tại công trường · ảnh thực tế", crew: "Đội thi công MEGA EC"
    },
    en: {
      tag: "220kV VINH LOC SUBSTATION · HCMC", banner: "MEGA EC · ENGINEERING · CONSTRUCTION", banner2: "220kV VINH LOC SUBSTATION SITE",
      sign: "220/110kV GIS BUILDING", progress: "Progress",
      stages: ["Today: an empty gravel lot (real photo)", "Survey and setting-out", "Excavation and concrete footings",
        "Erecting the 220kV steel gantries", "Setting the 220kV transformer", "GIS building and GIS switchgear", "Stringing and connecting equipment", "Energised", "220kV Vinh Loc substation completed"],
      kc: "Groundbreaking, 2 April 2024 · real photo", ec: "Pile driving on site · real photo", crew: "MEGA EC site crew"
    }
  };
  var ST = [0, 3, 6, 10, 14.5, 17.6, 21.6, 24.6, 27.2];

  function cl(v, a, b) { return v < a ? a : v > b ? b : v; }
  function seg(t, a, b) { return cl((t - a) / (b - a), 0, 1); }
  function ez(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function lp(a, b, k) { return a + (b - a) * k; }
  function mixc(a, b, k) { return [lp(a[0], b[0], k), lp(a[1], b[1], k), lp(a[2], b[2], k)]; }
  function rgb(c, a) { return "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + (a == null ? 1 : a) + ")"; }
  function rnd(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function line(c, x1, y1, x2, y2) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }

  var STEEL = "#6f7d8f", STEEL_D = "#556273", AMBER = [246, 178, 40], SUIT = "#1d3266", SUIT_D = "#152650", TRIM = "#2a7bff";

  /* ---------- static background (city, fence, gravel) ---------- */
  function buildBg(scale) {
    var cv = document.createElement("canvas");
    cv.width = Math.round(W * scale); cv.height = Math.round(H * scale);
    var c = cv.getContext("2d"); c.scale(scale, scale);
    var i, bx, bw, bh;
    for (i = 0; i < 64; i++) { // far city haze
      bw = 46 + rnd(i) * 80; bx = i * 31 - 40 + rnd(i + 9) * 18; bh = 70 + rnd(i + 3) * 190;
      c.fillStyle = rgb(mixc([170, 188, 208], [198, 212, 226], rnd(i + 5))); c.fillRect(bx, 645 - bh, bw, bh + 10);
    }
    // two apartment towers (as in the real site photo)
    [[740, 900], [950, 1110]].forEach(function (tw, k) {
      var x0 = tw[0], x1 = tw[1], top = 318 + k * 6;
      c.fillStyle = "#eef0ec"; c.fillRect(x0, top, x1 - x0, 650 - top);
      c.fillStyle = "#e0b544"; c.fillRect(x0 + 16, top + 10, 16, 650 - top); c.fillRect(x1 - 32, top + 10, 16, 650 - top);
      c.fillStyle = "#79b35d"; c.fillRect(x0, top, x1 - x0, 10);
      for (var r = top + 24; r < 640; r += 13) {
        c.fillStyle = "rgba(120,165,140,.55)"; c.fillRect(x0 + 36, r, x1 - x0 - 72, 4);
        c.fillStyle = "rgba(110,130,150,.35)"; c.fillRect(x0 + 36, r + 5, x1 - x0 - 72, 3);
      }
    });
    for (i = 0; i < 46; i++) { // low shophouses
      bw = 50 + rnd(i + 40) * 70; bx = i * 44 - 30; bh = 34 + rnd(i + 70) * 90;
      var col = [[238, 236, 228], [214, 224, 236], [232, 222, 206], [205, 214, 222], [242, 242, 240]][Math.floor(rnd(i + 2) * 5)];
      c.fillStyle = rgb(col); c.fillRect(bx, 645 - bh, bw, bh + 10);
      c.fillStyle = "rgba(90,110,130,.28)";
      for (var wy = 645 - bh + 10; wy < 630; wy += 18) for (var wx = bx + 8; wx < bx + bw - 12; wx += 16) c.fillRect(wx, wy, 8, 7);
      if (rnd(i + 11) > .6) { c.fillStyle = "#c4643c"; c.beginPath(); c.moveTo(bx - 4, 645 - bh); c.lineTo(bx + bw / 2, 645 - bh - 16); c.lineTo(bx + bw + 4, 645 - bh); c.fill(); }
    }
    for (i = 0; i < 26; i++) { // trees
      var tx = 30 + i * 76 + rnd(i + 21) * 30, ty = 640 - rnd(i + 33) * 14, tr = 18 + rnd(i + 44) * 18;
      c.fillStyle = rgb(mixc([88, 140, 86], [120, 166, 104], rnd(i + 55)));
      c.beginPath(); c.arc(tx, ty, tr, 0, 7); c.arc(tx + tr * .8, ty + 4, tr * .8, 0, 7); c.arc(tx - tr * .7, ty + 6, tr * .7, 0, 7); c.fill();
    }
    // site fence (corrugated sheets)
    c.fillStyle = "#d6dbe2"; c.fillRect(0, 642, W, 62);
    c.fillStyle = "rgba(120,130,145,.18)"; for (bx = 0; bx < W; bx += 9) c.fillRect(bx, 642, 3, 62);
    c.fillStyle = "#a9b2bd"; c.fillRect(0, 640, W, 4);
    c.fillStyle = "#8f99a6"; for (bx = 20; bx < W; bx += 140) c.fillRect(bx, 636, 5, 68);
    // ground (gravel)
    var g = c.createLinearGradient(0, 700, 0, H); g.addColorStop(0, "#a9adb1"); g.addColorStop(1, "#7e8389");
    c.fillStyle = g; c.fillRect(0, 700, W, H - 700);
    for (i = 0; i < 7000; i++) {
      var y = 702 + Math.pow(rnd(i * 3 + 1), .8) * (H - 702), x = rnd(i * 3 + 2) * W, s = .6 + (y - 700) / 380 * 2.2 * rnd(i * 3 + 3);
      c.fillStyle = rnd(i + 7) > .5 ? "rgba(225,228,230,.55)" : "rgba(70,74,80,.35)";
      c.fillRect(x, y, s * 1.6, s);
    }
    return cv;
  }

  /* ---------- parts ---------- */
  function lattice(c, x, yTop, yBot, w1, w2) {
    var h = yBot - yTop; if (h <= 2) return;
    function half(y) { return lp(w1, w2, (yBot - y) / (BASE - TOP + 60)) / 2; }
    c.strokeStyle = STEEL; c.lineWidth = 3.2;
    line(c, x - half(yBot), yBot, x - half(yTop), yTop); line(c, x + half(yBot), yBot, x + half(yTop), yTop);
    c.lineWidth = 1.5; c.strokeStyle = STEEL_D; c.beginPath();
    var y = yBot, s = 1;
    while (y - 24 > yTop) { var y2 = y - 24; c.moveTo(x - s * half(y), y); c.lineTo(x + s * half(y2), y2); s = -s; y = y2; }
    c.stroke(); c.lineWidth = 3; c.strokeStyle = STEEL; line(c, x - half(yTop), yTop, x + half(yTop), yTop);
  }
  function beam(c, x1, x2, y, h) {
    c.strokeStyle = STEEL; c.lineWidth = 3; line(c, x1, y, x2, y); line(c, x1, y + h, x2, y + h);
    c.lineWidth = 1.4; c.strokeStyle = STEEL_D; c.beginPath();
    for (var x = x1, s = 0; x < x2 - 1; x += h, s ^= 1) { c.moveTo(x, s ? y : y + h); c.lineTo(Math.min(x + h, x2), s ? y + h : y); }
    c.stroke(); c.lineWidth = 3; c.strokeStyle = STEEL; line(c, x1, y, x1, y + h); line(c, x2, y, x2, y + h);
  }
  function insulator(c, x, y1, n, s) {
    c.strokeStyle = "#7a8390"; c.lineWidth = 1.5; line(c, x, y1, x, y1 + n * 4.4 * s);
    c.fillStyle = "#b87455";
    for (var i = 0; i < n; i++) { c.beginPath(); c.ellipse(x, y1 + 3 + i * 4.4 * s, 5 * s, 1.8 * s, 0, 0, 7); c.fill(); }
  }
  function wirePts(x1, y1, x2, y2, sag, u) { return [lp(x1, x2, u), lp(y1, y2, u) + sag * 4 * u * (1 - u)]; }
  function wire(c, w, k) {
    if (k <= 0) return;
    c.beginPath();
    for (var i = 0; i <= 40 * k; i++) { var p = wirePts(w[0], w[1], w[2], w[3], w[4], Math.min(i / 40, k)); if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }
    var e = wirePts(w[0], w[1], w[2], w[3], w[4], k); c.lineTo(e[0], e[1]); c.stroke();
  }
  // conductor spans: x1,y1,x2,y2,sag,start
  var WIRES = [], DROPS = [];
  (function () {
    var t0 = 21.7, n = 0;
    function add(x1, y1, x2, y2, sag, ph) { for (var p = 0; p < ph; p++) WIRES.push([x1, y1 + p * 9, x2, y2 + p * 9, sag, t0 + (n++) * .11]); }
    add(-60, 330, COLS[0], TOP + 42, 46, 3);
    for (var j = 0; j < 3; j++) add(COLS[j], TOP + 42, COLS[j + 1], TOP + 42, 30, 3);
    add(COLS[3], TOP + 42, 1990, 318, 26, 3);
    for (j = 0; j < 3; j++) add(COLS[j], MID + 36, COLS[j + 1], MID + 36, 12, 2);
    for (j = 0; j < 4; j++) WIRES.push([j ? COLS[j - 1] : -60, j ? TOP - 56 : 270, COLS[j], TOP - 56, 12, 21.5 + j * .1]);
    WIRES.push([COLS[3], TOP - 56, 1990, 262, 10, 21.9]);
    [1245, 1300, 1355].forEach(function (x, i) { DROPS.push([1270 + i * 30, MID + 36, x, 616, 16, 23.2 + i * .15]); });
  })();

  function pad(c, x, k, w) {
    if (k <= 0) return; var h = 22 * k;
    c.fillStyle = "#c9cbc8"; c.fillRect(x - w / 2, BASE + 18 - h, w, h);
    c.fillStyle = "#e3e4e1"; c.beginPath(); c.moveTo(x - w / 2, BASE + 18 - h); c.lineTo(x - w / 2 + 8, BASE + 12 - h); c.lineTo(x + w / 2 + 8, BASE + 12 - h); c.lineTo(x + w / 2, BASE + 18 - h); c.fill();
  }
  function slab(c, x0, x1, y, h, k) {
    if (k <= 0) return; var hh = h * k;
    c.fillStyle = "#c4c6c3"; c.fillRect(x0, y - hh, x1 - x0, hh);
    c.fillStyle = "#e2e3df"; c.beginPath(); c.moveTo(x0, y - hh); c.lineTo(x0 + 14, y - hh - 12); c.lineTo(x1 + 14, y - hh - 12); c.lineTo(x1, y - hh); c.fill();
  }
  function transformer(c, cx, by, bush) {
    // radiators
    c.fillStyle = "#a3b0bf"; c.fillRect(cx - 142, by - 124, 40, 108); c.fillRect(cx + 102, by - 124, 40, 108);
    c.fillStyle = "#7f8d9d"; for (var x = 0; x < 40; x += 6) { c.fillRect(cx - 142 + x, by - 124, 2, 108); c.fillRect(cx + 102 + x, by - 124, 2, 108); }
    // body
    var g = c.createLinearGradient(cx - 100, 0, cx + 100, 0); g.addColorStop(0, "#8e9cad"); g.addColorStop(.45, "#b4c0cd"); g.addColorStop(1, "#8492a3");
    c.fillStyle = g; c.fillRect(cx - 100, by - 140, 200, 134);
    c.fillStyle = "#6d7a8a"; c.fillRect(cx - 106, by - 148, 212, 10); c.fillRect(cx - 112, by - 8, 224, 8);
    c.fillStyle = "rgba(255,255,255,.18)"; for (var r = 0; r < 4; r++) c.fillRect(cx - 96, by - 118 + r * 28, 192, 3);
    c.fillStyle = "#1450e6"; c.fillRect(cx - 34, by - 90, 68, 26);
    c.fillStyle = "#fff"; c.font = "700 13px 'Be Vietnam Pro', sans-serif"; c.textAlign = "center"; c.fillText("220kV", cx, by - 72);
    // conservator
    c.fillStyle = "#7d8a9a"; c.fillRect(cx - 50, by - 168, 6, 22); c.fillRect(cx + 30, by - 168, 6, 22);
    rr(c, cx - 78, by - 192, 140, 26, 13); c.fillStyle = "#98a5b4"; c.fill();
    // bushings
    if (bush > 0) [-55, 0, 55].forEach(function (dx, i) {
      var hgt = 92 * ez(cl(bush * 1.6 - i * .3, 0, 1)); if (hgt <= 0) return;
      c.fillStyle = "#6d7a8a"; c.fillRect(cx + dx - 9, by - 154, 18, 8);
      c.fillStyle = "#b56f4e";
      for (var y = 0; y < hgt - 6; y += 7) { c.beginPath(); c.ellipse(cx + dx, by - 156 - y, 9 - y / 30, 3.4, 0, 0, 7); c.fill(); }
      c.fillStyle = "#c9ced4"; c.fillRect(cx + dx - 3, by - 156 - hgt, 6, 10);
    });
  }
  function gisUnit(c, x, base, a) { // one GIS bay: breaker tank, bus tubes, local control cabinet
    c.globalAlpha = a;
    c.fillStyle = "#9aa6b3"; rr(c, x, base - 96, 18, 96, 8); c.fill();
    c.fillStyle = "#b9c3cd"; rr(c, x + 3, base - 92, 5, 88, 2); c.fill();
    c.fillStyle = "#8a96a3"; c.fillRect(x - 6, base - 112, 30, 12); c.fillRect(x + 7, base - 124, 4, 14);
    c.fillStyle = "#c9a227"; c.fillRect(x + 4, base - 60, 10, 5);
    c.fillStyle = "#e6eaee"; c.fillRect(x + 22, base - 54, 14, 54); c.fillStyle = "#2fbf71"; c.fillRect(x + 26, base - 46, 3, 3);
    c.globalAlpha = 1;
  }
  function house(c, t, lang) {
    var k = ez(seg(t, 17.7, 19.3)); if (k <= 0) return;
    var x0 = 1604, x1 = 1896, base = FY - 14, hgt = 200, top = base - hgt * k, bay = 1772;
    if (t < 21.2) { // scaffold
      c.strokeStyle = "rgba(90,100,112,.8)"; c.lineWidth = 2;
      for (var sx = x0 - 10; sx <= x1 + 12; sx += 49) line(c, sx, base + 4, sx, base - hgt - 26);
      for (var sy = base - 24; sy > base - hgt - 30; sy -= 38) line(c, x0 - 12, sy, x1 + 12, sy);
    }
    // GIS hall (left, tall open bay while the switchgear goes in) and two-storey block (right)
    c.fillStyle = "#3a4a5c"; c.fillRect(x0, top, bay - x0, base - top);
    c.fillStyle = "#eef1f5"; c.fillRect(bay, top, x1 - bay, base - top); c.fillRect(x0, top, 8, base - top);
    if (k < 1) { c.fillStyle = "rgba(150,140,130,.25)"; for (var by = base - 6; by > top; by -= 10) c.fillRect(bay, by, x1 - bay, 1.5); }
    if (k >= 1) {
      c.fillStyle = "#8f9aa6"; c.fillRect(x0 + 8, base - hgt + 18, bay - x0 - 8, 5); // overhead crane rail
      for (var i = 0; i < 4; i++) gisUnit(c, x0 + 20 + i * 38 + (1 - seg(t, 19.0 + i * .4, 19.5 + i * .4)) * 50, base, seg(t, 19.0 + i * .4, 19.5 + i * .4));
      var gl = seg(t, 20.6, 21.1); // glazing closes the hall
      if (gl > 0) { c.fillStyle = "rgba(150,195,235," + .42 * gl + ")"; c.fillRect(x0 + 8, top, bay - x0 - 8, base - top); c.fillStyle = "rgba(255,255,255," + .5 * gl + ")"; for (var m = x0 + 40; m < bay; m += 40) c.fillRect(m, top, 2, base - top); }
      c.fillStyle = "#5d7690"; for (var w = 0; w < 2; w++) { c.fillRect(bay + 18 + w * 48, base - 160, 36, 26); c.fillRect(bay + 18 + w * 48, base - 100, 36, 26); }
      c.fillStyle = "#4b5d70"; c.fillRect(x1 - 30, base - 62, 24, 62);
      c.fillStyle = "#1450e6"; c.fillRect(bay, base - 122, x1 - bay, 7);
    }
    var rk = seg(t, 20.4, 20.9);
    if (rk > 0) { c.fillStyle = rgb([16, 42, 96], rk); c.fillRect(x0 - 12, base - hgt - 14, x1 - x0 + 24, 16); }
    var sk = seg(t, 20.8, 21.3);
    if (sk > 0) {
      c.fillStyle = rgb([6, 18, 48], sk); c.fillRect(x0 + 16, base - hgt + 28, 150, 22);
      c.fillStyle = rgb([255, 255, 255], sk); c.font = "700 11px 'Be Vietnam Pro', sans-serif"; c.textAlign = "center";
      c.fillText(TXT[lang].sign, x0 + 91, base - hgt + 43);
    }
  }
  function crane(c, dx, hook, load) {
    var px = 1522 + dx, py = 812;
    // carrier
    c.fillStyle = "#2b3442"; c.fillRect(1450 + dx, 850, 230, 18);
    c.fillStyle = rgb(AMBER); rr(c, 1462 + dx, 812, 150, 40, 6); c.fill();
    c.fillStyle = "#d9961c"; rr(c, 1610 + dx, 806, 62, 48, 8); c.fill();
    c.fillStyle = "#bfe0f5"; rr(c, 1626 + dx, 814, 36, 20, 4); c.fill();
    c.fillStyle = "#1d232c";
    [1482, 1526, 1612, 1652].forEach(function (x) { c.beginPath(); c.arc(x + dx, 872, 15, 0, 7); c.fill(); });
    c.fillStyle = "#9aa3ad"; [1482, 1526, 1612, 1652].forEach(function (x) { c.beginPath(); c.arc(x + dx, 872, 6, 0, 7); c.fill(); });
    c.strokeStyle = "#2b3442"; c.lineWidth = 5; line(c, 1450 + dx, 866, 1430 + dx, 884); line(c, 1680 + dx, 866, 1700 + dx, 884);
    // boom
    var tx = hook[0], ty = 318, ang = Math.atan2(ty - py, tx - px), len = Math.hypot(tx - px, ty - py);
    c.save(); c.translate(px, py); c.rotate(ang);
    c.fillStyle = rgb(AMBER); c.beginPath(); c.moveTo(-20, -13); c.lineTo(len, -6); c.lineTo(len, 6); c.lineTo(-20, 13); c.closePath(); c.fill();
    c.strokeStyle = "rgba(120,80,10,.6)"; c.lineWidth = 2; line(c, len * .35, -10, len * .35, 10); line(c, len * .68, -8, len * .68, 8);
    c.restore();
    c.fillStyle = "#3a4250"; c.beginPath(); c.arc(px, py, 11, 0, 7); c.fill();
    // rope + hook
    c.strokeStyle = "#2b3442"; c.lineWidth = 1.6; line(c, tx, ty, hook[0], hook[1]);
    c.fillStyle = "#e8b020"; c.fillRect(hook[0] - 7, hook[1] - 6, 14, 12);
    if (load) { c.strokeStyle = "rgba(40,40,40,.8)"; c.lineWidth = 1.4; line(c, hook[0], hook[1] + 6, load[0], load[1]); line(c, hook[0], hook[1] + 6, load[2], load[1]); }
  }
  function truck(c, cx) {
    var gy = 1000;
    c.fillStyle = "#2b3442"; c.fillRect(cx - 170, gy - 50, 330, 16);
    c.fillStyle = "#59636f"; c.fillRect(cx - 160, gy - 68, 300, 18);
    c.fillStyle = "#1450e6"; rr(c, cx + 160, gy - 122, 84, 88, 10); c.fill();
    c.fillStyle = "#bfe0f5"; rr(c, cx + 196, gy - 110, 40, 34, 5); c.fill();
    c.fillStyle = "#fff"; c.font = "700 11px 'Be Vietnam Pro', sans-serif"; c.textAlign = "center"; c.fillText("MEGA EC", cx + 200, gy - 52);
    c.fillStyle = "#1d232c"; [-120, -70, 70, 210].forEach(function (x) { c.beginPath(); c.arc(cx + x, gy - 22, 21, 0, 7); c.fill(); });
    c.fillStyle = "#9aa3ad"; [-120, -70, 70, 210].forEach(function (x) { c.beginPath(); c.arc(cx + x, gy - 22, 8, 0, 7); c.fill(); });
  }
  function excavator(c, x, dig) {
    var gy = 968;
    c.fillStyle = "#33383f"; rr(c, x - 76, gy - 28, 160, 28, 14); c.fill();
    c.fillStyle = "#5a616b"; for (var i = 0; i < 5; i++) { c.beginPath(); c.arc(x - 58 + i * 31, gy - 14, 8, 0, 7); c.fill(); }
    c.fillStyle = rgb(AMBER); rr(c, x - 62, gy - 86, 136, 58, 8); c.fill();
    c.fillStyle = "#d9961c"; rr(c, x + 6, gy - 136, 58, 54, 7); c.fill(); c.fillRect(x + 64, gy - 80, 18, 40);
    c.fillStyle = "#bfe0f5"; rr(c, x + 14, gy - 128, 36, 28, 4); c.fill();
    var ex = x - 96, ey = gy - 210 - 22 * dig, bx = x - 150, byy = gy - 214 + 26 * dig;
    c.strokeStyle = rgb(AMBER); c.lineCap = "round"; c.lineWidth = 16; c.beginPath(); c.moveTo(x - 30, gy - 80); c.lineTo(ex, ey); c.stroke();
    c.lineWidth = 11; c.beginPath(); c.moveTo(ex, ey); c.lineTo(bx, byy); c.stroke(); c.lineCap = "butt";
    c.fillStyle = "#3a4048"; c.beginPath(); c.moveTo(bx - 4, byy - 12); c.lineTo(bx + 18, byy + 2); c.lineTo(bx + 2, byy + 26); c.lineTo(bx - 20, byy + 14); c.closePath(); c.fill();
  }
  function tripod(c, x, y, a) {
    c.globalAlpha = a; c.strokeStyle = "#3a4048"; c.lineWidth = 2.5;
    line(c, x, y - 52, x - 14, y); line(c, x, y - 52, x + 14, y); line(c, x, y - 52, x + 2, y + 4);
    c.fillStyle = "#e8b020"; c.fillRect(x - 9, y - 66, 18, 14); c.fillStyle = "#1d232c"; c.fillRect(x - 13, y - 62, 6, 6);
    c.globalAlpha = 1;
  }
  function worker(c, x, y, s, ph, mode, face) {
    c.save(); c.translate(x, y); c.scale(s * face, s);
    c.fillStyle = "rgba(0,0,0,.22)"; c.beginPath(); c.ellipse(0, 0, 16, 4, 0, 0, 7); c.fill();
    var sw = mode === "walk" ? Math.sin(ph) : 0;
    c.lineCap = "round"; c.strokeStyle = SUIT_D; c.lineWidth = 7.5;
    line(c, -3, -30, -3 + sw * 10, -3); line(c, 3, -30, 3 - sw * 10, -3);
    c.fillStyle = "#2a2f36"; c.fillRect(-7 + sw * 10, -5, 10, 5); c.fillRect(-1 - sw * 10, -5, 10, 5);
    c.fillStyle = SUIT; rr(c, -10, -56, 20, 30, 6); c.fill(); c.strokeStyle = "rgba(40,52,66,.55)"; c.lineWidth = 1; c.stroke();
    c.fillStyle = TRIM; c.fillRect(-10, -55, 20, 5); c.fillRect(-10, -29, 20, 3);
    c.fillStyle = "#e9eef2"; c.fillRect(-10, -38, 20, 2.5); c.fillRect(-10, -33, 20, 1.5);
    if (face < 0) { c.save(); c.scale(-1, 1); }
    c.fillStyle = TRIM; c.fillRect(1, -48, 8, 7); c.fillStyle = "#fff"; c.font = "800 5px sans-serif"; c.textAlign = "center"; c.fillText("M", 5, -42.6);
    if (face < 0) c.restore();
    c.strokeStyle = SUIT; c.lineWidth = 6;
    var arms;
    if (mode === "walk") arms = [[-4 - sw * 9, -32], [4 + sw * 9, -32]];
    else if (mode === "work") { var h = Math.sin(ph * 1.6); arms = [[-6, -32], [16, -42 + h * 9]];
      c.save(); c.strokeStyle = "#5b4636"; c.lineWidth = 3; line(c, 16, -42 + h * 9, 24, -50 + h * 12); c.fillStyle = "#3a4048"; c.fillRect(20, -56 + h * 12, 10, 6); c.restore(); }
    else if (mode === "wave") { var wv = Math.sin(ph * 1.3) * 6; arms = [[-16, -72 + wv], [16, -72 - wv]]; }
    else if (mode === "signal") arms = [[-6, -32], [22, -66 + Math.sin(ph) * 3]];
    else if (mode === "survey") arms = [[-6, -32], [18, -54]];
    else if (mode === "flag") { arms = [[-6, -32], [12, -60]];
      c.save(); c.strokeStyle = "#7a838e"; c.lineWidth = 2; line(c, 12, -40, 12, -122);
      var fw = Math.sin(ph * 1.2) * 3; c.fillStyle = TRIM; c.beginPath(); c.moveTo(12, -122); c.quadraticCurveTo(44, -126 + fw, 76, -120); c.lineTo(76, -92); c.quadraticCurveTo(44, -98 - fw, 12, -94); c.closePath(); c.fill();
      c.fillStyle = "#fff"; c.font = "800 12px sans-serif"; c.textAlign = "center"; c.fillText("MEGA EC", 44, -103); c.restore(); }
    else arms = [[-6, -32], [6, -32]];
    line(c, -4, -50, arms[0][0], arms[0][1]); line(c, 4, -50, arms[1][0], arms[1][1]);
    c.fillStyle = TRIM; c.beginPath(); c.arc(arms[0][0], arms[0][1], 2.6, 0, 7); c.arc(arms[1][0], arms[1][1], 2.6, 0, 7); c.fill();
    c.lineCap = "butt";
    c.fillStyle = "#e0b48c"; c.beginPath(); c.arc(0, -63, 7.5, 0, 7); c.fill();
    c.fillStyle = "#f8f9fa"; c.beginPath(); c.arc(0, -65, 9, Math.PI, 0); c.fill(); c.fillRect(-11, -66, 22, 3);
    c.fillStyle = TRIM; c.fillRect(-3, -71, 6, 4);
    c.restore();
  }
  // worker tracks: [t, x, y, mode]; walking between keyframes whose positions differ
  var CREW = [
    [[3.0, 1990, 930, "walk"], [4.4, 1150, 930, "survey"], [6.2, 1150, 930, "stand"], [7.0, 1010, 955, "work"], [10.6, 1010, 955, "stand"], [11.3, 1190, 950, "signal"], [15.2, 1190, 950, "stand"], [16.0, 1080, 975, "work"], [22.4, 1080, 975, "stand"], [24.7, 1070, 1052, "stand"], [27.9, 1070, 1052, "wave"]],
    [[3.2, 1990, 905, "walk"], [4.9, 1320, 905, "work"], [5.6, 1320, 905, "stand"], [6.2, 1560, 905, "work"], [7.5, 1560, 905, "stand"], [8.3, 1450, 922, "work"], [15.0, 1450, 922, "stand"], [15.8, 1650, 925, "work"], [22.0, 1650, 925, "stand"], [24.8, 1280, 1052, "flag"]],
    [[3.5, 1990, 912, "walk"], [5.2, 1720, 912, "work"], [9.0, 1720, 912, "stand"], [9.8, 1795, 928, "work"], [22.2, 1795, 928, "stand"], [24.9, 1350, 1052, "stand"], [28.1, 1350, 1052, "wave"]],
    [[10.2, 1990, 945, "walk"], [12.2, 1060, 945, "work"], [14.6, 1060, 945, "stand"], [15.3, 1150, 962, "work"], [22.6, 1150, 962, "stand"], [24.8, 1140, 1052, "stand"], [28.0, 1140, 1052, "wave"]],
    [[10.5, 1990, 958, "walk"], [12.4, 1575, 958, "work"], [15.0, 1575, 958, "stand"], [15.6, 1548, 936, "signal"], [22.6, 1548, 936, "stand"], [25.0, 1420, 1052, "stand"], [27.9, 1420, 1052, "wave"]],
    [[24.4, 1990, 1004, "walk"], [26.4, 1490, 1052, "stand"], [28.2, 1490, 1052, "wave"]],
    [[24.6, 1990, 1004, "walk"], [27.0, 1210, 1052, "stand"], [28.0, 1210, 1052, "wave"]],
    [[24.2, 1990, 1004, "walk"], [26.8, 1000, 1052, "stand"], [28.3, 1000, 1052, "wave"]]
  ];
  function crewAt(K, t) {
    if (t < K[0][0]) return null;
    for (var k = K.length - 1; k >= 0; k--) if (t >= K[k][0]) break;
    var a = K[k], b = K[k + 1];
    if (b && (b[1] !== a[1] || b[2] !== a[2])) {
      var u = seg(t, a[0], b[0]), d = Math.hypot(b[1] - a[1], b[2] - a[2]);
      return { x: lp(a[1], b[1], u), y: lp(a[2], b[2], u), mode: "walk", face: b[1] < a[1] ? -1 : 1, ph: t * cl(d / (b[0] - a[0]) / 34, 6, 16) };
    }
    return { x: a[1], y: a[2], mode: a[3], face: /wave|flag|stand/.test(a[3]) ? 1 : -1, ph: t * 6 + a[1] };
  }

  /* ---------- crane choreography ---------- */
  var REST = [1420, 560];
  function beamSpan(j) { return [COLS[j] + 16, COLS[j + 1] - 16]; }
  function craneState(t) {
    var j, s, p, hook = REST.slice(), load = null, carry = null;
    for (j = 0; j < 3; j++) {
      s = 11.6 + j * .95; p = seg(t, s, s + .95);
      if (p > 0 && p < 1) {
        var sp = beamSpan(j), w = sp[1] - sp[0], pick = [1420, 900], tgt = [(sp[0] + sp[1]) / 2, TOP];
        if (p < .2) { var u = ez(p / .2); hook = [lp(REST[0], pick[0], u), lp(REST[1], pick[1] - 50, u)]; }
        else if (p < .8) {
          var v = ez((p - .2) / .6), lx = lp(pick[0], tgt[0], v), ly = lp(pick[1], tgt[1], v) - Math.sin(v * Math.PI) * 90;
          carry = { kind: "beam", x1: lx - w / 2, x2: lx + w / 2, y: ly }; hook = [lx, ly - 50]; load = [lx - w / 2 + 10, ly, lx + w / 2 - 10];
        } else { var r = ez((p - .8) / .2); hook = [lp(tgt[0], REST[0], r), lp(tgt[1] - 50, REST[1], r)]; }
      }
    }
    p = seg(t, 15.7, 17.7);
    if (p > 0 && p < 1) {
      var top0 = 930 - 192;
      if (p < .2) { var a = ez(p / .2); hook = [lp(REST[0], 1300, a), lp(REST[1], top0 - 60, a)]; }
      else if (p < .85) {
        var q = (p - .2) / .65, by = q < .5 ? lp(930, 700, ez(q / .5)) : lp(700, FY - 20, ez((q - .5) / .5));
        carry = { kind: "tr", by: by }; hook = [1300, by - 252]; load = [1240, by - 192, 1360];
      } else { var b = ez((p - .85) / .15); hook = [lp(1300, REST[0], b), lp(FY - 20 - 252, REST[1], b)]; }
    }
    return { hook: hook, load: load, carry: carry };
  }
  function excavatorX(t) {
    if (t < 6.8) return lp(2160, COLS[0] + 140, ez(seg(t, 6.0, 6.8)));
    for (var i = 0; i < 4; i++) {
      var s = 6.8 + i * .75;
      if (t < s + .45) return COLS[i] + 140;
      if (i < 3 && t < s + .75) return lp(COLS[i] + 140, COLS[i + 1] + 140, ez(seg(t, s + .45, s + .75)));
    }
    return lp(COLS[3] + 140, 2200, ez(seg(t, 9.5, 10.3)));
  }

  /* ---------- frame ---------- */
  var CAM = { x: 520, y: 293, k: W / 1400 }; // frame the site, not the whole street
  function scene(c, t, bg, lang, photo) {
    var n = 0, i, j, k, z = 1 + .15 * ez(seg(t, 27.2, 31));
    c.save(); c.scale(CAM.k, CAM.k); c.translate(-CAM.x, -CAM.y);
    c.translate(1245, 1078); c.scale(z, z); c.translate(-1245, -1078);
    var gz = 1 + .22 * ez(seg(t, 17.8, 18.8)) * (1 - ez(seg(t, 21.0, 22.0))); // lean in on the GIS building
    c.translate(1900, 900); c.scale(gz, gz); c.translate(-1900, -900);
    var g = c.createLinearGradient(0, 0, 0, 700);
    g.addColorStop(0, rgb(mixc([92, 156, 218], [22, 40, 92], n))); g.addColorStop(1, rgb(mixc([212, 230, 244], [240, 150, 104], n)));
    c.fillStyle = g; c.fillRect(0, 0, W, 702);
    c.fillStyle = "rgba(255,255,255," + (.75 - .5 * n) + ")";
    for (i = 0; i < 6; i++) {
      var cx = ((rnd(i + 90) * W + t * (8 + i * 3)) % (W + 400)) - 200, cy = 90 + rnd(i + 91) * 200, cs = 40 + rnd(i + 92) * 50;
      c.beginPath(); c.ellipse(cx, cy, cs * 2.2, cs * .55, 0, 0, 7); c.ellipse(cx + cs * .6, cy - cs * .3, cs, cs * .55, 0, 0, 7); c.ellipse(cx - cs * .7, cy - cs * .15, cs * .9, cs * .45, 0, 0, 7); c.fill();
    }
    c.drawImage(bg, 0, 0, W, H);
    // banner on the fence
    c.fillStyle = "#061230"; c.fillRect(1060, 650, 520, 44); c.fillStyle = "#1450e6"; c.fillRect(1060, 650, 10, 44);
    c.fillStyle = "#fff"; c.textAlign = "left"; c.font = "800 15px 'Be Vietnam Pro', sans-serif"; c.fillText(TXT[lang].banner, 1084, 668);
    c.fillStyle = "#9fd6ff"; c.font = "600 12px 'Be Vietnam Pro', sans-serif"; c.fillText(TXT[lang].banner2, 1084, 686);
    // tall mast (as in the photo)
    c.fillStyle = "#3d4148"; c.beginPath(); c.moveTo(930, 704); c.lineTo(940, 704); c.lineTo(936, 240); c.lineTo(934, 240); c.fill();
    c.fillStyle = "#3d4148"; c.fillRect(924, 300, 22, 6);
    // setting-out
    var so = seg(t, 4.2, 4.8) * (1 - seg(t, 9.6, 10.4));
    if (so > 0) {
      c.setLineDash([8, 7]); c.lineWidth = 2; c.strokeStyle = "rgba(255,255,255," + .85 * so + ")";
      COLS.forEach(function (x) { c.strokeRect(x - 42, BASE - 4, 84, 22); });
      c.strokeRect(1170, FY - 22, 260, 22); c.strokeRect(1600, FY - 16, 300, 16); c.setLineDash([]);
      COLS.concat([1170, 1430, 1600, 1900]).forEach(function (x, m) {
        var a = seg(t, 4.4 + m * .12, 4.6 + m * .12) * so; if (a <= 0) return;
        var y = m < 4 ? BASE + 20 : FY; c.fillStyle = rgb([255, 120, 30], a); c.fillRect(x - 2, y - 18, 4, 18); c.fillRect(x + 2, y - 18, 9, 6);
      });
      var lz = seg(t, 4.5, 4.7) * (1 - seg(t, 5.8, 6.1));
      if (lz > 0) { c.strokeStyle = "rgba(255,40,40," + .7 * lz + ")"; c.lineWidth = 1.2; COLS.forEach(function (x) { line(c, 1150, 868, x, BASE + 10); }); }
    }
    // excavation holes, spoil, back pads
    for (i = 0; i < 4; i++) {
      var ds = 6.8 + i * .75, hole = seg(t, ds, ds + .3) * (1 - seg(t, ds + .5, ds + .9));
      if (hole > 0) { c.fillStyle = rgb([70, 58, 46], hole); c.beginPath(); c.ellipse(COLS[i], BASE + 14, 46, 10, 0, 0, 7); c.fill(); }
      var sp = seg(t, ds + .05, ds + .4) * (1 - seg(t, 10.5, 11.5));
      if (sp > 0) { c.fillStyle = rgb([128, 102, 78], sp); c.beginPath(); c.ellipse(COLS[i] + 62, BASE + 18, 26, 12 * sp, 0, Math.PI, 0); c.fill(); }
      pad(c, COLS[i], ez(seg(t, ds + .5, ds + .95)), 84);
    }
    // gantries
    for (i = 0; i < 4; i++) {
      k = ez(seg(t, 10.2 + i * .35, 11.2 + i * .35)); if (k <= 0) continue;
      var top = lp(BASE, TOP - 60, k);
      lattice(c, COLS[i], Math.max(top, TOP), BASE + 2, 34, 22);
      if (top < TOP) { c.strokeStyle = STEEL; c.lineWidth = 3; line(c, COLS[i] - 6, TOP, COLS[i], Math.max(top, TOP - 56)); line(c, COLS[i] + 6, TOP, COLS[i], Math.max(top, TOP - 56)); }
    }
    var cs0 = craneState(t);
    for (j = 0; j < 3; j++) {
      var sp2 = beamSpan(j);
      if (t >= 11.6 + j * .95 + .95 * .8) beam(c, sp2[0], sp2[1], TOP, 20);
      var ma = seg(t, 12.6 + j * .5, 13.2 + j * .5); if (ma > 0) { c.globalAlpha = ma; beam(c, sp2[0], sp2[1], MID, 16); c.globalAlpha = 1; }
    }
    if (cs0.carry && cs0.carry.kind === "beam") beam(c, cs0.carry.x1, cs0.carry.x2, cs0.carry.y, 20);
    var ins = seg(t, 21.4, 21.8);
    if (ins > 0) { c.globalAlpha = ins; COLS.forEach(function (x) { for (var p = 0; p < 3; p++) insulator(c, x + (p - 1) * 7, TOP + 20, 5, 1); insulator(c, x, MID + 16, 4, .9); }); c.globalAlpha = 1; }
    c.strokeStyle = "#3f4752"; c.lineWidth = 2;
    WIRES.forEach(function (w) { wire(c, w, ez(seg(t, w[5], w[5] + .7))); });
    DROPS.forEach(function (w) { wire(c, w, ez(seg(t, w[5], w[5] + .5))); });
    // elevated linemen
    var la = seg(t, 21.5, 21.9) * (1 - seg(t, 24.0, 24.4));
    if (la > 0) { c.globalAlpha = la; worker(c, COLS[1] + 60, TOP, .62, t * 6, "work", 1); worker(c, COLS[2] - 60, TOP, .62, t * 6 + 2, "work", -1); c.globalAlpha = 1; }
    // front row
    slab(c, 1170, 1430, FY, 20, ez(seg(t, 9.2, 9.8)));
    slab(c, 1600, 1900, FY, 14, ez(seg(t, 9.5, 10.1)));
    house(c, t, lang);
    var placed = t >= 15.7 + 2 * .85;
    if (placed) transformer(c, 1300, FY - 20, seg(t, 18.0, 18.9));
    if (t > 9.3 && t < 20.4) {
      var dx = lp(700, 0, ez(seg(t, 9.3, 10.3))) + lp(0, 700, ez(seg(t, 19.5, 20.4)));
      var hk = cs0.hook; if (!cs0.carry) hk = [hk[0] + dx, hk[1]];
      crane(c, dx, hk, cs0.load);
    }
    if (t > 11 && t < 14.4) { // stacked beams waiting
      var left = 3 - (t > 11.8 ? 1 : 0) - (t > 12.75 ? 1 : 0) - (t > 13.7 ? 1 : 0);
      for (j = 0; j < left; j++) beam(c, 1300, 1530, 900 - j * 9, 8);
    }
    if (cs0.carry && cs0.carry.kind === "tr") transformer(c, 1300, cs0.carry.by, 0);
    var tk = t > 14.5 && t < 18.7;
    if (tk) {
      var tx = lp(2260, 1300, ez(seg(t, 14.5, 15.5))) + lp(0, 1000, ez(seg(t, 17.8, 18.7)));
      if (t < 15.7 + .2 * 2) transformer(c, tx, 930, 0);
      truck(c, tx);
    }
    if (t > 6 && t < 10.3) {
      var exx = excavatorX(t), digging = 0;
      for (i = 0; i < 4; i++) { var s0 = 6.8 + i * .75; if (t > s0 && t < s0 + .45) digging = Math.sin((t - s0) / .45 * Math.PI * 2); }
      excavator(c, exx, digging);
    }
    tripod(c, 1122, 930, seg(t, 4.2, 4.5) * (1 - seg(t, 6.2, 6.5)));
    var crew = CREW.map(function (K) { return crewAt(K, t); }).filter(Boolean).sort(function (a, b) { return a.y - b.y; });
    crew.forEach(function (w) { worker(c, w.x, w.y, lp(.92, 1.08, seg(w.y, 900, 1010)) + .42 * seg(w.y, 1010, 1052), w.ph, w.mode, w.face); });

    // energised (daylight)
    var glow = function (x, y, r, col, a) { var gg = c.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, rgb(col, a)); gg.addColorStop(1, rgb(col, 0)); c.fillStyle = gg; c.fillRect(x - r, y - r, r * 2, r * 2); };
    var e = seg(t, 25.3, 25.9);
    if (e > 0) {
      c.strokeStyle = "rgba(60,170,255," + .6 * e + ")"; c.lineWidth = 2.6;
      WIRES.concat(DROPS).forEach(function (w) { wire(c, w, 1); });
      WIRES.forEach(function (w, m) {
        var u = ((t - 25.3) * .55 + m * .17) % 1, pp = wirePts(w[0], w[1], w[2], w[3], w[4], u);
        glow(pp[0], pp[1], 10, [90, 200, 255], .9 * e);
      });
      glow(1300, 790, 200, [90, 190, 255], .16 * e);
      c.fillStyle = "#18d36b"; c.beginPath(); c.arc(1372, FY - 120, 4, 0, 7); c.fill();
      c.fillStyle = rgb([255, 214, 120], .7 * e); for (i = 0; i < 4; i++) c.fillRect(1790 + (i % 2) * 48, FY - 14 - (i > 1 ? 100 : 160), 36, 26);
    }
    var fl = seg(t, 25.2, 25.35) * (1 - seg(t, 25.35, 26.1)); if (fl > 0) { c.fillStyle = "rgba(220,240,255," + .45 * fl + ")"; c.fillRect(0, 0, W, H); }
    c.restore();
    // opening: the real site photo
    var pa = 1 - seg(t, 2.4, 3.4);
    if (pa > 0 && photo && photo.complete && photo.naturalWidth) {
      var kz = 1 + .06 * seg(t, 0, 3.4), pw = W * kz, ph = pw * photo.naturalHeight / photo.naturalWidth;
      c.globalAlpha = pa; c.drawImage(photo, (W - pw) / 2, (H - ph) / 2 + 40, pw, ph); c.globalAlpha = 1;
    }
  }

  function label(c, t, sw, lang) {
    var L = TXT[lang], sc = cl(sw / 1440, .62, 1.2), si = 0;
    for (var i = 0; i < ST.length; i++) if (t >= ST[i]) si = i;
    var a = seg(t, ST[si], ST[si] + .45) * (1 - seg(t, 32.2, 32.7)), x = sw - Math.round((sw < 600 ? 28 : 40) * sc), y = Math.round(sw < 600 ? 104 : 116 + 10 * sc);
    var pr = Math.round(seg(t, 3, 24.6) * 100);
    c.save(); c.textAlign = "right"; c.shadowColor = "rgba(0,0,0,.55)"; c.shadowBlur = 14;
    c.globalAlpha = seg(t, .3, .9) * (1 - seg(t, 32.2, 32.7));
    c.fillStyle = "#bfe4ff"; c.font = "700 " + Math.round(13 * sc) + "px 'Be Vietnam Pro', sans-serif";
    if ("letterSpacing" in c) c.letterSpacing = Math.round(2 * sc) + "px";
    c.fillText(L.tag, x, y);
    if ("letterSpacing" in c) c.letterSpacing = "0px";
    c.globalAlpha = a; c.fillStyle = "#fff"; var fs = Math.round(26 * sc); c.font = "700 " + fs + "px 'Be Vietnam Pro', sans-serif";
    var tw = c.measureText(L.stages[si]).width, room = sw - 2 * (sw - x); if (tw > room) { fs = Math.floor(fs * room / tw); c.font = "700 " + fs + "px 'Be Vietnam Pro', sans-serif"; }
    c.fillText(L.stages[si], x, y + Math.round(36 * sc) + (1 - a) * 8);
    c.globalAlpha = seg(t, .3, .9) * (1 - seg(t, 32.2, 32.7)); c.shadowBlur = 0;
    var bw = Math.round(260 * sc), by = y + Math.round(56 * sc);
    c.fillStyle = "rgba(255,255,255,.3)"; c.fillRect(x - bw, by, bw, 3);
    c.fillStyle = "#ffb020"; c.fillRect(x - bw, by, bw * pr / 100, 3);
    c.fillStyle = "rgba(255,255,255,.85)"; c.font = "600 " + Math.round(12 * sc) + "px 'Be Vietnam Pro', sans-serif";
    c.fillText(L.progress + " " + pr + "%", x, by + Math.round(22 * sc));
    c.restore();
  }

  // real photo of the 220kV Vinh Loc groundbreaking, shown as a card
  function inset(c, t, sw, img, lang, cap, t1, t2) {
    var a = seg(t, t1, t1 + .5) * (1 - seg(t, t2 - .5, t2));
    if (a <= 0 || sw < 900 || !img || !img.complete || !img.naturalWidth) return;
    var sc = cl(sw / 1440, .8, 1.25), w = Math.round(300 * sc), h = Math.round(w * img.naturalHeight / img.naturalWidth), x = sw - Math.round(40 * sc) - w, y = Math.round(220 * sc);
    c.save(); c.globalAlpha = a; c.translate(x + w / 2, y + h / 2 + (1 - a) * 14); c.rotate(-.025);
    c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 24; c.fillStyle = "#fff"; c.fillRect(-w / 2 - 8, -h / 2 - 8, w + 16, h + 44);
    c.shadowBlur = 0; c.drawImage(img, -w / 2, -h / 2, w, h);
    c.fillStyle = "#061230"; c.font = "700 " + Math.round(12 * sc) + "px 'Be Vietnam Pro', sans-serif"; c.textAlign = "left";
    c.fillText(TXT[lang][cap], -w / 2, h / 2 + 24);
    c.restore();
  }

  function create(canvas, opts) {
    opts = opts || {};
    var lang = opts.lang === "en" ? "en" : "vi", ctx = canvas.getContext("2d"), bg = null, bgScale = 0, photo = null, raf = 0, t0 = 0, run = false;
    if (opts.photo) { photo = new Image(); photo.src = opts.photo; }
    var photo2 = null; if (opts.photo2) { photo2 = new Image(); photo2.src = opts.photo2; }
    var photo3 = null; if (opts.photo3) { photo3 = new Image(); photo3.src = opts.photo3; }
    var sw = W, sh = H, dpr = 1, s = 1, ox = 0, oy = 0;
    function fit() {
      if (opts.fixed) { sw = canvas.width; sh = canvas.height; dpr = 1; }
      else {
        dpr = Math.min(root.devicePixelRatio || 1, 1.5); sw = canvas.clientWidth || W; sh = canvas.clientHeight || H;
        var cw = Math.round(sw * dpr), ch = Math.round(sh * dpr);
        if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      }
      // zoom in on the site for wide screens, show the whole street on narrow ones
      CAM.k = lp(1, W / 1400, seg(sw / sh, 1.3, 1.78)); CAM.x = W - W / CAM.k; CAM.y = H - H / CAM.k;
      s = Math.max(sw / W, sh / H);
      var px = sw / sh < 1 ? .74 : 1;
      ox = (sw - W * s) * px; oy = (sh - H * s) * .62;
      var want = Math.min(2, s * dpr);
      if (!bg || Math.abs(want - bgScale) > .25) { bgScale = want; bg = buildBg(want); }
    }
    function render(t) {
      t = ((t % TOTAL) + TOTAL) % TOTAL;
      fit();
      ctx.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
      scene(ctx, t, bg, lang, photo);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      label(ctx, t, sw, lang);
      inset(ctx, t, sw, photo2, lang, "kc", 3.3, 6.4); inset(ctx, t, sw, photo3, lang, "ec", 6.8, 9.9);
      var f = (1 - seg(t, 0, .6)) + seg(t, 32.3, 33);
      if (f > 0) { ctx.fillStyle = "rgba(6,18,48," + Math.min(1, f) + ")"; ctx.fillRect(0, 0, sw, sh); }
    }
    function loop(now) { if (!run) return; render((now - t0) / 1000); raf = requestAnimationFrame(loop); }
    return {
      render: render,
      start: function () { if (run) return; run = true; var el = canvas._ft || 0; t0 = performance.now() - el * 1000; raf = requestAnimationFrame(loop); },
      stop: function () { run = false; cancelAnimationFrame(raf); canvas._ft = (performance.now() - t0) / 1000; },
      total: TOTAL
    };
  }
  root.MegaBuildFilm = { create: create, TOTAL: TOTAL };

  function boot() {
    var cv = document.querySelector("canvas[data-build-film]"); if (!cv) return;
    var film = create(cv, { lang: (document.documentElement.lang || "vi").slice(0, 2), photo: cv.dataset.photo, photo2: cv.dataset.photo2, photo3: cv.dataset.photo3 });
    film.render(0);
    if ("IntersectionObserver" in root) new IntersectionObserver(function (es) { es[0].isIntersecting ? film.start() : film.stop(); }).observe(cv);
    else film.start();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})(window);

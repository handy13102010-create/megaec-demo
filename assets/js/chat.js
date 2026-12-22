/* MEGA EC — trợ lý trò chuyện. Trả lời theo nội dung có sẵn trên website (không gọi AI, không gửi dữ liệu ra ngoài).
   Khi chuyển lên server riêng có thể nối với một mô hình AI thật ở hàm answer(). */
(function () {
  "use strict";
  var M = window.MEGA || {}; var EN = !!M.EN;
  var C = M.contact || { phone: "+84 28 3636 2821", tel: "+842836362821", email: "info@megaec.com.vn", address: "" };
  var NAME = EN ? "MEGA EC Assistant" : "Trợ lý MEGA EC";
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function link(href, text) { return '<a class="go" href="' + href + '">' + text + " →</a>"; }

  var ALIAS = {
    "tba-110kv-hoa-xa": "hoa xa", "tba-220kv-vinh-loc": "vinh loc|ba queo", "tba-110kv-con-dao": "con dao|vinh chau",
    "tba-110kv-tan-phu-trung": "tan phu trung", "xuat-tuyen-110kv-duong-kinh": "duong kinh|hai phong", "tba-110kv-cho-lon": "cho lon",
    "scada-tba-220kv-cong-nghe-cao": "cong nghe cao|high.?tech|scada", "gis-110kv-tan-binh-2": "tan binh", "gis-110kv-tan-son-nhat": "tan son nhat|san bay|airport",
    "gis-110kv-binh-phu": "binh phu", "cap-ngam-110kv-nha-be-viet-thanh": "nha be|viet thanh|cap ngam|underground|river"
  };

  var T = EN ? {
    hi: "Hello! I can tell you about MEGA EC's services, projects, company profile, careers and how to reach us. What would you like to know?",
    about: "MEGA EC Co., Ltd. started in 2006 as Nhan Thinh Electrical Engineering and took its current name in April 2025. We hold a Grade I construction certificate for transmission lines and substations, and work on 110–220kV substations, GIS maintenance and oil &amp; gas projects. CEO: Mr Pham Ngoc Tu.",
    services: "We have four service lines: construction &amp; installation (power and oil &amp; gas, field joint coating), maintenance &amp; repair (GIS substations, plants, corrosion protection), equipment trading (RMU, GIS, oil &amp; gas materials) and engineering solutions.",
    gis: "We maintain and repair 110kV GIS, including SF6 leak repair, relay testing and telecontrol tests. Recent work: Tan Binh 2, Tan Son Nhat and Binh Phu substations; Binh Phu finished about 15 days ahead of plan.",
    oil: "For oil &amp; gas we install fuel gas systems, coat pipeline field joints, maintain compressors and supply materials and chemicals.",
    projects: function (n) { return "Our portfolio has " + n + " projects and work packages, including Hoa Xa 110kV, Vinh Loc 220kV, Con Dao 110kV and the Cong Nghe Cao 220kV SCADA upgrade. Ask me about any of them by name."; },
    profile: "Our company profile covers legal documents, certificates, organisation, staff, equipment and reference projects. Leave your email on the profile page and we will send the full PDF.",
    jobs: "The latest openings (civil engineer, document controller, commercial specialist, control &amp; automation engineer) have closed. You can still send your CV to <a href=\"mailto:tuyendung@megaec.com.vn\">tuyendung@megaec.com.vn</a>.",
    contact: "Call <a href=\"tel:" + C.tel + "\">" + C.phone + "</a> or email <a href=\"mailto:" + C.email + "\">" + C.email + "</a>. Head office: " + esc(C.address) + ".",
    news: "Latest news: our cooperation agreement with DIC No.2 (January 2026), the Hoa Xa 110kV completion on 30 April 2025 and the Nha Be – Viet Thanh 110kV river crossing.",
    quote: "For a quote, send us the project name, scope and timeline through the contact form, or call " + C.phone + ".",
    thanks: "You're welcome! Anything else I can help with?",
    none: "I'm not sure about that yet. Try one of the topics below, or contact us and an engineer will answer.",
    more: "See more", view: "View project", open: "Ask " + NAME, close: "Close chat", place: "Type your question…", send: "Send", note: "Answers come from this website's content.",
    topics: [["About MEGA EC", "about"], ["Services", "services"], ["Projects", "projects"], ["Company profile", "profile"], ["Careers", "jobs"], ["Contact & quote", "contact"]]
  } : {
    hi: "Xin chào! Tôi có thể giới thiệu dịch vụ, dự án, hồ sơ năng lực, tuyển dụng và cách liên hệ MEGA EC. Anh/chị muốn tìm hiểu gì?",
    about: "Công ty TNHH MEGA EC tiền thân là Công ty TNHH Kỹ thuật Điện Nhân Thịnh (thành lập 03/10/2006), đổi tên tháng 4/2025. Công ty có chứng chỉ năng lực hạng I về lắp đặt đường dây và trạm biến áp, thi công trạm 110–220kV, bảo dưỡng GIS và các công trình dầu khí. Giám đốc điều hành: ông Phạm Ngọc Tú.",
    services: "MEGA EC có 4 nhóm dịch vụ: thi công lắp đặt (điện lực, dầu khí, bọc mối nối ống), bảo dưỡng sửa chữa (trạm GIS, nhà máy, chống ăn mòn), thương mại thiết bị (tủ RMU, thiết bị GIS, vật tư dầu khí) và giải pháp kỹ thuật.",
    gis: "MEGA EC bảo dưỡng, sửa chữa thiết bị GIS 110kV: xử lý rò khí SF6, thí nghiệm rơ le, thử nghiệm điều khiển xa. Gần đây đã làm ở trạm Tân Bình 2, Tân Sơn Nhất và Bình Phú; Bình Phú xong sớm khoảng 15 ngày so với kế hoạch.",
    oil: "Với ngành dầu khí, MEGA EC thi công hệ thống khí nhiên liệu, bọc mối nối đường ống, bảo trì máy nén khí và cung cấp vật tư, hóa chất.",
    projects: function (n) { return "Danh mục có " + n + " dự án và hạng mục, tiêu biểu: TBA 110kV Hỏa Xa, TBA 220kV Vĩnh Lộc, TBA 110kV Côn Đảo, cải tạo SCADA TBA 220kV Công Nghệ Cao. Anh/chị có thể hỏi tên từng dự án."; },
    profile: "Hồ sơ năng lực gồm pháp lý, chứng chỉ, cơ cấu tổ chức, nhân sự, thiết bị và danh mục công trình. Anh/chị để lại email ở trang Hồ sơ năng lực, MEGA EC sẽ gửi bản PDF đầy đủ.",
    jobs: "Các vị trí vừa đăng (kỹ sư xây dựng, quản lý tài liệu DCC, chuyên viên thương mại, kỹ sư điều khiển – tự động hóa) đã hết hạn. Anh/chị vẫn có thể gửi CV về <a href=\"mailto:tuyendung@megaec.com.vn\">tuyendung@megaec.com.vn</a>.",
    contact: "Anh/chị gọi <a href=\"tel:" + C.tel + "\">" + C.phone + "</a> hoặc email <a href=\"mailto:" + C.email + "\">" + C.email + "</a>. Trụ sở: " + esc(C.address) + ".",
    news: "Tin mới: MEGA EC ký thỏa thuận hợp tác với DIC số 2 (01/2026), Trạm 110kV Hỏa Xa hoàn thành ngày 30/04/2025, thi công cáp ngầm 110kV vượt sông Nhà Bè – Việt Thành.",
    quote: "Để nhận báo giá, anh/chị gửi tên dự án, phạm vi công việc và tiến độ qua form liên hệ, hoặc gọi " + C.phone + ".",
    thanks: "Không có gì ạ! Anh/chị cần thêm thông tin gì nữa không?",
    none: "Tôi chưa có thông tin cho câu hỏi này. Anh/chị chọn một chủ đề bên dưới, hoặc liên hệ để kỹ sư MEGA EC trả lời trực tiếp.",
    more: "Xem thêm", view: "Xem dự án", open: "Hỏi " + NAME, close: "Đóng trò chuyện", place: "Nhập câu hỏi…", send: "Gửi", note: "Trả lời dựa trên nội dung website.",
    topics: [["Về MEGA EC", "about"], ["Dịch vụ", "services"], ["Dự án", "projects"], ["Hồ sơ năng lực", "profile"], ["Tuyển dụng", "jobs"], ["Liên hệ, báo giá", "contact"]]
  };
  var PAGE = { about: "gioi-thieu.html", services: "dich-vu.html", gis: "dich-vu.html#bao-duong", oil: "du-an.html?linh-vuc=daukhi", projects: "du-an.html", profile: "ho-so-nang-luc.html", jobs: "tuyen-dung.html", contact: "lien-he.html", quote: "lien-he.html", news: "tin-tuc.html" };
  var RULES = [
    ["thanks", /^(cam on|thank|thanks|ok|oke)\b/],
    ["jobs", /tuyen dung|ung tuyen|viec lam|xin viec|cv\b|career|job|recruit|apply|vacanc/],
    ["quote", /bao gia|chao gia|quote|pricing|price|gia bao nhieu/],
    ["contact", /lien he|dien thoai|so dt|hotline|email|dia chi|tru so|van phong|contact|phone|address|office|call/],
    ["profile", /ho so|nang luc|profile|brochure|chung chi|certificat/],
    ["news", /tin tuc|su kien|news|event|dic/],
    ["gis", /\bgis\b|bao duong|bao tri|sua chua|sf6|maintenance|repair/],
    ["oil", /dau khi|\boil\b|\bgas\b|may nen|duong ong|pipeline|compressor/],
    ["projects", /du an|cong trinh|project|tram bien ap|substation|tba/],
    ["services", /dich vu|linh vuc|thi cong|lap dat|thiet bi|service|install|equipment|supply|rmu/],
    ["about", /gioi thieu|cong ty|megaec|mega ec|thanh lap|lich su|giam doc|about|company|history|who/],
    ["hi", /^(xin chao|chao|hello|hi|hey|alo)\b/]
  ];

  function answer(q) {
    var n = norm(q), P = M.P || [];
    for (var id in ALIAS) {
      if (new RegExp(ALIAS[id]).test(n)) {
        var p = P.filter(function (x) { return x.id === id; })[0];
        if (p) return "<b>" + esc(p.title) + "</b><br>" + esc(p.overview) + (p.result ? " " + esc(p.result) : "") + link("du-an.html#" + p.id, T.view);
      }
    }
    for (var i = 0; i < RULES.length; i++) if (RULES[i][1].test(n)) return reply(RULES[i][0]);
    return T.none + link("lien-he.html", EN ? "Contact us" : "Liên hệ");
  }
  function reply(key) {
    var t = key === "projects" ? T.projects((M.P || []).length) : T[key];
    return t + (PAGE[key] ? link(PAGE[key], T.more) : "");
  }

  /* ---------- Giao diện ---------- */
  var w = el("aside", "mchat"); w.setAttribute("aria-label", NAME);
  var toggle = el("button", "mchat-toggle", '<span class="mchat-bot" aria-hidden="true"><i></i></span><span class="mchat-label">' + NAME + '</span>');
  toggle.type = "button"; toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-controls", "mchatPanel");
  var panel = el("section", "mchat-panel"); panel.id = "mchatPanel"; panel.hidden = true;
  panel.innerHTML = '<header class="mchat-head"><span class="mchat-bot" aria-hidden="true"><i></i></span><div><b>' + NAME + '</b><small><span class="mchat-dot"></span>' + (EN ? "Online" : "Đang trực tuyến") + '</small></div><button type="button" class="mchat-close" aria-label="' + T.close + '">×</button></header>' +
    '<div class="mchat-log" role="log" aria-live="polite"></div><div class="mchat-topics"></div>' +
    '<form class="mchat-form"><input maxlength="300" autocomplete="off" placeholder="' + T.place + '" aria-label="' + T.place + '"><button type="submit" aria-label="' + T.send + '">↑</button></form><p class="mchat-note">' + T.note + "</p>";
  w.appendChild(panel); w.appendChild(toggle); document.body.appendChild(w);
  var log = panel.querySelector(".mchat-log"), input = panel.querySelector("input");

  function say(html, me) {
    var b = el("div", "mchat-msg" + (me ? " me" : ""), html); log.appendChild(b); log.scrollTop = log.scrollHeight;
  }
  function ask(q) {
    say(esc(q), true);
    var typing = el("div", "mchat-msg typing", "<i></i><i></i><i></i>"); log.appendChild(typing); log.scrollTop = log.scrollHeight;
    setTimeout(function () { typing.remove(); say(answer(q)); }, 550 + Math.random() * 350);
  }
  var tp = panel.querySelector(".mchat-topics");
  T.topics.forEach(function (t) {
    var b = el("button", "", t[0]); b.type = "button";
    b.addEventListener("click", function () {
      say(esc(t[0]), true);
      var typing = el("div", "mchat-msg typing", "<i></i><i></i><i></i>"); log.appendChild(typing);
      setTimeout(function () { typing.remove(); say(reply(t[1])); }, 500);
    });
    tp.appendChild(b);
  });
  panel.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); var q = input.value.trim(); if (!q) return; input.value = ""; ask(q); });
  var greeted = false;
  function setOpen(o) {
    panel.hidden = !o; toggle.setAttribute("aria-expanded", o); w.classList.toggle("open", o);
    if (o && !greeted) { greeted = true; say(T.hi); }
    if (o) input.focus(); else toggle.focus();
  }
  toggle.addEventListener("click", function () { setOpen(panel.hidden); });
  panel.querySelector(".mchat-close").addEventListener("click", function () { setOpen(false); });
  log.addEventListener("click", function (e) {
    var a = e.target.closest("a[href^='du-an.html#']");
    if (a && M.open && /du-an\.html$/.test(location.pathname)) { e.preventDefault(); M.open(a.getAttribute("href").split("#")[1]); }
  });
  w.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) setOpen(false); });
})();

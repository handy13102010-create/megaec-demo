/* =========================================================
   Dữ liệu dự án — sửa ở đây là cả website cập nhật.
   field: "dien" (Điện lực) | "daukhi" (Dầu khí)
   type:  "thi-cong" | "bao-tri" | "thuong-mai"
   Trường nào chưa có thông tin thì để trống "" — website tự ẩn.
   ========================================================= */
window.MEGA_PROJECTS = [
  {
    id: "tba-110kv-hoa-xa", old: "du-an-cai-tao-tram-bien-ap-110kv-hoa-xa",
    title: "Cải tạo Trạm biến áp 110kV Hỏa Xa",
    location: "TP. Hồ Chí Minh", client: "Tổng công ty Điện lực TP.HCM (EVNHCMC)", year: "2025",
    field: "dien", type: "thi-cong", featured: true,
    images: ["hoa-xa-3", "hoa-xa-2", "old-hoa-xa", "hoa-xa-4", "hoa-xa-1", "hoa-xa-ban-giao", "hoa-xa-5", "news-bang-khen"],
    overview: "MEGA EC thực hiện gói thầu 1A: cung cấp vật tư và thi công toàn bộ trạm (trừ tủ trung thế 24kV). Trạm dùng thiết bị GIS 110kV của LS Electric, cấp điện cho sân bay Tân Sơn Nhất và nhà ga T3 qua 7 lộ 110kV.",
    scope: ["Lắp đặt phần cơ điện (M&E) của trạm", "Lắp đặt thiết bị nhất thứ, nhị thứ", "Phối hợp thí nghiệm, nghiệm thu và bàn giao"],
    result: "Đóng điện, nghiệm thu ngày 30/04/2025, đúng dịp kỷ niệm 50 năm Thống nhất đất nước. MEGA EC nhận bằng khen của Liên đoàn Lao động TP.HCM tại lễ gắn biển công trình."
  },
  {
    id: "tba-220kv-vinh-loc", old: "du-an-tram-bien-ap-220kv-vinh-loc-ba-queo",
    title: "Trạm biến áp 220kV Vĩnh Lộc (Bà Quẹo)",
    location: "TP. Hồ Chí Minh", client: "Tổng công ty Điện lực TP.HCM (EVNHCMC)", year: "2025 – 2026",
    field: "dien", type: "thi-cong", featured: true,
    images: ["vinh-loc-1", "vinh-loc-2", "vinh-loc-ep-coc", "old-vinh-loc"],
    overview: "Cung cấp vật tư thiết bị và thi công các hệ thống phụ trợ cho trạm biến áp 220kV Vĩnh Lộc (không gồm GIS và máy biến áp). Nền đất cứng lẫn sỏi, mực nước ngầm cao nên phải đổi biện pháp ép cọc; thi công cuốn chiếu để không gián đoạn các hạng mục khác.",
    scope: ["Cung cấp thiết bị", "Hệ thống nối đất, chống sét", "Chiếu sáng, điều hòa thông gió (HVAC)", "Phòng cháy chữa cháy, camera giám sát"],
    result: "Hoàn thành giai đoạn 1 năm 2025, giai đoạn 2 năm 2026."
  },
  {
    id: "tba-110kv-con-dao", old: "du-an-thi-cong-xay-dung-lap-dat-thiet-bi-tba-110kv22kv-phia-con-dao-va-ngan-lo-110kv-tai-tba-220kv-vinh-chau",
    title: "TBA 110/22kV phía Côn Đảo và ngăn lộ 110kV tại TBA 220kV Vĩnh Châu",
    location: "Côn Đảo – Vĩnh Châu", client: "Ban Quản lý dự án Điện 3 (EVNPMB3)", year: "2025",
    field: "dien", type: "thi-cong", featured: true,
    images: ["con-dao-1", "old-con-dao", "con-dao-2", "con-dao-3"],
    overview: "Thi công xây dựng, lắp đặt thiết bị cho trạm biến áp 110/22kV phía Côn Đảo, thuộc dự án cấp điện lưới quốc gia cho huyện đảo.",
    scope: ["Thi công xây dựng trạm", "Lắp đặt thiết bị, trong đó có thiết bị GIS 110kV", "Ngăn lộ 110kV tại TBA 220kV Vĩnh Châu"],
    result: "Hoàn thành năm 2025."
  },
  {
    id: "tba-110kv-tan-phu-trung", old: "du-an-lap-may-bien-ap-thu-2-tba-110kv-tan-phu-trung",
    title: "Lắp máy biến áp thứ 2 – TBA 110kV Tân Phú Trung",
    location: "TP. Hồ Chí Minh", client: "Tổng công ty Điện lực TP.HCM (EVNHCMC)", year: "2025",
    field: "dien", type: "thi-cong", featured: true,
    images: ["old-tan-phu-trung", "tan-phu-trung-1", "tan-phu-trung-2", "tan-phu-trung-3"],
    overview: "Lắp đặt máy biến áp thứ hai, nâng công suất trạm 110kV Tân Phú Trung, đáp ứng nhu cầu phụ tải ngày càng tăng.",
    scope: ["Thi công móng, lắp đặt máy biến áp", "Lắp đặt thiết bị ngăn lộ", "Đấu nối, thí nghiệm, nghiệm thu"],
    result: ""
  },
  {
    id: "xuat-tuyen-110kv-duong-kinh", old: "du-an-xuat-tuyen-110kv-sau-tba-220kv-duong-kinh",
    title: "Xuất tuyến 110kV sau TBA 220kV Dương Kinh",
    location: "Hải Phòng", client: "Tổng công ty Điện lực TP.HCM (EVNHCMC)", year: "2027",
    field: "dien", type: "thi-cong", featured: true,
    images: ["old-duong-kinh", "duong-kinh-1"],
    overview: "Xây dựng ĐZ110kV Xuất tuyến 3 (đoạn từ G3.8 đến cuối tuyến) sau TBA 220kV Dương Kinh, thành phố Hải Phòng.",
    scope: ["Xây dựng ĐZ110kV Xuất tuyến 3 (Đoạn từ G3.8 đến cuối tuyến)"],
    result: ""
  },
  {
    id: "tba-110kv-cho-lon", old: "du-an-cai-tao-tba-110kv-cho-lon",
    title: "Cải tạo Trạm biến áp 110kV Chợ Lớn",
    location: "TP. Hồ Chí Minh", client: "Tổng công ty Điện lực TP.HCM (EVNHCMC)", year: "2025",
    field: "dien", type: "thi-cong", featured: true,
    images: ["old-cho-lon"],
    overview: "Cải tạo, nâng cấp trạm biến áp 110kV Chợ Lớn, nâng cao độ tin cậy cung cấp điện.",
    scope: ["Thi công lắp đặt tủ trung thế GIS 24kV"],
    result: ""
  },
  {
    id: "scada-tba-220kv-cong-nghe-cao", old: "du-an-cai-tao-he-thong-scada-va-dieu-khien-bao-ve-tba-220kv-cong-nghe-cao",
    title: "Cải tạo hệ thống SCADA và điều khiển bảo vệ TBA 220kV Công Nghệ Cao",
    location: "TP. Hồ Chí Minh", client: "Công ty Lưới điện Cao thế TP.HCM", year: "2025",
    field: "dien", type: "thi-cong", featured: true,
    images: ["old-scada"],
    overview: "Cải tạo hệ thống SCADA, điều khiển và bảo vệ cho trạm 220kV Công Nghệ Cao, nơi cấp điện cho Intel, Samsung và các nhà máy công nghệ cao. Chuyển sang giao thức IEC 61850 và IEC 60870-5-104, thay RTU/gateway, chạy song song hệ thống cũ và mới để không mất điện, trong 150 ngày.",
    scope: ["Lắp đặt tủ điều khiển, bảo vệ", "Đấu nối hệ thống SCADA", "Thử nghiệm, chạy thử"],
    result: ""
  },
  {
    id: "gis-110kv-tan-binh-2", old: "sua-chua-bao-duong-thiet-bi-gis-110kv-tram-110kv-tan-binh-2",
    title: "Sửa chữa, bảo dưỡng thiết bị GIS 110kV – trạm 110kV Tân Bình 2",
    location: "TP. Hồ Chí Minh", client: "Công ty Lưới điện Cao thế TP.HCM", year: "2025 – 2026",
    field: "dien", type: "bao-tri", featured: false,
    images: ["old-gis-tan-binh", "gis-tan-binh-1", "gis-tan-binh-2"],
    overview: "Bảo dưỡng, sửa chữa thiết bị đóng cắt cách điện khí (GIS) 110kV, đảm bảo trạm vận hành an toàn, liên tục.",
    scope: ["Kiểm tra, bảo dưỡng thiết bị GIS 110kV", "Sửa chữa, thay thế phụ kiện", "Thí nghiệm sau bảo dưỡng"],
    result: ""
  },
  {
    id: "gis-110kv-tan-son-nhat", old: "sua-chua-bao-duong-thiet-bi-gis-110kv-tram-110kv-tan-son-nhat",
    title: "Sửa chữa, bảo dưỡng thiết bị GIS 110kV – trạm 110kV Tân Sơn Nhất",
    location: "TP. Hồ Chí Minh", client: "Công ty Lưới điện Cao thế TP.HCM", year: "2025 – 2026",
    field: "dien", type: "bao-tri", featured: false,
    images: ["old-gis-tsn", "gis-tsn-1", "gis-tsn-2", "news-gis-2-tram"],
    overview: "Bảo dưỡng, sửa chữa thiết bị GIS 110kV tại trạm 110kV Tân Sơn Nhất.",
    scope: ["Kiểm tra, bảo dưỡng thiết bị GIS 110kV", "Sửa chữa, thay thế phụ kiện"],
    result: ""
  },
  {
    id: "gis-110kv-binh-phu", old: "sua-chua-bao-duong-thiet-bi-gis-110kv-tram-110kv-binh-phu",
    title: "Sửa chữa, bảo dưỡng thiết bị GIS 110kV – trạm 110kV Bình Phú",
    location: "TP. Hồ Chí Minh", client: "Công ty Lưới điện Cao thế TP.HCM", year: "2025 – 2026",
    field: "dien", type: "bao-tri", featured: false,
    images: ["old-gis-binh-phu"],
    overview: "Bảo dưỡng, sửa chữa thiết bị GIS 110kV tại trạm 110kV Bình Phú. Kế hoạch 45 ngày chia 3 đợt; MEGA EC hoàn thành vượt tiến độ tháng 3/2025, rút ngắn khoảng 15 ngày cắt điện.",
    scope: ["Kiểm tra, bảo dưỡng thiết bị GIS 110kV", "Xử lý rò khí SF6", "Thí nghiệm rơ le, thử nghiệm điều khiển xa với Điều độ A2"],
    result: ""
  },
  {
    id: "cap-ngam-110kv-nha-be-viet-thanh",
    title: "Cáp ngầm 110kV Nhà Bè – Việt Thành, đoạn T8 – T12 (vượt sông)",
    location: "TP. Hồ Chí Minh", client: "Công ty Lưới điện Cao thế TP.HCM", year: "",
    field: "dien", type: "thi-cong", featured: false,
    images: ["news-cap-ngam"],
    overview: "Thi công tuyến cáp ngầm 110kV vượt sông, phụ thuộc con nước thủy triều nên tổ chức thi công 24/24 theo tiêu chuẩn TCVN và IEC, tiến độ khoảng 3 tháng.",
    scope: ["Thi công cáp ngầm 110kV vượt sông", "Kéo rải cáp theo con nước", "Thí nghiệm, nghiệm thu theo TCVN, IEC"],
    result: ""
  },
  /* ---- Các hạng mục lấy từ thư mục ảnh "hình ảnh web mega ec" — cần xác nhận lại ---- */
  {
    id: "boc-moi-noi-ong-khi",
    title: "Thi công bọc mối nối ống (Field Joint Coating) cho hệ thống khí",
    location: "", client: "", year: "",
    field: "daukhi", type: "thi-cong", featured: false,
    images: ["fjc-1", "fjc-2", "fjc-3", "hero-boc-moi-noi"],
    overview: "Thi công bọc chống ăn mòn mối nối hàn cho tuyến ống dẫn khí.",
    scope: ["Làm sạch bề mặt mối nối", "Bọc chống ăn mòn mối nối", "Kiểm tra chất lượng lớp bọc"],
    result: ""
  },
  {
    id: "he-thong-khi-nhien-lieu",
    title: "Hệ thống khí nhiên liệu (Fuel Gas System)",
    location: "", client: "", year: "",
    field: "daukhi", type: "thi-cong", featured: false,
    images: ["fuel-gas-1", "fuel-gas-2"],
    overview: "Thi công lắp đặt hệ thống cấp khí nhiên liệu.",
    scope: ["Lắp đặt đường ống, thiết bị", "Thử áp, chạy thử"],
    result: ""
  },
  {
    id: "ong-cap-bu-khi-cuu-long",
    title: "Đường ống cấp bù khí Cửu Long",
    location: "", client: "", year: "",
    field: "daukhi", type: "thi-cong", featured: false,
    images: ["cuu-long-1", "cuu-long-2"],
    overview: "Thi công tuyến ống và cụm van cấp bù khí.",
    scope: ["Lắp đặt đường ống, van", "Thử áp, nghiệm thu"],
    result: ""
  },
  {
    id: "bao-tri-may-nen-khi",
    title: "Bảo trì, sửa chữa máy nén khí piston",
    location: "", client: "", year: "",
    field: "daukhi", type: "bao-tri", featured: false,
    images: ["may-nen-1", "may-nen-2"],
    overview: "Bảo trì, đại tu máy nén khí kiểu piston.",
    scope: ["Tháo, kiểm tra, thay thế chi tiết", "Lắp ráp, căn chỉnh, chạy thử"],
    result: ""
  },
  {
    id: "he-thong-thu-nghiem-xung-ap",
    title: "Cung cấp, lắp đặt và đào tạo hệ thống thử nghiệm xung áp",
    location: "", client: "", year: "",
    field: "dien", type: "thuong-mai", featured: false,
    images: ["xung-ap-1", "xung-ap-2"],
    overview: "Cung cấp trọn gói hệ thống thử nghiệm xung điện áp cao: thiết bị, lắp đặt và đào tạo vận hành.",
    scope: ["Cung cấp thiết bị", "Lắp đặt, hiệu chỉnh", "Đào tạo vận hành"],
    result: ""
  },
  {
    id: "chan-doan-may-bien-ap-online",
    title: "Hệ thống giám sát, chẩn đoán máy biến áp online (PD / DGA)",
    location: "", client: "", year: "",
    field: "dien", type: "thuong-mai", featured: false,
    images: ["pd-online-1", "pd-online-2", "pd-online-3"],
    overview: "Cung cấp, lắp đặt hệ thống giám sát phóng điện cục bộ (PD) và phân tích khí hòa tan trong dầu (DGA) trực tuyến cho máy biến áp.",
    scope: ["Cung cấp thiết bị giám sát online", "Lắp đặt, cấu hình", "Đào tạo cho đơn vị vận hành"],
    result: ""
  },
  {
    id: "trang-cu-an-toan-trung-the",
    title: "Trang cụ an toàn trung thế tự động",
    location: "", client: "", year: "",
    field: "dien", type: "thuong-mai", featured: false,
    images: ["trung-the-1", "trung-the-2"],
    overview: "Cung cấp và hướng dẫn sử dụng thiết bị an toàn thao tác trung thế tự động.",
    scope: ["Cung cấp thiết bị", "Hướng dẫn vận hành"],
    result: ""
  },
  {
    id: "tu-rmu-24kv",
    title: "Cung cấp tủ trung thế RMU 24kV",
    location: "", client: "", year: "",
    field: "dien", type: "thuong-mai", featured: false,
    images: ["rmu-1"],
    overview: "Cung cấp tủ điện trung thế RMU 24kV cho lưới phân phối.",
    scope: ["Cung cấp thiết bị", "Hỗ trợ lắp đặt, nghiệm thu"],
    result: ""
  }
];

window.MEGA_LABELS = {
  field: { dien: "Điện lực", daukhi: "Dầu khí" },
  type: { "thi-cong": "Thi công lắp đặt", "bao-tri": "Bảo dưỡng sửa chữa", "thuong-mai": "Cung cấp thiết bị" }
};

/* =========================================================
   English translation — tiếng Anh cho từng dự án (theo id).
   ========================================================= */
window.MEGA_LABELS.en = {
  field: { dien: "Power", daukhi: "Oil & gas" },
  type: { "thi-cong": "Construction & installation", "bao-tri": "Maintenance & repair", "thuong-mai": "Equipment supply" }
};
(function (EN) {
  (window.MEGA_PROJECTS || []).forEach(function (p) { if (EN[p.id]) p.en = EN[p.id]; });
})({
  "cap-ngam-110kv-nha-be-viet-thanh": {
    title: "Nha Be – Viet Thanh 110kV Underground Cable, Section T8 – T12 (River Crossing)", location: "Ho Chi Minh City", client: "Ho Chi Minh City High Voltage Grid Company",
    overview: "Installation of a 110kV underground cable crossing a river. Work followed the tide, so crews ran 24/7 to TCVN and IEC standards over about three months.",
    scope: ["110kV underground cable river crossing", "Cable pulling timed to the tide", "Testing and acceptance to TCVN and IEC"]
  },
  "tba-110kv-hoa-xa": {
    title: "Renovation of Hoa Xa 110kV Substation", location: "Ho Chi Minh City", client: "Ho Chi Minh City Power Corporation (EVNHCMC)",
    overview: "MEGA EC held package 1A: materials supply and construction of the whole substation except the 24kV switchgear. The station uses LS Electric 110kV GIS and feeds Tan Son Nhat airport and Terminal T3 through seven 110kV lines.",
    scope: ["M&E installation for the substation", "Installation of primary and secondary equipment", "Testing, commissioning and handover support"],
    result: "Energised and accepted on 30 April 2025. MEGA EC received a certificate of merit from the Ho Chi Minh City Labour Federation at the plaque ceremony."
  },
  "tba-220kv-vinh-loc": {
    title: "Vinh Loc (Ba Queo) 220kV Substation", location: "Ho Chi Minh City", client: "Ho Chi Minh City Power Corporation (EVNHCMC)",
    overview: "Materials supply and installation of auxiliary systems for the Vinh Loc 220kV substation (GIS and transformer not included). Hard gravelly soil and high groundwater forced a change of piling method; work was phased so other packages could continue.",
    scope: ["Equipment supply", "Earthing and lightning protection", "Lighting and HVAC", "Fire protection and CCTV"],
    result: "Phase 1 completed in 2025, phase 2 in 2026."
  },
  "tba-110kv-con-dao": {
    title: "110/22kV Substation on Con Dao side and 110kV bay at Vinh Chau 220kV Substation", location: "Con Dao – Vinh Chau", client: "Power Project Management Board 3 (EVNPMB3)",
    overview: "Civil works and equipment installation for the 110/22kV substation on the Con Dao side, part of the project bringing national grid power to the island district.",
    scope: ["Substation civil works", "Equipment installation, including 110kV GIS", "110kV bay at Vinh Chau 220kV substation"],
    result: "Completed in 2025."
  },
  "tba-110kv-tan-phu-trung": {
    title: "Second Transformer – Tan Phu Trung 110kV Substation", location: "Ho Chi Minh City", client: "Ho Chi Minh City Power Corporation (EVNHCMC)",
    overview: "Installation of a second power transformer to raise the capacity of the Tan Phu Trung 110kV substation and meet growing demand.",
    scope: ["Foundation works and transformer installation", "Bay equipment installation", "Connection, testing and commissioning"]
  },
  "xuat-tuyen-110kv-duong-kinh": {
    title: "110kV Outgoing Lines from Duong Kinh 220kV Substation", location: "Hai Phong", client: "Ho Chi Minh City Power Corporation (EVNHCMC)",
    overview: "Construction of 110kV outgoing line 3 (from tower G3.8 to the end of the line) from the Duong Kinh 220kV substation, Hai Phong.",
    scope: ["Construction of 110kV outgoing line 3 (from tower G3.8 to the end of the line)"]
  },
  "tba-110kv-cho-lon": {
    title: "Renovation of Cho Lon 110kV Substation", location: "Ho Chi Minh City", client: "Ho Chi Minh City Power Corporation (EVNHCMC)", 
    overview: "Renovation and upgrade of the Cho Lon 110kV substation to improve supply reliability.",
    scope: ["Installation of 24kV GIS medium-voltage switchgear"]
  },
  "scada-tba-220kv-cong-nghe-cao": {
    title: "SCADA, Control and Protection Upgrade – Cong Nghe Cao 220kV Substation", location: "Ho Chi Minh City", client: "Ho Chi Minh City High Voltage Grid Company", 
    overview: "Upgrade of the SCADA, control and protection systems of the Cong Nghe Cao 220kV substation, which supplies Intel, Samsung and other high-tech plants. Moved to IEC 61850 and IEC 60870-5-104, replaced the RTU/gateway and ran old and new systems in parallel to avoid outages, in 150 days.",
    scope: ["Control and protection panel installation", "SCADA connection", "Testing and trial run"]
  },
  "gis-110kv-tan-binh-2": {
    title: "110kV GIS Maintenance – Tan Binh 2 110kV Substation", location: "Ho Chi Minh City", client: "Ho Chi Minh City High Voltage Grid Company",
    overview: "Maintenance and repair of 110kV gas-insulated switchgear (GIS) to keep the substation running safely and continuously.",
    scope: ["Inspection and maintenance of 110kV GIS", "Repair and replacement of parts", "Post-maintenance testing"]
  },
  "gis-110kv-tan-son-nhat": {
    title: "110kV GIS Maintenance – Tan Son Nhat 110kV Substation", location: "Ho Chi Minh City", client: "Ho Chi Minh City High Voltage Grid Company", 
    overview: "Maintenance and repair of 110kV GIS at the Tan Son Nhat 110kV substation.",
    scope: ["Inspection and maintenance of 110kV GIS", "Repair and replacement of parts"]
  },
  "gis-110kv-binh-phu": {
    title: "110kV GIS Maintenance – Binh Phu 110kV Substation", location: "Ho Chi Minh City", client: "Ho Chi Minh City High Voltage Grid Company", 
    overview: "Maintenance and repair of 110kV GIS at the Binh Phu 110kV substation. Planned as 45 days in three stages; MEGA EC finished ahead of schedule in March 2025, cutting about 15 days of outage.",
    scope: ["Inspection and maintenance of 110kV GIS", "SF6 leak repair", "Relay testing and telecontrol tests with dispatch centre A2"]
  },
  "boc-moi-noi-ong-khi": {
    title: "Field Joint Coating for Gas Pipelines",
    overview: "Anti-corrosion coating of welded field joints on gas pipelines.",
    scope: ["Joint surface preparation", "Anti-corrosion joint coating", "Coating quality inspection"]
  },
  "he-thong-khi-nhien-lieu": {
    title: "Fuel Gas System",
    overview: "Construction and installation of a fuel gas supply system.",
    scope: ["Piping and equipment installation", "Pressure testing and trial run"]
  },
  "ong-cap-bu-khi-cuu-long": {
    title: "Cuu Long Make-up Gas Pipeline",
    overview: "Construction of a make-up gas pipeline and valve station.",
    scope: ["Pipe and valve installation", "Pressure testing and acceptance"]
  },
  "bao-tri-may-nen-khi": {
    title: "Reciprocating Gas Compressor Maintenance",
    overview: "Maintenance and overhaul of reciprocating compressors.",
    scope: ["Dismantling, inspection and part replacement", "Reassembly, alignment and trial run"]
  },
  "he-thong-thu-nghiem-xung-ap": {
    title: "Impulse Voltage Test System – Supply, Installation and Training",
    overview: "Turnkey supply of a high-voltage impulse test system: equipment, installation and operator training.",
    scope: ["Equipment supply", "Installation and calibration", "Operator training"]
  },
  "chan-doan-may-bien-ap-online": {
    title: "Online Transformer Monitoring and Diagnostics (PD / DGA)",
    overview: "Supply and installation of online partial discharge (PD) and dissolved gas analysis (DGA) monitoring for power transformers.",
    scope: ["Online monitoring equipment supply", "Installation and configuration", "Training for operators"]
  },
  "trang-cu-an-toan-trung-the": {
    title: "Automatic Medium-Voltage Safety Tools",
    overview: "Supply of automatic medium-voltage operating safety equipment, with user guidance.",
    scope: ["Equipment supply", "Operating guidance"]
  },
  "tu-rmu-24kv": {
    title: "Supply of 24kV RMU Switchgear",
    overview: "Supply of 24kV ring main units (RMU) for distribution networks.",
    scope: ["Equipment supply", "Installation and acceptance support"]
  }
});

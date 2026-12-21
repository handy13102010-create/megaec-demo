/* =========================================================
   Dữ liệu dự án — sửa ở đây là cả website cập nhật.
   field: "dien" (Điện lực) | "daukhi" (Dầu khí)
   type:  "thi-cong" | "bao-tri" | "thuong-mai"
   Trường nào chưa có thông tin thì để trống "" — website tự ẩn.
   ========================================================= */
window.MEGA_PROJECTS = [
  {
    id: "tba-110kv-hoa-xa",
    title: "Cải tạo Trạm biến áp 110kV Hỏa Xa",
    location: "TP. Hồ Chí Minh", client: "Tổng công ty Điện lực TP.HCM (EVNHCMC)", year: "2025",
    field: "dien", type: "thi-cong", featured: true,
    images: ["hoa-xa-3", "hoa-xa-2", "hoa-xa-4", "hoa-xa-1", "hoa-xa-ban-giao", "hoa-xa-5"],
    overview: "Cải tạo trạm biến áp 110kV Hỏa Xa giữa khu dân cư nội đô, vừa thi công vừa đảm bảo an toàn cung cấp điện cho khu vực.",
    scope: ["Lắp đặt phần cơ điện (M&E) của trạm", "Lắp đặt thiết bị nhất thứ, nhị thứ", "Phối hợp thí nghiệm, nghiệm thu và bàn giao"],
    result: "Công trình đã nghiệm thu, bàn giao đưa vào vận hành năm 2025."
  },
  {
    id: "tba-220kv-vinh-loc",
    title: "Trạm biến áp 220kV Vĩnh Lộc (Bà Quẹo)",
    location: "TP. Hồ Chí Minh", client: "Tổng công ty Điện lực TP.HCM (EVNHCMC)", year: "2025 – 2026",
    field: "dien", type: "thi-cong", featured: true,
    images: ["vinh-loc-1", "vinh-loc-2"],
    overview: "Tham gia cung cấp thiết bị và thi công các hệ thống phụ trợ cho trạm biến áp 220kV Vĩnh Lộc.",
    scope: ["Cung cấp thiết bị", "Hệ thống nối đất, chống sét", "Chiếu sáng, điều hòa thông gió (HVAC)", "Phòng cháy chữa cháy, camera giám sát"],
    result: "Hoàn thành giai đoạn 1 năm 2025, giai đoạn 2 năm 2026."
  },
  {
    id: "tba-110kv-con-dao",
    title: "TBA 110/22kV phía Côn Đảo và ngăn lộ 110kV tại TBA 220kV Vĩnh Châu",
    location: "Côn Đảo – Vĩnh Châu", client: "Ban Quản lý dự án Điện 3 (EVNPMB3)", year: "2025",
    field: "dien", type: "thi-cong", featured: true,
    images: ["con-dao-1", "con-dao-2", "con-dao-3"],
    overview: "Thi công xây dựng, lắp đặt thiết bị cho trạm biến áp 110/22kV phía Côn Đảo, thuộc dự án cấp điện lưới quốc gia cho huyện đảo.",
    scope: ["Thi công xây dựng trạm", "Lắp đặt thiết bị, trong đó có thiết bị GIS 110kV", "Ngăn lộ 110kV tại TBA 220kV Vĩnh Châu"],
    result: "Hoàn thành năm 2025."
  },
  {
    id: "tba-110kv-tan-phu-trung",
    title: "Lắp máy biến áp thứ 2 – TBA 110kV Tân Phú Trung",
    location: "TP. Hồ Chí Minh", client: "Tổng công ty Điện lực TP.HCM (EVNHCMC)", year: "",
    field: "dien", type: "thi-cong", featured: true,
    images: ["tan-phu-trung-1", "tan-phu-trung-2", "tan-phu-trung-3"],
    overview: "Lắp đặt máy biến áp thứ hai, nâng công suất trạm 110kV Tân Phú Trung, đáp ứng nhu cầu phụ tải ngày càng tăng.",
    scope: ["Thi công móng, lắp đặt máy biến áp", "Lắp đặt thiết bị ngăn lộ", "Đấu nối, thí nghiệm, nghiệm thu"],
    result: ""
  },
  {
    id: "xuat-tuyen-110kv-duong-kinh",
    title: "Xuất tuyến 110kV sau TBA 220kV Dương Kinh",
    location: "Hải Phòng", client: "", year: "",
    field: "dien", type: "thi-cong", featured: true,
    images: ["duong-kinh-1"],
    overview: "Thi công các xuất tuyến 110kV sau trạm biến áp 220kV Dương Kinh, tăng cường liên kết lưới điện khu vực Hải Phòng.",
    scope: ["Thi công móng, cột", "Lắp đặt đường dây 110kV", "Đấu nối, nghiệm thu"],
    result: ""
  },
  {
    id: "tba-110kv-cho-lon",
    title: "Cải tạo Trạm biến áp 110kV Chợ Lớn",
    location: "TP. Hồ Chí Minh", client: "", year: "",
    field: "dien", type: "thi-cong", featured: true,
    images: ["cho-lon-1", "cho-lon-2"],
    overview: "Cải tạo, nâng cấp trạm biến áp 110kV Chợ Lớn, nâng cao độ tin cậy cung cấp điện.",
    scope: ["Tháo dỡ, thay thế thiết bị cũ", "Lắp đặt thiết bị mới", "Thí nghiệm, nghiệm thu"],
    result: ""
  },
  {
    id: "scada-tba-220kv-cong-nghe-cao",
    title: "Cải tạo hệ thống SCADA và điều khiển bảo vệ TBA 220kV Công Nghệ Cao",
    location: "TP. Hồ Chí Minh", client: "", year: "",
    field: "dien", type: "thi-cong", featured: false,
    images: ["scada-1", "scada-2"],
    overview: "Cải tạo hệ thống SCADA, điều khiển và bảo vệ cho trạm biến áp 220kV Công Nghệ Cao.",
    scope: ["Lắp đặt tủ điều khiển, bảo vệ", "Đấu nối hệ thống SCADA", "Thử nghiệm, chạy thử"],
    result: ""
  },
  {
    id: "gis-110kv-tan-binh-2",
    title: "Sửa chữa, bảo dưỡng thiết bị GIS 110kV – trạm 110kV Tân Bình 2",
    location: "TP. Hồ Chí Minh", client: "Công ty Lưới điện Cao thế TP.HCM", year: "2025 – 2026",
    field: "dien", type: "bao-tri", featured: false,
    images: ["gis-tan-binh-1", "gis-tan-binh-2"],
    overview: "Bảo dưỡng, sửa chữa thiết bị đóng cắt cách điện khí (GIS) 110kV, đảm bảo trạm vận hành an toàn, liên tục.",
    scope: ["Kiểm tra, bảo dưỡng thiết bị GIS 110kV", "Sửa chữa, thay thế phụ kiện", "Thí nghiệm sau bảo dưỡng"],
    result: ""
  },
  {
    id: "gis-110kv-tan-son-nhat",
    title: "Sửa chữa, bảo dưỡng thiết bị GIS 110kV – trạm 110kV Tân Sơn Nhất",
    location: "TP. Hồ Chí Minh", client: "", year: "",
    field: "dien", type: "bao-tri", featured: false,
    images: ["gis-tsn-1", "gis-tsn-2"],
    overview: "Bảo dưỡng, sửa chữa thiết bị GIS 110kV tại trạm 110kV Tân Sơn Nhất.",
    scope: ["Kiểm tra, bảo dưỡng thiết bị GIS 110kV", "Sửa chữa, thay thế phụ kiện"],
    result: ""
  },
  {
    id: "gis-110kv-binh-phu",
    title: "Sửa chữa, bảo dưỡng thiết bị GIS 110kV – trạm 110kV Bình Phú",
    location: "TP. Hồ Chí Minh", client: "", year: "",
    field: "dien", type: "bao-tri", featured: false,
    images: ["gis-binh-phu-1", "gis-binh-phu-2"],
    overview: "Bảo dưỡng, sửa chữa thiết bị GIS 110kV tại trạm 110kV Bình Phú.",
    scope: ["Kiểm tra, bảo dưỡng thiết bị GIS 110kV", "Sửa chữa, thay thế phụ kiện"],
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

# Website MEGA EC (bản demo)

Website tĩnh (HTML + CSS + JS thuần, không cần build, không cần cơ sở dữ liệu).
Chạy được trên GitHub Pages, hosting cPanel, Apache/Nginx hay bất kỳ máy chủ web nào: chỉ cần chép nguyên thư mục lên.

## Cấu trúc

| Tệp | Nội dung |
|---|---|
| `index.html` | Trang chủ: phim công trường ~20 giây, số liệu, dịch vụ, dự án nổi bật, quy trình, khách hàng |
| `gioi-thieu.html` | Lịch sử, tầm nhìn – sứ mệnh – giá trị, sơ đồ tổ chức |
| `dich-vu.html` | 4 nhóm dịch vụ: Thi công lắp đặt, Bảo dưỡng sửa chữa, Thương mại thiết bị, Giải pháp kỹ thuật |
| `du-an.html` | Danh mục dự án, lọc theo lĩnh vực / loại công việc, xem chi tiết từng dự án |
| `ho-so-nang-luc.html` | Giới thiệu hồ sơ năng lực + form đăng ký nhận hồ sơ |
| `tuyen-dung.html` | Tuyển dụng (vị trí đang là nội dung mẫu) |
| `lien-he.html` | Thông tin liên hệ, form, bản đồ |
| `assets/js/data.js` | **Dữ liệu dự án** – thêm/sửa dự án ở đây |
| `assets/js/main.js` | Menu, chân trang, phim trang chủ, bộ lọc dự án, form |
| `assets/css/style.css` | Toàn bộ giao diện |
| `assets/img/` | Ảnh đã nén sang WebP |

## Sửa nội dung thường gặp

- **Thêm dự án:** chép một khối `{ ... }` trong `assets/js/data.js`, đổi `id`, tên, ảnh (tên tệp trong `assets/img/`, không cần đuôi `.webp`). `featured: true` để hiện ở trang chủ.
- **Đổi số điện thoại / email / địa chỉ:** sửa `CONTACT` ở đầu `assets/js/main.js` và trang `lien-he.html`.
- **Đổi menu:** sửa mảng `NAV` trong `assets/js/main.js`.
- **Phim đầu trang chủ:** là phim dựng TBA 220kV Vĩnh Lộc (Bà Quẹo) từ bãi đất trống đến đóng điện, vẽ bằng code trong `assets/js/build-film.js` (lặp 33 giây, chữ tiếng Việt/Anh tự theo trang). Bản video quay sẵn của phim này: `assets/video/tba-vinh-loc.mp4` (1920×1080, dùng để đăng Facebook, Zalo, trình chiếu).
- **Muốn dùng video quay thật thay cho phim vẽ:** trong `index.html` thay thẻ `<canvas class="build-film" …>` bằng
  `<video class="build-film" src="assets/video/ten-video.mp4" autoplay muted loop playsinline style="object-fit:cover"></video>`.

## Form

Bản tĩnh chưa có máy chủ nhận form, nên nút gửi sẽ mở ứng dụng email với nội dung điền sẵn tới info@megaec.com.vn.
Khi lên server riêng có thể nối form vào PHP/Node hoặc dịch vụ như Formspree.

## Chuyển lên server riêng

1. Chép toàn bộ thư mục (trừ `README.md`) vào thư mục web gốc (ví dụ `public_html`).
2. Trỏ tên miền `megaec.com.vn` về server, bật HTTPS.
3. Không cần cấu hình gì thêm.

## Cần xác nhận trước khi chạy thật

- Các hạng mục dầu khí và cung cấp thiết bị (bọc mối nối ống, Fuel Gas, Cửu Long, máy nén khí, xung áp, PD/DGA, trang cụ trung thế, RMU) lấy từ thư mục ảnh "hình ảnh web mega ec": cần xác nhận là kinh nghiệm của MEGA EC, bổ sung chủ đầu tư, năm.
- Dự án Chợ Lớn, SCADA Công Nghệ Cao, GIS Bình Phú đang dùng ảnh minh họa từ hồ sơ năng lực, nên thay bằng ảnh đúng công trình.
- Vị trí tuyển dụng là nội dung mẫu.
- Bản tiếng Anh nằm trong thư mục `en/` (cùng tên tệp). Sửa nội dung trang nào thì sửa cả bản tiếng Việt và bản `en/`. Bản dịch dự án ở cuối `assets/js/data.js`.

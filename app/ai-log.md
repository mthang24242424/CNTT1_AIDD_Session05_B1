# Nhật ký giao việc – Bài 01: Màn mới không theo quyết định thiết kế

## Bảng đối chiếu 5 quyết định thiết kế (`docs/design-decisions.md`)

| STT | Điều cần kiểm | Đang thấy (trước sửa) | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Kiểu danh sách | Bảng `<table>` | Thẻ (`<ul className="booking-list">` / `<li className="booking-card">`), không dùng bảng | [01-card-layout.png](evidence/01-card-layout.png) |
| 2 | Định dạng ngày và giờ | Dữ liệu thô `"2026-12-14"` và `"09:00"` tách rời | `"Thứ Hai, 14/12"` và `"09:00–10:00"` | [02-date-format.png](evidence/02-date-format.png) |
| 3 | Màu chính & bo góc nút | Màu `#1d4ed8` (xanh), `border-radius: 2px` | Màu chính `#b3121b` (`rgb(179, 18, 27)`), nút bo góc `8px` | [03-primary-color.png](evidence/03-primary-color.png) |
| 4 | Xác nhận hủy lịch | Dùng `window.confirm()` hoặc hủy ngay làm mất lịch | Xác nhận ngay trên thẻ bằng nút `"Chắc chắn hủy"` (kèm `"Giữ lại"`), không dùng `confirm()` | [04-cancel-confirm.png](evidence/04-cancel-confirm.png) |
| 5 | Trạng thái rỗng | Chỉ hiện chữ ngắn, không có nút điều hướng | Hiện lời nhắn `"Bạn chưa có lịch đặt phòng nào."` và nút `"Đặt phòng"` chuyển sang màn đặt phòng | [05-empty-state.png](evidence/05-empty-state.png) |

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | `Đọc docs/design-decisions.md và src/MyBookings.jsx, đối chiếu đủ 5 quyết định thiết kế, liệt kê các điểm lệch vào bảng rồi sửa src/MyBookings.jsx và src/styles.css đúng theo docs/design-decisions.md.` | Agent đối chiếu 5 quyết định, viết lại `src/MyBookings.jsx` (dùng thẻ `<ul>/<li>`, `formatDate`, `formatTimeRange`, state `confirmingId` xác nhận ngay trên thẻ, empty-state có nút `Đặt phòng`) và cập nhật `src/styles.css` (`#b3121b`, `border-radius: 8px`, `.btn-danger`, `.booking-list`). | Chạy `npm run server` và `npm run dev`, mở màn "Lịch của tôi" kiểm tra DOM & CSS: `tableCount: 0`, `cardCount: 2`, ngày giờ hiển thị `"Thứ Hai, 14/12  09:00–10:00"`, nút active/hủy `#b3121b`, `border-radius: 8px`. |
| 2 | `Chạy kiểm thử toàn bộ 5 quyết định trên trình duyệt, bấm thử "Hủy" -> "Chắc chắn hủy" hết các lịch để kiểm tra trạng thái rỗng và nút "Đặt phòng", đồng thời chụp ảnh bằng chứng vào evidence/.` | Agent chạy kiểm tra tương tác end-to-end qua trình duyệt, xác nhận bấm "Hủy" hiện `"Chắc chắn hủy"` + `"Giữ lại"` (không mở hộp `confirm()`), hủy hết 2 lịch của Nam hiện `"Bạn chưa có lịch đặt phòng nào."` + nút `"Đặt phòng"`, bấm `"Đặt phòng"` chuyển sang màn `"Đặt phòng họp"`, lưu 5 ảnh vào `evidence/`. | Đối chiếu trực tiếp 5 ảnh trong `evidence/` và chạy `npm run build` thành công. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch / thiếu gì:** Ở lần làm trước đó, mã nguồn `src/MyBookings.jsx` và `src/styles.css` đã được sửa theo 5 quyết định, nhưng thư mục `evidence/` mới chỉ có file `README.md` mô tả mà chưa có ảnh chụp màn hình thật, và `ai-log.md` chưa theo đúng mẫu `templates/ai-log.md` (còn ghi nhầm ngày mẫu `"2024-12-09"` thay vì dữ liệu hạt giống `"2026-12-14"` trong `server/db.js`).
- **Phát hiện bằng cách nào:** Kiểm tra danh sách file trong `ex01/app/evidence/`, đọc `server/db.js` và đối chiếu `ex01/app/ai-log.md` với `templates/ai-log.md`.
- **Đã xử lý và kiểm lại ra sao:** Chạy lại server + Vite, kiểm thử tương tác đầy đủ cả 5 quyết định (kể cả trạng thái rỗng sau khi hủy toàn bộ lịch của Nam và bấm nút `"Đặt phòng"`), chụp đầy đủ 5 ảnh PNG thật vào `evidence/`, chạy `npm run build` và cập nhật lại `ai-log.md` theo đúng mẫu.

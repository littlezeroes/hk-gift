# Authen · đổi design cần duyệt (đồng bộ đợt 1, 2026-11-12)

Code: `app/(core)/driver-care/activate/**` (Kích hoạt VinPay) và `app/(core)/driver-care/security-pin/**` (Nhập PIN, Quên PIN).
Xem: `http://localhost:3300/driver-care/activate/<step>` và `http://localhost:3300/driver-care/security-pin?state=<state>`.

## A. Đã đổi vì phải theo DLS / Core Wallet (cần user xác nhận)

| Màn | Thành phần | Trước | Sau (chuẩn) | Ghi chú |
|---|---|---|---|---|
| Kết quả kích hoạt: verified, success, failed, pending, unsupported, napas | Khối minh hoạ + tiêu đề + mô tả | Tự vẽ, căn **trái**, Heading M | `FeedbackState variant="status"`: căn **giữa**, minh hoạ 200, Title L, Body M, px 32 | Giống màn kết quả PIN và DLS Status Screen. Checklist và card hội viên giữ nguyên bên dưới |
| Kích hoạt · OTP ngân hàng | Bố cục | Logo ngân hàng 64 trên tiêu đề, ô PIN 8 dạng **box**, bàn phím 12 nút `Button secondary` trong footer | `AuthTitle` (large title) + `CodeField` 8 số **gạch chân**, bàn phím của máy (giống OTP Core Wallet) | **Bỏ logo ngân hàng** trên tiêu đề, vì Core Wallet: "no decorative icon above the title". "Mã dùng thử" chuyển xuống dòng meta |
| Kích hoạt · Khuôn mặt | Màn chụp | `LiveCapture` (khung oval xám, vạch quét xanh, header có tiêu đề lớn) | Core Wallet `FaceCaptureScreen`: nút X, tiêu đề giữa, viền khung đỏ → xanh khi đúng, ảnh mẫu của Core Wallet | Ảnh khuôn mặt mẫu đổi sang ảnh Core Wallet |
| PIN · Khuôn mặt (face-align, face-match) | Màn chụp | Artwork Figma (4 mảnh vòng SVG, ảnh crop) | `FaceCaptureScreen` (hold) | Giống mục trên |
| Kích hoạt · Thoát xác thực | Dialog | Dialog tự dựng | DLS `Dialog` (nút ngang Ở lại / Thoát) | Không icon, đúng Figma cũ |
| PIN · tạm khoá / bị xoá | Dialog | `security-dialog` riêng, không icon | DLS `Dialog type="icon"` + `iconType` warning / error (Slot Popup solid) | **Thêm icon**. Tạm khoá chỉ có 1 nút "Đã hiểu" |
| PIN · mọi màn nhập | Header | Status bar ảnh chụp + tiêu đề tự vẽ | DLS `Header` large title + `IconButton` back (nét back x 22) | "Thiết lập mã PIN mới" cũng là large title |
| PIN · bàn phím | Bàn phím | Ảnh bàn phím iOS (PNG) phủ nút trong suốt | DLS `KeypadIOS` (nền `--secondary`) | Nhìn hơi khác ảnh iOS gốc |
| PIN · OTP | Ô mã | PinInput box | `CodeField` gạch chân (Core Wallet) | Giống OTP kích hoạt |
| PIN · nút primary | Màu | Đen (token riêng `security-foundations`) | Đen qua `--btn-primary-bg` của màn | Driver-care mặc định teal GSM; màn VinPay giữ đen |
| Kích hoạt · Hướng dẫn quét NFC | Nút phát / dừng video | TextButton + icon lucide, nền trắng mờ | `IconButton shape="circle"` + Hugeicons Play/Pause | |
| Kích hoạt · Bắt đầu | Icon 3 bước | lucide ShieldCheck / Landmark / Wallet (Gift / BadgeCheck) | Hugeicons SecurityCheck / Bank / Wallet01 (Gift / CheckmarkBadge01) | Cùng nét, cùng kích thước 24 |
| Kích hoạt · Liên kết ngân hàng | Card thông tin | padding 14 | padding 16 (card spec 12, 16, 22) | |

## B. Đề xuất, chưa đổi (cần user quyết)

| Màn | Thành phần | Hiện tại | Chuẩn (Tiện ích / DLS / Core Wallet) | Đề xuất |
|---|---|---|---|---|
| Toàn bộ eKYC (Bắt đầu, story, NFC, kết quả) | Minh hoạ | Bộ 3D "champagne" riêng (thẻ, khuôn mặt, dấu tích) có accent **vàng** `#c8ac7c` và vạch quét xanh iOS `#007aff` | Tiện ích: illus 3D `.webp` cùng bộ, màu theo token | Chọn: giữ bộ champagne cho eKYC, hay vẽ lại cùng bộ Tiện ích. Hiện để `dls-allow` có lý do |
| Kết quả PIN (reset-success/failed) và kết quả kích hoạt | Minh hoạ | 2 bộ khác nhau (PIN: thư mục 3D; kích hoạt: dấu tích champagne) | Một bộ illus trạng thái | Thống nhất 1 bộ thành công / thất bại / đang xử lý |
| Kích hoạt · Hướng dẫn xác thực (story) | Card tối | Gradient tối + tiêu đề slide Title L trong card | Không có mẫu trong Core Wallet / Tiện ích | Giữ (story là pattern riêng của eKYC). Tiêu đề slide đã chuyển h1 → h2 |
| Kích hoạt · Quét NFC | Sheet hệ thống | Giả lập sheet NFC của iOS (màu, font, nút "Hủy" của iOS) | Là UI hệ điều hành, không phải DLS | Giữ, có `dls-allow`. Nếu muốn có thể bỏ và chỉ hiện trạng thái trong app |
| Kích hoạt · Liên kết ngân hàng | Tiêu đề trùng | Header "Liên kết ngân hàng" + tiêu đề section "Liên kết ngân hàng" | 1 tiêu đề | Bỏ tiêu đề section đầu, hoặc đổi thành "Ngân hàng" |
| Kích hoạt · Kiểm tra thông tin | Card thông tin | Card `bg-secondary` tự dựng, các dòng label / value | Core Wallet `DetailsRows` / `ItemList` | Chuyển sang component dòng chi tiết dùng chung (cần Core Wallet export) |
| Kích hoạt · CCCD (chụp) | Tiêu đề trên camera | h1 Title M căn giữa trên nền tối | Giống `FaceCaptureScreen` (tiêu đề giữa trên camera) | Giữ, có `dls-allow` |

## Copy đã sửa (lỗi chính tả / placeholder)
- "Thiếp lập mã PIN mới" → "Thiết lập mã PIN mới".
- Lỗi PIN nhập lại "Lỗi gì đấy" → "Mã PIN nhập lại không khớp".
- Lưu ý PIN: "123456. 987654,hoặc các dãy lập" → "123456, 987654 hoặc các dãy lặp".
- Sheet chính sách: tiêu đề "Chính sách bảo mật" + h2 trùng → một tiêu đề "Chính sách bảo vệ dữ liệu cá nhân".

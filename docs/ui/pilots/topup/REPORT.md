# Nạp tiền F01

Màn nhập tiền, sheet chọn nguồn và sheet Sinh lời đã map vào DLS. Route, trạng thái, component, props và callback được liệt kê trong [screen.json](screen.json).

| Kiểm tra | VinPay | GSM |
|---|---|---|
| Fixture 500.000đ và CTA, nhập/xóa bằng keypad, lọc chữ và lỗi tối thiểu, tính lại phí, chọn nguồn, toggle và mở/đóng chi tiết, chuyển sang xác thực | 7/7 đạt | 7/7 đạt |
| Header, back, tab, input và summary ở F01-S02 | Khớp baseline local | Khớp baseline local |
| Mở hai sheet, so khung, tiêu đề, padding, radio, logo, banner, bảng, CTA, home indicator | Khớp các thuộc tính đã đo | Khớp các thuộc tính đã đo |

Đối chiếu bằng Chrome tại 390 × 844, theme sáng, profile wallet, reduced motion. Baseline local là revision `301ef814`. So sánh dùng hình học DOM, màu, radius và typography của phần chữ. Với hình SVG ngân hàng, so kích thước, căn chỉnh, rotation và nguồn artwork. Cả chín file SVG ngân hàng trùng byte với bộ artwork trước migration.

Từ Home VinClub, bài test `nap-tien` mở Tiện ích và Nạp/Rút bằng một lần bấm, nhập 500.000đ, xác thực Smart OTP, xác nhận qua Techcombank và kiểm tra số tiền trên biên nhận.

Chạy lại tương tác bằng `PORT=3366 node scripts/verify-topup-pilot.mjs /tmp/topup-behavior.json`. Endpoint trực tuyến chưa xác nhận cùng revision với local.

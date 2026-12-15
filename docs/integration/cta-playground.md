# CTA playground · 10 option từ logo

URL: `/cta-demo?ctaMaterial=noir`.

Bảng thử dùng Button DLS thật và ảnh logo do người dùng cung cấp. Chọn một trong 10 option để đổi chất liệu CTA trên toàn bộ demo, kiểm tra trên nền sáng/tối, trong 4 bố cục và trên 6 màn sản phẩm. `Hiện tại` khôi phục phần nhìn gốc để so sánh.

| Option | Treatment |
| --- | --- |
| 01 Champagne satin | Capsule vàng mịn, phản sáng nhẹ |
| 02 Gold bevel | Khối vàng, cạnh vát và bóng nâng rõ |
| 03 Obsidian gold | Capsule đen, viền vàng, chữ champagne |
| 04 Smoked glass | Kính nâu khói, highlight mềm, bo 14px |
| 05 Brushed metal | Kim loại xước ngang, ánh vàng lạnh |
| 06 Gold foil | Vàng lá phản sáng, nếp gấp ngang và vệt sáng chéo |
| 07 Ivory gold | Mặt ngà, viền vàng, bo 14px |
| 08 Gold outline | Nền trong, đường viền vàng đôi, chữ theo nền |
| 09 Folded ingot | Hai mặt phẳng kim loại, cắt góc gợi logo |
| 10 Noir inset | Nâu đen, đường viền vàng chìm, bo 14px |

Bố cục thử: full-width; hai nút cạnh nhau; chính–phụ xếp dọc; giá cạnh CTA. Đây là các bố cục để đánh giá phân cấp và cách chia không gian, có feedback khi bấm thử. 6 màn nhúng là sản phẩm hiện có: Nạp tiền, Vé sự kiện, Xác nhận đổi ưu đãi, Xác nhận bảo hiểm, Giới thiệu sinh lời, Giới thiệu khoản vay. Các màn giữ luồng và bố cục riêng, thay chất liệu button theo option.

Chất liệu là opt-in qua `ctaMaterial=<id>`; không đổi mặc định của Home hoặc các luồng đang sử dụng. Không sửa package DLS hoặc tạo button thay thế. App-level provider truyền lựa chọn qua iframe cùng origin. CSS giữ vùng bấm, phần nhãn, loading/disabled và press inset của DLS. Hành động phụ và danger giữ treatment gốc. Màu/chất liệu, góc và clip của các option nằm trong `app/cta-material.css`.

Kiểm tra: `node scripts/integration/cta-demo.mjs`. Bộ kiểm chạy 60 tổ hợp material × màn thật trên Chrome; chuyển về bản hiện tại; hai nền; bấm thử 4 bố cục; 10 lựa chọn trên WebKit iPhone SE và iPhone 13; kiểm tra tràn ngang và iframe Nạp tiền trên mobile. Kết quả cuối: `cta-verification.json`. Screenshot và log chi tiết nằm trong `output/`.

Giới hạn: giả lập trình duyệt, chưa test trên thiết bị vật lý. 22 lỗi TypeScript nền của snapshot vẫn còn; không có lỗi mới ở các file CTA/demo. Build sử dụng cấu hình ignoreBuildErrors hiện có.

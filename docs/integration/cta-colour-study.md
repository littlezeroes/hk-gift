# CTA colour study · 21/11/2026

URL: `/cta-demo?study=color&ctaMaterial=logo-black`.

Phản hồi: cả 10 treatment trước chưa hợp; người dùng nghi ngờ nguyên nhân là màu. Bản thử mới giữ cùng Button DLS capsule 48px, cùng bề mặt phẳng, không gradient/shadow, thay bảng màu để người dùng đánh giá riêng phần màu. Các layout và màn sản phẩm vẫn có thể so sánh như bản trước.

Ảnh nguồn là screenshot logo 62×34px do người dùng cung cấp. Quantize RGB thành 12 cụm để tìm các màu đại diện; đây là mẫu màu từ raster tham chiếu, không phải bộ màu thương hiệu chính thức.

| Vai trò trong ảnh | Màu đại diện |
| --- | --- |
| Đen ấm | #0E0D0B |
| Nâu kim loại | #2D2619 |
| Bronze | #4D422E |
| Taupe | #A4957A |
| Cạnh sáng | #CABEA8 |

| Option | Nền | Chữ | Nguồn |
| --- | --- | --- | --- |
| Đen ấm | #0E0D0B | #CABEA8 | Nền và cạnh sáng của logo |
| Bronze trầm | #4D422E | #CABEA8 | Mặt kim loại và cạnh sáng của logo |
| Xám than | #292B2B | #E8E5DF | Bảng màu trung tính để đối chiếu nhiệt độ màu |
| Stone | #CABEA8 | #0E0D0B | Đảo màu cạnh sáng và nền logo |
| Vàng be trước | #D8C299 | #251E12 | Mẫu màu cũ, cùng hình dáng và bề mặt phẳng |

Chọn `Thử màu` để xem bản mới, `Chất liệu` để mở 10 treatment. Màu được truyền tới iframe qua cơ chế opt-in có sẵn; các luồng mặc định giữ giao diện gốc. Chưa chốt option thắng: độ hợp logo là quyết định thị giác cần người dùng đánh giá, không thể kết luận từ test kỹ thuật.

Kiểm tra: `CTA_STUDY=color CTA_OUT=output/cta-colour-production APP_ORIGIN=https://huykieu-design.vercel.app node scripts/integration/cta-demo.mjs`. 5 mẫu màu × 6 màn thật, đối chiếu computed background/text với mẫu màu, kiểm tra bề mặt phẳng, độ tương phản ít nhất 4.5:1, vùng bấm, scale và tràn ngang. Có kiểm tra chuyển option, các bố cục và WebKit iPhone SE/iPhone 13. Kết quả cuối ở `cta-colour-verification.json`.

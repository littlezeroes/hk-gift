# Gold Bevel · thin edge revision

Người dùng chọn Gold Bevel là hướng tốt nhất và yêu cầu giảm cảm giác dày, đồng thời tìm reference trên internet. Bản sửa giữ tông vàng của option 02, thu độ nổi về một cạnh mảnh. Bảng thử màu vẫn có ở chế độ Thử màu; hướng mặc định của studio là Gold Bevel theo lựa chọn mới nhất.

Demo: `/cta-demo?study=material&ctaMaterial=bevel`.

## Reference đã xem

- [Coyote Lab · Metal](https://coyoteconcept.com/lab/metal): dùng mặt kim loại với nhiều lớp ánh sáng, highlight và shadow inset 1px. Tham khảo cách biểu diễn chất liệu ở mặt và cạnh, thay vì tăng khối đế. Bản sửa không dùng chuyển động con trỏ hoặc tải code ngoài vào ứng dụng.
- [Beby Kurniawan · Get in touch button](https://dribbble.com/shots/26133563-Get-in-touch-button): tham khảo tông kim loại ấm và phản sáng dịu. Không sao chép tỷ lệ, hình dáng hoặc asset của shot.
- [Framer University · Metallic UI Component](https://framer.university/resources/metallic-ui-component-in-framer): xem cấu trúc nhiều lớp của vật liệu, làm nguồn bổ sung; không dùng độ dày của mẫu này làm đích.

Đây là lựa chọn thiết kế suy ra từ các reference, không phải tiêu chuẩn bắt buộc.

## Thay đổi

Gold Bevel trước có shadow inset đáy 3px, các cạnh bên 2px, bóng đế cứng 3px và bóng mềm 6px/10px. Bản mới dùng highlight trên 1px, inset đáy 1px, bóng ngoài y=1px/blur=2px. Phần lớn mặt nút dùng cùng màu vàng nền; gradient bắt sáng chỉ còn ở hai mép. Button DLS vẫn cao 48px, giữ font, vùng bấm, press, focus, loading và disabled.

Không áp toàn bộ ứng dụng như một quyết định thiết kế đã chốt. Các skin vẫn opt-in bằng ctaMaterial.

## Kiểm tra

`CTA_ONLY_MATERIAL=bevel node scripts/integration/cta-demo.mjs` chạy qua 6 màn thật; kiểm tra button không bị scale, không tràn ngang, vùng bấm và shadow offset tối đa 1px/blur tối đa 2px. Có thêm so nền, các bố cục, WebKit iPhone SE/iPhone 13. Giới hạn: browser emulation, chưa test trên thiết bị vật lý. Các lỗi TypeScript nền của source không thay đổi.

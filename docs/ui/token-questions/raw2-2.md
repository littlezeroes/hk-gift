apps/vinclub/dls/onboarding/controls.tsx:23 — nhóm nhãn và mã vùng điện thoại — TextField hiện không giữ được cấu trúc nhãn, mã vùng và kiểu focus hiện tại; input bên trong dùng DLS Input.
apps/vinclub/dls/onboarding/controls.tsx:34 — hàng ô mã xác thực — PinInput DLS dùng nhiều input với bàn phím hệ thống, không giữ được inputMode="none" và điều khiển bằng keypad của luồng này; input ẩn dùng DLS Input.
apps/vinclub/dls/onboarding/controls.tsx:43 — thanh home indicator — phần trang trí của bàn phím, không có prop độc lập phù hợp trong KeypadIOS.
registry/features/shopping/app.tsx:155 — tóm tắt sự kiện trong vé — bố cục ảnh và bốn dòng thông tin không khớp các slot của ItemListItem mà vẫn giữ thứ tự và bố cục.
registry/features/shopping/app.tsx:156 — đồng hồ giữ chỗ — hiển thị trạng thái đếm ngược với giá trị động; không có component DLS tương ứng.
registry/features/shopping/app.tsx:197 — hologram và ảnh chờ — artwork trang trí có nhiều lớp, không phải image frame nội dung.
registry/features/shopping/app.tsx:197 — thanh tiến trình hàng chờ — DLS không có component progress bar.
registry/features/shopping/app.tsx:201 — sơ đồ sân khấu, khu vực, ghế và chú giải — bố cục tương tác đặc thù của sơ đồ chỗ ngồi; các ghế đã dùng SelectBox.
registry/features/shopping/app.tsx:214 — ảnh trạng thái vé — artwork minh họa có kích thước và cách đặt riêng, không có variant ImageFrame phù hợp.
registry/features/shopping/app.tsx:218 — thẻ vé đã mua — bố cục vé và cuống vé tương tác không khớp ItemListItem.
registry/features/shopping/app.tsx:221 — bố cục vé điện tử và mã QR — nội dung vé và mã QR tạo động không khớp variant component DLS hiện có.

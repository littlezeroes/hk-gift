# Colour packet color3-app-vinclub-globals-css-3

Các khai báo sau được giữ nguyên vì cùng một màu được dùng cho nhiều điểm dừng gradient, hiệu ứng hoặc chất liệu và chưa đủ căn cứ chọn một vai trò chung:

- `--color-orange-700`: kết cấu giấy trong `app/(vinclub)/vinclub-home/ref-layouts.css`.
- `--color-lime-50`, `--color-lime-200`: gradient nội dung trang chủ và hiệu ứng nhận điểm trong `packages/design-system/src/react-dom/styles/overlays/home-content-tabs.css` và `packages/design-system/src/react-dom/styles/utilities/visuals.css`.
- `--color-lime-300`, `--color-teal-200`: gradient hiệu ứng nhận điểm trong `apps/vinclub/dls/react/styles/utilities/visuals.css`.
- `--color-cyan-200`: gradient và bóng của tuỳ biến thẻ trong `app/(vinclub)/vinclub-card-customize/card-customize.css`.

Cần xác định vai trò cho từng điểm dừng tại nơi sử dụng trước khi thay khai báo chung; giữ nguyên giá trị hiện tại.

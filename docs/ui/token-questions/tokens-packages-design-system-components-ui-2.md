# Token questions: tokens-packages-design-system-components-ui-2

Các giá trị sau được giữ nguyên vì chưa có token semantic mô tả đúng vai trò; số dòng theo bản hiện tại.

- packages/design-system/components/ui/product-classes.ts:13 -mt-[1px] — độ chồng đầu mũi tên tooltip lên thân — không có token khoảng chồng dành cho mũi tên tooltip.
- packages/design-system/components/ui/product-classes.ts:14 mt-[1px] — khoảng dịch một pixel của utility dùng chung — không xác định được vai trò để chọn token khoảng cách.
- packages/design-system/components/ui/product-classes.ts:97 text-[0.65em] — cỡ chữ tương đối của utility dùng chung — không xác định được vai trò nội dung để chọn text style.
- packages/design-system/components/ui/products.css:388 0.65em — cỡ chữ tương đối của utility dùng chung — không xác định được vai trò nội dung để chọn text style.
- packages/design-system/components/ui/products.css:742 #fff — giá trị khởi tạo của thuộc tính framework đăng ký bằng @property — giá trị khởi tạo phải độc lập khi tính toán, không thể dùng biến token theo theme.
- packages/design-system/components/ui/surfaces.css:1145 #0000 — giá trị khởi tạo bóng trong @property của framework — giá trị khởi tạo phải độc lập khi tính toán, không thể dùng biến token theo theme.
- packages/design-system/components/ui/surfaces.css:1159 #0000 — giá trị khởi tạo bóng trong @property của framework — giá trị khởi tạo phải độc lập khi tính toán, không thể dùng biến token theo theme.
- packages/design-system/components/ui/surfaces.css:1177 #0000 — giá trị khởi tạo vòng trong @property của framework — giá trị khởi tạo phải độc lập khi tính toán, không thể dùng biến token theo theme.
- packages/design-system/components/ui/surfaces.css:1186 #0000 — giá trị khởi tạo vòng trong @property của framework — giá trị khởi tạo phải độc lập khi tính toán, không thể dùng biến token theo theme.
- packages/design-system/components/ui/surfaces.css:1200 #fff — giá trị khởi tạo màu offset vòng trong @property của framework — giá trị khởi tạo phải độc lập khi tính toán, không thể dùng biến token theo theme.
- packages/design-system/components/ui/surfaces.css:1205 #0000 — giá trị khởi tạo bóng offset vòng trong @property của framework — giá trị khởi tạo phải độc lập khi tính toán, không thể dùng biến token theo theme.

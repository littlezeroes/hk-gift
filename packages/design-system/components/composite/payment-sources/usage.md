# Payment Sources

Màn Nạp tiền truyền các nguồn đủ điều kiện, nguồn đang chọn, logo và callback vào `MethodCards`. DLS sở hữu hình dạng thẻ, nhãn, dấu chọn, cảnh báo và nút thêm liên kết. Nút “Xem tất cả” mở sheet do màn quản lý.

Khi có “Xem tất cả”, giữ thẻ đang chọn, tối đa một nguồn khác vừa chiều rộng và nút thêm nếu được truyền. Khi không có hành động mở danh sách, cho cuộn ngang. Với nguồn ngân hàng chưa chọn, chỉ hiện logo và số cuối. Trạng thái lỗi thay dấu chọn bằng cảnh báo và viền đỏ.

Flutter dùng cùng `selectedId` và callbacks. Dùng chiều rộng nội dung sau inset để xác định số thẻ vừa hàng. Nút thêm có tên truy cập là tên của option. Viền chọn dùng nửa `size-icon-stroke-base`.

# Flow check · draft-vas

**FAIL** · 8 lỗi · 9 cảnh báo · 22 câu hỏi

## Lỗi
- Vẽ "1. Kiểm tra hóa đơn đã lưu + thanh toán": 13 đường cắt qua node
- Vẽ "2. Số điện thoại đã lưu + thanh toán": 2 đường cắt qua node
- Vẽ "9. Thêm hóa đơn khoản vay": 2 đường cắt qua node
- Vẽ "▢ Module · Xác thực Smart OTP": 2 đường cắt qua node
- Vẽ "▢ Module · Tra cứu và thanh toán · bill": 2 đường cắt qua node
- Vẽ "▢ Module · Tra cứu và thanh toán · water": 2 đường cắt qua node
- Vẽ "▢ Module · Tra cứu và thanh toán · internet": 2 đường cắt qua node
- Vẽ "▢ Module · Tra cứu và thanh toán · loan": 2 đường cắt qua node

## Cảnh báo
- Flow "Kiểm tra hóa đơn đã lưu + thanh toán": chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)
- Flow "Số điện thoại đã lưu + thanh toán": chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)
- Flow "Nạp tiền điện thoại": chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)
- Flow "Mua data": chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)
- Flow "Mua mã thẻ": chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)
- Flow "Thêm hóa đơn điện": chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)
- Flow "Thêm hóa đơn nước": chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)
- Flow "Thêm hóa đơn Internet": chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)
- Flow "Thêm hóa đơn khoản vay": chưa thấy đủ 3 kết quả (Thành công / Đang xử lý / Thất bại)

## Câu hỏi độ phủ (thiếu state so với Figma / PRD)
- [state-chua-co-trong-flow] State "Chi tiết hóa đơn · Có nợ · có tên gợi nhớ · CTA Thanh toán" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ? · Figma 1:36791
- [state-chua-co-trong-flow] State "Chi tiết hóa đơn · Sheet xác nhận thanh toán · Face ID đang quét trên sheet Confirm" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ? · Figma 40018622:28181
- [state-chua-co-trong-flow] State "Kết quả giao dịch · Mua data · Đang xử lý" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Kết quả giao dịch · Mua data · Thất bại" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Kết quả giao dịch · Mua mã thẻ · Thành công" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Kết quả giao dịch · Mua mã thẻ · Đang xử lý" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Kết quả giao dịch · Mua mã thẻ · Thất bại" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Kết quả giao dịch · Thanh toán khoản vay · Đang xử lý" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Kết quả giao dịch · Thanh toán khoản vay · Thất bại" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chi tiết giao dịch · Mua data · Thành công" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chi tiết giao dịch · Mua data · Đang xử lý" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chi tiết giao dịch · Mua data · Thất bại" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chi tiết giao dịch · Mua mã thẻ · Thành công" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chi tiết giao dịch · Mua mã thẻ · Đang xử lý" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chi tiết giao dịch · Mua mã thẻ · Thất bại" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chi tiết giao dịch · Thanh toán khoản vay · Thành công" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chi tiết giao dịch · Thanh toán khoản vay · Đang xử lý" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chi tiết giao dịch · Thanh toán khoản vay · Thất bại" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ?
- [state-chua-co-trong-flow] State "Chọn nhà cung cấp / tổ chức · Focus + bàn phím · placeholder 'nhà cung cấp nào?' · danh sách NCC (Nước: Nước Đà Nẵng / Nước Hồ Chí Minh / Nước Hà Nội, nhóm Miền Nam: Cấp nước Đồng Nai…; Internet: FPT Telecom / Viettel Telecom / VNPT)" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ? · Figma 40018622:29771
- [state-chua-co-trong-flow] State "Chọn nhà cung cấp / tổ chức · Không có kết quả · gõ 'hihihaha' · minh họa kính lúp + 'Không tìm thấy nhà cung cấp' · 'Có thể bạn vừa nhập từ khoá chưa chính xác. Thử tìm lại với từ khoá khác nhé!'" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ? · Figma 40018622:29785
- [state-chua-co-trong-flow] State "Chọn nhà cung cấp / tổ chức · Có kết quả · gõ 'hồ' → 1 dòng 'Nước Hồ Chí Minh' (Internet: gõ 'viet' → 'Viettel Telecom')" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ? · Figma 40018622:29780
- [state-chua-co-trong-flow] State "Chọn nhà cung cấp / tổ chức · Sheet 'Thanh toán' chọn dịch vụ (mở khi tap chữ dịch vụ xanh): Thanh toán hóa đơn — Điện, Nước, Internet, Khoản vay; Điện thoại — Nạp tiền, Mua mã thẻ, Mua data" có trong catalog nhưng không nằm trong flow nào. Thuộc nhánh nào (vẽ thêm) hay bỏ? · Figma 40018622:29804
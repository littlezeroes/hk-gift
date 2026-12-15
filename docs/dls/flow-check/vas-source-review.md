# VAS · Đối chiếu nguồn trước khi vẽ R19

Ngày đọc: 16/11/2026. Trạng thái: đã chuẩn bị danh sách, đang chờ chốt theo bước 1 của skill flow-r19; chưa đăng ký sơ đồ R19 VAS và chưa chạy gate cho sơ đồ mới.

## Nguồn đã kiểm tra

- Figma `[Handoff] VAS`, file `vgYqlku5tKjoq4y0e4aqWd`, trang Flow `1:3`. Đã mở ảnh 10 section hiện hành: `40018622:28002`, `28248`, `28441`, `28762`, `29233`, `29392`, `29614`, `29763`, `29936`, `30111`. Hai section `4108:*` là bản cũ. Bản export artwork không phải flow nghiệp vụ.
- PRD VAS Quy hoạch tổng thể sang Thin Core: Version 67, cập nhật 07/11/2026, DRAFT. Có yêu cầu nghiệp vụ xử lý giao dịch, channel, callback, idempotency.
- PRD Xác thực giao dịch bằng Soft OTP: Version 63, cập nhật 03/07/2026. Nhóm thanh toán hóa đơn, thẻ điện thoại, data chuyển sang SOTP.
- PRD VinClub VAS và Standalone App VAS: Version 3, cập nhật 29/10/2026; nội dung user stories còn là khung mẫu. Không dùng khung trống làm bằng chứng cho nhánh mới.
- PRD VAS UI v2 (Version 62, 19/06/2026) và Lưu hóa đơn/SĐT VAS 2.0 (Version 61, 11/06/2026): đều mang nhãn **archived documents - NOT USE**. Chỉ đối chiếu lịch sử cho đến khi user xác nhận còn áp dụng.

## Danh sách đề xuất

| # | Flow | Entry | Node nguồn | Phạm vi |
|---|---|---|---|---|
| 1 | Thanh toán hóa đơn | Home · Hóa đơn đã lưu · Thêm hóa đơn | 40018622:28002, 29614, 29763, 29936 | Điện/nước/internet và hóa đơn đã lưu là các nhánh cùng mục tiêu. |
| 2 | Thanh toán khoản vay | Home · Sheet Thanh toán | 40018622:30111 | Mã hợp đồng hoặc CCCD/CMND theo tổ chức. |
| 3 | Nạp điện thoại | Home · SĐT đã lưu · Sheet Thanh toán | 40018622:28248, 28441 | Nhập tay, chọn số đã lưu, đổi nhà mạng. |
| 4 | Mua data | Home · Sheet Thanh toán | 40018622:28762 | Nhập tay, chọn số đã lưu, đổi nhà mạng. |
| 5 | Mua mã thẻ | Home · Sheet Thanh toán | 40018622:29233 | Chọn nhà mạng và mệnh giá; bảo trì. |
| 6 | Quản lý hóa đơn đã lưu | Home · Hóa đơn đã lưu | 40018622:28201, 28214 | Xem, đổi tên, xóa. Lưu mới nằm ở tra cứu/kết quả. |
| 7 | Quản lý SĐT đã lưu | Home · Tab SĐT đã lưu | 40018622:28389, 28418 | Xem, đổi tên, xóa. Lưu mới nằm ở kết quả. |

Module dự kiến: tra cứu hóa đơn, xác nhận/phí, xác thực Smart OTP (reuse Core), kết quả theo loại giao dịch, lưu thông tin, đổi tên/xóa theo đối tượng. Chưa chốt số module trước khi xếp các nhánh. Không tạo flow riêng cho mỗi trạng thái nhập liệu.

## Luật có nguồn hiện hành

1. Thin Core dòng 319: “yêu cầu xác thực bằng SoftOTP cho các giao dịch tài chính (thanh toán hóa đơn, nạp thẻ).” Face ID trong Figma không thay thế bước SOTP.
2. Thin Core dòng 1393–1394: request lặp khi PENDING trả trạng thái hiện tại; đã SUCCESS/FAILED trả kết quả ghi nhận. Không khởi tạo lần thanh toán thứ hai từ retry cùng request.
3. Thin Core dòng 1056–1057 và 1442–1445: giao dịch đã khởi tạo hợp lệ tiếp tục vòng đời; không đổi PENDING thành FAILED/CANCELLED chỉ vì service/channel bị ngừng.
4. Figma section 29392 thể hiện bốn cấu hình phí: không phí, phí NCC, phí VinPay, cả hai. Đây là biến thể xác nhận, không phải bốn flow.
5. Figma section 28053 và 28341 có ba kết quả thành công/đang xử lý/thất bại và chi tiết tương ứng.

## Mâu thuẫn và thiếu nguồn cần chốt

| Chủ đề | Bằng chứng | Cách xử lý trước khi chốt |
|---|---|---|
| Đổi nhà mạng nạp tiền | Figma 28488/28736 cho chọn thủ công; UI v2 dòng 2349, 2399 nói không tự chọn, dòng 2406 còn hỏi UX/Tech | Vẽ Figma, ghi câu hỏi quyền chọn thủ công; không coi PRD archived đã supersede Figma |
| Bảo trì nạp tiền | Figma 28508 là maintenance page; UI v2 dòng 2343–2344/2362–2365 yêu cầu dialog chuyển Mua mã thẻ | Chưa thêm redirect như luật hiện hành nếu chưa được xác nhận |
| Mệnh giá mặc định | Figma minh họa 100.000đ; UI v2 dòng 2347/2468 dùng 50.000đ và lịch sử | Không chốt số tiền mặc định chỉ từ sample screenshot |
| Khoản vay không tìm thấy | Figma 30111 dùng dialog; UI v2 dòng 539–543 yêu cầu lỗi inline và khóa Tiếp tục đến khi sửa | Ghi conflict, không tự trộn hai hành vi |
| Trạng thái đã lưu trên kết quả | Figma có biến thể không card khi đã lưu; PRD Lưu dòng 1017–1020 yêu cầu tick và link | Cần chọn quy tắc còn hiệu lực |
| Rate limit và cache | PRD Lưu dùng x/y/z và TTL cấu hình; Figma chỉ hiển thị thông báo | Không chốt 15 phút từ fixture thành nghiệp vụ |
| Điều kiện đầu vào | PRD cũ có login/eKYC, PRD SOTP yêu cầu kích hoạt; Figma VAS không vẽ đầy đủ trạng thái bị chặn | Reuse module Core đúng ngữ cảnh; ghi thiếu màn VAS, không mượn ảnh Nạp/Rút |
| Danh bạ thiết bị | Figma 28520/28926 dẫn sang flow Truy cập danh bạ | Cần nguồn/module quyền danh bạ; không tự giả lập danh bạ bằng danh sách đã lưu |
| Kết quả data/thẻ/vay | Một số state catalog chưa gắn Figma | Đánh dấu nguồn thiết kế thiếu; không báo đủ coverage chỉ vì route tồn tại |

## Gate và bước tiếp

Catalog hiện có 10 screen, 149 state, 26 flow cũ. Danh sách state chưa có node Figma nằm trong `vas-source-review.json`.
Sau khi chốt danh sách: dựng dữ liệu R19 trong Design Engine → gate A dữ liệu → gate C giao cắt/chồng/mũi tên → gate B đối chiếu catalog/Figma/PRD. Chưa có kết quả PASS cho VAS R19 ở lần đọc nguồn này.

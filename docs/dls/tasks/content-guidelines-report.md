# Báo cáo chuyển thể hướng dẫn nội dung VinPay

## Phạm vi hoàn thành

Đã đọc một bản duy nhất từ nguồn chỉ đọc `/Users/huykieu/Downloads/Content_Guidelines.md`. Phần SMS kết thúc bản đầu nối ngay với tiêu đề của bản lặp ở dòng 763; không dùng lại phần nội dung trùng. Chỉ tạo bốn file được giao:

1. `docs/dls/content/content-guidelines.md`: hướng dẫn tiếng Việt cho ví điện tử VinPay trong VinClub.
2. `packages/design-system/content/content-rules.json`: 27 quy tắc dạng mảng cho lớp ontology 5 và lint tương lai.
3. `packages/design-system/content/content-rules.test.mjs`: kiểm tra cấu trúc, regex, toàn bộ ví dụ đúng/sai và các trường hợp biên.
4. `docs/dls/tasks/content-guidelines-report.md`: báo cáo này.

## Nội dung đã chuyển thể

- Thay nhận diện thương hiệu nguồn bằng VinPay; diễn đạt đúng là ví điện tử trong VinClub, bỏ định vị ngân hàng, tiền gửi, lãi suất và tuyên bố dẫn đầu thị trường.
- Giữ cấu trúc Brand Vision, Brand Core Values và Brand Personality, đặt `> Cần VinPay xác nhận` tại từng mục; các nhóm giá trị/tính cách chỉ là cấu trúc tham chiếu.
- Giữ ba nguyên tắc chung, đầy đủ 5C, các chiều tông giọng, ngôi xưng và sáu nhóm tình huống: giao tiếp, hướng dẫn, hoàn tất, khuyến khích, lỗi dữ liệu, lỗi hệ thống.
- Thống nhất “VinPay/chúng tôi” và “bạn” ở các kênh; dùng kiểu câu, thay quy định viết hoa từng từ và xưng hô mâu thuẫn trong nguồn.
- Chuyển ví dụ tiền Việt đúng sang `1.000.000đ`, `0đ`, `-50.000đ`, `+1.200.000đ`; giữ ngoại tệ `423,200.00 USD`. Ví dụ có khoảng cách trước `đ` chỉ còn ở mục ❌ để minh họa vi phạm.
- Giữ chuẩn tài khoản 4-4-4-n, thẻ 4-4-4-4, nhóm điện thoại quốc tế/nội địa; sửa diễn giải số lượng chữ số không khớp ví dụ trong nguồn, không gán độ dài tài khoản mới cho VinPay.
- Chuẩn hóa ngày `dd/mm/yyyy`, giờ giao dịch `hh:mm`, giữ cách viết giờ tròn `10h` trong câu và thời lượng có đơn vị; giữ hướng dẫn địa danh, tránh tự đổi tên hành chính.
- Xóa số hotline cũ; dùng đúng placeholder `Hotline VinPay: <cần xác nhận>`.
- Bổ sung ngắt dòng: từ mồ côi, nhóm nghĩa, tên thương hiệu/sản phẩm, số tiền, ngày/giờ, định danh, OTP, số và đơn vị; nêu U+00A0, `white-space: nowrap`, `text-wrap: balance`/`pretty`, tối đa 2 dòng tiêu đề và 1 dòng nút.
- Ví dụ ngắt dòng bám ngữ cảnh repo: onboarding “Nhập mã / xác thực”, màn liên kết với mô tả tài khoản chính chủ, màn chuyển tiền/nhập tiền. Chỉ đưa hướng dẫn, không sửa hoặc tuyên bố đã đo render các màn hình.
- Giữ mẫu push, in-app, dialog và SMS; bỏ email vì chưa có phạm vi kênh email cho ví trong ứng dụng. Ghi rõ điều kiện bổ sung lại email nếu được xác nhận.
- Không sao chép giới hạn SMS theo nhà mạng từ nguồn thành quy định vận hành; giữ mẫu không dấu nhưng bảo toàn `đ` trong tiền, yêu cầu kiểm tra encoding/phân đoạn thực tế.

## Cần VinPay xác nhận

| Nội dung | Việc cần xác nhận trước khi phát hành |
|---|---|
| Tầm nhìn, giá trị và tính cách | Định vị được duyệt; không mặc định các nhóm tham chiếu là tuyên bố chính thức |
| Tiếng nói và bảng thuật ngữ | Chốt đề xuất xưng hô “bạn”, kiểu câu, tên tính năng/sản phẩm và các tên cần bảo vệ khỏi ngắt dòng |
| Hotline | Số hỗ trợ thật và cách hiển thị; placeholder không phải dữ liệu để phát hành |
| Thời gian, phí, hạn mức, ưu đãi | Lấy từ cấu hình/sản phẩm/vận hành đã xác nhận, không dùng ví dụ biên tập như cam kết |
| Trạng thái giao dịch và sự cố | Nguồn trạng thái, bước retry an toàn, thời điểm có thể nói đội ngũ đang xử lý và nơi kiểm tra kết quả |
| Trường định danh | Độ dài tài khoản theo ngân hàng, định dạng thẻ ngoài 16 chữ số, mã vùng/quốc gia được hỗ trợ và chính sách che dữ liệu |
| Push và in-app | Điểm mở chi tiết, cấu hình riêng tư và dữ liệu được phép hiển thị ngoài ứng dụng |
| SMS | Gateway, brandname, encoding, giới hạn ký tự/số đoạn, mẫu OTP và mẫu giao dịch; `đ` cần được kiểm tra trong encoding thực tế |
| Email | Có cần kênh email giao dịch hay không; nếu có, đặc tả riêng |
| Ngắt dòng | Review màn hẹp, dữ liệu dài, cỡ chữ lớn và tên sản phẩm thật trước khi phát hành |

## Kiểm tra và giới hạn

Lệnh: `node --test packages/design-system/content/content-rules.test.mjs`.

Kết quả: **58/58 test đạt**, gồm kiểm tra schema tối thiểu/ID duy nhất, mỗi ví dụ tốt phải khớp `pattern` và không khớp `forbid`, mỗi ví dụ xấu phải bị ít nhất một matcher loại, cùng các trường hợp biên tiền, độ dài Unicode và LF/CRLF.

Regex chạy với cờ `u`, không dùng `g` hoặc `m`. Chỉ áp quy tắc theo scope và trường tương ứng, không áp regex toàn giá trị tiền lên một câu có tiền. `appliesTo` là gợi ý component, không có nghĩa mọi trường bên trong component cùng dùng một rule; title/body/button vẫn được phân loại riêng.

Các quy tắc line-break nhận chuỗi các dòng sau render hoặc fixture với `\n`; chúng không đo chiều rộng, không kiểm tra CSS và không chứng minh chuỗi một dòng sẽ không xuống dòng xấu trong trình duyệt. Ngắt giữa nhóm số hoặc nhóm nghĩa cần `nowrap`/U+00A0 và review render thật. Danh sách nhóm từ/động từ/cụm cấm là hữu hạn; không thay thế kiểm tra ngữ nghĩa, lịch thực, đúng nghiệp vụ hay tông giọng. Quy tắc ngày chỉ kiểm tra cấu trúc và miền ngày/tháng, không xác minh ngày như 31/02. Trần ký tự Unicode được tính theo code point, không đo độ rộng thị giác.

Không tích hợp lint/ontology runtime trong tác vụ này. Không sửa component, màn hình, token hoặc `packages/design-system/scripts/ontology.mjs`. Không commit hoặc push.

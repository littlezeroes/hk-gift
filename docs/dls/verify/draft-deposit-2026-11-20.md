# Review Nạp / Rút trước bàn giao — 2026-11-20

Kết luận: **chưa đủ điều kiện bàn giao/ship**. Review UI và hành vi prototype, không chứng nhận tích hợp ngân hàng hay backend.

Nguồn đối chiếu: PRD 10 Nạp/Rút (22/01/2026), PRD 8 Tổng quan Liên kết/Nạp/Rút, MOM review (15/08/2026), PRD Soft OTP v63 (03/07/2026), `docs/payment/decisions.json` D029–D057 và yêu cầu mới nhất trong phiên. Quyết định của chủ dự án thắng PRD/Figma ở phạm vi đã duyệt.

## Các phát hiện

### P1 — Chọn Techcombank nhưng sau Smart OTP mở Napas

- Case `ND-deposit-ready`, F01-S02: nguồn đang chọn **Techcombank •• 6789**. Bấm Nạp tiền → Face ID → Smart OTP → Xác thực; màn tiếp theo là **hosted form Napas**.
- Đã tái hiện trên worker dev cùng source ở :3337; bằng chứng `reports/deposit-release/interactions.json` và `default-bank-routing.png` trong Design Engine.
- Nguyên nhân: `flows/_auth-screens.tsx:40–47` chọn nhánh theo `draft.origin` (F01/F02/F03), trong khi `seedDraft` mặc định F01 dùng Techcombank và thay nguồn không đổi loại xác thực.
- PRD 10 UC_1.1.5.1 yêu cầu Techcombank mở TCB Mobile; UC_1.1.5.3 mới dùng hosted form Napas. Cần chọn nhánh từ phương thức của nguồn liên kết, không dùng mã flow làm quyết định nghiệp vụ.

### P1 — Sửa số tiền làm mất kiểm tra hạn mức ngày

- Case `ND-deposit-max-daily`, F01-S15: đang báo hạn mức còn lại **200.000đ**. Nhập lại **250.000đ**, đợi phản hồi phí: lỗi biến mất và nút **Nạp tiền bật**.
- Đã tái hiện; bằng chứng `interactions.json` và `daily-limit-edited.png`.
- `flows/_money-screens.tsx:123–130` chỉ giữ lỗi theo fixture khi `!edited`; sau chỉnh tiền không so lại với hạn mức còn lại. `wallet-capacity` cũng đang dùng mô hình `!edited` (đối chiếu source, chưa kiểm riêng bằng thao tác).
- Cần giữ dữ liệu hạn mức/sức chứa trong context giao dịch và kiểm lại mỗi lần nhập. Không chỉ xoá lỗi của fixture.

### P2 — Chữ xanh GreenSM thiếu tương phản

- Chữ lợi ích 14px trên card: foreground `rgb(41,189,78)`, background `rgb(238,241,242)`, tương phản **2,18:1**, thấp hơn 4,5:1 cho chữ nhỏ.
- Đã đo computed CSS; bằng chứng `contrast.json`, `gsm-amount.png`.
- Đây là màu token hiện hành của GreenSM, không phải màu hardcode riêng của màn. DLS cần treatment/token chữ success đủ tương phản; không chỉ coi “đúng token” là đã đọc tốt. Cần tôn trọng quyết định giữ palette GreenSM khi đề xuất amendment.

### P2 — “Tối đa 10 phút” ở Rút chưa có SLA xác nhận

- `flows/_money-screens.tsx:30` hiển thị “Thời gian xử lý dự kiến · Tối đa 10 phút”.
- PRD 10 phần Rút quy định **sau 10 phút chưa có callback thì gọi enquiry**, không cam kết thời gian cuối cùng tiền về ngân hàng trong tối đa 10 phút. Mốc tối đa 10 phút ở phần Nạp TCB sát timeout không đủ để suy sang SLA Rút.
- Phiếu `flows/deposit/brief.json` cũng đang ghi câu chữ này “chờ PO chốt”. Cần xác nhận SLA hoặc dùng cách diễn đạt phản ánh xử lý/tra soát thực tế.

### Theo dõi — popup TCB và thời hạn giao dịch

Source hiện có `BankApprovalSheet` đếm 180 tick bằng interval và huỷ interval khi unmount; nhánh `approval === "ask"` có hành động `finish("success")` từ nút “Đã xác thực”. PRD yêu cầu deadline tiếp tục khi đóng popup/rời màn và trạng thái lấy từ callback/enquiry. Đây là mô phỏng cần tách rõ khỏi hành vi thực tế khi triển khai. Thử nghiệm popup-return chưa tái hiện ổn định trong môi trường hiện tại nên **không coi là lỗi runtime đã chứng minh**.

## Các điểm đã đúng / ngoại lệ đã duyệt

- Phí Nạp/Rút ví luôn miễn phí, kể cả override preview; PRD 10 ba bảng phí và D042.
- Mức tối thiểu 10.000đ, tối đa 100.000.000đ/giao dịch; Nạp có giới hạn ngày, không vẽ giới hạn tháng thay cho sức chứa ví. Rút không thêm hạn mức ngày/tháng trên chart đang dùng.
- Smart OTP nằm trước bước ngân hàng, theo PRD Soft OTP v63/D031.
- Rút 30.000.000đ khi số dư ví 20.000.000đ: nút Rút tiền bị khoá và hiện lỗi đúng; đã thao tác kiểm tra.
- Gộp nhập/xác nhận; tạm ẩn bill/tổng; input 32px; bỏ “Rút tối đa”; không gợi ý số tiền nhanh: theo các quyết định mới, không đánh là lệch PRD cần phục hồi.
- Nền card xám nhạt, chữ cùng trục 22px, Chi tiết xanh đậm, toggle bên phải, chưa nhập hiện %, đã nhập hiện lãi/ngày, nút thêm nguồn là +: theo D049–D057 và yêu cầu trong phiên.
- Placeholder “Quay lại chưa có kết quả…” đã được bỏ khỏi chart; không xoá case/ID giao dịch để tránh lệch link.

## Bảy bước kiểm

| Bước | Kết quả / phạm vi |
|---|---|
| DLS lint | PASS các file Nạp/Rút được kiểm. Lint cả thư mục flow còn 2 lỗi ở `_link-screens.tsx:131` (SearchBar nổi thay GlassSearchBar) và `_quick-transfer.tsx:291` (sheet max height chưa ghi ngoại lệ); lỗi thứ hai ngoài phạm vi Nạp/Rút. |
| Render/runtime/token/brand | FAIL: 102 case/brand gồm 48 alias DP cũ và 54 case ND. Trên 40 case thuộc chart hiện tại, 28 case/brand có cảnh báo; cần phân loại cảnh báo từ component/token và lỗi thật. Không coi HTTP 200 là đã hydrate. |
| Căn lề | Đã đo nhãn input, Số dư, Sinh lời cùng x=22px; kiểm tra trạng thái hẹp và sheet trong các bằng chứng hiện có. Gate vẫn báo lệch trục ở một số dòng lỗi và hướng dẫn; xem gate-summary.json. |
| Nhìn ảnh | Đã xem ảnh thao tác sai nhánh, daily-limit và GreenSM; phát hiện tương phản nói trên. |
| Flow | FAIL: 2 lỗi tương tác P1 đã tái hiện. |
| Quyết định/comment | Không còn comment ND/DP chưa resolve trong dữ liệu local. Brief mới chỉ liệt kê applied decisions đến D048, cần cập nhật các quyết định sau đó trước handoff. Không thay trạng thái review trong đợt audit. |
| Độ phủ | Đối chiếu phiếu 70 yêu cầu: 55 built, 2 dropped, 6 removed-from-chart, 7 replaced theo quyết định. Không phải chứng nhận pixel của mọi frame Figma. |

Báo cáo máy và ảnh: `Design Engine/reports/deposit-release/`; gate preview: `reports/flow-shots/draft-deposit-deposit-otp/`, `reports/flow-shots/draft-deposit-withdraw/`.

Không chỉnh UI/logic trong lượt review này. Các bằng chứng runtime dựa trên source dev, không kiểm thử tiền thật hoặc API ngân hàng.

## Kết quả gate hoàn tất

- `test:preview-sync`: PASS.
- `test:flow-shots`: Nạp 26 case × 2 brand PASS; Rút 14 case × 2 brand PASS. Kiểm provenance, route/query, assets, PNG/WebP/mid/thumb và pixel ảnh đã decode trên canvas. Các lượt đầu bị source thay đổi/timeout; số liệu PASS là lượt chạy lại sau đó trên worker cùng source.
- Full payment gate trên 102 case/brand: FAIL. Trong 40 case thuộc chart hiện tại: VSP có 20 case token-space, 25 token-typo, 2 token-radius, 3 token-color, 4 align, 2 pageerror; GSM có 20 token-space, 25 token-typo, 2 token-radius, 2 brand, 2 align, 2 pageerror. Một case có thể có nhiều nhóm lỗi. Chi tiết ở `reports/deposit-release/gate-summary.json`.
- Ví dụ cần sửa/đối chiếu: `AmountHero` tự ghi line-height `round(fontSize * 1.2)` nên 32px thành 38px, khác `typo-heading-m` 32/40; glyph Face ID mô phỏng có radius/màu riêng và bị brand checker bắt; một số dòng lỗi có mép chữ 38–42px thay vì trục chuẩn.
- Không đồng nhất mọi cảnh báo tự động với lỗi visual: padding 3px có thể là token riêng của segmented Tab; glyph Face ID mô phỏng hệ điều hành cần được xác nhận ngoại lệ. Cần xử lý cả drift thật và exception của checker trước khi gọi gate PASS.
- Runtime từng ghi `Invalid or unexpected token` / `Duplicate parameter name` ở ND-withdraw-empty/ready, dù đã hydrate. Các ảnh Flow sau đó PASS không phủ nhận lỗi JS đã ghi nhận. Yêu cầu mới về tải chậm toàn source được tách thành đợt xử lý tiếp theo; chưa lấy kết quả đó để xoá các lỗi review này.

VERIFY: FAIL — 2 lỗi hành vi P1 đã tái hiện, 2 điểm P2 về tương phản/SLA; DLS runtime còn FAIL và chưa đủ điều kiện sign-off.

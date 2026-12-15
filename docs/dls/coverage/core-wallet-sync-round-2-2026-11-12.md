# Coverage gate · Core Wallet · đồng bộ vòng 2 · 2026-11-12

Phạm vi kiểm bổ sung: core-wallet-13 (Kết quả Rút) và core-wallet-ui-24 (hai entry xác thực dùng màn Smart OTP đã duyệt). Không kiểm lại toàn bộ sản phẩm. Không sửa code hoặc catalog trong phiên kiểm.

**GATE: PASS trong phạm vi kiểm bổ sung (0 state thiếu, 0 kết quả thiếu).**

Các gate nền đã có: `nap-rut-2026-11-12.md`, `scanqr-2026-11-12.md`. Báo cáo này không thay thế các mục cần user quyết còn mở trong hai báo cáo đó. Lint, align, pageerror và ảnh render do phiên B chạy riêng.

## Nguồn đã đọc trực tiếp

- Figma chính `k8O71GbRiiWsL0xG0f1qSh`: metadata page Nạp/Rút `40026509:98951`, page Smart OTP `40026645:236116`, section Rút tiền `40026645:184973`.
- Metadata và ảnh ba kết quả Rút: `40028178:401383` / `40028178:401397` / `40028178:401411`.
- Figma WIP `wROJ8NRespcEjyB2wSytGj:40025614:32767`: Smart OTP / States Preview (Ready, Loading, Refreshing, Error, Expired).
- Figma chính `40030242:249782`: overlay iOS Face ID; `40033162:157051`: màn Mã Smart OTP của bạn.
- Catalog `~/orca/workspaces/Design Engine/Canva/public/catalog/draft-shared.json`, `screens[].states` và flow kết quả.
- Code `_catalog.ts`, `_history-detail-source.ts`. Sau sửa: đủ 3 profile kết quả Rút và chỉ CTA Đóng.

## Đối chiếu

| Loại | Figma node | Frame | Draft / code sau sửa | Kết luận |
|---|---|---|---|---|
| Kết quả | k8O7…:40028178:401383 | Rút · Thành công | DC-withdraw-success → F20-S01 → result:withdraw-success | Đủ. Ví → ngân hàng cùng chủ; Dịch vụ Rút tiền; không ghi chú; chỉ Đóng. |
| Kết quả | k8O7…:40028178:401397 | Rút · Đang xử lý | DC-withdraw-pending → F20-S02 → result:withdraw-pending | Đủ. Cùng profile Rút, chỉ Đóng. |
| Kết quả | k8O7…:40028178:401411 | Rút · Thất bại | DC-withdraw-failed → F20-S03 → result:withdraw-failed | Đủ. Cùng profile Rút, chỉ Đóng. |
| Chi tiết lân cận | k8O7…:40028178:401420 / 401429 / 401438 | Chi tiết Rút · ba trạng thái | DC-withdraw-detail-* → F21-S01/S02/S03 | Đã có; không đổi CTA Chi tiết. |
| Entry xác thực | k8O7…:40030242:249782 | iOS Face ID | DC-auth-fido → F25-S01 → otp:smart | Đã dùng cùng màn Smart OTP với F25-S06 theo note ui-24. |
| Entry preview | wROJ…:40025614:32767 | Smart OTP / States Preview | DC-auth-sotp-states → F25-S08 → otp:smart | Đã dùng cùng màn Smart OTP với F25-S06 theo note ui-24. S09–S11 giữ biến thể riêng. |

Trước sửa: F20-S01/S02/S03 là `result:success/pending/failed`, không có type Rút; profile withdraw có CTA Rút thêm / Thử lại. F25-S01 là `biometric:waiting`, S08 là `otp:smart-loading`.

Section Rút có đủ nhánh thành công, đang xử lý, thất bại và các màn Chi tiết. Catalog có đủ sáu state đó. Không cần thêm state mới.

## Cách hiểu note ui-24

“Hai màn dùng màn phía trên” được hiểu là DC-auth-fido và DC-auth-sotp-states dùng màn DC-smart-otp (F25-S06), đúng hai state liệt kê trong decisions.json. Note thay thế đề xuất thêm spinner/FIDO của mục này. Không tự mở rộng thay mọi trạng thái loading/refresh/error/expired.

Đây là suy luận từ danh sách state và note của user; Figma Face ID gốc chỉ là overlay hệ thống, còn States Preview là trang mẫu component, không phải màn giao dịch độc lập.

## Ảnh Figma đã lưu

`evidence/sync-round-2/B/figma/`:

- `withdraw-section.png`: toàn section, có decision và ba nhánh kết quả.
- `withdraw-success.png`, `withdraw-pending.png`, `withdraw-failed.png`: xác nhận nội dung và CTA.
- `smart-otp-ready.png`, `smart-otp-states.png`: màn dùng chung và preview gốc.

## Giới hạn

Không kiểm lại toàn bộ section Smart OTP (kích hoạt/PIN nằm ngoài gói B). Không mở rộng các mục status rỗng không có note. Chưa dùng ảnh trình duyệt trong phiên kiểm này để xác nhận render cuối; phiên B cần hoàn tất gate render theo B-main.md.

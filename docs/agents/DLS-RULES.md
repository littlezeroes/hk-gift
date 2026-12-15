# Luật DLS (chủ repo đã chốt — không hỏi lại)

## Một nguồn
- **Chỉ một DLS:** `packages/tokens` (token) + `packages/design-system` (component base/composite). Không tạo DLS / token / component thứ hai ở nơi khác (`apps/*/dls`, `*/design-system`, `_dls`…). Code riêng của một màn để cạnh màn (vd `apps/vinclub/home-kit`), không gọi là DLS.
- Màn dùng component DLS; màu / khoảng cách / bo góc / chữ là token `--vp-*`, không hex/px khi đã có token.
- Token: Primitive (`--vp-palette-*`) → Semantic (`--vp-color-*`, trỏ palette) + `color.extra.{foreground|background|border}.{purpose}` cho màu đúng vai trò mà Semantic không có. Component chỉ dùng Semantic hoặc Exception của chính nó.
- Nối màu **đúng vai trò** (chữ / nền / viền), không nối chỉ vì trùng giá trị.
- Chữ: 100% text style DLS (`--vp-type-*`); giá trị gần thì kéo về style gần nhất.
- Hiệu ứng (shader, glass, gradient overlay) là ngoại lệ, không token hoá lens/blur.
- Tailwind `@theme` đi qua alias (`--color-foreground: var(--foreground)`), không trỏ thẳng token — header đen đổi `--foreground` cục bộ phải còn chạy.
- Không thêm token vào nguồn mà không publish; CSS không được trỏ token chưa tồn tại (audit chặn).

## Nội dung
- Icon: **chỉ Hugeicons** (không lucide).
- Tiền: `500.000đ` (đ dính liền; không `₫`, không khoảng trắng, không VND).
- Số tài khoản rút gọn: `*789` (1 dấu sao + 3 số cuối).
- Giờ ngày: `16:30 30/10/2026` (không dấu phẩy).
- Copy tiếng Việt, lấy từ UI đã ship / PRD / comment. Không bịa nội dung hay luật; luật component phải có `source`.
- Header có title: title căn giữa mọi brand, back = Hugeicons `ArrowLeft02Icon`. Sheet mở đầu dùng **X đóng**, chỉ dùng `<` khi là bước lồng trong sheet khác.

## Ưu tiên
- Đúng token / icon hơn đúng pixel: lệch nhỏ do token chấp nhận; **chỉ cấm vỡ layout** và đổi UI ngoài ý muốn.
- UI core payment đã ship (`core-wallet`, `transfer`, `vas`) thắng Figma khi lệch; PRD thắng Figma về nội dung.
- Không đổi UI Home / theme khi chuẩn hoá: mỗi lần một màn, so ảnh với bản trước. **Home + Onboarding VinClub (27/11) là bản khôi phục nguyên trạng từ :3355 — ngoại lệ DLS, đừng tự chuẩn hoá lại khi chưa được bảo.**

## Phạm vi màn
- Chỉ các màn có trong Design Engine: `docs/ui/scope-routes.txt` (29 route). Bỏ driver-care, sinhloi, cash-loan, concept/exploration.
- `/shopping` chưa chốt, đang sửa: không động vào khi chưa được bảo.
- Repo chỉ chứa DLS + các màn trong phạm vi. Không commit ảnh/video không dùng, ảnh chụp review, bản nháp; file >20MB hỏi trước. Xoá là xoá hẳn (không bản "old/legacy/v2", không ghi chú "đã xoá").

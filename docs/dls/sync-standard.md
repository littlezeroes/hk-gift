# Chuẩn đồng bộ toàn prototype (2026-11-11)

**Thước đo = DLS + Core Wallet.** DLS (`~/Documents/vsp-design-os/src/ui/**/*.spec.json`, web `apps/core/components/ui/*`) là luật; Core Wallet (`app/(core)/(vsp)/core-wallet/**`) là bản áp dụng đã được user duyệt — khi DLS không nói rõ, làm giống Core Wallet. **Icon & illustration = theo trang Tiện ích** (`app/(vinpay)/ui-templates/sumeria/vsp/*`).

## Gate tự động (phải PASS cho file/màn đã đụng)
- `node scripts/dls-lint.mjs --scope <dir>`: không `<button>` tự style, icon Hugeicons/DLS (không lucide), không hex, Dialog dùng `iconType`, tiêu đề màn = Header DLS, ô nhập = field DLS, IconButton cho nút icon, không placeholder Figma `{…}`, không `ch` width, sheet hug content.
- `node scripts/align-check.mjs <url…>` (393×852, render thật): nét back x=22, nội dung lề 22 (trong card/sheet/dialog: theo spec padding), large title 22.

## Chuẩn Core Wallet (đối chiếu bằng mắt)
| Thành phần | Chuẩn |
|---|---|
| Header | DLS `Header`: back `IconButton icon="back"` (ink x=22), title / large title px 22, nút phải là `IconButton` |
| Nền / status bar | `data-status-bar`; StatusInk theo nền; header đen dùng foil chung |
| Lề | 22 cho nội dung trang; card 12/16/22 theo spec; sheet 22 |
| Nút | `Button` đúng variant/size; CTA cuối màn trong `FixedBottom`; không glow trong dialog/sheet |
| Dialog / Sheet | DLS `Dialog` (icon solid theo `iconType`, token màu DLS) · `BottomSheet` hug content, X = `closeIcon="x"`, focus container |
| Danh sách | `ItemList`/`ItemListItem`, dòng 68 khi có avatar, divider DLS |
| Ô nhập | `TextField` / `SearchBar` / `PinInput` (OTP underline) / `AmountInput` |
| Trạng thái | `FeedbackState` cho trống/lỗi; skeleton giữ đúng khung hàng thật |
| Màu / chữ | token DLS (`--foreground-*`, `--background-*`), chữ qua `typo-*`; số tiền dương = `--foreground-success` |
| Màn xác thực | `AuthStepLayout` (Header large title) |
| Pattern lặp ≥ 2 nơi | 1 component dùng chung |

## Icon & illustration (chuẩn = trang Tiện ích)
Agent kiểm phải rút chuẩn từ trang Tiện ích: bộ icon (Hugeicons stroke/solid? kích thước 20/24, độ dày nét, màu token), icon dịch vụ (tile: kích thước, nền, bo góc), illustration (style 3D/flat, bảng màu, kích thước, chỗ dùng) — ghi chuẩn đó vào cuối file này, rồi so mọi khu.

## Shared API · sync round 2 · gói A
- Tiền: `money(amount)` từ `@core/lib/money` trả `1.000.000đ`. Không nối thêm `đ`. `formatMoneyNumber(amount)` chỉ dành cho ô nhập / slot đơn vị riêng hoặc ngoại tệ; không dùng `money()` cho LAK.
- Trống / không tìm thấy: `EmptyState` từ `@core/components/ui/feedback-state`; nhận `title`, `description`, `imageSrc?`, `actionLabel?`, `actionProps?`, `className?`. Mặc định hình crystal Reminder, không icon dịch vụ. `FeedbackState` cũng nhận `imageSrc`; màn kết quả giữ `variant="status"`, nội dung và nút theo Figma từng case.
- Dialog R10: CTA muốn người dùng thực hiện → `intent="action"`, nút **dọc**, primary ở trên. Lựa chọn 50/50, ví dụ xoá / giữ → `intent="choice"`, nút **ngang**. `layout` có sẵn vẫn được ưu tiên nếu truyền rõ; không truyền intent giữ ngang để tương thích màn hiện có. Dùng `iconType="warning" | "error" | "info" | "verify"` để lấy SlotPopup solid; thông báo thuần dùng `type="default"`.
- Header R5: dùng `Header title` (Title M, căn trái) và `leading={<IconButton icon="back" ... />}`. Không tự vẽ title trong slot leading. Không có leading thì title bắt đầu ở lề 22.
- Toast R11: thao tác hoàn tất dùng `<ToastBar type="success" title="…" />`; thông tin dùng `type="default"`, lỗi dùng `type="error"`. Giữ hai kiểu toast Core Wallet theo core-wallet-14.
- Primitive dùng chung sau extraction canonical B: `HistoryTransactionRow` tại `@core/components/ui/history-transaction-row` (sync cùng CSS module; giữ badge/v2/dark/ride/incoming/failed/unit/image), `QRGraphic` tại `@core/components/ui/qr-graphic` (payload/label/className, caller cấp size). Không import màn Wallet để lấy primitive. Caller giữ art fixture/grouping; API đầy đủ ở `sync-round-2/A-primitives-api.md`.

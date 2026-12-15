# Quy trình DLS cho màn hình prototype

Mục tiêu: các thành phần cơ bản (header, button, text field, sheet, dialog, tab, chip, list, select box, toast, inform message, bàn phím) **100% từ DLS**.
Thứ DLS chưa có không được tự vẽ rồi để đó: phải qua hàng chờ để được thêm vào DLS rồi thay lại.

Nguồn DLS: `~/Documents/vsp-design-os` (gốc, spec `src/ui/**/<name>.spec.json`, chạy `http://localhost:8089`)
và bản web dùng trong prototype `apps/core/components/ui/*` (import `@core/components/ui/<name>`).

## Các bước

| # | Ai | Làm gì | Đầu ra |
|---|---|---|---|
| 1 | Người dựng màn (Claude / dev) | Dựng hoặc sửa màn. Mọi thứ cơ bản lấy từ DLS. Sửa ở component/skin **dùng chung**, không vá cục bộ một màn. | Code |
| 2 | Agent `dls-guard` | Chấm màn theo checklist DLS (bên dưới). Ghi `dlsCheck` vào catalog Design Engine. | `pass` / `fail` + danh sách lỗi |
| 3 | Người dựng màn | Sửa mọi lỗi "DLS đã có mà không dùng" / "không dùng token". Chạy lại bước 2. | `pass` |
| 4 | `dls-guard` | Với thứ DLS **thật sự chưa có** (vd. header custom, chip người nhận): tạo phiếu `docs/dls/requests/<yyyy-mm-dd>-<component>.md` và báo `dls-steward`. Màn được tạm `pass-with-request` (không chặn), phiếu nằm ở hàng chờ. | Phiếu yêu cầu |
| 5 | Agent `dls-steward` | Xét phiếu: **dùng lại** component có sẵn (chỉ cách) · **mở rộng** variant/prop · **thêm mới** (RN trong vsp-design-os + spec + bản web) · **từ chối** (giải thích). Ghi quyết định vào phiếu. | Phiếu `status: done/rejected` |
| 6 | Người dựng màn | Thay bản custom bằng component DLS mới. Chạy lại `dls-guard`. | `pass` |
| 7 | Agent `designops-check` | Chấm tổng (DS + token + khớp Figma + đủ state + animation). | Cột "DesignOps check" OK |

## Checklist của `dls-guard` (mỗi màn)

1. **Header**: dùng `Header` DLS. Back = `<IconButton icon="back">` (44 hit, pl 8, glyph 24) trong row pl 6 ⇒ **ink** ở x 22 (không phải ô icon), tiêu đề ở x 52; nội dung lề 22 (screen inset) — Section/FixedBottom/BottomSheet slot đều 22. Không `translate`/padding tay để "chỉnh quang học" nút back.
2. **Button**: mọi nút bấm dạng nút là `Button` (primary/secondary · 48/32) hoặc `TextButton`; không có `<button>` tự style thành nút. Nút icon trên header = `Button` icon. Màu primary đúng DLS (nền đen / chữ trắng) — không skin host đổi màu.
3. **Input**: `TextField` / `TextArea` / `SpecialTextField` / `SearchBar` / `TransactionNote`.
4. **Chọn lựa**: `SelectBox`, `Radio`, `Checkbox`, `Toggle`, `Tab`, `Chip`.
5. **Overlay**: `BottomSheet`, `Dialog`, `ToastBar`, `InformMessage`.
6. **List**: `ItemListItem` cho dòng có prefix/label/suffix.
7. **Token**: không hex/rgb cứng trong CSS của màn; `typo-*` cho chữ; radius/spacing theo token.
8. **Icon**: Hugeicons.
9. **Đồng bộ**: cùng một thành phần nhìn giống nhau ở Nạp · Rút · Chuyển · QR (sửa ở chỗ dùng chung).

Lỗi được phân loại:
- `use-dls` — DLS có, màn không dùng → người dựng sửa.
- `token` — giá trị cứng → người dựng sửa.
- `request` — DLS chưa có → phiếu cho `dls-steward`.

## Mẫu phiếu yêu cầu (`docs/dls/requests/*.md`)

```md
---
component: RecipientChip
status: open            # open · accepted · done · rejected
requested_by: dls-guard
screens: [Chuyển tiền / Nhập số tiền, Scan QR / VNPAY]
source: app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx:108
figma: wROJ8NRespcEjyB2wSytGj 40025548:80844
---
## Cần gì
Chip người nhận trên header đen: avatar/logo 32 · tên · ngân hàng/số · chevron.
## Vì sao DLS hiện có không đủ
Header DLS chỉ có title/large title; không có slot chip người nhận.
## Đề xuất
Mở rộng Header: slot `center` hoặc component `RecipientChip`.
## Quyết định (dls-steward)
…
```

## Gate chống lỗi lặp (từ 2026-11-11)
1. Sửa xong một lỗi → chạy agent **`repeat-check`**: rút pattern, tìm cùng lỗi ở mọi màn/flow, sửa ở chỗ dùng chung, thêm rule vào `scripts/dls-lint.mjs`, ghi `docs/dls/recurring-errors.md`.
2. **`node scripts/dls-lint.mjs` phải PASS** cho file đã đụng trước khi báo xong / trả lời comment (ngoại lệ: `dls-allow: <rule> — <lý do>`).
3. **`node scripts/align-check.mjs` phải PASS** (render thật 393×852; luật R1–R5 trong header script; ngoại lệ thật sự = `data-align-exempt="<lý do>"` trên phần tử, gate liệt kê lại).
4. Rồi mới `dls-guard` chấm màn (pass / fail / pass-with-request) → trả lời comment dưới tên Tony.

## Gate độ phủ Figma (từ 2026-11-12)
Trước khi một luồng báo "xong" / handoff: agent **`figma-coverage-gate`** (`.claude/agents/figma-coverage-gate.md`) đối chiếu Figma ↔ Draft (frame, section anh em, mũi tên/decision, edge case màn dùng chung, đủ 3 kết quả). Sót → **FAIL**, ghi `docs/dls/coverage/<luồng>-<ngày>.md` và SendMessage bắt phiên/agent sở hữu sửa rồi chạy lại. Thứ tự gate: coverage → dls-lint → align-check → repeat-check → dls-guard → trả lời comment.

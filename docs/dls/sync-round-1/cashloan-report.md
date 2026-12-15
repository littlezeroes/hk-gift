# Cash Loan — báo cáo đợt đồng bộ 1 (2026-11-12)

Người làm: phiên Cash Loan. Người kiểm: core-wallet-2-92 (kiểm độc lập). Chưa commit.

## Gate (trước → sau)
| Gate | Trước | Sau |
|---|---|---|
| `dls-lint --scope "app/(core)/(vsp)/cash-loan"` | FAIL 21 (riêng `external`: 46) | PASS · core-wallet (không tham số) vẫn PASS |
| `align-check --catalog <Canva>/public/catalog/bundle.json --prefix CL` | FAIL 28/43 | PASS 0/94 |
| `align-check` `/cash-loan`, `/cash-loan/manage` | FAIL 2/2 | PASS 0/2 |
| `tsc \| grep cash-loan` | — | 0 |
| repeat-check | — | 3 lần, ghi `docs/dls/recurring-errors.md` |
| dls-guard | — | pass-with-request, vi phạm còn 0 |
| figma-coverage-gate | FAIL 6 | lần 3: PASS có điều kiện, 0 FAIL — `docs/dls/coverage/cashloan-2026-11-12.md` |

Điều kiện còn lại của coverage: 64:215999 (bản consent thứ hai) và 294:49574 (Lịch thanh toán "[chưa làm]") chờ user quyết có dựng không.

## Draft `draft-cl` (Canva :3312, SOURCE_ORIGIN :3300)
25 màn · 94 state · 11 cây user flow. User đã chốt: Quản lý khoản vay dựng vào `draft-cl`; thêm state có UI khác, không thêm micro-state; điểm vào app GSM Driver (314:132893) chỉ là ghi chú trong flow.

## Code đã sửa (`app/(core)/(vsp)/cash-loan/**`)
- Bỏ bù lề cục bộ: 13 `FixedBottom` + 2 `Section`.
- `_kit/ui.tsx` dùng chung: `FlowHeader`, `LargeTitle`, `InfoCard`/`InfoRow`/`CardAction`, `LoanStepper`.
- OTP → `AuthStepLayout` + `PinInput` underline. Khuôn mặt → `FaceCaptureScreen`.
- Quản lý khoản vay (`quan-ly/`, 36 id): dùng lại `QRGraphic`, `HistoryTransactionRow` của Core Wallet.
- Màn kết quả khoản vay giữ `FeedbackState`: `ResultScreen` gắn với dữ liệu giao dịch.
- 17 state còn thiếu của luồng vay (REJECT realtime, 3 nhánh tài khoản nhận tiền, dialog danh bạ, Lịch thanh toán 6/12 kỳ, hợp đồng chưa tick, sheet sửa…).
- Trang cũ (`/cash-loan`, `manage`, `options`, `intro-options`): lucide → Hugeicons, Header large title, `Button`/`IconButton`, lề 22.
- Canva dùng chung: `public/review-runtime.js` thêm nhánh `/cash-loan` → chờ `[data-phone-screen] main`.

## Danh sách đổi design (chờ user duyệt)
`docs/dls/sync-round-1/cashloan-design.md` — 22 dòng cho luồng `external` + 6 dòng cho trang cũ.

## Cần sửa ở chỗ dùng chung (phiên Core Wallet; Cash Loan đang tạm vá)
1. `AuthStepLayout`/`Phone`: thêm `surface="plain"`. Hiện vẽ nền Ví + nút back trắng → trắng trên trắng; đang tắt bằng class ở khung bọc.
2. `.phone` / `.face`: cứng `max-width: 390`, cao 844 → lệch 1,5px ở 393; đang ép bằng `!`.
3. `FaceCaptureScreen`: nhận `Pick<ScreenProps, "scenario" | "back" | "complete">`; đang ép kiểu `as unknown as ScreenProps`.
4. Luật lint bắt `px-[22px]` thừa trên `FixedBottom`/`Section`; còn 4 file ngoài khu (bill-pay, sinhloi ×2, driver-care).
5. DLS: component Stepper; `ItemListItem` nhận `aria-expanded`, không ép truncate; `FeedbackState` thêm slot số tiền và mô tả rich text.
6. `align-check`: ô có viền trong card bị nhận là dialog → coi là card lồng nhau, rồi gỡ 3 `data-align-exempt`.

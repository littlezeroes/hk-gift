---
component: PinInput
status: done            # user đã duyệt thêm biến thể (2026-11-11)
requested_by: user (comment Design Engine ND-otp-empty "OTP ko phải component này")
screens: [Nạp tiền / Nhập mã OTP ngân hàng (6 & 8 số), Nạp tiền / Nhập mã xác thực từ ngân hàng (8 số), mọi màn dùng CodeField]
source: app/(core)/(vsp)/core-wallet/flows/_auth-layout.tsx (CodeField) · apps/core/components/ui/pin-input.tsx
figma: k8O71GbRiiWsL0xG0f1qSh 40026645:184587
---
## Cần gì
Ô nhập OTP kiểu **gạch chân** (underline) như Figma: mỗi ký tự trên một gạch, trạng thái trống / đang nhập (focus) / đã nhập / lỗi / disabled, 6 hoặc 8 ký tự, chia đều chiều ngang nội dung (lề 22).
## Vì sao DLS hiện có không đủ
`PinInput` (vsp-design-os + bản web `apps/core/components/ui/pin-input.tsx`) chỉ có kiểu ô vuông 48×48; không có biến thể underline. Figma màn OTP dùng ô gạch chân không thuộc library.
## Đề xuất
Mở rộng `PinInput`: prop `variant: "box" | "underline"` (mặc định `box`), cùng API (length, value, error, autoFocus). Cập nhật spec `pin-input.spec.json` trong vsp-design-os + bản web; `CodeField` dùng `variant="underline"` cho mọi màn nhập mã.
## Quyết định (dls-steward)
**extend** — 2026-11-11. `PinInput` thêm prop tuỳ chọn `variant: "box" | "underline"` (mặc định `box`, API cũ giữ nguyên).

Spec underline (Figma k8O71 40026645:184587, cell 40033851:125948 · indicator 40033851:125843):
- Hàng: gap 12, ô `flex-1` chia đều chiều ngang nội dung (lề 22) → 6 ô ≈ 48.2, 8 ô ≈ 33.1 tại 393.
- Ô: cao 42 (gồm gạch 2px), không nền, không bo.
- Gạch: trống `Border/Primary` · đã nhập `Border/Bold Primary` · focus `Border/Brand` · lỗi `Border/Danger` · disabled `Border/Secondary`.
- Caret: thanh 1×28 bo full, giữa ô, chỉ ở ô focus còn trống; màu `--pin-caret` (Foreground/Caret, override NEW-03 như biến thể box); lỗi → `foreground-danger`.
- Chữ số: Title/M-Subtle, Foreground/Primary. Thông báo lỗi: Body/XS danger, cách hàng 8.
- Figma chỉ vẽ Inactive + Typing; Active/Error theo mô hình state của biến thể box.

File:
- `~/Documents/vsp-design-os/src/ui/molecules/PinInput/PinInput.tsx` — `PinCell`/`PinInput` `variant`, ô `UnderlineCell` (token theme + `space.space3/space7`).
- `~/Documents/vsp-design-os/src/ui/molecules/PinInput/pin-input.spec.json` — `figma.underline`, `props.variant`, `variants/sizes/tokens.underline`, rule + doNot + note.
- `apps/core/components/ui/pin-input.tsx` — bản web, chỉ token (`border-border`, `border-border-bold`, `border-border-brand`, `border-danger`, `--pin-caret`, `typo-title-m-subtle`).
- `app/(core)/(vsp)/core-wallet/flows/_auth-layout.tsx` — `CodeField` dùng `<PinInput variant="underline" …/>` cho mọi màn nhập mã (bỏ override `[&_input]` cục bộ).

Kiểm: Playwright 393×852 F01-S07/S08/S09/S18, F03-S05/S06 (gạch bắt đầu x 22, kết thúc x 371); `dls-lint` PASS; `align-check` PASS 0/6; tsc core-wallet sạch.

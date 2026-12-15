# Payment — kiến trúc và cách làm (QR · Chuyển tiền · Nạp/Rút · Lịch sử · Bảo hiểm)

Tài liệu gốc cho mọi màn thanh toán. Đọc hết trước khi sửa. Mỗi flow mới bắt đầu từ PRD + Figma của chủ dự án (mục 6).

> Đường dẫn ngắn (vd `_parts.tsx`, `flows/_ui.tsx`, `_catalog.ts`) tính từ `app/(core)/(vsp)/core-wallet/` (`_catalog.ts` nằm trong `flows/`). Gốc repo là `handoff/apps/prototype`.

## 1. Một màn, nhiều luồng

| Phần | File | Dùng cho |
|---|---|---|
| Màn số tiền dùng chung | `app/(core)/(vsp)/core-wallet/flows/_money-screens.tsx` → `MoneyScreen` | Nạp · Rút · Chuyển tiền · mọi loại QR · merchant · LAK |
| Mảnh dùng chung của màn tiền | `app/(core)/(vsp)/core-wallet/_parts.tsx` → `AmountInput` (`inlineLabel`), `PayBill`, `NoteButton`, `PayCta`, `PayTotal`, `InfoSheet` | Không dựng lại ở màn riêng |
| Danh tính, nguồn, sheet, dialog | `app/(core)/(vsp)/core-wallet/flows/_ui.tsx` → `Phone`, `Identity`, `MerchantArt`, `SourceCards`, `SourcePicker`, `Sheet`, `Notice`, `Footer` | Mọi màn trong `/core-wallet/flows` |
| Xác thực dùng chung | `flows/_auth-screens.tsx`, `SmartPinSheet` trong `_money-screens.tsx`, `PinInput variant="asterisk"` | Face ID · PIN Smart OTP · Smart OTP · kích hoạt |
| Quét QR · Mã thanh toán · Mã nhận tiền | `flows/_qr-pay.tsx`, `flows/_qr-codes.tsx`, `flows/qr-pay.module.css` | F10–F17, F25 |
| Chuyển tiền dạng hội thoại | `core-wallet/transfer/**`, `flows/_quick-transfer.tsx` | TR · CD |
| Kết quả · Chi tiết · Lịch sử | `registry/features/history/screens.tsx`, `registry/blocks/phone-frame/history-frame.tsx`, `registry/blocks/receipt/asset.tsx` | DC-result-* · DC-detail-* · LD |
| Header thanh toán | `registry/blocks/phone-frame/background.tsx` (`HeaderBackdrop`, `ResultShader`), `app/(core)/(vsp)/core-wallet/payment-transitions.css` | Header đen VinClub / mint GreenSM |
| Bảo hiểm | `app/(core)/(vsp)/insurance/**` | BH · BC (thanh toán đi qua cùng xác thực + kết quả) |

State của flow: `app/(core)/(vsp)/core-wallet/flows/_catalog.ts` (danh sách view:variant theo thứ tự — **không xoá, không chèn giữa**, chỉ thêm cuối) + `apps/core/docs/core-payment/data/flows-and-states.json` + `registry/registry.json`. Đổi thứ tự là mọi state id lệch, cả trang `/core-wallet/flows` hỏng (lỗi 2026-11-19).

## 2. Token — nguồn duy nhất của màu, spacing, chữ, radius

Sửa ở `handoff/packages/tokens/tokens/overrides.json`, rồi `npm run tokens:generate` và `npm run dls:bridge` (ở `handoff/`). Không sửa `app/dls-bridge.css`, không hex trong màn.

| Token | Dùng ở |
|---|---|
| `Header/Payment/Background`, `Foreground`, `Shader-A…D`, `Foil` | Nền, chữ, shader, đường foil của header thanh toán + màn Kết quả + thẻ Mã nhận tiền. VinClub: đen ấm + shader vàng. GreenSM: gradient mint phẳng, chữ đen. |
| `Foreground/Amount-total` | Số Tổng thanh toán (VinClub xanh dương đậm, GreenSM Cyan.80) |
| `Background/Contextual/*-subtle` | Nền Info/Danger/Warning/Success — **cùng độ sáng OKLCH L≈0.97**, giữ hue theo brand. Tờ hoá đơn lỗi dùng Danger-subtle. |
| `Background/Contextual/Inverse` + `Foreground/Inverse` | Mọi ô chọn: Radio, Checkbox, SelectBox, thẻ nguồn đang chọn, tab chế độ QR. Đen ở mọi brand. |
| `Background/Surface/Sub-primary` | Nền tờ hoá đơn |
| `Card/Receive/Shader-A…D` | Thẻ Mã nhận tiền: VinClub đen + vàng · GreenSM đen + teal. Thẻ Mã thanh toán: shader đen ánh bạc (hex artwork có `dls-allow`). |

Radius dùng `rounded-8 / 14 / 28` (+ token `--radius-*`); lồng có đệm đều: R trong = max(0, R ngoài − đệm), viết bằng `calc()` từ token. Spacing theo thang token + trục màn 22px.

## 3. Brand và mode

- `data-brand` trên `<html>`: không có / `vsp` = **VinClub** (mặc định), `gsm` = GreenSM. Mọi màu đi qua token nên đổi brand không cần màn riêng.
- Hình theo brand: cặp class trong `app/(core)/globals.css` — `.vinpay-mark-3d / .vinpay-mark-mono` (logo VinPay: 3D vàng; GreenSM đen phẳng trên header), `.merchant-art-vcl / .merchant-art-gsm` (cửa hàng glass + POS vàng / teal). Thêm hình theo brand theo đúng mẫu này.
- Mode tối: token đã có (L-elevation, Amount-total dịu) nhưng đang **ẩn** ("Sắp ra mắt" trên Design Engine). Không bật lại khi chưa được chủ dự án duyệt.

## 4. Luật UI màn thanh toán (đã chốt với chủ dự án)

1. **Hàng số tiền:** nhãn trái "Số tiền" (Nạp: "Số tiền nạp", Rút: "Số tiền rút") · số phải `typo-title-xl` bold (28px, bằng dòng Số tiền cố định trong tờ hoá đơn) · "đ" nhỏ hơn số. LAK: đơn vị nhỏ, xám.
2. **Tờ hoá đơn `PayBill`:** dòng chi tiết (Số tiền cố định từ QR — dòng đậm 28px, Tỷ giá, Số tiền quy đổi, Phí) · gạch đứt DLS · Tổng thanh toán (`Amount-total`, 32px, "đ" nhỏ) · "ⓘ Xem chi tiết đơn hàng/giao dịch" (chữ đen). Sheet chi tiết: dòng tổng ghi "Tổng thanh toán", cùng kiểu.
3. **Không tính phí realtime:** gõ xong dừng 0,9s → skeleton 0,6s → hiện Phí + Tổng. Chưa nhập / sai hạn mức: tờ hoá đơn ẩn nhưng **giữ chỗ** (nội dung bên dưới không giật). QR có sẵn số tiền sai hạn mức: tờ hoá đơn vẫn hiện, Phí/Tổng "—", nền Danger-subtle.
4. **Lỗi số tiền:** số vẫn đen, dòng lỗi đỏ căn phải ngay dưới. **Dưới tối thiểu khi đang gõ:** gợi ý xám "Tối thiểu 10.000đ", ngừng gõ 2s mới đỏ. Vượt tối đa / hạn mức / thiếu số dư: đỏ ngay. QR có sẵn số tiền: đỏ ngay.
5. **Nội dung / ghi chú:** `NoteButton` (chữ + bút) ở mọi màn. Hết hạn QR: `InformMessage` + đồng hồ glass.
6. **Nguồn tiền:** luôn `SourceCards` (+ `SourcePicker` cho "Xem tất cả"), kể cả Mã thanh toán. Thẻ chưa chọn: logo + số cuối, không tên.
7. **CTA:** nhãn theo loại (Thanh toán / Chuyển tiền / Nạp tiền / Tiếp tục), không icon khiên. Một nút primary mỗi màn.
8. **Header:** người nhận / merchant (avatar `Identity`, cửa hàng = `MerchantArt`: glass + mái hiên vàng VinClub / teal GreenSM) hoặc tab Nạp/Rút (tab chọn: viên trắng chữ đen). Avatar trên header: VinClub trắng đặc, GreenSM trắng mờ 55% (`--pay-header-avatar-fill`). GreenSM: tiêu đề header căn giữa.
9. **Quét QR:** chạm vùng camera = quét mã mẫu đầu; chưa có quyền camera = cả màn tối, một cụm (icon · tiêu đề · 1 dòng phụ · nút trắng "Mở cài đặt"), không lối Tải ảnh lên.
10. **Ảnh:** chỉ asset thật hoặc glass 3D đã duyệt, không AI vẽ logo. Ảnh không còn dùng → xoá (giữ source nhẹ).
11. **Shader / WebGL / WebGPU chỉ chạy trên trình duyệt:** luôn nạp bằng `next/dynamic` với `ssr: false` (như `HeaderBackdrop`). Import thẳng làm SSR lỗi `getComputedStyle is not defined` (lỗi 2026-11-19, 47 màn mã QR).

## 5. Design Engine (http://localhost:3312)

- Chart flow: `public/r19-*.js` qua `simpleChart` (skill `flow-r19`). Nhãn màn ghi đủ ý (vd "Ngừng gõ 0,9s · đang tính phí"), không khối ghi chú rời.
- Header Engine: Ngôn ngữ · Brand (VinClub / Green SM) · Mode. Đổi là đổi tại chỗ: màn đang mở đổi token ngay; ảnh canvas lấy bộ ảnh theo brand (`.data/board-shots/<id>@<brand>-<mode>-<lang>.png`, chụp khi cần).
- Ảnh chart là ảnh chụp: sửa xong phải chụp lại `/__review/shots/<id>.png?fresh=1` (+ `format=webp&size=mid|thumb`), với brand khác gửi cookie `de_prefs=gsm.light.vi`.
- Bước chụp (`shots.mjs`) chờ mọi khung shader đang hiện báo ready (≤10s) + 900ms hiện dần. Sau mỗi đợt chụp, nhìn 1 ảnh header để chắc còn shader (lỗi lặp 3 lần).
- Proxy giữ đúng lệnh cache của Next dev (không ép immutable). Màn không hydrate sau 7s tự tải lại JS mới.
- **Tổng quan thanh toán** (`?view=payment`, tab trên header): nơi xem/trả lời tập trung — bảng flow, câu chờ PO, màn tự thêm, sổ quyết định, case còn thiếu. Nguồn vẫn là `decisions.json` + `flows/*/brief.json` (đọc qua `GET /__payment/overview`); flow mới phải có phiếu mới hiện đủ. PO trả lời trên trang → server ghi `answer` + `by` vào `open_questions[i]` (`POST /__payment/answer`) → owner áp vào màn, nếu là luật thì thêm dòng vào `decisions.json`.

## 6. Quy trình một flow (PRD + Figma → màn)

1. **Intake → phiếu flow:** từ PRD + Figma lập `docs/payment/flows/<flow>/brief.json` theo `flow-brief.template.json`: bảng case (nguồn PRD / Figma), mẫu component cho từng case, quyết định áp dụng (`decisions.json`), câu hỏi mở. **Chủ dự án duyệt phiếu rồi mới dựng.** Thứ tự ưu tiên: `decisions.json` > PRD > Figma.
2. **Ghép bằng phần dùng chung** (mục 1). Thiếu thì thêm vào component dùng chung / DLS, không dựng tạm trong màn.
3. **Thêm state** vào cuối `_catalog.ts` + `apps/core/docs/core-payment/data/flows-and-states.json` + `registry/registry.json`; chart trên Design Engine (`flow-r19`).
4. **Gate** (mục 7) PASS ở cả `--brand vsp` và `--brand gsm`.
5. **Chụp lại ảnh** các màn đã đụng, rồi báo: đã làm gì, gate nào PASS, còn hở gì.

## 7. Gate — chạy trước khi báo xong

| Lệnh | Kiểm |
|---|---|
| `node scripts/dls-lint.mjs <file…>` (prototype) | Luật DLS tĩnh: hex, raw-button, radius, … |
| `npx tsc --noEmit -p tsconfig.json` (prototype) | Không lỗi mới ở `core-wallet`, `registry`, `apps/core` |
| `node scripts/payment-gate.mjs --feature <qr,shared,transfer,deposit,history,insurance> --brand gsm` và `--brand vsp` (Design Engine) | Mở thật từng màn: pageerror · hydrate (bấm được) · brand (không lọt màu brand khác) · radius lồng · **token-color · token-space · token-typo · token-radius** · **align** (chữ sát mép ở trục 22px / 34px trong card) |
| `node scripts/verify-qr-charts.mjs` (Design Engine) | Chart QR đủ màn, case PRD có mặt |

`--rules runtime | token | brand | layout` chỉ báo một nhóm — mỗi nhóm có gate agent riêng: `runtime-gate`, `token-gate`, `brand-gate`, `layout-gate` (`.claude/agents/`). `payment-gate` chạy hết và gom báo cáo. Bảng nhóm lỗi ↔ gate ở `CLAUDE.md` mục 3; chi tiết từng lỗi ở `docs/dls/recurring-errors.md`.

Ngoại lệ cố ý: ghi `dls-allow: <rule> — <lý do>` cạnh dòng, không tắt gate.

## 8. Làm song song nhiều flow

Mỗi flow một owner (agent `payment-owner`, xem `.claude/agents/payment-owner.md`). Owner chỉ sửa file của flow mình. **File dùng chung** (`_parts.tsx`, `flows/_ui.tsx`, `flows/_money-screens.tsx`, `payment-transitions.css`, `app/(core)/globals.css`, `packages/tokens/**`, `packages/design-system/**`) chỉ một owner `payment-core` sửa; owner khác ghi yêu cầu vào báo cáo thay vì tự sửa. Cuối đợt chạy agent `payment-gate` cho tất cả.

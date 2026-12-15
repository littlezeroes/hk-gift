# Verify · draft-scanqr (Scan QR, prefix QD) · 2026-11-12

- Origin: http://localhost:3300 (repo chính). Code: `app/(core)/(vsp)/core-wallet/flows/` (`_qr-pay.tsx`, `_qr-screens.tsx`, `_qr-codes.tsx`, `_money-screens.tsx`, `_app.tsx`).
- Catalog: `~/orca/workspaces/Design Engine/Canva/public/catalog/draft-scanqr.json`. Có 84 state, 7 flow, 17 state tham chiếu `draft-shared:*`.
- Nguồn Figma cho bước 7: `docs/dls/sync-round-2/figma-flows/scanqr.json` (`missingStates`, `diff`). Lần này không gọi Figma MCP.
- Người sở hữu: repo chính (Codex A/B). Core Wallet hiện không có agent sở hữu (CODEX-MASTER mục 1).
- Máy tải rất nặng (load 55–74), có nhiều lượt verify khác chạy cùng lúc. Vì vậy những ảnh lạ đã được chụp lại, chờ 5 giây (thư mục `reshoot/`).

## Bảng 7 bước

| # | Bước | Kết quả | Số liệu |
|---|---|---|---|
| 1 | DLS lint | PASS | `--scope core-wallet/flows`: 0 lỗi. 4 ngoại lệ `dls-allow` đều có lý do thật: khung ngắm camera, tiêu đề màn chụp khuôn mặt, 2 vùng bấm phóng to mã. Toàn `core-wallet` có 9 lỗi hex, nhưng tất cả nằm ở `vpoint/`, ngoài khu này |
| 2 | Render | PASS | 84/84 state HTTP 200, 0 pageerror, 0 placeholder. 17/17 state `draft-shared` mà flow dùng: OK. Lâu nhất 91 s (do tải) |
| 3 | Căn lề | PASS | `align-check --prefix QD`: 0/84 state lệch. Ngoại lệ khai báo: bàn phím iOS mock |
| 4 | Nhìn ảnh | FAIL | 14 lỗi |
| 5 | Flow | FAIL | 4 lỗi. 5/7 flow FAIL |
| 6 | Quyết định + comment | FAIL | 5 lỗi. Đã trả lời dưới tên Tony ở 3 thread |
| 7 | Độ phủ Figma | FAIL | 5 mục sót hoặc lệch, 3 mục cần user quyết |

### Lỗi đã biết: ConfirmScreen full-page
Lần chạy này **không còn thấy** trang "Xác nhận thanh toán" full-page:
- Cả 19 state F15/F16/F17 giờ render MoneyScreen kiểu merchant (`_app.tsx:37`: view `confirm` với purpose `merchant` thì dùng `MoneyScreen`).
- Bấm thật F15-S01 → Tiếp tục cũng vào màn số tiền merchant, rồi Smart OTP, rồi Kết quả.

Phần còn lệch so với Figma "Thanh toán" merchant được ghi ở V2, V4, V5 và L3.

QR chuyển tiền cũng đã đúng: bấm khung quét hoặc "Tải ảnh lên" vào thẳng F11 (màn số tiền, ẩn bàn phím), không qua "Xác nhận chuyển tiền". `QrConfirmScreen` (`_qr-pay.tsx:130`) giờ là code chết, chỉ còn route `qr-confirm`.

## Danh sách lỗi

Mức: H = nặng, M = vừa, L = nhẹ. Người sở hữu mọi dòng là repo chính (Codex A/B).

### Bước 4: Nhìn ảnh (14)

| # | Case | Mức | Mô tả | File nghi ngờ |
|---|---|---|---|---|
| V1 | QD-vq-global-insufficient | H | Dòng "Tổng thanh toán" (y 502–526) và số 9.012.000đ bị khối CTA che. Chỉ thấy một mép số xanh ở y ≈ 500. Bản QR có số tiền (vq-global-fixed-insufficient) thì dòng tổng ở y 706, không bị che | `_money-screens.tsx` (layout MoneyScreen khi có thẻ "Không đủ số dư" + chọn LAK/VND + keypad) |
| V2 | Mọi state merchant (vn1-\*, vn4-\*, vq-\*, vnpay-paid-open, khoảng 30 case) | M | Pill header ghi "Highlands Coffee · **VinPay · 0939 399 222**". Merchant đang hiện ví VinPay và số điện thoại cá nhân lấy từ draft mặc định, kể cả VietQR global (Lào). Có chevron "Đổi người nhận" dù merchant không đổi được. Figma "Thanh toán" là thẻ merchant | `_money-screens.tsx:160-166`, `_model.ts:66-72` (`bank`/`account` mặc định cho merchant) |
| V3 | QD-vn1-open-empty | M | Tên state là "chưa nhập" nhưng màn hiện 500.000đ đã nhập, CTA bật | `_model.ts` seedDraft (F15-S02 không có variant `empty`) |
| V4 | QD-vn4-fixed-fee | M | State "có phí" nhưng Tổng ghi 500.000đ + "Miễn phí giao dịch". Nhãn dòng là "Thời gian hết hạn", còn vn4-fixed-free ghi "Thời hạn thanh toán" | `_money-screens.tsx:101`, `_model.ts` (fee) |
| V5 | vn1-open-empty, vq-fixed-note so với vn1-day/month/insufficient/vn4-open | L | Trong cùng luồng merchant, dòng "Thời hạn thanh toán" lúc có lúc không. vn4-fixed-free lại dùng bảng 4 dòng (Dịch vụ / Thời hạn / Phí / Mô tả) | `_money-screens.tsx:146-148` |
| V6 | QD-note-long-outfocus | L | Ghi chú "Nguyễn Đức Thiện chuyển tiền ăn trưa…": người nhận lại đứng tên người chuyển. Hai state cùng flow (note-long-typing, note-limit) ghi "Nguyen Van An chuyen tien…" | `_model.ts:69` (`long-note`) |
| V7 | QD-rc-share | M | State "Share sheet hệ điều hành" không có share sheet nào, ảnh giống hệt QD-rc-amount | `_qr-codes.tsx` (variant `share`) |
| V8 | QD-rc-save-error | L | Toast "Lưu ảnh xuống thất bại!" tự ẩn sau 3 s. Ảnh verify (mốc khoảng 1,5 s sau networkidle) không còn toast. State xem trước nên giữ toast | `_qr-codes.tsx:151` |
| V9 | QD-vnpay-expired (và F15-S01 / F16-S01) | M | Dùng máy quét cũ: Phone trắng có subtitle "Thanh toán và chuyển tiền nhanh", icon QR xám, nút "Tiếp tục". Không phải máy quét camera F10 | `_app.tsx:50`, `_qr-screens.tsx:21` (ScannerScreen) |
| V10 | QD-src-expanded | M | Sheet "Nguồn thanh toán" nằm trên màn cũ (header trắng "CHUYỂN TIỀN Nguyễn Đức Thiện 500.000đ"), không phải màn số tiền header đen. VinPay 20.000.000đ bị ghi "Không đủ số dư" khi số tiền chỉ 500.000đ. Không thấy status bar dưới scrim | `_money-screens.tsx` SourcesScreen (F19-S02) |
| V11 | QD-pc-loading | L | Ô Face ID (FIDO, `fidoTop`) đè lên tiêu đề, che chữ "Mã thanh toán" thành "Mã thanh to" | `_qr-codes.tsx:102` |
| V12 | QD-vq-global-min, QD-vq-global-max | L | Thiếu dòng quy đổi "≈ …đ" (vq-global có). Lỗi tối thiểu báo "10.000đ" khi đang nhập LAK. Tỉ giá mẫu 1 LAK = 12đ không hợp lý (888.888 LAK ≈ 10.666.656đ) | `_model.ts:63-64` |
| V13 | QD-vn4-open | L | Tên "biến thể nhập số tiền" nhưng không có bàn phím, giống hệt vn4-fixed | `_app.tsx:37` (`fixedAmount`) |
| V14 | open-day/month, fixed-day/month, vn1-day/month (catalog) | L | Tiêu đề state ghi "Dialog vượt hạn mức…" nhưng màn báo dưới ô (theo core-wallet-09). Tiêu đề catalog đã cũ | catalog (không sửa ở đây) |

Ghi chú: ảnh lần đầu của QD-pc-ready, QD-pc-qr, QD-rc-export không có QR. Chụp lại sau 5 s thì QR có đủ (`reshoot/F14-S03.png`, `F14-S06.png`, `F13-S12.png`). Đây là do tải nặng, **không** tính là lỗi.

### Bước 5: Flow (4)

| # | Flow | Mức | Mô tả | File nghi ngờ |
|---|---|---|---|---|
| L1 | qr-open-amount, qr-fixed-amount, vietqr | H | Không có nhánh xác thực theo số tiền. CTA "Xác thực giao dịch" đi thẳng Smart OTP (ảnh chụp 300 ms sau khi bấm đã là OTP). ≤ 10tr không có Face ID. **12.000.000đ** (Tải ảnh lên, Techcombank) cũng vào Smart OTP, không qua "Chụp ảnh khuôn mặt". Figma: "Giao dịch <=10tr?" 40026645:219692 | `_money-screens.tsx:93` (`continuePayment` luôn `show("otp","smart")`). `FACE_THRESHOLD` chỉ còn trong `QrConfirmScreen` đã chết (`_qr-pay.tsx:149`) |
| L2 | qr-open-amount, vnpay-type1, vnpay-type4, vietqr | H | Máy quét camera F10 chỉ đọc 2 mẫu QR P2P có số tiền (`read("wallet" \| "bank")` → F11). Từ bước Quét QR không đi tới được QR không số tiền (F12), VNPAY (F15/F16), VietQR (F17), dù cả 4 flow trong catalog bắt đầu ở `scan-default`. Muốn vào VNPAY phải dùng máy quét cũ F15-S01 (V9) | `_qr-pay.tsx:82-89` |
| L3 | vnpay-type1, vnpay-type4, vietqr | M | Kết quả khi bấm thật khác state kết quả trong catalog (so `walk/D-vnpay1-2-4.png` với `DC-result-qr-vnpay-success`). Bấm thật: Dịch vụ "Thanh toán", merchant "Highlands Coffee · VinPay • 0939 399 222" với icon xe máy XanhSM, không có ghi chú, nút "Giao dịch mới / Về trang chủ". Catalog: "Thanh toán VNPAY-QR", "Thanh toán đơn hàng #HL20481", nút "Chia sẻ / Đóng". VietQR cũng ra kết quả "Thanh toán" chung chung, không phải result-quet-qr hay vietqr-global | `_history-screens.tsx` ResultScreen (live receipt cho merchant) |
| L4 | qr-fixed-amount | L | Dữ liệu màn số tiền khi đi từ máy quét khác state tĩnh fixed-wallet: "NGUYEN DUC THIEN · VinPay · 0939399222" (in hoa không dấu, số không cách) và "Doi tien an trua". State tĩnh là "Nguyễn Đức Thiện · 0939 399 222". Quét QR ví còn vào F11-S02 (variant `bank`) | `_qr-pay.tsx:39-40, 85-89` |

### Bước 6: Quyết định + comment (5)

| # | Mục | Mức | Mô tả | File nghi ngờ |
|---|---|---|---|---|
| D1 | core-wallet-ui-15 (ok: VinPay giữ dấu) | M | Còn chữ không dấu khi người nhận là VinPay: QD-note-long-typing, QD-note-limit ("Nguyen Van An chuyen tien an trua…"); QD-rc-amount, rc-saved, rc-save-error, rc-export, rc-share, rc-note-filled ("Chuyen tien"); bấm quét → "Doi tien an trua". Ngân hàng (fixed-bank, note-default-fixed) không dấu là đúng | `_model.ts:69`, `_qr-codes.tsx`, `_qr-pay.tsx:39` |
| D2 | R4 (VinPay ở mọi khu) | M | Thẻ Mã nhận tiền in wordmark "**v-smart pay**" cạnh VIETQR / napas247 (QD-rc-plain, rc-amount, rc-masked, rc-saved, rc-save-error, rc-export, rc-share) | `public/core-wallet/qr-pay/receive-partners.svg` |
| D3 | R10 (CTA chính → nút dọc) | L | QD-scan-permission: "Hủy / Mở cài đặt" nằm ngang. Mở cài đặt là hành động muốn người dùng làm, nên theo R10 phải dọc (`intent="action"`). core-wallet-19 ghi "đã trả lời ở topic trước", xem câu hỏi 3 | `_qr-pay.tsx:91` |
| D4 | core-wallet-15 (đồng bộ nguồn tiền với Nạp/Rút) | M | Mã thanh toán (QD-pc-loading/error/ready) vẫn dùng nhãn "Nguồn tiền", "Ví VinPay", "\*9382", "\*8827". Màn số tiền dùng "Nguồn thanh toán", "VinPay", "•• 6789" | `_qr-codes.tsx:127` (PAY_SOURCES) |
| D5 | Comment QD-rc-add-empty, QD-rc-add-min, QD-rc-add-max | M | Tony đã nói "Đã sửa ở sheet dùng chung", nhưng khi số tiền chưa hợp lệ nút "Lưu" bị ẩn, không tắt. Sheet còn trống **100 px** giữa "Tối đa 70 ký tự" (đáy y 435) và hàng 100.000/200.000/500.000 (y 535). Ở rc-add-ready nút Lưu nằm đúng khoảng này (y 459–507). **Đã trả lời dưới tên Tony ở 3 thread, không resolve** | `_qr-codes.tsx:205-219` |

Các mục còn lại đều khớp:
- core-wallet-02: status bar cùng chỗ.
- core-wallet-09: hạn mức ngày báo dưới ô ở open/fixed/vn1/vq-day.
- core-wallet-10: dialog không đủ điều kiện đã thống nhất "Chưa thể thanh toán" + icon cảnh báo + Đã hiểu.
- core-wallet-16 / R1: tiền ghi 1.000.000đ, code QR không còn "₫".
- core-wallet-04: thẻ chọn viền đen.
- core-wallet-06: logo VinPay Earn.
- vas-12 / R11: toast lưu dùng success.
- loan-earn-11: dialog icon solid.

6 thread còn lại khớp với câu Tony đã trả lời:
- QD-vn1-scanner, QD-scan-intro: đã gỡ khỏi catalog.
- QD-open-loading: skeleton giữ khung.
- QD-rc-note-focus, QD-rc-note-filled, QD-rc-add-ready: sheet và bàn phím đúng.

### Bước 7: Độ phủ Figma (5 FAIL, 3 cần user quyết)

| Loại | Figma node | Thiếu ở đâu | Đề xuất |
|---|---|---|---|
| SÓT STATE | Type 1 hàng trên (4 frame "Thanh toán", 40032956:186619) | vnpay-type1: chỉ có vn1-open-empty. Thiếu skeleton phí, đã nhập KHÔNG phí, đã nhập CÓ phí. Flow đang mượn open-loading (P2P) và vn4-fixed-\* | Thêm 3 state merchant Type 1 |
| LỆCH | Type 1/Type 4 edge (40035482:51167) | Edge min/max của VNPAY đang dùng fixed-min/fixed-max của P2P (header "Nguyễn Đức Thiện") | Dùng màn Thanh toán merchant cho min/max |
| SÓT STATE (node) | 40028124:19345 | draft-shared:amount-source-sheet chưa gắn node "Nguồn thanh toán khi có NH liên kết" | Gắn node |
| SÓT STATE (node + UI) | 40030343:288567 + 40026645:231206 | Face ID trên màn số tiền QR: chưa gắn node, và flow thật không có bước này (L1) | Dựng bước Face ID ≤ 10tr |
| SÓT STATE (node) | 40026645:219689 | draft-shared:auth-face-scanning chưa gắn node | Gắn node |
| Cần user quyết | – | 8 state mồ côi, không thuộc flow nào và không có Figma: vnpay-expired, vn4-open, vn1-insufficient, vn1-ineligible, vq-day, vq-month, vq-ineligible, note-empty | Giữ (đưa vào flow) hay bỏ |
| Cần user quyết | – | 13 state rc-\* và 6 state pc-\* không có node trong k8O7 / wROJ. Code ghi nguồn là Handoff QR 0NxSeYksapHlLBxrr69ZgU nhưng `sources` chưa có | Thêm nguồn vào catalog hoặc xác nhận |
| Cần user quyết | 40050945:106230 | Section VietQR Pay không vẽ mũi tên. Flow đang lấy theo WIP wROJ 40025542:24696 | Xác nhận dùng flow wROJ |

Cả 5 flow giao dịch trong catalog đều có đủ Thành công / Đang xử lý / Thất bại, qua state `draft-shared`. Riêng kết quả khi bấm thật thì lệch, xem L3.

Không gửi phiếu cho ai (`SendMessage`), vì Core Wallet không có agent sở hữu. Lỗi giao về người gọi / Codex A-B.

## Flow

| Flow | Kết quả | Ghi chú |
|---|---|---|
| draft-scanqr-qr-open-amount | FAIL | Không tới được từ máy quét (L2). Từ F12-S03: CTA → Smart OTP → Kết quả P2P OK. Thiếu Face ID ≤ 10tr và nhánh chụp khuôn mặt (L1) |
| draft-scanqr-qr-fixed-amount | FAIL | Quét → F11 đúng, không còn trang Xác nhận chuyển tiền. 2.000.000đ → Smart OTP → Thành công. 12.000.000đ → Smart OTP, thiếu chụp khuôn mặt (L1) |
| draft-scanqr-vnpay-type1 | FAIL | Không tới được từ máy quét F10 (L2). F15-S01 (máy quét cũ) → Thanh toán merchant → Smart OTP → Kết quả, nhưng kết quả khác catalog (L3) |
| draft-scanqr-vnpay-type4 | FAIL | Giống Type 1 (L2, L3) |
| draft-scanqr-vietqr | FAIL | Không tới được từ máy quét (L2). vq-free → Smart OTP → Kết quả "Thanh toán" chung chung (L1, L3) |
| draft-scanqr-receive-code | PASS | Mọi state render được. Lỗi nội dung ghi ở V7, V8, D1, D2, D5 |
| draft-scanqr-payment-code | PASS | Lỗi nội dung ghi ở V11, D4 |

## Câu hỏi cho user

1. Nút "Đóng" ở sheet Quốc gia hỗ trợ (QD-vietqr-countries), Chi tiết thanh toán (QD-vq-fee-sheet) và Nguồn thanh toán (QD-src-expanded): core-wallet-18 (ok) nói bỏ, R12 lại ghi "tùy case, cứ theo Figma". Figma các sheet này có vẽ nút Đóng không?
2. Vượt hạn mức **tháng** trên QR (open/fixed/vn1/vq-month) đang báo dưới ô giống hạn mức ngày, còn Figma vẽ dialog. Quyết định "dưới ô nhé" (core-wallet-09) có áp cho cả tháng không?
3. Dialog xin quyền camera (QD-scan-permission): đổi sang nút dọc theo R10, hay giữ ngang như câu trả lời trước (core-wallet-19)?
4. 8 state mồ côi không có Figma (vnpay-expired, vn4-open, vn1-insufficient, vn1-ineligible, vq-day, vq-month, vq-ineligible, note-empty): giữ và đưa vào flow, hay bỏ?
5. Mã nhận tiền / Mã thanh toán (rc-\*, pc-\*) không có node trong file Scan QR: có lấy file Handoff QR 0NxSeYksapHlLBxrr69ZgU làm nguồn Figma chính thức không?
6. Màn Thanh toán merchant: dòng phụ dưới tên merchant nên ghi gì (mã điểm bán, "VNPAY-QR", hay bỏ)? Hiện đang ghi "VinPay · 0939 399 222".

## Bằng chứng
- Ảnh từng state và `result.json`: `evidence/verify/draft-scanqr/` (84 ảnh), `evidence/verify/draft-scanqr/result.json`.
- State dùng chung: `evidence/verify/draft-scanqr-shared/draft-shared/` (17 ảnh + `result.json`).
- Bấm flow: `evidence/verify/draft-scanqr/walk/` (A = quét ví, B = tải ảnh bank 12tr, C = open-free, D = VNPAY T1, E = VNPAY T4, F = VietQR, G = VietQR global). Log ở `walk-all.json`, `walk2-all.json`.
- Chụp lại sau 5 s: `evidence/verify/draft-scanqr/reshoot/`.
- Align: `evidence/verify/draft-scanqr/align-qd.txt`.

VERIFY: FAIL (28 lỗi)

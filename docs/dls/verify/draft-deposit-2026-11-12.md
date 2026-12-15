# Verify: draft-deposit (Nạp / Rút, prefix ND), 2026-11-12

- Origin: http://localhost:3300 (repo chính, `app/(core)/(vsp)/core-wallet`, chủ yếu `flows/_money-screens.tsx`, `flows/_auth-layout.tsx`, `flows/_ui.tsx`, `flows/_catalog.ts`). Design Engine: http://localhost:3312.
- Catalog: `~/orca/workspaces/Design Engine/Canva/public/catalog/draft-deposit.json`. Có 6 màn, 36 state và 5 flow. Flow mới theo Figma, nguồn là `docs/dls/sync-round-2/figma-flows/deposit.json`. `flows[]` trùng với bản đề xuất, chỉ khác key `status`.
- Người sở hữu: Core Wallet hiện **không có agent riêng**. Code ở repo chính, Codex A phụ trách ND (`CODEX-MASTER.md` mục 1). State `draft-shared:*` (Face ID, Smart OTP, Kết quả, Chi tiết) cũng thuộc Core Wallet.
- Máy tải rất nặng lúc kiểm (load average khoảng 60), vì vậy lần render đầu có 1 state bị timeout.
- Người kiểm không sửa code, không commit, không resolve comment, không đổi catalog.

## Bảng 7 bước

| # | Bước | Kết quả | Số liệu |
|---|---|---|---|
| 1 | DLS lint | **PASS** | `--scope core-wallet/flows`: PASS, 0 lỗi. Các `dls-allow` trong khu đều có lý do thật, ví dụ `_money-screens.tsx:159` (pill người nhận 2 dòng). Nếu quét cả `core-wallet` thì có 9 lỗi hex-color, đều ở `vpoint/`, không thuộc khu |
| 2 | Render | **PASS** | 36/36 state HTTP 200, 0 pageerror, 0 placeholder. Lần đầu `ND-code-guide-webview` timeout 120s do máy tải nặng. Gọi trước rồi chạy lại thì 200, 0 lỗi (`rerun/`). Đã chụp riêng 16 state `draft-shared` dùng trong flow: 16/16 OK |
| 3 | Căn lề | **PASS** | `align-check --prefix ND`: 0/36 state lệch |
| 4 | Nhìn ảnh | **FAIL** | 6 lỗi (2 nặng) |
| 5 | Flow | **FAIL** | 2 lỗi. 1/5 flow FAIL. Đã bấm thật bằng Playwright cả 5 flow |
| 6 | Quyết định + comment | **FAIL** | 1 lỗi (trùng E4 của bước 4, không đếm lại). Đã trả lời 3 thread dưới tên Tony |
| 7 | Độ phủ Figma | **FAIL** | 3 mục LỆCH mới. 4 mục `missingStates` đã biết (không tính lỗi mới). 2 mục cần user quyết |

## Danh sách lỗi

### Bước 4: Nhìn ảnh

| # | Case | Mức | Mô tả | File nghi ngờ |
|---|---|---|---|---|
| E1 | ND-withdraw-account-list | Cao | Sheet "Rút tiền về" đang nằm trên **màn khác**: header trắng có logo Techcombank và số tiền "500.000đ" (SourcesScreen, F05-S04 = `sources:withdraw`). Figma `40049055:416431` đặt sheet trên màn Nạp / Rút (header đen, tab Rút tiền). Khi bấm thật "Xem tất cả" ở Rút thì sheet hiện đúng trên màn Nạp / Rút (`flow/withdraw-seeall.png`). Vậy state Draft khác đường đi thật | `flows/_catalog.ts` (F05 index 3 `sources:withdraw`), `flows/_money-screens.tsx` `SourcesScreen` |
| E2 | ND-withdraw-bank-only | Cao | Ảnh giống `ND-withdraw-ready`: vẫn 3 chip (Techcombank, VietinBank, "Thêm liên kết"). Figma `40049829:230049` chỉ có 2 chip ngân hàng, không có ô thêm. Variant `bank-only` không được MoneyScreen xử lý | `flows/_money-screens.tsx`, `flows/_ui.tsx` `SourceCards` |
| E3 | ND-withdraw-bank-only | TB | Nút "Tiếp tục" có viền xanh 2px bao quanh (y 515–563), giống focus ring hoặc glow của nút. Các state khác không có | `Button` motion / focus |
| E4 | ND-deposit-source-error | TB | Icon alert đỏ nằm ở **góc trên bên phải thẻ**, đè lên viền đỏ và bị cắt mất nửa bên phải (`flow/source-error-badge-crop.png`). Câu trả lời trước của Tony ghi "đặt ngay sau tên" (Figma `40025542:23148`) | `flows/_ui.tsx` `SourceCards` / MethodCards |
| E5 | ND-otp-exit-dialog, ND-code-countdown-sheet, ND-withdraw-account-list | TB | Status bar không thấy khi có dialog hoặc sheet trên màn nền trắng. Vùng 0–54px phẳng một màu xám (luma 125), không có "9:41". DOM vẫn có status bar (`visible`), nên đang bị scrim hoặc blur che. Màn nền đen (`withdraw-confirm-default`, `withdraw-no-linked-account`) vẫn thấy status bar. Trái R6 / core-wallet-02 (luôn hiện) | scrim của `Sheet` / `Notice` trong `flows/_ui.tsx`, `_app.tsx` |
| E6 | ND-sotp-activate so với DC-smart-otp, DC-auth-fido | Thấp | Hai hình ổ khóa 3D khác bộ: Kích hoạt Smart OTP dùng ổ khóa glass xanh, còn màn Mã Smart OTP dùng ổ khóa vàng đồng. Trái R8 (một bộ 3D cho mọi khu) | `_payment-authentication.tsx`, màn activation |

Ghi nhận thêm, chưa tính lỗi vì decision chưa chốt:
- ui-17: số điện thoại xuống dòng giữa số ("0939 / ••• 222") ở mọi `ND-otp-*`.
- ui-10: chip nguồn bị cắt chữ ("Techcomb…", "Thêm liên…").
- ui-11: dòng "Số tiền nạp / Tổng trừ từ ví" màu xanh.
- ui-20: lối "Đã xác thực" ở `ND-handoff-countdown` nhỏ, giờ đếm ngược màu xanh dương.
- ui-19: link "Mở ứng dụng Techcombank" ở `ND-code-guide-webview` căn giữa.

Đã soát theo chuẩn và thấy đúng:
- Header DLS: back nét ở x 22, large title căn trái ở màn nhập mã.
- Lề 22.
- Tiền ghi dạng `1.000.000đ`.
- Tên ví là VinPay.
- Status bar có ở mọi màn không có overlay.
- Không còn chữ không dấu hoặc placeholder.
- Dialog thoát OTP có icon solid.
- Ô OTP 6 số không bị dàn đều (core-wallet-20).

### Bước 5: Flow

| # | Flow / case | Mức | Mô tả | File nghi ngờ |
|---|---|---|---|---|
| F1 | draft-deposit-deposit-otp (bấm thật) | Cao | Ở Nạp, bấm "Xác thực giao dịch" thì sang **Mã Smart OTP**, bấm "Xác thực" thì ra luôn **Giao dịch thành công**. Flow không đi qua Face ID và **không qua màn OTP ngân hàng** (ND-otp-*). Figma `40026645:184518`: Nạp → Face ID → Nhập mã OTP ngân hàng → Kết quả, và flow này không có Smart OTP. `continuePayment` gọi `p.show("otp","smart")` cho mọi kiểu nạp, không theo F01 | `flows/_money-screens.tsx:93` |
| F2 | Kết quả Nạp thành công (bấm thật, 4 flow nạp) | TB | Nút khi bấm thật là "Nạp thêm / Về trang chủ", dữ liệu "NGUYỄN VĂN AN · VSP…". State Draft `DC-result-nap-tien-success` lại là "Nạp thêm / Đóng", dữ liệu "NGUYEN DUC THIEN · FT…". Draft và đường đi thật đang khác nhau (core-wallet-11: theo Figma) | `flows/_history-detail-source.ts`, `_history-screens.tsx` |

Bấm thật (`evidence/verify/draft-deposit/flow/flowclick-*.json`), 0 pageerror:

| Flow | Kết quả | Ghi chú |
|---|---|---|
| draft-deposit-deposit-otp | **FAIL** | F1. Đường phụ chạy đúng: back ở OTP mở dialog "Chưa hoàn tất nạp tiền", "Tiếp tục" đóng dialog, "Thoát" về màn Nạp. Bấm "Xác nhận giao dịch" ở `otp-error-filled` ra Thành công. Bấm Kết quả → "Xem chi tiết giao dịch" mở Chi tiết. Bước `biometric` hiện Smart OTP thay vì Face ID (mục C1). "Kích hoạt ngay" ở `sotp-activate` sang thẳng màn Mã Smart OTP (xem Q3) |
| draft-deposit-deposit-bank-app | PASS | Nạp → Smart OTP → Chờ app ngân hàng → "Đã xác thực" → Thành công. Lỗi F2 vẫn có |
| draft-deposit-deposit-bank-code | PASS | Nạp → Smart OTP → Nhập mã. Sheet đếm 3s rồi tự điền đủ 8 số → "Tiếp tục" → Thành công. "Xem hướng dẫn" mở màn hướng dẫn |
| draft-deposit-deposit-auto-topup | PASS | Nạp → Smart OTP → Thành công |
| draft-deposit-withdraw | PASS (bấm thật) | Rút → "Tiếp tục" → sheet Xác nhận → "Xác nhận giao dịch" → Smart OTP → Thành công (chỉ có "Đóng", đúng Figma). State `withdraw-account-list` sai nền (E1) |

Mọi flow có đủ state Thành công / Đang xử lý / Thất bại (`draft-shared:result-*`, `detail-*`, render 16/16). Khi bấm thật chỉ tới được Thành công.

### Bước 6: Quyết định + comment

(a) Các quyết định thuộc ND:

| Quyết định | Tình trạng |
|---|---|
| core-wallet-02 (status bar 1 vị trí) | Đạt ở màn thường, lệch khi có overlay (E5) |
| core-wallet-17 | Đạt |
| core-wallet-18 | Giữ nút "Đóng" vì Figma Rút tiền về có vẽ |
| core-wallet-09 "dưới ô" | Đạt: hạn mức ngày ở Nạp và Rút đều báo dưới ô |
| core-wallet-20 (OTP max 8) | Đạt |
| core-wallet-04 (chọn màu đen) | Đạt |
| ui-09 "no" (giữ khoảng trống) | Giữ nguyên |
| R1 tiền, R4 VinPay, R5 header | Đạt |

(b) Có 21 thread chưa resolve, 18 thread khớp với màn hiện tại. Đã trả lời 3 thread dưới tên Tony (`asAgent: true`, không resolve):

| Case · thread | Trạng thái |
|---|---|
| ND-deposit-source-error · b1830837 | **Không khớp**. Icon ở góc và bị cắt, không nằm sau tên (E4). Đã trả lời |
| ND-deposit-max-monthly · 36f53a0c | Câu trả lời cũ nói về icon dialog, nhưng state giờ báo dưới ô, không còn dialog. Đã trả lời và hỏi user (Q1) |
| ND-withdraw-max-monthly · 13528303 | Giống thread trên. Đã trả lời và hỏi user (Q1) |
| ND-sotp-activate · 0e0628e1 | Câu trả lời cũ ghi "chỉ xuất hiện sau Xác nhận giao dịch", nhưng flow mới đặt cổng "Đã kích hoạt sotp?" ở đầu flow (Figma `40036520:117411`). Màn đúng, chỉ lệch mô tả. Chưa trả lời, đưa vào Q3 |

### Bước 7: Độ phủ Figma

Nguồn kiểm:
- `docs/dls/sync-round-2/figma-flows/deposit.json` (đọc Figma `k8O71GbRiiWsL0xG0f1qSh:40026509:98951`, ảnh trong `figma-flows/shots/`).
- Báo cáo `docs/dls/coverage/nap-rut-2026-11-12.md` (GATE PASS sau khi chạy lại).

Lần này không gọi Figma MCP trực tiếp.

| # | Loại | Figma node | Mô tả | Đề xuất |
|---|---|---|---|---|
| C1 | LỆCH | `40026645:184536`, `40030242:265176`, `40035441:62296` (Face ID) | `draft-shared:auth-fido` (F25-S01) render gần như giống hệt `DC-smart-otp`: X, ổ khóa, "Mã Smart OTP của bạn", chỉ khác khung animation. Bước `biometric` / `confirm` của cả 5 flow không có Face ID | Cho auth-fido render Face ID thật, hoặc trỏ bước sang state Face ID đúng |
| C2 | LỆCH | `40026645:184548` (Biometric thành công?) | Diagram `rut-tien` có nhánh NO → `DC-biometric-retry` → `DC-biometric-failed` → PIN. `flows[]` của `draft-deposit-withdraw` không có hai state đó, cũng không có nhánh này | Thêm vào step `confirm` và branches cho khớp diagram |
| C3 | LỆCH | `40020881:181181` | Diagram `nap-tien-otp` vẫn để `gap "[Screen] Nạp tiền (copy y hệt hạn mức ngày)"` cho hạn mức tháng, dù `ND-deposit-max-monthly` đã có trong step amount | Thay gap bằng case `ND-deposit-max-monthly` |

`missingStates` đã biết (ghi lại, không tính lỗi mới):
1. Nhập mã trên máy nhỏ `40039345:204136`, `40039345:202603`.
2. Nhập thủ công đủ 8 số hiện CTA `40039345:196346` (đang tạm dùng `code-autofill`).
3. Webview hướng dẫn chưa có frame `40026645:184801` (`code-guide-webview` cần Figma).
4. Nhập mã PIN là global flow `40026645:184558`.

Cần user quyết (không tính FAIL):
- 7 state không thuộc flow nào và không có frame Figma: `withdraw-min`, `withdraw-max-txn`, `withdraw-max-daily`, `withdraw-max-monthly`, `withdraw-insufficient`, `deposit-source-error`, `withdraw-no-linked-account`. Giữ làm edge ngoài flow hay gắn vào bước amount?
- Ghi chú cũ: `figma` của state 8 số (`40020881:181186`, `40020884:195606`) đang trỏ vào frame vẽ 6 ô. Frame 8 ô thật là `40020881:181214`, `181246`, `40020884:195151`, `195135`.

## Câu hỏi cho user

- **Q1.** Hạn mức **tháng** ở Nạp và Rút giờ báo dưới ô số tiền (giống hạn mức ngày, theo core-wallet-09 "dưới ô"). Hai comment cũ về icon dialog không còn áp dụng. Anh chốt hạn mức tháng báo dưới ô hay dùng dialog?
- **Q2.** Dialog "Chưa hoàn tất nạp tiền" có 2 nút ngang Thoát / Tiếp tục. Theo R10, nếu "Tiếp tục" là CTA anh muốn user bấm thì nút để dọc, còn 50/50 thì để ngang. core-wallet-19 ghi "đã trả lời, có lý do". Giữ ngang hay đổi dọc? Tương tự với `DC-biometric-retry`: dialog không có icon, nút dọc. Giữ theo Figma?
- **Q3.** Ở Kích hoạt Smart OTP, bấm "Kích hoạt ngay" đang sang thẳng màn "Mã Smart OTP của bạn". Đúng ra nó nên đi đâu: cài PIN Smart OTP (global) rồi quay lại Nạp? Rút có cần cổng "Đã kích hoạt sOTP?" như Nạp không?
- **Q4.** Nút ở Kết quả Nạp thành công: "Nạp thêm / Đóng" (state Draft) hay "Nạp thêm / Về trang chủ" (đường đi thật)?
- **Q5.** 7 state edge không có Figma (xem bước 7): giữ hay bỏ?

## Bằng chứng

- Ảnh 36 state và `result.json`: `evidence/verify/draft-deposit/`. Lần chạy lại webview: `evidence/verify/draft-deposit/rerun/`.
- State `draft-shared` dùng trong flow: `evidence/verify/draft-deposit/shared/` (16 ảnh + `result.json`).
- Bấm thật: `evidence/verify/draft-deposit/flow/` (`flowclick-1.json`, `flowclick-2.json`, ảnh từng ca, script `flowclick*.mjs`). Ảnh cắt để chứng minh: `overlay-statusbar-crop.png` (E5), `source-error-badge-crop.png` (E4).
- Align: `align-check --prefix ND` → "Align gate: PASS — 0/36 state lệch".

**VERIFY: FAIL (11 lỗi)**: bước 4: 6 · bước 5: 2 · bước 7: 3 (bước 6: 1 lỗi trùng E4, không đếm lại)

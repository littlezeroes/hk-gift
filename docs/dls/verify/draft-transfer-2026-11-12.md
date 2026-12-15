# Verify: draft-transfer (Chuyển tiền, prefix CD), 2026-11-12

- Origin: http://localhost:3300 (repo chính, `app/(core)/(vsp)/core-wallet`). Design Engine: http://localhost:3312.
- Catalog: `~/orca/workspaces/Design Engine/Canva/public/catalog/draft-transfer.json`: 8 màn, 52 state, 9 flow (flow mới theo Figma, nguồn `docs/dls/sync-round-2/figma-flows/transfer.json`).
- Người sở hữu: Core Wallet hiện **không có agent riêng**. Code ở repo chính (Codex A/B theo `CODEX-MASTER.md` mục 1). State `draft-shared:*` (Face ID, Smart OTP, Kết quả) cũng do Core Wallet sở hữu.
- Người kiểm không sửa code, không commit, không resolve, không đổi catalog.

## Bảng 7 bước

| # | Bước | Kết quả | Số liệu |
|---|---|---|---|
| 1 | DLS lint | **PASS** (khu) | `--scope core-wallet/transfer`: PASS. `--scope core-wallet/flows`: PASS. Các file `core-wallet/_*.tsx`: PASS. Có 1 `dls-allow` với lý do thật (`_money-screens.tsx:159`, pill người nhận 2 dòng). Nếu quét cả `core-wallet`, có 9 lỗi hex-color, đều ở `vpoint/` (không thuộc khu Chuyển tiền) |
| 2 | Render | **PASS** | 52/52 state đều HTTP 200, 0 pageerror, 0 placeholder. Lần chạy đầu có 2 state bị timeout 120s vì máy tải nặng (`CD-invite-share`, `CD-bank-search-loading`). Chạy lại thì cả 2 đều 200. 8 state `draft-shared` dùng trong flow (auth-fido, smart-otp, 6 kết quả) chụp riêng, đều 200, 0 lỗi |
| 3 | Căn lề | **PASS** | `align-check --prefix CD`: 0/52 state lệch. 1 ngoại lệ có lý do (iOS keyboard mock) |
| 4 | Nhìn ảnh | **FAIL** | 14 lỗi (3 nặng) |
| 5 | Flow | **FAIL** | 4 lỗi. 5/9 flow FAIL. Đã bấm thật bằng Playwright 2 luồng: Ví và Ngân hàng |
| 6 | Quyết định + comment | **FAIL** | 2 lỗi. 1 thread đã trả lời dưới tên Tony |
| 7 | Độ phủ Figma | **FAIL** | 7 mục (4 trong `missingStates` đã biết, 3 mục mới). 1 mục cần user quyết |

## Danh sách lỗi

### Bước 4: Nhìn ảnh

| # | Case | Mức | Mô tả | File nghi ngờ |
|---|---|---|---|---|
| E1 | CD-recipient-denied-banner | Cao | Figma `40027148:47479` là màn **Người nhận V-Smart** (gần đây + danh sách) có banner "Đồng bộ danh bạ điện thoại" ở trên. Màn đang render lại là trang giải thích toàn màn: chuông glass, "Kết nối lại với bạn bè", nút "Mở cài đặt quyền". Không có danh sách và không có banner. Hai flow Từ chối và Android đều đi qua state này | `flows/_recipient-screens.tsx` |
| E2 | CD-recipient-limited-list | Cao | Figma `40027148:47477` là màn Người nhận (gần đây + Danh bạ) có banner "Thêm người nhận mới từ danh bạ / Cho phép truy cập danh bạ". Màn đang render là "Danh bạ của bạn": 1 liên hệ có chevron, nút "Chọn người nhận". Không có banner | `flows/_recipient-screens.tsx` |
| E3 | CD-account-empty, CD-account-valid (so với CD-account-invalid, CD-account-save) | Cao | Cùng bước "Thông tin người nhận" nhưng có 2 bản dựng. `account-empty/valid` dùng `/transfer`: tiêu đề lớn "Chuyển tiền" + chip Vietcombank + ô tìm + bàn phím, người nhận là TRAN THI LAN. `account-invalid/save` dùng F07: header "Thông tin người nhận" + form Techcombank, người nhận là NGUYỄN VĂN MẠNH. Figma `40027734:172580/195117` là form "Thông tin người nhận" (giống F07). Đi theo flow thì giao diện và dữ liệu nhảy qua lại. Quyết định core-wallet-05 chưa được áp dụng | `transfer/page.tsx`, `flows/_quick-transfer.tsx`, F07 trong `flows/_money-screens.tsx` |
| E4 | CD-invite-share | TB | Figma `40027148:47578` là share sheet hệ thống của iOS. Màn đang render là Dialog có icon **cảnh báo vàng** với "Cùng trải nghiệm VinPay" và 2 nút ngang Đóng / Chia sẻ lời mời. Icon sai nghĩa và không phải share sheet | `flows/_recipient-screens.tsx` |
| E5 | CD-amount-insufficient, CD-amount-bank-insufficient | TB | Figma `40027734:255712` / `249652` và tiêu đề catalog đều là dialog "Số dư V-Smart không đủ" với Nạp thêm / Quay lại. Màn đang hiện banner inline hồng "Không đủ số dư" + nút Nạp thêm dưới thẻ nguồn tiền. Không có quyết định nào cho phép đổi | `flows/_money-screens.tsx`, `_parts.tsx` |
| E6 | CD-amount-bank-daily, CD-amount-bank-monthly, CD-amount-bank-other-error | TB | 3 state này dùng URL F07 nên dữ liệu khác các state ngân hàng còn lại. Người nhận là "Nguyễn Đức Thiện · Techcombank · 1900 3328 2393" (tên ngân hàng có dấu, số tài khoản có dấu cách), trong khi state khác là NGUYEN VAN MANH · 190033282393. Số dư 20.000.000đ thay vì 2.328.000đ. Thiếu dòng "Số dư ví". Ghi chú **"Nguyen Van An chuyen tien" không dấu** | `flows/_model.ts`, `flows/_money-screens.tsx` |
| E7 | DC-result-vi-ngan-hang-success / -pending / -failed (bước Kết quả của flow Ngân hàng) | TB | Ghi chú **"Chuyen tien an trua" không dấu**, trong khi P2P ghi "Chuyển tiền ăn trưa". Người nhận ghi "Techcombank \| Thẻ \*\*\*2321": chữ "Thẻ" sai vì đây là chuyển tới tài khoản, và trùng đuôi với người gửi | `flows/_history-detail-source.ts` |
| E8 | CD-recipient-scroll-sticky | TB | Ảnh giống hệt `recipient-synced-contacts`: chưa cuộn nên không thấy header tìm kiếm dính. Figma `40027148:47108` vẽ danh sách đã cuộn | `flows/_recipient-screens.tsx` |
| E9 | CD-recipient-search-loading, -search-name-result, -search-number-result, -search-empty, -paste | Thấp | Không có bàn phím. Figma (section Tìm kiếm `40027148:47100`) vẽ bàn phím mở ở mọi state tìm kiếm. Phần Tìm ngân hàng đã có bàn phím nên hai bên không đồng bộ | `flows/_recipient-screens.tsx` |
| E10 | CD-recipient-search-empty | Thấp | Dòng "Chuyển tới số tài khoản ngân hàng" không có icon đầu dòng nên chữ bắt đầu ở x 22. Dòng "Mời 99999999 dùng VinPay" ngay trên có icon, chữ ở x 78. Hai dòng cùng nhóm nhưng lệch | `flows/_recipient-screens.tsx` |
| E11 | CD-bank-list (so với CD-bank-search-*) | Thấp | Tiêu đề header "Chọn ngân hàng" ở x 52 (`/transfer?state=banks`). Ở 3 state tìm ngân hàng và mọi màn F06/F07/F08/F09 (Người nhận VinPay, Thông tin người nhận, Mời bạn bè) tiêu đề ở x 58. Đổi state thì tiêu đề nhảy 6px (core-wallet-01 đang để later) | `_page-header.tsx`, `transfer/page.tsx` |
| E12 | CD-permission-settings | Thấp | Ghi "V-Smart Pay" / "Cho phép V-Smart Pay truy cập". R4 quy định tên ví là VinPay ở mọi khu. Figma cũng ghi V-Smart Pay, xem câu hỏi Q4 | `flows/_recipient-screens.tsx` |
| E13 | CD-permission-explain, -ios-system, -android-system, -denied-explain, -sync-failed-dialog, -syncing, CD-invite-share, CD-amount-ineligible, CD-amount-bank-other-error | Thấp | Status bar bị scrim và blur che, gần như không đọc được (R6: luôn hiện, một vị trí chuẩn) | dialog / scrim dùng chung |
| E14 | CD-recipient-denied-banner | Thấp | Nút primary toàn màn "Mở cài đặt quyền" còn viền glow xanh ở mép phải. Glow mới chỉ được tắt trong dialog/sheet | `button-motion.module.css` |

### Bước 5: Flow

| # | Flow / case | Mức | Mô tả |
|---|---|---|---|
| F1 | wallet-recent-search-full, bank-transfer: bước `biometric` (draft-shared:auth-fido) | Cao | `DC-auth-fido` (F25-S01) render màn **Smart OTP "Đang tạo mã xác thực"**, không phải Face ID trên màn số tiền (Figma `40030242:249782` ví, `40027734:248474` ngân hàng). Khi bấm thật, "Xác thực giao dịch" vào thẳng Smart OTP: chụp ở 300ms đã là OTP. Cả 2 flow giao dịch thiếu bước Face ID |
| F2 | Đường đi thật `/core-wallet/transfer` | TB | Bấm VinPay ở hub thì ra "Chuyển tiền [chip VinPay]" + Danh bạ. Không qua màn "Người nhận VinPay" của catalog (F06/F08), không có "Lần đầu?" (giải thích quyền) và không có nhóm "Người nhận gần đây". Bấm Techcombank thì ra chip + ô số tài khoản, không qua "Chọn ngân hàng" và form "Thông tin người nhận" như Figma. Draft và đường đi thật là 2 bản dựng khác nhau |
| F3 | Kết quả Thành công khi bấm thật | TB | Nút là "Chuyển thêm / Về trang chủ". State Draft `DC-result-p2p-success` và Figma là "Chia sẻ / Đóng" |
| F4 | Dữ liệu xuyên flow | Thấp | Kết quả trong Draft ghi 1.000.000đ, NGUYEN DUC THIEN → KIEU MANH HUY. Bước số tiền ngay trước là 500.000đ / 2.000.000đ cho Phạm Minh Nhật / NGUYEN VAN MANH |

Lần bấm thật đều chạy tới kết quả Thành công: Ví 500.000đ và Ngân hàng 2.001.100đ (gồm phí), 0 pageerror. Đang xử lý và Thất bại chỉ có ở state Draft (`draft-shared:result-*`, render đủ 3 loại).

| Flow | Kết quả | Ghi chú |
|---|---|---|
| draft-transfer-first-time-contacts-permission | PASS | 4 bước render OK, nhánh đúng (state). Bấm thật thì không qua bước giải thích quyền (F2) |
| draft-transfer-second-time-autofocus-search | PASS | Thiếu state "tự focus, ô trống" (missingStates, bước 7) |
| draft-transfer-wallet-recent-search-full | **FAIL** | F1 (Face ID), E5, E8, E9 |
| draft-transfer-bank-transfer | **FAIL** | F1, E3, E6, E7 |
| draft-transfer-ios-contacts-allow-all | PASS | Thiếu sheet iOS 18 (missingStates) |
| draft-transfer-ios-contacts-limited | **FAIL** | E2 (limited-list sai màn). Thiếu dialog "Cho phép truy cập vào 1 liên hệ?" |
| draft-transfer-contacts-permission-denied | **FAIL** | E1 (denied-banner sai màn) |
| draft-transfer-android-contacts-permission | **FAIL** | E1 |
| draft-transfer-invite-friend | **FAIL** | E4 (không phải share sheet) |

### Bước 6: Quyết định + comment

| # | Mục | Mô tả |
|---|---|---|
| D1 | R10 (Dialog) | 4 dialog có CTA chính mà nút đang xếp **ngang**: CD-permission-explain (Bỏ qua / Tiếp tục), CD-permission-denied-explain (Hủy / Mở cài đặt), CD-permission-sync-failed-dialog (Để sau / Thử lại), CD-invite-share (Đóng / Chia sẻ lời mời). R10 nói có CTA mình muốn user bấm thì xếp dọc. Figma vẽ ngang, còn core-wallet-19 ghi "có lý do". Cần user xác nhận (Q2) |
| C1 | Comment CD-bank-list `a8f87942` | Câu trả lời trước nói "BankPicker dùng chung", nhưng header vẫn lệch giữa list và search (E11). **Đã trả lời dưới tên Tony** (12/11, chưa resolve) |

Đã kiểm và khớp:
- Quyết định: R1 (tiền nhỏ), R5, R7 (glass Reminder ở mọi trạng thái trống), core-wallet-02, 07, 08, 09 (vượt hạn mức ngày báo dưới ô, cả ví và ngân hàng), 10 ("Chưa thể thanh toán" + icon cảnh báo + "Đã hiểu"), ui-13 (Danh bạ rỗng có hàng Mời, tìm không thấy có Mời và Chuyển tới STK).
- Comment CD đã khớp với câu trả lời: các thread glow nút ở 4 dialog; recipient-synced-contacts (Dán trong ô, dòng 68 không chevron, 3 gần đây, có divider, A–Z, có nhóm Chưa dùng); recipient-recent-expanded (9 người, đo DOM); bank-search-result / loading / empty; amount-bank-other-error; Smart OTP X 24px (đo DOM).
- Không trả lời thread TR-* vì đó là catalog cũ `transfer.json`, ngoài prefix CD.

### Bước 7: Độ phủ Figma

Giới hạn: phiên này không gọi được Figma MCP. Đối chiếu dựa trên `figma-flows/transfer.json` và ảnh section trong `figma-flows/shots/` (`40028800-77668`, `40027148-47099`, `40027148-47345`, `40027734-172125`).

| Loại | Figma node | Frame | Thiếu ở đâu | Đề xuất |
|---|---|---|---|---|
| SÓT STATE (đã biết) | 40028800:80570, 40027148:47510 | Người nhận lần 2: tự focus, bàn phím mở, ô trống | flow second-time, bước recipient | Thêm state |
| SÓT STATE (đã biết) | 40027148:47369 | iOS 18: Chia sẻ tất cả / Chọn các liên hệ | flow allow-all và limited, bước ios-permission | Thêm state |
| SÓT STATE (đã biết) | 40027148:47466 | Dialog "Cho phép truy cập vào 1 liên hệ?" | flow limited, bước limited-picker | Thêm state |
| SÓT STATE (đã biết, thấp) | 40027148:47481 vs 47480 | Dialog cấp lại quyền: bản Android và iOS | flow denied / android, bước reask-dialog | Tách 2 state |
| SÓT STATE | 40030242:249782, 40027734:248474 | Face ID trên màn số tiền (ví, ngân hàng) | Bước biometric: `draft-shared:auth-fido` render Smart OTP | Dựng state Face ID trên màn số tiền |
| LỆCH | (không có frame) | CD-amount-fee-loading | Không có Figma và không nằm trong flow nào | User quyết giữ hay bỏ |
| LỆCH | 40027148:47460 (+ frame đã chọn) | Bộ chọn liên hệ hệ thống iOS ("Liên hệ", Tiếp tục / Chọn liên hệ vào lúc khác) | CD-permission-limited-picker đang là màn app tự dựng (chuông + "Chọn liên hệ" + "Cho phép 1 liên hệ") | Dựng theo picker hệ thống, 2 trạng thái chưa chọn / đã chọn |
| Cần user quyết | 40028800:77671 | Hub Figma: 2 ô V-Smart / Ngân hàng + tab "Giao dịch gần đây / Người nhận đã lưu" | CD-hub-recent-problem là "Chuyển tiền đến" + lưới ngân hàng + tab Đã lưu / Gần đây | Hỏi user (Q1) |

Lỗi đã biết, không tính: màn full-page "Xác nhận thanh toán/chuyển tiền" (ConfirmScreen) trong các state VNPAY/VietQR không có trên Figma. Các state này thuộc Scan QR, không nằm trong 52 state CD.

Ghi chú catalog (không phải lỗi code, người kiểm không sửa): tiêu đề `recipient-recent-default` vẫn ghi "tối đa 4", trong khi Figma và màn đều là 3. `recipient-recent-expanded` ghi "tối đa 10", màn là 9. Tiêu đề `amount-monthly`, `amount-insufficient` ghi "(dialog)" nhưng màn là inline.

## Câu hỏi cho user
1. **Hub Chuyển tiền**: Figma có 2 ô V-Smart / Ngân hàng, còn màn hiện tại là "Chuyển tiền đến" + lưới ngân hàng. Giữ bản hiện tại hay làm theo Figma?
2. **R10 và Figma**: 4 dialog Bỏ qua / Tiếp tục, Hủy / Mở cài đặt, Để sau / Thử lại, Đóng / Chia sẻ lời mời đều có CTA chính. Đổi sang nút dọc theo R10, hay giữ ngang như Figma?
3. **Vượt hạn mức tháng** (ví và ngân hàng): quyết định core-wallet-09 mới nói về hạn mức ngày (báo dưới ô). Hạn mức tháng cũng báo dưới ô như hiện tại, hay dùng dialog như Figma? Tương tự, **số dư không đủ** giữ banner inline hay dùng dialog "Số dư V-Smart không đủ" như Figma?
4. Màn **Cài đặt iOS** ghi "V-Smart Pay" giống Figma. Có đổi sang VinPay theo R4 không?
5. Trường hợp **CD-amount-fee-loading** không có Figma: giữ hay bỏ?
6. Bước **Thông tin người nhận** (core-wallet-05): chốt dùng form F07 theo Figma, hay bản chip + bàn phím của `/transfer`? Hiện mỗi state đang dùng một bản.

## Bằng chứng
- Ảnh 52 state + 8 state draft-shared: `evidence/verify/draft-transfer/*.png`
- `evidence/verify/draft-transfer/result.json`: lần chạy chính, có 2 state timeout. `result-extra.json`: lần chạy lại 2 state đó + 8 state draft-shared
- Ảnh bấm thật: `/private/tmp/claude-501/-Users-huykieu-Documents-vinclub-prototype/3541d02d-8053-4b51-831f-672102f13515/scratchpad/flow/` (Ví) và `.../scratchpad/flowb/` (Ngân hàng)

**VERIFY: FAIL (27 lỗi)**

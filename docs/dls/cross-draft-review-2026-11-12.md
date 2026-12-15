# Rà chéo Draft trên Design Engine · 2026-11-12

Người rà: reviewer UX/UI độc lập. Chỉ đọc ảnh và catalog, không sửa code.

**Nguồn**
- Catalog: `Design Engine/Canva/public/catalog/draft-*.json`. Gồm MK (Mua sắm), ND/CD/QD/LD/DC (Core Wallet), VS (VAS), BH + BC (Bảo hiểm), CL (Cash Loan), SL (Sinh lời).
- Ảnh: `.data/board-shots/<PREFIX>-<key>.png`, 393×852, chỉ có khung đầu, chưa cuộn.
- Chuẩn: `sync-standard.md` (DLS + Core Wallet), `muasam-ui-rules.md`. Icon/illus lấy theo Tiện ích và Ví của tôi (SL-wallet-*), Home V15.

**Contact sheet** (`docs/dls/cross-draft/`)
| File | Nội dung |
|---|---|
| 01-header.png | header màn con, large title, tab |
| 02-result-success.png | màn kết quả thành công |
| 03-result-pending-failed.png | màn kết quả đang xử lý và thất bại |
| 04-empty-error.png | trạng thái trống và lỗi |
| 05-sheet-dialog.png | sheet xác nhận, dialog |
| 06-form-cta.png | form và CTA đáy |
| 07-toast.png | toast |
| 08-cards-lists.png | thẻ, danh sách |
| 09-tx-detail.png | chi tiết giao dịch, chi tiết MK |
| 10/11/12-mk-*.png | Mua sắm, các state đã có UI thật |
| 13-illus-intro.png | illustration, intro, dialog lỗi |

---

## 1. Bảng lệch giữa các draft

Mỗi dòng gồm: loại màn · cách các draft đang làm · chuẩn nên theo · draft phải sửa · mức.

### Cao
1. **Màn kết quả có 3 khuôn khác nhau.**
   - DC/BC/VS: header thương hiệu nền đen, thẻ trạng thái viền màu, khối người gửi/nhận, các dòng biên lai, "Gửi yêu cầu hỗ trợ", 2 nút ngang.
   - CL (`trang-thai-*`) và SL `activation-*`: illus 3D ở giữa, chữ to, 1 nút. CL dùng nhân vật người 2D/3D. SL dùng mascot robot.
   - MK `result-precheckin`/`result-qr`/`form-sent`/`queue-turn` và SL `cancel-*`: icon check nét mảnh ở giữa.
   - Chuẩn: `FeedbackState variant="status"` của Core Wallet (sync-standard, R gói A). Luồng không có tiền dùng cùng khung đó, đổi biên lai thành các dòng tóm tắt. Art trạng thái lấy bộ crystal 3D của Tiện ích, không dùng icon nét.
   - Sửa: CL, SL, MK.
2. **Thương hiệu trên màn kết quả không thống nhất.** VS dùng logo "v-smart pay" (`result-*`, `tx-detail-*`). DC/BC dùng "VINPAY". Câu chữ cũng trộn hai tên: VS-home "…với V-Smart Pay", "Ví V-Smart Pay"; CL-terms "V-Smart"; SL/CL "VinPay".
   - Chuẩn: một tên và một logo theo Core Wallet (VINPAY).
   - Sửa: VS (header kết quả, nhãn ví), CL (điều khoản, QR).
3. **Thiếu status bar.**
   - CL thiếu ở `offering-main`, `quan-ly-*`, `trang-thai-*`, `errors-*`, `onboarding-ineligible`, `quan-ly-qr-save-failed`.
   - MK thiếu ở Hub, Ưu đãi, Sự kiện, chi tiết sự kiện, promo, form, kết quả đổi điểm. Trong khi đó `queue-*`, `cart-*`, `pay-*`, `tickets` lại có. Vì vậy cùng một luồng mà nút back lúc ở y≈37, lúc ở y≈100.
   - Chuẩn: `data-status-bar` trên mọi màn (sync-standard, "Nền / status bar").
   - Sửa: CL, MK.
4. **Lề trang 16 thay vì 22.** SL `settings` và `history-data` đặt nội dung và thẻ nhóm ở x=16. Các draft khác dùng 22.
   - Chuẩn: lề 22 (align-check).
   - Sửa: SL.
5. **Lộ placeholder, câu chữ chưa xong, lỗi render.**
   - CL `trang-thai-rejected`: "{{tên sản phẩm}}".
   - CL `onboarding-ineligible`: "{tên platform}".
   - SL `activation-failed`: "Description theo từng case lỗi…".
   - SL `cancel-success` và `cancel-processing`: hai nút "Về trang chủ" trùng nhau.
   - SL `history-data`: chữ không dấu ("Nap tien", "Rut tien", "Tra lai thang").
   - MK `offers-zero-owned`: crash "Application error".
   - MK `lvx-redeem-success`: hiện Hub thay vì màn kết quả.
   - Chuẩn: dls-lint (không placeholder `{…}`), không pageerror.
   - Sửa: CL, SL, MK.

### Vừa
6. **Định dạng tiền.** `money()` trả `1.000.000đ` (không có khoảng trắng). Đang lệch ở các chỗ sau:
   - VS ("1.250.000 đ", "50.000 đ"), MK ("11.000.000 đ"), SL ("+2.714 đ", "10.831.048 d"), CL-quan-ly. ND, CD, LD, DC, BC, CL-offering thì đúng.
   - Số tiền dương ở SL `history-data` và `detail-deposit` đang màu đen. LD tô `--foreground-success`.
   - Sửa: VS, MK, SL.
7. **Kiểu tiêu đề header.**
   - VS/BH/CL/LD/CD: Title M căn trái trong thanh header (đúng R5).
   - DC `detail-*` và SL `registration-*`: tiêu đề căn giữa.
   - MK và SL (`settings`, `history`): back rồi large title, MK thêm một dòng mô tả xám bên dưới.
   - BH và CL ở màn gốc dùng X thay cho back.
   - Chuẩn: R5 căn trái. Large title chỉ dùng cho màn gốc của một khu hoặc màn AuthStep. Bỏ dòng mô tả dưới tiêu đề.
   - Sửa: DC detail, SL, MK.
8. **Màu chữ CTA đáy.** MK dùng chữ vàng trên nền đen (`Gửi`, `Thanh toán`, `Xem vé của tôi`, `Về Mua sắm`). Mọi draft khác dùng chữ trắng trên nền đen.
   - Chuẩn: `Button` primary của DLS.
   - Sửa: MK, hoặc DLS chính thức hoá biến thể "gold" cho VinClub và áp cho tất cả.
9. **Trạng thái trống.**
   - LD/CL/BH: crystal 3D (hộp, chuông), đúng `EmptyState`.
   - VS `saved-bill-empty`: icon nét hoá đơn.
   - SL `history-empty`: icon nét trong vòng tròn xám.
   - MK `orders-empty`, `events-empty`, `zones-no-fixture`: chỉ có chữ. MK `form-unavailable`: icon "i" nét.
   - Sửa: VS, SL, MK.
10. **Toast.**
    - Core Wallet, QD, CL, BH: toast nền nhạt có màu, icon đặc, đặt ở đáy, có nút X.
    - VS `saved-bill-deleted-toast` và `detail-nickname-saved-toast`: toast đen với icon "i" cho một thao tác thành công. VS `result-topup-save-failed-toast` lại nằm ở trên đầu màn.
    - MK `hub-soon-toast`: tooltip đen nổi giữa thẻ. MK `detail-reminded` và `detail-saved`: không có phản hồi nào.
    - Chuẩn: R11 `ToastBar type=success|error|default`, đặt ở đáy.
    - Sửa: VS, MK.
11. **Mô hình bề mặt.**
    - Phần lớn: trang trắng, thẻ `--secondary` không bóng.
    - CL `bo-sung-*`, `quan-ly-detail` và SL `detail-*`: trang xám, thẻ trắng.
    - Thẻ trạng thái và biên lai của DC/BC/VS: nền trắng có viền mảnh.
    - Sửa: CL, SL (theo luật §3.2).
12. **Thanh tab đáy của luồng.** BH và CL dùng pill nổi 3 tab. SL dùng thanh tràn ngang với nền pill cho tab đang chọn.
    - Sửa: SL, theo BH/CL.
13. **Màn nhập số tiền.** ND dùng header đen với segmented Nạp/Rút. SL `deposit-empty`/`withdraw-empty` dùng gradient xanh dương. Memory đã chốt "một MoneyScreen chung".
    - Sửa: SL.
14. **Icon dịch vụ.** Tile ở VS-home (Điện, Nước, Internet, Nạp tiền…) là icon nét trong vòng xám. MK Hub và SL dùng 3D màu theo Tiện ích.
    - Sửa: VS, nếu Figma VS không bắt buộc icon nét.

### Thấp
15. **Chip nguồn tiền đang chọn.** VS dùng viền mint và tick xanh. BC/ND dùng viền đen và tick đen. Sửa: VS.
16. **Stepper.** BH dùng 5 vòng tròn đánh số. CL dùng 3 bước có nhãn. Nên gộp về một component `Stepper`. Sửa: BH hoặc CL.
17. **Icon dialog.** SL `cancel-dialog` dùng tam giác cảnh báo nét mảnh. DC/QD dùng icon đặc theo `iconType`. Sửa: SL.
18. **Tab lọc trạng thái.** MK "Sắp diễn ra / Đã qua / Tất cả" dùng chip pill đen. Các tab cùng loại ở VS/BH/LD/SL dùng gạch chân. Nên: Tabs DLS cho phân trang, chip cho bộ lọc. Sửa: MK.

---

## 2. Mua sắm (MK): điểm yếu còn lại

Độ phủ: trong 255 state có ảnh, khoảng **63 state có UI thật**. Khoảng **192 state vẫn là trang "Cần Figma"**, gồm toàn bộ kết quả đang xử lý/thất bại, phần lớn lỗi/trống, BĐS, lái thử, lịch hẹn và thông báo trống.

1. **Lỗi chặn.**
   - `offers-zero-owned` crash.
   - `lvx-redeem-success` render Hub.
   - `pay-insufficient` báo "Số dư ví chưa đủ" nhưng ví vẫn được chọn và nút "Thanh toán · 10.875.500 đ" vẫn bấm được. Nên khoá CTA và đổi nhãn thành "Nạp thêm" hoặc "Chọn nguồn khác".
2. **Khung màn chưa đồng nhất ngay trong MK.**
   - Thiếu status bar ở Hub, Ưu đãi, Sự kiện, chi tiết, promo, form.
   - Nút back ở `wallet-*` và `lvx-detail` nằm trong vòng xám, các màn khác là chevron trần.
   - `orders-*` còn chuông, trái quy tắc "đã bỏ chuông".
   - Large title luôn kèm dòng mô tả.
   - Chi tiết vé lấy tiêu đề "Vé của tôi". Nên là tên sự kiện hoặc "Chi tiết vé".
3. **Feedback chưa dùng kit chung.**
   - Kết quả đặt vé, đến lượt, đã gửi form đang dùng icon check nét. Nên dùng khung kết quả chung với art crystal.
   - Trống/lỗi chỉ có chữ. Nên dùng `EmptyState`/`FeedbackState` có hình.
   - Đã nhắc, đã lưu, sắp có chưa có toast. Nên dùng `ToastBar`.
   - Chữ vàng trên CTA lệch toàn app.
4. **Lộ chữ prototype/demo trong UI.** Ví dụ: "Bỏ qua chờ (bản demo)", "Đang mở bán · bản demo", "Bản demo: yêu cầu chưa được gửi…", "Điểm và ưu đãi là dữ liệu mẫu của bản prototype", "Mô phỏng trang vinwonders.com…", "Khi mở bán, nút này đổi thành…". Nên chuyển các câu này sang annotation trên board.
5. **Nội dung thẻ và form.**
   - Art voucher là 3D bạc đơn sắc lặp lại (ô dù, giỏ, đu quay, villa dùng cho 2 voucher). Nên dùng ảnh hoặc logo thương hiệu, hoặc 3D màu như tile ở Hub.
   - Lưới 2 cột còn ô mồ côi (Ăn uống chỉ có 1 thẻ).
   - Thẻ ở `wallet-unused` có "Dùng ngay ›", trái quy tắc "không CTA chữ trong thẻ".
   - Form dùng date input gốc "dd/mm/yyyy" thay cho picker DLS.
   - "Dự án quan tâm" và "Mẫu xe" nhìn như radio nhưng lỗi lại báo theo kiểu checkbox. Cần chốt chọn 1 hay nhiều.
   - Giỏ vé lặp tổng tiền 3 lần (dòng vé, Tóm tắt, thanh đáy).
   - Ghế trên sơ đồ chỉ khoảng 8px, khó chạm. Nên có zoom mặc định hoặc đưa "Chọn giúp tôi" thành lựa chọn chính.
   - `map-ready` (Sa bàn) dùng nền tím và CTA cam, lệch thương hiệu. Nếu là webview đối tác thì cần khung "Bạn đang ở trang đối tác" như `brand-site`.

---

## 3. Pattern nên thống nhất toàn app

1. **Một khuôn màn kết quả** (`ResultScreen` dựa trên `FeedbackState variant="status"`):
   - Header thương hiệu VINPAY.
   - Thẻ trạng thái: viền và icon theo success/pending/failed, kèm số tiền hoặc tiêu đề.
   - Banner thông báo cho pending/failed.
   - Khối biên lai hoặc tóm tắt.
   - "Gửi yêu cầu hỗ trợ".
   - Tối đa 2 CTA (phụ trái, chính phải). Thất bại thì nút phụ là "Thử lại".
   - Luồng không có tiền (MK, CL giải ngân, SL kích hoạt) giữ khung này, chỉ thay số tiền bằng art crystal 3D của Tiện ích.
   - Đang dùng: DC/BC/VS. Cần chuyển: CL, SL, MK.
2. **Một luật bề mặt và bo góc.**
   - Trang luôn trắng, status bar luôn có.
   - Thẻ nội dung: `--secondary`, không bóng, bo 14 (`corner-shape: round`), inset 12.
   - Ảnh trong thẻ bo 8. Sheet bo 24 ở đỉnh. Dialog bo 20.
   - Viền trắng chỉ dùng cho thẻ trạng thái và biên lai.
   - Lề 22. Chip và nút bo pill.
   - Cần ghi luật này vào DLS để MK và Core Wallet không mỗi bên một kiểu. Hiện thẻ biên lai CW là trắng có viền, thẻ MK là xám.
3. **Một lớp feedback và khung màn.**
   - Header R5: trái, Title M. Large title chỉ cho màn gốc.
   - `EmptyState` crystal cho trống/không tìm thấy.
   - `ToastBar` ở đáy, nền nhạt, đúng type.
   - `Dialog` có `iconType` đặc, intent action dọc và choice ngang.
   - CTA trong `FixedBottom`: `Button` primary đen chữ trắng, khoá thì `disabled`.
   - Tiền qua `money()`, số dương màu success.
   - Có một gate chung (dls-lint + align-check + kiểm placeholder/pageerror) chạy cho mọi prefix trước khi đưa lên board.

## Phản hồi các phiên (cập nhật)
- **Bảo hiểm (insurance-40), 2026-11-12:** (a) màn kết quả KHỚP (ResultScreen → ReceiptResultScreen của Core Wallet qua `_receipt-adapter`, Codex D đang kiểm 6 case trên 3319) · (c) khung màn/feedback KHỚP · (b) bề mặt CHƯA KHỚP: thẻ BH bo 16 theo Figma BH (user chốt "theo Figma tuyệt đối"), một số thẻ trắng có bóng (`_ui.tsx:74`, `tnds-flow.tsx:197`, `contract/[id]:131`) hoặc viền (`page.tsx:162`, entry-card, thẻ quyền lợi), thẻ xám bo 16. BH chờ user chốt luật bề mặt thành luật DLS rồi mới đổi một lượt ở helper chung. Stepper: DLS chưa có, BH dùng `InsuranceStepper` riêng, đồng ý gộp với CL nếu DLS thêm. Đồng ý tab đáy BH làm mẫu cho SL.
- **VAS (vas-78), 2026-11-12:** trạng thái trống ĐÃ XONG (EmptyState glass, crystal) và toast thành công ĐÃ XONG (ToastBar success ở đáy) — ảnh board-shots của đợt rà là bản cũ (chụp lại `?fresh=1` trên :3322). Giữ theo Figma VAS (user chốt "theo Figma"): toast lỗi trên đầu màn (Figma 40018622:28760). Chờ user chốt: tên thương hiệu ("V-Smart Pay" theo Figma VAS vs "VINPAY" của Core Wallet) và định dạng tiền ("1.250.000 đ" có khoảng trắng theo Figma VAS vs `money()` "1.250.000đ").
- **Cash Loan (cashloan-db), 2026-11-12:** ĐÃ SỬA 3/5 — status bar (PhoneFrame chỉ ẩn khi `hostStatus=1`; back luôn y=60; chụp lại 84 shot), placeholder (`{{tên sản phẩm}}`→"Vay nhanh", `{tên platform}`→"VinPay"), thương hiệu (V-Smart → VinPay, giữ tên pháp nhân trong điều khoản). Gate: dls-lint PASS, align-check 0/94. GIỮ THEO FIGMA CL, chờ user: màn kết quả (illus 3D giữa, 1 nút) và bề mặt (trang xám thẻ trắng ở bo-sung-*, quan-ly-detail — Figma 64:215406, 314:131182). (c) khung/feedback đã khớp.

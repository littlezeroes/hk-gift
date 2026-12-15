# Cash Loan External · đổi design cần duyệt (sync đợt 1, 2026-11-12)

Chỉ liệt kê, **chưa sửa**. Code: `app/(core)/(vsp)/cash-loan/external/**` (Figma GSM `B59vkwL2oTi5tjhBfNij3p`). State = key catalog `CL-<key>` (ảnh `.data/board-shots/CL-<key>.png`; ảnh trước đợt sync ở scratchpad `sync/before/`).
Chuẩn icon/illus = trang Tiện ích `app/(vinpay)/ui-templates/sumeria/vsp/*`: icon Hugeicons Stroke/Rounded 1.5 (Solid cho mục đang chọn), 24 trong hàng / 20 trong nút; tile dịch vụ 56 bo 16 superellipse nền trắng + viền trong, glyph 28; minh hoạ = ảnh 3D `.webp` nền trong suốt, cùng 1 bộ (`/svc-*.webp`, `earn/*.webp`, `vinclub-visual/*`). Core Wallet: CTA `Button primary` đen (VSP), Header DLS tiêu đề trái / large title, kết quả = `ResultScreen`.

| Màn | Thành phần | Hiện tại | Chuẩn (Tiện ích/DLS/Core Wallet) | Đề xuất |
|---|---|---|---|---|
| Toàn luồng | Nút CTA chính | `Button primary` đen (token VSP) | Figma GSM: teal brand GSM · Core Wallet/DLS VSP: đen | Giữ đen (chạy trong VinPay). Chỉ đổi khi luồng chạy dưới brand GSM — đổi bằng `data-brand="gsm"`, không sửa từng nút |
| Toàn luồng | Màu nhấn (chữ "vài phút có liền", link Chính sách, ✓ gói vay, viền gói đang chọn) | `foreground-brand` / `brand-secondary` = xanh lá | VSP: brand-secondary dùng cho TextButton; không có chữ màu trong tiêu đề | Hỏi user giữ chữ nhấn xanh trong hero Onboarding không |
| Onboarding intro (`onboarding-intro`) | Hero + tiêu đề | Ảnh hero 3D vàng (0%, túi tiền, tài xế) full-bleed, tiêu đề **căn giữa** Title XL | Core Wallet/DLS: Header large title căn trái; Tiện ích: hero 3D nền trong suốt | Giữ căn giữa (màn marketing, Figma); hỏi user nếu muốn large title trái |
| Onboarding intro | Icon quyền lợi (3 dòng) | Ảnh 3D PNG 44 (`usp-*.png`) | Tiện ích: hàng thông tin dùng Hugeicons 24 trong ô 40 bo 14; ảnh 3D chỉ cho tile dịch vụ | Chọn 1: (a) giữ 3D nhưng xuất lại cùng bộ `.webp` Tiện ích, (b) đổi sang Hugeicons (`IdentityCardIcon`, `PercentCircleIcon`, `CalendarCheckIn01Icon`) |
| Các bước / Đối tác / Vay lại (`onboarding-steps`, `-partners`, `-reloan`) | Minh hoạ bước, thẻ FAQ, lợi ích | PNG 3D Figma GSM (`step-*`, `faq-*`, `reloan-benefit-*`) | Bộ 3D Tiện ích (`.webp`, ánh sáng / bảng màu chung) | Vẽ lại cùng bộ Tiện ích hoặc chấp nhận bộ GSM cho khu Cash Loan (ghi ngoại lệ) |
| Cảnh báo lừa đảo (`onboarding-fraud-sheet`) | Khiên 3D + ✓ xanh | Ảnh khiên PNG crop bằng background 125%; ✓ `CheckmarkCircle02Icon` stroke success | Tiện ích: icon Solid cho trạng thái; DLS Dialog warning = icon solid theo `iconType` | ✓ đổi sang Solid; khiên xuất lại asset không viền trong suốt (bỏ crop 125%) |
| Không đủ điều kiện / Lỗi (`onboarding-ineligible`, `errors-*`) | Minh hoạ 200 | PNG có **nền xám nhạt hình vuông** (thấy rõ trên nền trắng, vd `12018.png`) | Tiện ích / Core Wallet: illus nền trong suốt | Xuất lại 7 ảnh lỗi + `ineligible.png` nền trong suốt (cùng bộ trạng thái) |
| Kết quả (`trang-thai-disbursed*`, `-pending`, `-rejected`, `-no-offer`, `errors-*`) | Màn kết quả | `FeedbackState variant="status"` + illus 3D + 1 CTA | Core Wallet `ResultScreen`: thẻ trạng thái (ảnh 346 + ✓ động), số tiền, thẻ bên gửi/nhận, Mã GD/Thời gian, Hỗ trợ, 2 CTA | Không đổi được bằng import (xem báo cáo). Nếu muốn đồng bộ: giải ngân thành công nên dùng layout thẻ kết quả Core Wallet (số tiền + mã hợp đồng + thời gian); chờ duyệt/từ chối/không có gói giữ FeedbackState |
| Giải ngân thành công | Số tiền | Title XXL đen căn giữa | Chuẩn: số tiền dương = `--foreground-success` (dòng tiền vào); Core Wallet kết quả: số tiền đen | Hỏi user — tiền vào tài khoản ngân hàng, không phải ví |
| Chờ duyệt / Từ chối | Nội dung | Giữ placeholder Figma `{{tên sản phẩm}}`, `{tên platform}` | DLS lint: không placeholder `{…}` | Cần chữ thật từ PO (giữ nguyên chữ theo brief) |
| Offering (`offering-main`, `-zero*`) | Header | Header default "Vay nhanh" + `?` phải, nền gradient + ảnh tiền bay | Core Wallet: Header DLS; ảnh trang trí theo bộ Tiện ích | Giữ; xuất lại tiền 3D cùng bộ |
| Offering | Thước số tiền (ruler) | Thước vạch tự dựng (`amount-slider.tsx`) + tooltip "Kéo để chọn số tiền" + 2 chip min/max `«500k` `80tr»` | DLS: không có Slider; Core Wallet nhập số tiền = `AmountInput` + bàn phím | Giữ thước (Figma). Đề xuất DLS có `AmountRuler` nếu ≥ 2 khu dùng; chip min/max dùng `Chip` DLS |
| Offering | Thẻ kỳ hạn (tenor) | Thẻ 150 viền brand + ✓ góc, thẻ thứ 3 bị cắt + nút `»` | Core Wallet: `MethodCards` (rail thẻ chọn, badge ✓) | Dùng chung rail thẻ chọn của Core Wallet khi nó lên DLS |
| Offering | Hàng "Tổng dự kiến phải…" | Nhãn bị cắt (`…`) vì giá trị dài | ItemList: nhãn không cắt, giá trị xuống dòng | Rút gọn nhãn hoặc cho 2 dòng |
| Bổ sung / Xác nhận / Ký HĐ | Stepper 3 bước | `LoanStepper` (_kit) tự dựng, nhãn Caption/S | DLS chưa có Stepper | Đưa `LoanStepper` thành DLS `Stepper` (yêu cầu DLS) |
| OTP (`otp-*`) | Bàn phím | Bàn phím số iOS (KeypadIOS) cố định đáy, không CTA | Core Wallet OTP: bàn phím hệ thống + CTA "Xác nhận" trong FixedBottom; mô tả "Mã còn hiệu lực 60s" + "Gửi lại mã" cùng hàng | Hỏi user: giữ tự gửi khi đủ 6 số (Figma GSM) hay thêm CTA như Core Wallet |
| OTP | Vượt giới hạn | Giữ ô mã (disabled) + lỗi đỏ, tiêu đề như cũ | Core Wallet: tiêu đề "Tạm dừng xác thực", ẩn ô mã, CTA "Quay lại" | Đồng bộ theo Core Wallet (đổi chữ ⇒ cần duyệt) |
| eKYC chụp CCCD (`ekyc-start`, `-capture-back`) | Nút chụp | Ảnh SVG 81 (`btn-camera.svg`, `dls-allow`) | DLS chưa có shutter; Core Wallet QR dùng `IconButton` circle trên camera | Thêm `ShutterButton` vào DLS hoặc giữ ngoại lệ |
| eKYC chụp CCCD | Tiêu đề trên camera | FeedbackState chữ trắng căn giữa | Core Wallet chụp mặt: tiêu đề căn giữa (ngoại lệ camera) | Giữ |
| eKYC NFC (`ekyc-nfc*`) | Minh hoạ | Ảnh iPhone + CCCD thật (`nfc-iphone.png`), icon NFC stroke 64 trong sheet | Tiện ích: illus 3D; trạng thái = icon Solid | Đổi ảnh NFC sang bộ 3D; icon sheet quét sang Solid / illus |
| eKYC đang xác thực (`ekyc-verifying`) | Minh hoạ | GIF (`verifying.gif`) | Core Wallet chờ: `Skeleton`/vòng xử lý; Tiện ích không dùng GIF | Đổi sang Lottie/CSS cùng bộ hoặc illus tĩnh + spinner DLS |
| Khoản vay (`trang-thai-loans`) | Header + tab bar | Hero ảnh tài xế + xe, large title trên ảnh, `GlassBar` 3 tab (Khoản vay/Lịch sử/Hỏi đáp) | Tiện ích: header nền trơn, tab bar app; Core Wallet: không tab trong luồng | Hỏi user: tab nội bộ có cần không (Figma có) |
| Khoản vay | Thẻ "Chưa đến hạn" | Tag nền teal + ảnh túi tiền 3D chồng thẻ trắng shadow | Core Wallet thẻ: nền `bg-background` bo 16, không shadow | Bỏ shadow, dùng InformMessage cho trạng thái kỳ |
| Đang phê duyệt (`trang-thai-processing`) | Thanh tiến trình + sheet | Thanh 6px tự vẽ + nửa sheet tĩnh | DLS chưa có ProgressBar | Yêu cầu DLS ProgressBar |
| Toàn luồng | Icon | Hugeicons free stroke 1.5 (`MoneyBag01Icon`, `Calendar03Icon`, `HelpCircleIcon`…) | Tiện ích: Hugeicons Pro Stroke/Rounded; DLS: Solid cho trạng thái (`dls-icons.ts`) | ✓ trạng thái (`CheckmarkCircle02Icon`) → Solid; còn lại giữ |

## Trang Cash Loan cũ (`/cash-loan`, `/cash-loan/manage`, board `options` / `intro-options`)

| Màn | Thành phần | Hiện tại | Chuẩn (Tiện ích/DLS/Core Wallet) | Đề xuất |
|---|---|---|---|---|
| `/cash-loan/manage` | Khung trang | Khung iPhone chỉ hiện khi màn ≥ 640px | Màn app full màn hình | Giữ |
| `/cash-loan/manage` | Sheet | Lề trong 22 (Figma 10) | BottomSheet slot padding 22 | Duyệt lề 22 |
| `/cash-loan` | Nút đóng | Nút tròn 36 nền trắng viền (trước: ô vuông xám 40) | `IconButton` DLS | Duyệt |
| `/cash-loan` | Hero + card | Hẹp hơn do lề 16 → 22 | Lề màn 22 | Duyệt |
| intro preview | Sheet "Kiểm tra hạn mức" | `FeedbackState` căn giữa, icon 64, nút primary (trước: secondary) | FeedbackState | Duyệt nút primary |
| `/cash-loan`, board | Title L/XL dưới nav | `Header` tắt status bar + nav, chỉ dùng khối large title | Header large-title đầy đủ | User quyết có chấp nhận cách dùng này |

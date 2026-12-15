# Mua sắm · đổi design cần duyệt (sync đợt 1, 2026-11-12)

Code: `app/(vinclub)/vinclub-home/events.tsx` + `app/(vinclub)/vinclub-home/experience/**`. State = key catalog `draft-mkp.json` trên Design Engine (ảnh `MK-<key>.png`, Draft "Mua sắm (PRD-MKP)").
Chuẩn icon/illus = trang Tiện ích (`app/(vinpay)/ui-templates/sumeria/vsp/*`): tile dịch vụ 56 · bo 16 superellipse · nền trắng gradient + viền trong 1px · glyph Hugeicons 28; ô icon hàng 40 · bo 14 · viền `--border`; tile thanh toán = ảnh 3D `.webp`.

## A. Đã đổi trong code (theo gate), cần anh nhìn lại
| Màn | Thành phần | Trước | Sau | Lý do |
|---|---|---|---|---|
| Mọi màn có back (Sự kiện, Chi tiết sự kiện, Ưu đãi, Phòng chờ, Vé, đối tác) | Nút back | Nút tròn xám 32 (`Button secondary`) + chevron lucide 22 | DLS `IconButton icon="back"` không nền (giống Core Wallet), nét back x=22 | align-check R1/R5 (ink 27.6 → 22) |
| Chi tiết sự kiện | Nút Lưu (tim) | Nút tròn xám 32 | `IconButton` plain, tim tô đặc khi đã lưu | lint icon-only-button |
| Chọn vé · đối tác native | Bước số lượng (−/+) | 2 nút tròn xám 30 | `IconButton` size 24 (không nền) trong chip | như trên |
| Sơ đồ khu vực | Zoom +/− | 2 nút vuông nền trắng 32 | `IconButton` circle (giếng 36 viền mảnh) | như trên |
| Lịch đối tác native | Tháng trước/sau | Nút tròn 36 nền trắng | `IconButton` circle | như trên |
| Sa bàn ảo (overlay 3D) | Nút đóng | Nút tròn nền đen 50% | `IconButton` circle, giếng ở x=22 | như trên |
| Toàn tab | Bộ icon | lucide (nét 2) | Hugeicons stroke 1.5 (`experience/icons.tsx`) — hình dáng icon đổi nhẹ | lint non-dls-icon |
| Ưu đãi · lọc rỗng | Trạng thái trống | Chữ xám + nút 32 "Xóa bộ lọc" căn trái | `FeedbackState` (căn giữa) + nút hành động của component | chuẩn Trạng thái = FeedbackState |
| Sự kiện · lọc rỗng | Trạng thái trống | FeedbackState + nút 48 rời bên ngoài | Nút nằm trong FeedbackState | như trên |
| Phòng chờ | Thẻ hàng đợi | Lề trong 24 (đệm 2 lần) | 12 (Card md) | align-check R3 |

## B. Chưa đổi — đề xuất
| Màn | Thành phần | Hiện tại | Chuẩn (Tiện ích/DLS/Core Wallet) | Đề xuất |
|---|---|---|---|---|
| Hub · Gian hàng | Tile dịch vụ | Ảnh 3D Anodized 44 không khung (anh đã chọn style Anodized, chưa duyệt G7) | Tiện ích: tile 56 bo 16 superellipse nền trắng + viền trong; tile thanh toán = 3D webp | Giữ ảnh 3D (khớp kiểu tile thanh toán Tiện ích); hỏi anh có đặt vào khung 56 bo 16 như Tiện ích không |
| Hub | Nền hero | Key Black + blur ảnh banner (anh đã yêu cầu) | Tiện ích: nền ví theo hạng | Giữ (quyết định của anh) — ghi để Core Wallet không coi là lệch |
| Hub · Đặt lịch trải nghiệm | Badge sau khi gửi lịch | "Đã hẹn" màu success | PRD-MKP-04/05 GĐ1: chỉ ghi nhận yêu cầu, không có trạng thái xác nhận; GĐ sau: "Chờ xác nhận" | Đổi thành "Đã gửi yêu cầu" (GĐ1) — cần anh chốt |
| Hub · Gian hàng | Ô Khách sạn / Vui chơi | Mở trang thương hiệu đối tác | PRD-MKP-01 Q10 (đã chốt): "Sắp có" | Đổi sang "Sắp có" — cần anh chốt vì đang demo luồng đối tác |
| Hub · Gian hàng / gợi ý | Ô Dự án BĐS / Xe điện | Mở sheet chọn khung giờ | PRD GĐ1 (MVP 31/12): mở form Loyalty VX "Đăng ký xem nhà mẫu" / "Đăng ký lái thử" | Dựng form GĐ1; sheet chọn giờ giữ cho GĐ sau |
| Ví voucher (mở từ Mua sắm) | Back | Nút tròn, ink x=27.3 | Như mục A | Màn thuộc module `december/` (dùng chung với Trang chủ) — ngoài phạm vi Mua sắm, chuyển phiên sở hữu Home |
| Thông báo của tab | Hàng thông báo | Panel riêng mỗi thông báo | Core Wallet: `ItemList` + divider, dòng 68 khi có avatar | Gom 1 ItemList |
| Trạng thái trống/lỗi/đang tải (155 state PRD chưa có UI) | — | Chưa dựng | FeedbackState + skeleton đúng khung | Dựng sau khi anh trả lời câu hỏi PRD (Draft Mua sắm) |

## C. Thay đổi cần ở chỗ dùng chung (phiên Core Wallet)
- `scripts/dls-lint.mjs`: thêm rule `icon-only-button-wrapped` (Button bọc icon component, prop có arrow fn). Đang giới hạn `(vinclub)`; nếu mở cho mọi khu sẽ bắt 5 chỗ ở Core Wallet: `flows/_history-keyboard.tsx:24,26`, `flows/_history-screens.tsx:130`, `voucher/_mine.tsx:37`, `vpoint/_history.tsx:49`.
- Header VinClub (`@vinclub/components/ui/header`) leading slot bắt đầu x=8 (Core: 6) → `BackButton` phải −2px. Nếu Header VinClub đổi pl 6 thì bỏ −2px.

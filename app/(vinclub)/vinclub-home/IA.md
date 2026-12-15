# VinClub · IA ứng dụng (bản hiện tại)

Cập nhật 02/11/2026 · đọc từ source `app/(vinclub)/vinclub-home/` · đối chiếu kế hoạch B3 (`Dinh_huong_chien_luoc_VinClub_B3.xlsx`).

## 1. Điều hướng chính

Thanh dưới có 4 tab và 1 nút QR tách riêng ở góc phải. Tab đang chọn dùng icon Solid, tab còn lại dùng icon Stroke (Hugeicons, file Figma Iconography `odn9VQWuqLkEQugrUMefl4`).

| Vị trí | Tab | Icon | Trụ cột B3 | Mở | Source |
| --- | --- | --- | --- | --- | --- |
| 1 | Trang chủ | `home-01` | Cả ba | `tab=home`, nội dung VinClub | `ref-layouts.tsx` → `StackHome` |
| 2 | Tiện ích | `dashboard-square-01` | 1. Tiện ích hằng ngày | `tab=home`, iframe app VSP | `page.tsx` → `vk-utilities-frame` |
| 3 | Trải nghiệm | `shopping-bag-01` | 2. Không gian thương mại số | `tab=events` | `events.tsx` |
| 4 | VinCare | `ticket-01` | 3. Chăm sóc khách hàng | `tab=offers` | `ref-layouts.tsx` → `OffersPage` |
| Góc phải | QR | `qr-code` | 1.2.4 Thanh toán | Quét QR | `page.tsx` → `.vk-qr` |

Nguyên tắc đặt tên: tên tab là việc khách làm, không dùng tên trụ cột nội bộ ("Thương mại" → "Trải nghiệm").

## 2. Trang chủ

```
Trang chủ
├─ Header (trên nền ảnh/shader, ?bg=)
│  ├─ Avatar "Xin chào, Minh" → Hồ sơ
│  ├─ Chip Hạng (Vàng) → Hạng hội viên
│  └─ Chuông → Thông báo
├─ Hàng số dư: Số dư VinPay · VPoint
└─ Sheet
   ├─ Tab nội dung: Tiện ích | Đặc quyền | Ưu đãi
   │  ├─ Tiện ích: Sinh lời (2×1) · Data · Điện thoại · Hóa đơn · Điện · Nước · Internet/WiFi
   │  ├─ Đặc quyền: Thế giới đặc quyền · Nạp điểm VPoint · Quà chào mừng · Đặc quyền hạng · Quyền lợi cán bộ
   │  └─ Ưu đãi: Ưu đãi theo nhu cầu (Đi lại, Nhà ở, Nghỉ dưỡng, Vui chơi, Mua sắm, Ẩm thực, Sức khỏe, Giáo dục)
   ├─ Flash sale · Đại tiệc ưu đãi (đếm ngược, voucher miễn phí còn N)
   ├─ Mua sắm & trải nghiệm (rail thẻ sự kiện)
   └─ Vingroup hôm nay (tin Ban Truyền thông, nội dung mẫu)
```

Nền header chọn qua `?bg=`: `vinclub-yellow` (mặc định), `vinclub-dao-ngoc`, `vinclub-ecosystem`, `vinclub-silk`, `tet-village`. Danh sách ở `apps/vinpay/lib/home-backgrounds.ts`.

## 3. Tiện ích (VinPay nhúng)

Iframe `/ui-templates/sumeria/vsp?host=vinclub&embedded=1`: số dư ví, dịch vụ (nạp/rút, hóa đơn, sinh lời), "Dành cho bạn" vuốt ngang (Sinh lời, Vay linh hoạt).

## 4. Trải nghiệm

```
Trải nghiệm (nền đen, glass search)
├─ Tìm vé, gian hàng, dự án
├─ Thẻ đen: Vé của tôi · Yêu thích
└─ Sheet
   ├─ Danh mục
   ├─ Vé sự kiện → danh sách sự kiện (lọc loại, đã lưu)
   ├─ Xem nhà trước khi đến → Sa bàn Đảo Ngọc → đặt khung giờ
   ├─ Lái thử VinFast → đặt khung giờ
   └─ Ưu đãi tại Vincom
```

## 5. VinCare

```
VinCare (header vàng, chọn địa điểm áp dụng)
├─ Thẻ đen: VPoint khả dụng · Ưu đãi của tôi
└─ Sheet
   ├─ Thương hiệu (lọc: WinMart, VinWonders, VinBus, Vinpearl, Vinmec, GreenSM)
   ├─ Sắp hết hạn (vé ưu đãi, nút Dùng)
   └─ Ưu đãi dành cho bạn (đổi VPoint)
```

Ảnh voucher: `public/vinclub-vouchers/illustrations-v8` (premium nền navy, palette VinClub). Khai báo ở `offer-art.ts`, `december/benefits.tsx`, `december/flash-sale.tsx`.

## 6. Luồng phụ

| Luồng | Vào từ | Source |
| --- | --- | --- |
| Splash VinClub (logo kính 3D) | Mở app | `app/(vinclub)/brand-splash/glass-launch-preview.tsx` |
| Hạng hội viên (VPoint ngoài card, card hạng + tiến độ) | Chip Hạng | `rank/client.tsx` |
| Story Vingroup hôm nay (viewer toàn màn) | Đã gỡ khỏi Trang chủ, giữ code | `december/group-story.tsx` |
| Mở Cửa Tết 2027 (FAB) | Trang chủ | `TetGame` |
| Kích hoạt VinClub / ví | Trạng thái chưa kích hoạt | `vinclub-onboarding.tsx`, `vinclub-activation.tsx` |

## 7. Đối chiếu B3 và điểm còn mở

| Hạng mục B3 | Hạn | Trên app |
| --- | --- | --- |
| 1.2.3.8 Số dư, lịch sử, hạn dùng điểm | 30/11/2026 | VPoint ở Trang chủ, VinCare |
| 1.2.4.5 Thanh toán QR | 31/12/2026 | Nút QR |
| 1.2.4.6 Hóa đơn, tiện ích | 31/12/2026 | Tiện ích |
| 2.1.2.1 Vé sự kiện | 31/12/2026 | Trải nghiệm → Vé sự kiện |
| 2.2.1 Sa bàn, đặt lịch | 31/12/2026 | Trải nghiệm → Sa bàn, Lái thử |
| 2.1.4.4 Ưu đãi gian hàng Vincom | 24/12/2026 | Trải nghiệm → Ưu đãi tại Vincom |
| 3.2.1 Hạng, quyền lợi | 30/11 – 24/12/2026 | Chip Hạng, Đặc quyền, VinCare |
| 1.3.2 Mở Cửa Tết | 15/01 – 26/02/2027 | FAB Tết |

Điểm còn mở:
- Danh mục Ưu đãi có Ẩm thực, Giáo dục, Nghỉ dưỡng: chưa có hạng mục B3 có hạn.
- Số "Ưu đãi của tôi" chưa thống nhất giữa Trang chủ và VinCare.
- Chat, cộng đồng, trợ lý AI (1.1): Duhat chưa có SDK, chưa đưa vào IA.

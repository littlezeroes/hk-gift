# Bảo hiểm — thay đổi design cần duyệt (đợt đồng bộ 1, 2026-11-12)

Chỉ liệt kê, **chưa làm** (trừ dòng có đánh dấu *đã áp dụng*, kèm lý do). Chuẩn: DLS + Core Wallet; icon/illus theo trang Tiện ích.
State URL: catalog Design Engine `draft-bh.json` / `draft-bh-shared.json` (prefix `http://localhost:3300`).

| Màn | Thành phần | Hiện tại | Chuẩn (Tiện ích/DLS/Core Wallet) | Đề xuất |
|---|---|---|---|---|
| Hợp đồng · `delete-confirm` | Dialog Xóa hợp đồng chưa hoàn tất | Dialog DLS không icon (Figma BH) | Core Wallet: 5/6 Dialog có icon solid qua `iconType` (vd. `permission-sync-failed-dialog`) | Thêm `iconType="warning"` |
| Ảnh thẩm định · `camera-permission` | Dialog xin quyền camera | Không icon, nút xếp dọc | Dialog DLS `iconType` + footer ngang như Core Wallet | `iconType="info"`; cân nhắc footer ngang (Để sau · Mở cài đặt) |
| TNDS `tnds-*` vs Vật chất `vehicle`… | Stepper | 2 kiểu (TNDS: vòng số 24, không nhãn, bước hiện tại viền; Vật chất: vòng 20 + nhãn, bước xong = tick). Code đã gom về 1 `InsuranceStepper` (2 variant) | DLS chưa có Stepper; Cash Loan dùng 1 kiểu (`LoanStepper`) | Chọn 1 kiểu cho cả cụm (đề xuất kiểu có nhãn), rồi mở phiếu DLS Stepper |
| Thanh toán · `faceid` | Lớp Face ID 5g | Ô đen 96 + icon FaceId xanh, nút "Dùng Smart OTP" | Core Wallet `BiometricScreen` (`biometric-failed`) | Dùng màn/lớp sinh trắc học của Core Wallet |
| Thanh toán · `otp` | Minh hoạ Smart OTP 5h | *Đã áp dụng*: thay khiên Figma 295:509 bằng orb khoá của Core Wallet `PaymentAuthentication` (cùng copy, cùng hành vi) | Core Wallet `smart-otp` (F25-S06) | Duyệt lại: giữ orb Core Wallet (đề xuất) hay xin Core Wallet thêm slot ảnh |
| Thanh toán · `payment` | Sheet Xác nhận giao dịch | Nguồn tiền = 2 SelectBox lưới; hàng thông tin không vạch chia; số tiền Heading/M | Core Wallet `withdraw-confirm-default`: `PayTotal` + vạch chia đứt, `SourceRow` | Dùng bố cục sheet xác nhận Core Wallet |
| Kết quả · `result-*` | Card Dịch vụ/Mã GD/Thời gian | Nhãn Title/S đậm | Core Wallet `result-nap-tien-success`: nhãn Body/S nhạt, giá trị Title/XS | Theo cỡ chữ Core Wallet |
| Kết quả · `result-*` | Ảnh nền đầu màn | Logo V-Smart + họa tiết riêng BH (`result-bg-icon.png`) | Core Wallet dùng foil header chung | Dùng foil/header kết quả chung |
| Chi tiết GD · `detail-*` | Nút Về trang chủ | Trước: vòng 44 viền tự vẽ → nay `IconButton shape="circle"` (36) | DLS IconButton circle | Xác nhận kích thước 36 |
| Chi tiết GD · `detail-*` | Ô icon hoá đơn đầu màn | Invoice03 trong vòng 56 `btn-secondary-bg` | Icon dịch vụ theo trang Tiện ích | Đổi sang tile/icon dịch vụ Tiện ích |
| Sản phẩm · `products-empty` | Trạng thái trống | `FeedbackState` + HistoryIcon 64 stroke (không đúng nghĩa) | Illus trạng thái trống trang Tiện ích | Dùng illus trống Tiện ích |
| Hợp đồng · `contracts-empty` | Trạng thái trống | `FeedbackState` không hình | Illus trống Tiện ích / Core Wallet | Thêm illus |
| Sheet hãng/dòng xe · `brand-empty`, `model-empty` | Trạng thái không có kết quả | SearchRemove 64 stroke | Core Wallet `recipient-search-empty`: Search icon nhỏ + mô tả | Theo Core Wallet (icon + 1 dòng mô tả) |
| Hợp đồng · `contract-benefits` | Sheet Quyền lợi bảo hiểm | *Đã áp dụng*: thêm X (`closeIcon="x"`); tiêu đề vẫn Title/L trong thân sheet | Sheet Core Wallet: tiêu đề ở sheetHeader (Title/M) | Đưa tiêu đề lên sheetHeader, bỏ nút Đóng thừa |
| Hub · `provider-sheet` · `specs` guide | Sheet thông tin đối tác / hướng dẫn số khung | *Đã áp dụng*: grabber → X; vẫn còn nút "Đóng" cuối sheet | Core Wallet: X đóng, CTA chỉ khi có hành động | Bỏ nút Đóng (trùng X) |
| Hub · `provider-sheet`, Sản phẩm | Logo đối tác | Monogram chữ trên nền xanh | Logo thật / tile dịch vụ Tiện ích | Cần asset logo đối tác |
| Sản phẩm · `products-default` | Banner carousel, ô logo đối tác, card hợp đồng | `<button>` tự style (có `dls-allow`) | DLS chưa có Card/ImageFrame bấm được | Phiếu DLS: Card pressable |
| Toàn cụm | Nét icon | `Icon` atom 1.5 · `IconButton` 1.7 | Theo trang Tiện ích (cần chốt 1 độ dày) | Chốt 1 độ dày nét cho cả app |

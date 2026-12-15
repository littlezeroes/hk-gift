# Đợt đồng bộ 1 (2026-11-11) — brief cho phiên sở hữu khu

**Scope user đã chốt:** Cashloan · VAS · Bảo hiểm · Mua sắm · Authen. **Không đụng Home, Tiện ích (hub/Ví/VPoint/Lịch sử…), Sinh lời.**
**Mức độ:** sửa đồng bộ **code**; thay đổi **design** (icon, illus, layout khác hẳn) chỉ **liệt kê** để user duyệt.
**Người làm:** phiên sở hữu khu. **Người kiểm:** phiên Core Wallet (core-wallet-2-92) — kiểm độc lập sau khi bạn báo xong.

## Chuẩn
`docs/dls/sync-standard.md` — **DLS + Core Wallet** (Core Wallet là bản áp dụng đã duyệt; DLS không nói rõ thì làm giống Core Wallet). **Icon & illustration theo trang Tiện ích** (`app/(vinpay)/ui-templates/sumeria/vsp/*`) — chỉ đọc làm chuẩn, không sửa trang đó.

## Việc của bạn
1. **Kiểm** khu của bạn (chỉ file thực sự render ở các màn được review):
   - `node scripts/dls-lint.mjs --scope <thư mục khu>` (hoặc danh sách file)
   - `node scripts/align-check.mjs <url…>` hoặc `--catalog <Canva bundle.json> --prefix <XX>` (393×852, render thật)
   - Chụp màn, so với màn Core Wallet tương ứng (header, nút, dialog, sheet, OTP/PIN, kết quả, danh sách, trạng thái trống/lỗi).
2. **Sửa code** cho PASS 2 gate + khớp chuẩn. Ưu tiên **import component Core Wallet / DLS có sẵn** (`AuthStepLayout`, `FaceCaptureScreen`, `ResultScreen`, `IconButton`, `PinInput` — biến thể `underline` đang được thêm vào DLS, dùng API công khai). **Không sửa** `apps/core/components/ui/*` hay `app/(core)/(vsp)/core-wallet/*` — cần đổi chỗ dùng chung thì ghi vào báo cáo, phiên Core Wallet làm.
3. **Liệt kê đổi design** (không tự đổi): `docs/dls/sync-round-1/<khu>-design.md` — bảng `Màn · Thành phần · Hiện tại · Chuẩn (Tiện ích/DLS/Core Wallet) · Đề xuất`.
4. Sau mỗi lỗi sửa: chạy `repeat-check` (`.claude/agents/repeat-check.md`) trong khu.
5. **Gate độ phủ Figma**: chạy agent `figma-coverage-gate` (`.claude/agents/figma-coverage-gate.md`) cho khu của bạn (khu có Figma; Mua sắm dùng PRD: đối chiếu traceability.json tương tự). Phải PASS (hoặc chỉ còn mục chờ user quyết).
6. **Báo xong** cho core-wallet-2-92 (SendMessage): lint/align trước→sau, màn đã sửa, file design list, thay đổi cần ở chỗ dùng chung. Không commit.

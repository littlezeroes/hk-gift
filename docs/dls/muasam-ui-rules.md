# Mua sắm · quy tắc UI (rút từ Hub đã redesign, 2026-11-12)

Mẫu chuẩn: Hub `http://localhost:3300/vinclub-home?tab=events&embedded=1&launch=0&user=member&tier=V%C3%A0ng&hostFrame=gold&shop=hub` (code `experience/hub.tsx`, khối CSS "Redesign 2026-11-12" cuối `experience/hub.css`). Chuẩn nền tảng: trang Tiện ích + DLS. Nền thiết kế đầy đủ: `~/orca/workspaces/VCL/Mua-Sắm-Codex/.codex-brief/_system/REDESIGN-SYSTEM.md`.

## Bố cục
- **Trang sáng** (`var(--background)`), không dải hero tối tràn viền (Home vẽ status bar mực tối). Nền tối chỉ nằm TRONG thẻ.
- **Header**: màn cấp 1 = tiêu đề 24/32 w500 ls -0.6 trái (`.xh-title`), dính khi cuộn; màn con = DLS Header + `BackButton` (nét back x=22). Không nút phụ thừa (user đã bỏ chuông).
- **Lề**: nội dung/tiêu đề section x=22; chữ trong thẻ x=34 (inset 12). Section bọc ngoài KHÔNG thêm lề (tránh x=44).
- **Section**: tiêu đề 18/24 w600 + "Xem tất cả" phải. Không dòng mô tả dưới tiêu đề.
- **Thẻ ưu tiên vuốt ngang** (rail, lề 22, gap 12). Danh sách dọc chỉ khi là danh sách thật (vé, đơn, thông báo).

## Bề mặt & bo góc (luật duy nhất)
- Thẻ / ảnh đứng riêng: **bo 14**, `corner-shape: round` (cấm superellipse — lint `corner-shape-superellipse`).
- Ảnh nằm trong thẻ: **bo 8**.
- Thẻ trên nền trắng: bề mặt `var(--secondary)`, không bóng, inset 12.
- Thẻ dạng DLS `Button`: tự đặt `border-radius`, cho span nội dung `width:100%` và `white-space: normal` (Button mặc định bo viên thuốc + nowrap + căn giữa).
- Thẻ "nổi bật"/sự kiện: kiểu App Store Today — ảnh tràn thẻ 3:4, lớp tối `<i class="xh-today-scrim">` NẰM TRONG thẻ trên ảnh, eyebrow 11 caps + tiêu đề 26/30 bold trên, meta dưới (scope `dark`).

## Chữ
- Font hệ thống (`-apple-system…`) như Tiện ích.
- Thang: 24 (tiêu đề màn) · 18 (section) · 16–17 (tiêu đề thẻ) · 13 (meta/phụ) · 10–11 caps ls 1–1.2 (eyebrow). Không chữ < 10.
- Mỗi thẻ: eyebrow + tiêu đề ≤ 2 dòng + 1 dòng meta. Không CTA chữ trong thẻ (cả thẻ bấm được), trừ link duy nhất của thẻ Feature.
- Câu chữ: nguyên văn PO/PRD; bỏ/rút theo `docs/dls/coverage/muasam-user-decisions.md`.

## Trạng thái
- Trống/lỗi: `FeedbackState` (+ actionLabel). Lỗi một khối: báo trong khối, phần còn lại giữ nguyên.
- Toast lỗi: kit toast. Nhãn trạng thái: `Badge` (danger = HOT/lỗi, default = trung tính).
- CTA chính màn con: 1 nút đáy (`FixedBottom` / Button primary 48), khoá thì `disabled` + chữ PRD.

## Kiểm (bắt buộc mỗi màn, loop đến khi PASS)
1. Chụp 393×852 từng state (`?shop=` khoá trong `~/orca/workspaces/VCL/prd-mkp/.draft-mkp/proto-overrides.json` / spec), cuộn hết; xem ảnh, so với Hub.
2. `node scripts/dls-lint.mjs --scope "app/(vinclub)/vinclub-home/experience"` PASS.
3. `node scripts/align-check.mjs <url…>` PASS.
4. `node scripts/utilities-parity.mjs --allow docs/dls/parity-allow/muasam.json <url…>` khớp ≥ 85%.
5. Câu chữ PO không mất (so `git show khue/mua-sam-review:<file>`), trừ mục trong user-decisions.
6. Không pageerror; thanh tab Home ẩn ở màn con (đã có observer `vinpay:flow`).

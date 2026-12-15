---
component: IconButton (icon="back") · Header leading
status: done            # dls-steward, 2026-11-12
requested_by: user (comment Design Engine LD-list-filter-empty "Dùng DLS header / thấy arrow sai sai, nếu sai từ DLS thì nói agent DLS sửa")
screens: [mọi màn có Header + IconButton back — Core Wallet (Lịch sử, Nạp, Rút, Chuyển, QR, ...)]
source: apps/core/components/ui/icon-button.tsx · apps/core/components/ui/dls-icons.ts · apps/core/components/ui/header.tsx (comment)
figma: k8O71GbRiiWsL0xG0f1qSh 40027461:20767 (frame GreenSM) · VSP-DLS KzwbNKTQUkX6xnRSJhx411 _Back global 40019186:3453 / 3449
---
## Vấn đề
Màn Lịch sử đã dùng DLS `Header` + `IconButton icon="back"`; mũi tên "sai" đến **từ chính bản web của DLS**:
`icon-button.tsx` vẽ back bằng `ArrowLeft01Icon` của gói free Hugeicons (chevron bo tròn, ngắn: cao 12, đầu nét tròn),
trong khi spec `vsp-design-os` (`organisms/Header/header.spec.json` "back": `ArrowLeft01VAppIcon 24 stroke 1.7`;
`top-nav-bar.spec.json`) là **chevron V-app sắc** `M17 4L9 12L17 20` (cao 16, butt cap, miter join) — glyph copy 1:1 từ Figma
trong `atoms/Icon/solid.ts`. Spec ghi rõ đây là lỗi port cũ ("was free ArrowLeft01Icon 1.5").
Frame Figma của comment thuộc brand **GreenSM** nên hiện mũi tên "←" (asset `gsm-nav-back.svg`, `_Back global` Brand=GreenSM 40019186:3449);
VSP theo spec là chevron ("Back = chevron, never an arrow"). Web chưa có nhánh GSM.

## Quyết định (dls-steward)
**fix (parity với spec, không đổi API)** — 2026-11-12.
- `dls-icons.ts`: thêm `ArrowLeft01VAppIcon`, `ChevronLeftSolidIcon`, `GsmBackIcon` (copy 1:1 từ vsp-design-os `solid.ts` + `assets/icons/gsm-nav-back.svg`).
- `IconButton icon="back"` shape plain: VSP = `ArrowLeft01VAppIcon` stroke 1.7; `html[data-brand=gsm]` = `GsmBackIcon` (+2px để ink cũng ở 22 như `backGlyphInset`); shape circle: `ChevronLeftSolidIcon` (spec "chevron-left solid 24").
- Hình học giữ nguyên (44 hit, pl 8 / pr 12 / py 10): ink VSP = 14 + (9 − 1.7/√2) = 21.8, GSM = 22 → `align-check` R1 PASS.
- `header.tsx`: bỏ ghi chú cũ "keep ChevronLeft (CLAUDE.md rule 6)".
- vsp-design-os: **spec không cần đổi** (đã đúng); chỉ bản web lệch. Đề xuất ghi chú parity vào `top-nav-bar.spec.json` notes khi đồng bộ adapter.

## Còn lại
- `bottom-sheet.tsx` (nút back trong sheet header) vẫn `ArrowLeft01Icon` 1.5 — spec BottomSheet không nêu glyph; chờ đối chiếu Figma sheetHeader trước khi đổi.

Kiểm: Playwright 393×852 F24-S06 (VSP chevron sắc · GSM "←" ink x 22); `dls-lint` PASS (rule mới `free-back-glyph`); `align-check` LD/QRC/QRQ/QRV/ND/CD/TR/DP/QD.

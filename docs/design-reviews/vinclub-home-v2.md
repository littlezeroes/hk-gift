# VinClub Home v2 — design loop (IA giữ nguyên)

Ngày: 2026-11-05. Bản gốc: `http://localhost:3300/vinclub-home?tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member`.
Bản v2: `http://localhost:3300/vinclub-home/v2?tier=Th%C3%A0nh+vi%C3%AAn&tierBg=0&user=member`.

v2 là bản clone đầy đủ của `app/(vinclub)/vinclub-home/` (trừ các sub-route `refined`, `options`, `home-options`, `directions-review`). Round 0 xác nhận v2 trùng bản gốc **0,00 % pixel** ở 360/390/430 trước khi sửa. Mọi override nằm trong `v2/v2.css` (selector `#vinclub-home[data-v2] …`), copy đổi trong `v2/events.tsx`, `v2/siri-search.tsx`, `v2/december/home-content-tabs.tsx`, `v2/december/benefits.tsx`, `v2/rank/client.tsx`, `v2/december/member-area.tsx`. Bản gốc không đổi.

**IA không đổi:** 4 tab Trang chủ · Tiện ích · Mua sắm · VinCare + nút QR; header avatar · pill số dư/VPoint · chuông; thẻ hạng; sheet với tìm kiếm và rail trải nghiệm. Không thêm/bớt khối, không đổi điểm đến.

## Chuẩn áp dụng

- Nielsen 10 heuristics (hiển thị trạng thái, nhận biết thay vì nhớ, nhất quán).
- WCAG 2.2 AA: 2.5.8 target ≥ 24×24, 1.4.3 contrast ≥ 4.5:1 (≥ 3:1 chữ lớn), axe-core tag wcag2a/2aa/21aa/22aa.
- Apple HIG: target 44 pt, tab label 10 pt, SF system type.
- Luật dự án: lưới 4 px, trục nội dung 22 px, token radius 8/14/28 + smooth corner 0.6, ₫ sau số, một type scale, chỉ dùng VSP Button/Card.
- Luật nghiệp vụ VPoint (`HOME-USER-NEEDS.md`): hạng Thành viên không tích VPoint khi chi tiêu, chỉ nhận chuyển tặng. v2 không thêm lời hứa nào trái luật này.

## Vòng lặp

Công cụ: `node scripts/vinclub-v2/loop.cjs --round N` (Playwright headless + axe-core + pngjs). Mỗi round chụp bản gốc và v2 ở 360/390/430, đo lỗi, overflow, target, contrast (tính cả opacity tổ tiên), chữ < 11 px, type scale, radius, lưới 4 px, ảnh, axe; diff pixel với bản gốc và round trước. Kết quả ở `output/vinclub-v2/round-N/` (`summary.md`, `report.json`, ảnh, `diff-*.png`).

| Round | Phát hiện (ảnh + số) | Sửa | Trước → sau |
|---|---|---|---|
| 0 | Baseline. Pill số dư/VPoint là 2 nút 94×16 (fail WCAG 2.5.8). 14 cặp size/weight, weight lẻ 650/750. Radius thẻ 15 px ngoài token. Thẻ hạng cao 217,5 px → mọi khối dưới nằm trên nửa pixel. Ở 360 px sheet đè lên tên chủ thẻ. "Hạng thành viên · Thành viên" lặp và mơ hồ. Giá "300.000đ" sai ký hiệu. Logo VinWonders 122×32 bị ép vào ô 30×30. Placeholder search "Tìm kiếm" khác với trạng thái mở "Tìm kiếm hoặc hỏi VinClub". | — | — |
| 1 | Target, type scale, grid | Header control 48 px (token Button 48) → 2 hàng pill 24 px mỗi hàng. Badge 18 px/11 px. Thẻ hạng: `height = round((100cqw − 44px) × 210/334, 4px)`, radius 14 + superellipse, sheet đè 50 % thay vì −108 px cố định. Search label = câu đầy đủ, màu grey-700, nút Hỏi 44 px. Rail gap 12, card 320, tiêu đề 28/700, eyebrow 11/600, brand 14/600, meta 11, ô logo 64×40. ₫ sau số. "Hạng hội viên". | Target < 24: 2 → 0. Cặp type: 14 → 12, weight lẻ 3 → 0. Radius ngoài token: 3 → 0 (27/31 là pill tròn hoàn toàn). Nửa pixel: hết. |
| 2 | Ở 360 tên chủ thẻ vẫn chạm mép sheet; meta dài tràn dưới nút giá; tiêu đề 2 dòng để lại 1 từ mồ côi; thẻ có tap nhưng không có dấu hiệu | Dải nhìn thấy của thẻ cố định 116 px ở mọi width (`margin-top: calc(116px − card-h)`). Thêm dòng trạng thái "Còn 1.160 VPoint lên Bạc ›" cạnh tên (Nielsen 1, 6; dữ liệu đã có ở mặt sau thẻ; đưa vào aria-label của nút). Brand/meta ellipsis, `text-wrap: balance` cho tiêu đề. Caption VPoint 11 px. | Contrast fail (đo đúng sau khi sửa parser `color(srgb)`): 0. Chữ < 11 px chỉ còn 4 tab label (chuẩn HIG). |
| 3 | Ở 360 tên chủ thẻ xuống 2 dòng vì dòng trạng thái | Container query ≤ 380 px: trạng thái xuống hàng riêng, dải nhìn thấy 136 px. Hàng tool header 48 px. | 360: tên 1 dòng, trạng thái 1 dòng. 390/430: không đổi pixel. |
| 4–5 | Đồng bộ copy "Hạng hội viên" ở gợi ý search, màn hạng, benefits. Chỉnh metric lưới đo x từ trục 22. | — | Diff với round 3: 0 % ở cả 3 width → hội tụ. |

Ảnh so sánh: `output/vinclub-v2/before-after-390.png`, `output/vinclub-v2/before-after-360.png` (trái gốc, phải v2).

## Kết quả cuối (round 5, v2-390)

- Lỗi runtime 0; overflow chỉ còn 3 phần tử cố ý (glyph chuông, thanh tab + nút QR nhô ra).
- Target < 24 px: 0. Target 24–43 px: 2 hàng trong pill số dư (24 px, đúng tối thiểu WCAG, HIG khuyên 44) và nút giá 32 px (đã có cả card là target 44+).
- Contrast trên nền phẳng: 0 fail. Chữ trên ảnh (tiêu đề card) có scrim 52 % → cần soi mắt, không đo tự động.
- Type scale: 10/500-600 (tab), 11/400-700, 12/500-600, 14/600, 16/400-600, 24/600, 28/700. Không còn 13, 15, 26 px; không còn 650/750.
- Radius: 8, 14, 28, pill. axe: 1 vi phạm `nested-interactive` × 5, xem mục chấp nhận.
- Tương tác smoke (Playwright): tap thẻ hạng → màn tiến trình mở đúng, "1.160 để lên hạng Bạc"; mở search → `data-state=open`, placeholder khớp; chuyển tab Mua sắm → `data-tab=events`; về Trang chủ. 0 lỗi console.
- `tsc --noEmit`: 1 lỗi trong `v2/ref-layouts.tsx(495)` **có sẵn ở bản gốc** (`ref-layouts.tsx(495)` cùng lỗi); không có lỗi mới.

## Quyết định cần người dùng duyệt

1. **Dòng trạng thái trên thẻ hạng** ("Còn 1.160 VPoint lên Bạc ›"). Lý do: thẻ là nút nhưng không có dấu hiệu bấm được; số liệu đã có ở mặt sau; giúp hạng Thành viên thấy lý do lên hạng (HOME-USER-NEEDS mục 3.3). Đổi lại: thêm một dòng chữ 11 px lên vùng vốn trống. Revert: xóa block R2.2 trong `v2.css` và `<span className="vl-tier-next">` trong `v2/december/home-content-tabs.tsx`.
2. **"Hạng hội viên" thay "Hạng thành viên"** vì "Thành viên" đồng thời là tên hạng thấp nhất. Áp dụng cho thẻ, gợi ý search, tiêu đề màn hạng và benefits trong v2.
3. **Header 48 px** (avatar, pill, chuông) thay 44 để pill 2 hàng đạt 24 px/hàng. Nếu muốn giữ 44, phương án khác là gộp pill thành một nút mở ví và bỏ target VPoint riêng.

## Vi phạm chấp nhận

- axe `nested-interactive`: `installTapHaptics` chèn `<input switch>` (aria-hidden, tabindex −1) vào nút tab để tạo haptic trên iOS Safari. Gỡ sẽ mất haptic; dùng `inert` sẽ chặn click. Giữ nguyên, ghi nhận.
- Tab label 10 px: đúng HIG tab bar.
- Dải trống ~40 px giữa rail và thanh tab: giữ để card không bị fade của thanh tab đè lên.

## Chưa làm / ngoài phạm vi

- Chỉ kiểm tra trạng thái Thành viên, `tierBg=0`, mode sáng. Các hạng khác dùng cùng CSS (dải thẻ cố định, band 116/136) nhưng chưa chụp.
- Không test người dùng; không đo chuyển đổi. Số liệu là dữ liệu mẫu.
- Chưa đối chiếu Figma DLS cho v2; dùng token CSS của repo.
- Chữ trên ảnh (eyebrow/tiêu đề) chưa đo contrast tự động.

## Chạy lại

```
cd ~/Documents/vinclub-prototype && npm run dev   # :3300
node scripts/vinclub-v2/loop.cjs                   # round kế tiếp
VINCLUB_STATE='tier=V%C3%A0ng&user=member' node scripts/vinclub-v2/loop.cjs   # hạng khác
```

Quy trình chung: skill `/design-loop` trong vsp-ui (`.claude/skills/design-loop/SKILL.md`).

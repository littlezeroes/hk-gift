---
component: SearchBar (action khi đang gõ) · ItemListItem (label ReactNode) · Dialog (slot minh hoạ)
status: open            # mở bởi nhóm transfer, 2026-11-12
requested_by: fix-2026-11-12 nhóm transfer (pd-questions/transfer-a.json "Lần 2 auto focus" bug 2, "Chuyển tiền trong ví" bug 7; transfer-b.json bug permission-explain / reask-dialog)
screens: [Người nhận VinPay F06/F08 (CD-recipient-search-*), dialog quyền danh bạ (CD-permission-explain, CD-permission-denied-explain)]
source: apps/core/components/ui/search-bar.tsx · item-list.tsx · dialog.tsx
figma: k8O71GbRiiWsL0xG0f1qSh 40028800:83871 / 83857 (Dán cạnh nút xoá) · 40027148:47204 (tô chữ khớp) · 40028800:78595 (minh hoạ 64) · 40027148:47480 (hình Cài đặt dưới chữ)
---
## Vấn đề
1. **SearchBar**: `action` (nút "Dán") bị ẩn khi ô có chữ; Figma giữ "Dán" cạnh nút xoá khi đang gõ. Cần prop kiểu `keepAction` (hoặc `actionWhileFilled`).
2. **ItemListItem**: `label: string` — không tô được phần chữ khớp từ khoá (Figma tô teal). Màn Người nhận đang ép kiểu `<Highlight/> as unknown as string`. Cần `label: React.ReactNode` (text vẫn `truncate`).
3. **Dialog**: slot `image` là ô 80×80 nền `bg-tertiary` phía trên chữ. Figma: minh hoạ trong suốt 64px (78595) và hình Cài đặt rộng hết dialog **dưới** đoạn mô tả (47480). Màn đang đè class `[&_.bg-tertiary]` để bỏ nền / giãn rộng; hình Cài đặt tạm nằm trên chữ.

## Đề xuất
- SearchBar `keepAction?: boolean`.
- ItemListItem `label: React.ReactNode`.
- Dialog `type="illustration"` (không nền, kích thước theo ảnh) + `media?: ReactNode` với `mediaPosition?: "top" | "bottom"`.

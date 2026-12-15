apps/vinclub/dls/react/payment-guide.tsx:11 — dialog — Dialog DLS không nhận nội dung tùy biến gồm ba bước, nút đổi chế độ và nút đóng; thay thế sẽ mất nội dung hoặc hành vi.
apps/vinclub/dls/react/payment-guide.tsx:11 — hàng bước 1 — ItemListItem cắt nhãn phụ thành một dòng, không giữ được toàn bộ hướng dẫn hiển thị.
apps/vinclub/dls/react/payment-guide.tsx:11 — hàng bước 2 — ItemListItem cắt nhãn phụ thành một dòng, không giữ được toàn bộ hướng dẫn hiển thị.
apps/vinclub/dls/react/payment-guide.tsx:11 — hàng bước 3 — ItemListItem cắt nhãn phụ thành một dòng, không giữ được toàn bộ hướng dẫn hiển thị.
apps/core/components/ui/device.tsx:93 — khoảng trống Dynamic Island — hình dạng bố cục thiết bị, không phải icon hay component DLS.
apps/core/components/ui/device.tsx:149 — thanh Home Indicator — hình dạng trang trí thiết bị, không có component DLS tương ứng.
registry/blocks/phone-frame/background.tsx:22 — ảnh shader — ảnh nền chất liệu phủ canvas; ImageFrame có tỷ lệ, nền và trạng thái tải riêng nên không phù hợp.
registry/blocks/phone-frame/background.tsx:48 — SVG đường foil — hình trang trí nền gồm nhiều đường cong, không phải icon.
registry/blocks/receipt/asset.tsx:14 — khung ảnh merchant — khung tròn chứa hai hình theo brand; ImageFrame chỉ nhận một src và không nhận children.
registry/blocks/receipt/asset.tsx:16 — ảnh merchant VinClub — minh họa glass theo brand trong khung chung; ImageFrame không hỗ trợ hai ảnh theo brand trong một khung.
registry/blocks/receipt/asset.tsx:18 — ảnh merchant GreenSM — minh họa glass theo brand trong khung chung; ImageFrame không hỗ trợ hai ảnh theo brand trong một khung.

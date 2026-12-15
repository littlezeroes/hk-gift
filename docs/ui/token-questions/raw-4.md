# Raw-4: phần tử giữ lại

- app/(vinclub)/vinclub-home/visual-10/gold-profile.tsx:100 — liên kết hàng liên hệ — cần thẻ liên kết thật cho tel, mailto và mở website; TextButton chỉ render button, không hỗ trợ href.
- app/(vinclub)/vinclub-home/visual-10/gold-profile.tsx:184 — danh sách các bước có thứ tự — giữ ngữ nghĩa và số thứ tự; ItemList không có biến thể danh sách đánh số.
- app/(vinclub)/vinclub-home/visual-10/gold-profile.tsx:269 — khối định danh hồ sơ — bố cục tên, hạng và khoảng dành cho avatar, không phải Header điều hướng.
- app/(core)/(vsp)/core-wallet/flows/_qr-pay.tsx:194 — ảnh nền camera — ảnh toàn màn hình, không phù hợp khung ảnh có tỷ lệ và cắt nội dung.
- app/(core)/(vsp)/core-wallet/flows/_qr-pay.tsx:196 — mặt nạ máy quét — artwork phủ toàn màn hình, không phù hợp ImageFrame.
- app/(core)/(vsp)/core-wallet/flows/_qr-pay.tsx:207 — vùng chạm khung quét — vùng tương tác vô hình phủ artwork, không phải nút hiển thị thông thường.
- app/(core)/(vsp)/core-wallet/flows/_qr-pay.tsx:243 — lưới logo các chuẩn QR — danh sách logo với kích thước khác nhau, ItemList là danh sách hàng văn bản và không có biến thể lưới logo.

# Kích hoạt ví VinPay — hero exploded stack (v1, 10/12/2026)

Huy 10/12: "làm cái này đi animation" (ref: exploded view chip Revolut, khối logo trên cùng, các lớp kính/mạch tách dọc). Toàn bộ vàng trên nền đen.

1. Codex image_gen tạo ảnh tổng 1024×1280: 4 lớp tách dọc — khối vàng chải mặt trơn · tấm kính mạch hổ phách · vòng kính sáng · đế chip vân tay + LED; isometric ~35°, nền đen, đường dựng hình trắng.
2. Edit ảnh tổng thành từng lớp riêng (giữ nguyên vị trí): lớp đặc trên nền xanh #00FF00 (key ra alpha), lớp kính trên nền đen (alpha = độ sáng).
3. Logo V thật (vsmart-symbol) chiếu homography lên mặt khối trên cùng, đùn 12px lên trên, mặt kính vàng có bevel.
4. Code: ảnh `public/driver-care/activation/stack/l1–l4.webp` đặt đúng toạ độ ảnh gốc; animation ghép lại ↔ tách ra 7s, đường dựng hình hiện khi tách.

## v2 (Huy 10/12 chiều): "gold nhưng kiểu clean như Robinhood", "logo phải xoay theo chiều hình vuông", "background gen 1 cái đơn giản"
1. Ảnh tổng 4 lớp (khối đen · 2 tấm kính mỏng viền mảnh · đế vàng có khối kính) → Codex xoá hết biểu tượng → đổi chất liệu sang vàng sâm panh mờ (ít ánh cam) → tách 4 lớp.
2. Biểu tượng tự dán bằng homography lên đúng mặt phẳng từng tấm (cạnh biểu tượng song song cạnh hình vuông): logo V (path vsmart-symbol, tô vàng sâm panh, viền sáng), đồng xu đ, chart tăng trưởng, Face ID (trên khối kính của đế). Nét vàng nhạt + quầng mảnh.
3. Nền `stack/bg.webp`: Codex gen nền than ấm, một vùng sáng vàng sâm panh dịu từ dưới lên.

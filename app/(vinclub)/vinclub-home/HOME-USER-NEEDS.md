# VinClub Home — Nhu cầu user theo trạng thái và hạng

Tổng hợp từ thảo luận ngày 04/11/2026. Câu hỏi gốc: **làm sao để user mở Home mỗi ngày.**
Bản prototype: `/vinclub-home?menus=1&user=guest|member&tier=…&ekyc=1&bill=1&game=checkin|scratch`

## 1. Luật nền (không được hứa sai)

- **Tích VPoint khi chi tiêu** tại các P&L của Vingroup (Xanh SM, WinMart, Vinpearl…) **chỉ áp dụng từ hạng Vàng trở lên** (theo Joey, 04/11).
- **Thành viên và Bạc** chỉ **nhận VPoint qua chuyển tặng**, và **phải eKYC** mới nhận được.
- Chưa đăng ký VinClub thì **luôn ở hạng thấp nhất (Thành viên)** và ví chưa kích hoạt.
- Hệ quả cho câu chữ:
  - Không viết "mỗi giao dịch tích VPoint" hay "đăng ký nhận ngay 50 VPoint" cho Thành viên/Bạc.
  - Với nhóm này, nói "nhận VPoint được tặng (cần eKYC)" và "lên Vàng để tích VPoint khi chi tiêu".

## 2. Các trục phân nhóm

| Trục | Giá trị | Ghi chú |
|---|---|---|
| Đăng ký VinClub | Chưa đăng ký · Đã đăng ký | Trục chính |
| Hạng (khi đã đăng ký) | Thành viên · Bạc · Vàng · Bạch Kim · Kim Cương · Nhân viên | Chưa đăng ký thì khóa ở Thành viên |
| Ví VinPay | Đã kích hoạt · Chưa xong eKYC | Công tắc on/off. Chưa đăng ký thì luôn là "chưa" |
| Hóa đơn đến hạn | Có · Không | Công tắc |
| Game hằng ngày | Tắt · Điểm danh · Cào thẻ | Công tắc |
| Mode | Sáng · Tối | Nền và icon lấy theo màu thẻ hạng |

## 3. Nhu cầu theo nhóm

### 3.1 Chưa đăng ký VinClub (Thành viên, ví chưa kích hoạt)

- **Tình trạng:** đã từng dùng dịch vụ Vingroup (có lịch sử Xanh SM, WinMart…), nhưng chưa là hội viên và chưa có ví.
- **Nhu cầu:**
  1. Hiểu **VPoint là gì**, dùng để làm gì.
  2. Biết đăng ký thì được gì, và đăng ký có nhanh không.
  3. Thấy ưu đãi **liên quan tới mình**, gợi ý từ lịch sử dùng.
  4. Có lý do mở lại app: **Vingroup hôm nay**, game.
- **Việc chính:** Đăng ký VinClub. eKYC một lần dùng cho cả VinClub và ví.
- **Thứ tự khối trên Home:**
  1. Card **Đăng ký VinClub** (3 bước, khoảng 2 phút). Đây là nút chính duy nhất của màn.
  2. **VPoint là gì?** Nội dung đúng luật: nhận khi được tặng (cần eKYC), đổi voucher, lên Vàng để tích khi chi tiêu.
  3. *(nếu bật game)* Điểm danh / Cào thẻ, dạng "Đăng ký để bắt đầu chuỗi".
  4. **Ưu đãi dành cho bạn**, kèm dòng "Gợi ý từ lịch sử dùng Xanh SM, WinMart của bạn".
  5. **Vingroup hôm nay**.
- **Không hiện:** Flash sale, số dư ví, quyền lợi theo hạng.
- **Hành vi:** chạm vào bất kỳ thứ gì trong sheet đều dẫn về luồng đăng ký.

### 3.2 Đã đăng ký, ví chưa xong eKYC (công tắc)

- **Tình trạng:** đã có hạng, nhưng chưa nhận được VPoint chuyển tặng, chưa nạp tiền, chưa trả tiền được.
- **Nhu cầu:** biết còn mấy bước và mở khóa được gì.
- **Khối:** card **Ví chưa xong eKYC** đặt trên cùng.
  - Bước 2/3: Thông tin ✓ · CCCD (đang dở) · Khuôn mặt.
  - Nút "Tiếp tục xác thực" mở luồng kích hoạt ví.
  - Dòng mở khóa: nhận VPoint chuyển tặng, nạp tiền, trả Xanh SM.
- Các khối còn lại theo hạng (mục 3.3).

### 3.3 Đã đăng ký — nhu cầu theo hạng

| Hạng | Tích VPoint khi chi tiêu | Nhu cầu chính trên Home | Ưu đãi | Riêng cho hạng |
|---|---|---|---|---|
| **Thành viên** | Không (chỉ nhận chuyển tặng) | Hiểu cách có VPoint, lý do lên hạng | Theo thói quen | Card **VPoint là gì / lên Vàng để tích** |
| **Bạc** | Không | Như Thành viên, kèm tiến độ lên Vàng | Theo thói quen | Card **lên Vàng để tích VPoint** |
| **Vàng** | Có | Việc lặp lại (đặt xe, hóa đơn); dùng VPoint đang có | Theo thói quen chi tiêu, có ghi "+VPoint" | Hóa đơn ghi "Trả bằng VinPay, tích thêm VPoint" |
| **Bạch Kim** | Có | Nhà và xe của mình; đặc quyền; trải nghiệm chọn lọc | **Xoay quanh nhà và xe**: sạc VinFast, bảo dưỡng, phí gửi xe Vinhomes, dịch vụ căn hộ | Hóa đơn: phí quản lý Vinhomes, sạc VinFast. Mặc định mode Tối. Không Flash sale |
| **Kim Cương** | Có | Như Bạch Kim, mức cao hơn | Nhà và xe | Như Bạch Kim |
| **Nhân viên** | *Chưa rõ, cần xác nhận* | Quyền lợi cán bộ, tin nội bộ | Quyền lợi cán bộ (Vinmec, Vinschool…) | Không hứa tích VPoint khi chưa xác nhận |

**Thứ tự khối chung cho người đã đăng ký:**
1. Việc phải làm: *(Ví chưa xong eKYC)* → *(Hóa đơn đến hạn)*.
2. Lý do mở hằng ngày: *(Game: Điểm danh / Cào thẻ)*.
3. *(Chỉ Thành viên/Bạc khi ví đã xong)* **VPoint là gì / lên Vàng**.
4. **Ưu đãi dành cho bạn**: làm mới mỗi ngày. Hạng Bạch Kim+ dùng bộ nhà/xe.
5. **Sự kiện dành cho bạn**.
6. **Vingroup hôm nay**.

## 4. Lý do quay lại mỗi ngày

| Cơ chế | Tần suất | Cho ai | Ghi chú |
|---|---|---|---|
| **Điểm danh 7 ngày** | Mỗi ngày | Đã đăng ký (người chưa đăng ký thấy dạng mời) | Quà theo ngày: voucher 10K, 20K, lượt cào… Ngày 7 là quà lớn. Thưởng **không phải VPoint** cho Thành viên/Bạc |
| **Cào thẻ** | 1 lượt/ngày | Đã đăng ký | Quà là voucher P&L (ví dụ −20% WinMart), lưu vào ví voucher |
| **Ưu đãi làm mới mỗi ngày** | Mỗi ngày | Tất cả | Theo lịch sử dùng; Bạch Kim+ theo nhà/xe |
| **Vingroup hôm nay** | Mỗi ngày | Tất cả | Tin VinFast, Vinhomes, Vinpearl… |
| **Nhắc hóa đơn** | Theo hạn | Đã đăng ký | Hiện "Còn 3 ngày" màu đỏ khi sắp tới hạn |
| **Sự kiện** | Theo lịch | Đã đăng ký | Vé, concert, trải nghiệm |

## 5. Nguyên tắc sắp xếp

1. **Việc phải làm lên trước, lý do quay lại theo sau, khám phá ở cuối.**
2. **Một nút chính mỗi màn**, thuộc về việc quan trọng nhất (Đăng ký hoặc Tiếp tục xác thực).
3. **Câu chữ theo luật VPoint của từng hạng.** Không hứa tích điểm cho hạng chưa được tích.
4. **Hạng càng cao càng bớt quảng cáo:** Bạch Kim+ không có Flash sale, ưu đãi gắn với tài sản (nhà, xe).
5. **Khách chưa đăng ký vẫn thấy giá trị thật** (ưu đãi từ lịch sử, tin Vingroup) trước khi bị yêu cầu đăng ký.

## 6. Câu hỏi còn mở

- Hạng **Nhân viên** có được tích VPoint khi chi tiêu không?
- Quà điểm danh và cào thẻ cho **Thành viên/Bạc** có được là VPoint không? Hiện đang giả định là không (chỉ voucher, lượt cào).
- **Kim Cương** có quyền lợi nào khác Bạch Kim cần đưa lên Home không?
- Dữ liệu lịch sử của khách chưa đăng ký lấy từ đâu (SĐT trùng tài khoản Xanh SM/WinMart?), và có cần xin đồng ý trước khi gợi ý không?
- Hóa đơn: VinClub tự lấy từ Vinhomes/VinFast, hay người dùng phải tự thêm?

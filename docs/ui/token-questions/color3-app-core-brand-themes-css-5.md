# Colour packet: brand themes, phần 5

Các giá trị sau được giữ lại để không thay đổi màu khi ví dùng giá trị động:

- VinBus và VinClub `--wallet-header-color`, `--wallet-selection`, và GSM `--wallet-header-color`, `--wallet-selection` lấy màu từ biến legacy. Trong luồng ví, `--brand` có thể được ghi đè bằng `!important` và màu header có thể được chỉnh riêng; token cố định theo mode không biểu diễn được các giá trị này. Cần xác định hợp đồng token cho brand tuỳ biến trước khi thay.
- Điểm màu `--wallet-header-color` và `--background` của `--wallet-header-start` trong dark preview phụ thuộc màu header có thể chỉnh và nền có thể bị ghi đè. Giữ phép trộn để bảo toàn kết quả; cần hợp đồng token cho màu động trước khi thay.

Dòng chú thích VinClub chứa mã màu lịch sử, không phải khai báo màu. Các khai báo legacy khác trong packet được ánh xạ theo `app/dls-bridge.css`, nơi chúng đã được áp dụng bằng `!important`. `--background-brand-secondary` không có tham chiếu sử dụng trong các thư mục được yêu cầu nên hai khai báo trong packet đã được xoá.

# Bài học (lỗi đã gặp — đừng lặp lại)

- **Lane/packet tự động đổi UI âm thầm.** 26/11: gói màu đổi `@theme` → chữ tối trên header đen; gộp nhánh làm rơi 530 token → Home VinClub mất màu. Khi chạy lane: chỉ gộp gói có so ảnh, và audit "undefined tokens" phải PASS. Gate của lane chạy `git reset --hard` trên `prototype-dls`: đang chạy lane thì **không sửa thư mục đó**, làm trong worktree. Dừng lane: `pkill -f scripts/dls/lanes.mjs`.
- **Dọn ảnh theo đường dẫn tĩnh làm mất ảnh động** (cờ quốc gia `flag-${…}`, logo đối tác). Trước khi xoá asset: tính cả tiền tố đường dẫn ghép, chạy trang tìm 404.
- **Regex chậm làm đứng chart** (`/([^{}]+)\{/` trên 1,8MB CSS = 2,6s). Mỏ neo bằng lookbehind `(?<=^|[{}])`.
- **Chart không vẽ được (NaN)** do phần tử rỗng trong mảng (`edge:[ , …]`). Kiểm `node --check` + mở chart.
- **Bản cloud ẩn khu/flow** khi thiếu trong `engine.cloud` (spaces + tree). Thêm màn mà không thêm ở đó → live không thấy dù local thấy.
- **Xoá màn khỏi sitemap phải xoá cả `screenOrder`**, không thì Engine lỗi khởi động.
- **Vercel không có git** lúc build: script audit không được gọi `git`.
- Engine deploy đè lên việc dở của phiên khác nếu deploy từ thư mục chính mà không hỏi. Nói rõ deploy gồm những gì.

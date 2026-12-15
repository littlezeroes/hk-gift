# Colour packet color3-app-core-brand-themes-css-7

Các giá trị dưới đây còn giữ phép pha để không đổi màu hiển thị; token palette theo ba mode không biểu diễn được đầu vào hoặc kết quả chính xác hiện tại.

- `--wallet-shader-b`, `--wallet-shader-c`, `--wallet-shader-d`: shader đọc bằng `getPropertyValue` trong `registry/blocks/phone-frame/shader-layer.tsx`; màu phụ thuộc `--wallet-background-accent` và fallback `--brand-secondary`, không phải một màu cố định theo mode.
- Hai stop của `--wallet-identity-card`: phụ thuộc `--wallet-home-accent`, thay đổi theo theme. Cần token biểu diễn phép pha theo accent trước khi thay nguyên stop.
- Stop đầu `--wallet-black-card-surface`: phép pha 7% trắng với contextual black cho giá trị kênh phân số; chưa có palette primitive chứng minh giữ chính xác kết quả của `color-mix`.
- `--wallet-glass-button-background` (dark) và `--wallet-guilloche-ink`: vẫn pha foreground với transparent; chưa có palette primitive theo mode chứng minh giữ chính xác kết quả. Glass material nằm ngoài chuẩn token.

# VinClub Home layout and typography rules

Chốt với người dùng ngày 08/11/2026 cho `/home`, Home V15 layout 2 (`GoldHome` với `classicBalance`).

## Khoảng cách card và sheet

- Đo từ đáy card thành viên đến mép trên của sheet: **32pt**. Trên web prototype, triển khai bằng **32 CSS px**.
- Giữ gap cố định khi viewport thay đổi; không tính gap theo phần trăm chiều cao màn hình hoặc theo inset ngang của card.
- Nếu cần nâng sheet, di chuyển cụm tài sản, card và sheet cùng nhau để giữ gap 32pt.
- Dành đủ chỗ cho banner, ô tìm kiếm và thanh điều hướng trước khi phân bổ phần trống phía trên cụm tài sản.

## Pro Max

Với viewport **rộng từ 420px và cao từ 900px**, nâng cụm tài sản, card và sheet **thêm 16px** so với công thức màn lớn hiện có. Thanh điều hướng vẫn neo đáy.

Trong `measure()`, `tallScreenLift` bằng 16 ở điều kiện trên, bằng 0 ở các màn khác:

```ts
const tallScreenLift = width >= 420 && height >= 900 ? 16 : 0;
const lift = Math.min(
  24 + tallScreenLift,
  Math.max(0, (height - 844) * .25) + tallScreenLift,
  Math.max(0, spaceAbove - 8),
);
```

Giới hạn cuối bảo đảm còn ít nhất 8px phần trống phía trên. Giữ kích thước card và gap card–sheet khi nâng cụm.

## Typography

Liên kết trực tiếp các style DS trong `vsp-tokens.css`, gồm font family, size, weight, line-height và tracking.

| Nội dung | Token DS | Size / line-height | Weight |
| --- | --- | --- | --- |
| Nhãn VinPay, VPoint | `--text-title-s-subtle` | 16 / 24px | 500 |
| Chữ Hạng trên card | `--text-title-s-subtle` | 16 / 24px | 500 |
| Số tiền VinPay khi ví hoạt động | `--text-title-l` | 24 / 32px | 600 |
| Số VPoint | `--text-title-l` | 24 / 32px | 600 |
| Dòng kích hoạt và nội dung luân phiên bên VinPay | `--text-title-l` | 24 / 32px | 600 |

Dòng luân phiên dùng `--activation-line: 1lh` để chiều cao và bước trượt theo đúng line-height của style DS.

## Kiểm tra khi chỉnh tiếp

- Pro Max: 430×932 và 440×956. Sheet cao hơn bản trước 16px, gap vẫn 32px.
- Màn thường: 390×844. Không áp dụng phần nâng thêm cho Pro Max.
- Màn nhỏ: 360×740. Giữ gap 32px, banner và thanh điều hướng vẫn có đủ chỗ.
- Chấp nhận sai số đo DOM dưới 1px do làm tròn vị trí và tỷ lệ card.
- Kiểm tra cả ví chưa kích hoạt và ví hoạt động; chữ luân phiên không bị cắt.

## Source

- [Công thức bố cục](../../app/(vinclub)/vinclub-home/visual-10/gold-home.tsx)
- [Style Home](../../app/(vinclub)/vinclub-home/visual-10/red-shader.css)
- [Token DS](../../app/(vinclub)/vsp-tokens.css)
- [Bản production](https://vinpay-all.vercel.app/home)

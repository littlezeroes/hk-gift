# BankLogo (`bank-logo`)

Render the existing issuer SVG or bank glyph with the original VietinBank rotation.

Group: Indicator · tier: composite · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `fallback` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `name` | string |  |  |
| `size` | number | `24` | Existing numeric size override retained; default comes from generated semantic size-product-bank-icon. |
| `fallbackTone` | inherit · muted | `inherit` | Muted uses the tertiary foreground for an unidentified bank. |
| `fit` | square · intrinsic | `square` | Use intrinsic issuer aspect ratio in recipient rows. |
| `artwork` | default · gold-tile | `default` | Use the gold VinPay tile in Shopping checkout. Other issuers retain their own artwork. |
| `variant` | default · recipient | `default` | Recipient rows use intrinsic artwork, a muted fallback, and a generic bank glyph for VinPay. |

Callbacks: `onPress`.

## States and variants

`known-bank` · `fallback-bank` · `vietinbank-rotation` · `gold-tile` · `recipient`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-product-bank-icon` → `VpSize.productBankIcon` | 24px |

**fallback**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-product-bank-icon` → `VpSize.productBankIcon` | 24px |
| `icon-color` | muted | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |

## Usage rules

- **khi-dung** Bên nhận là merchant dùng icon dịch vụ cửa hàng, không dùng logo thương hiệu; ngân hàng, nhà cung cấp, nhà mạng dùng logo; ví, Sinh lời, Bảo hiểm dùng icon dịch vụ.
- **ghep** Ảnh bên gửi / bên nhận nằm trong ô tròn nền trắng viền Border; mọi ô trong khối A → B cùng cỡ và cùng trục dọc. Logo trần căn giữa khoảng 62% ô; logo đã có ô hoặc phủ kín ô thì không thêm viền thứ hai. — [avatar](./avatar.md)
- **ghep** Mũi tên A → B không có nền, căn giữa theo trục ô ảnh.
- **khac** Trong hàng người nhận, VinPay dùng biểu tượng ngân hàng chung; logo ngân hàng giữ tỷ lệ gốc và biểu tượng dự phòng dùng màu chữ bậc ba.

## Relations

- composition → [avatar](./avatar.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

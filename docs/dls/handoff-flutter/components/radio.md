# Radio (`radio`)

Select an option from a mutually exclusive group.

Group: Selections · tier: base · architecture checks 13/13 · reference picture: [radio.png](./radio.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `glyph` | no |  |
| `outline` | yes |  |
| `surface` | yes |  |
| `dot` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `checked` | boolean |  | Controlled selected state; otherwise internal state is used. |
| `defaultChecked` | boolean | `false` |  |
| `disabled` | boolean | `false` |  |
| `id` | string |  | DOM control identity. |
| `aria-label` | string |  | Accessible control name. |

Callbacks: `onChange`, `onPress`.

## States and variants

`unchecked` · `checked` · `disabled` · `disabled-checked` · `focus-visible`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-selection` → `VpSize.selection` | 24px |
| `min-width` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `radius` | default | `radius-control-round` → `VpRadius.controlRound` | 10000px |
| `stroke` | focus-visible | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `stroke-width` | focus-visible | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `gap` | focus-visible | `size-focus-offset` → `VpSize.focusOffset` | 3px |

**outline**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `fill` | checked | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `fill` | disabled | `color-border-bold-primary` → `VpColors.borderBoldPrimary` | #a1a1a1 · dark #404040 · gsm #d0d9d9 |

**surface**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |

**dot**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `fill` | disabled | `color-border-bold-primary` → `VpColors.borderBoldPrimary` | #a1a1a1 · dark #404040 · gsm #d0d9d9 |

## Usage rules

- **khi-dung** (bắt buộc) Dùng radio khi người dùng chỉ được chọn một trong nhiều lựa chọn.
- **thay-bang** (bắt buộc) Được chọn nhiều lựa chọn thì dùng checkbox, không dùng radio. — [checkbox](./checkbox.md)
- **phan-biet** Bật/tắt từng mục độc lập thì dùng toggle; lựa chọn không chỉ là bật/tắt thì dùng radio. — [toggle](./toggle.md)
- **ghep** (bắt buộc) Mỗi radio có nhãn chữ riêng đặt ngay bên phải nút tròn.
- **ghep** Nếu được phép không chọn, thêm lựa chọn 'Không áp dụng' hoặc 'Tôi không biết'.
- **ghep** Nhóm radio có ít nhất hai lựa chọn; một ô bật/tắt đứng riêng thì dùng checkbox. — [checkbox](./checkbox.md)
- **trang-thai** (bắt buộc) Chọn sẵn khi có lựa chọn mặc định an toàn hoặc chỉ có một lựa chọn; thông tin pháp lý, nhân thân, hay lựa chọn mà chọn nhầm gây hại thì để trống và bắt người dùng tự chọn.
- **truy-cap** (bắt buộc) Mỗi radio luôn có tên đọc cho trình đọc màn hình, dạng 'Chọn …'.
- **noi-dung** Nhãn ngắn (dưới ba chữ), không bị cắt bằng dấu ba chấm, xếp theo thứ tự hợp lý.
- **khac** Labels need explicit spacing and an accessible clickable association.

## Relations

- composition → [checkbox](./checkbox.md)
- confused-with → [toggle](./toggle.md)
- use-instead → [checkbox](./checkbox.md)
- used by (related-to) ← [bottom-sheet](./bottom-sheet.md), [checkbox](./checkbox.md), [item-list](./item-list.md)
- used by (use-instead) ← [checkbox](./checkbox.md), [toggle](./toggle.md)
- used by (composition) ← [item-list](./item-list.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

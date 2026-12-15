# Checkbox (`checkbox`)

Select an independent option or a mixed group.

Group: Selections · tier: base · architecture checks 13/13 · reference picture: [checkbox.png](./checkbox.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `box` | no |  |
| `glyph` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `checked` | boolean |  | Controlled selected state; otherwise internal state is used. |
| `defaultChecked` | boolean | `false` | Sets the initial uncontrolled selection. |
| `disabled` | boolean | `false` | Disables selection changes. |
| `id` | string |  | DOM control identity. |
| `aria-label` | string |  | Accessible control name. |
| `indeterminate` | boolean | `false` | Shows the mixed selection mark. |
| `highContrast` | boolean | `false` | Uses the stronger unchecked outline. |

Callbacks: `onChange`.

## States and variants

`unchecked` · `checked` · `mixed` · `disabled` · `disabled-checked` · `disabled-mixed` · `high-contrast` · `focus-visible`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-selection` → `VpSize.selection` | 24px |
| `min-width` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `radius` | default | `radius-checkbox` → `VpRadius.checkbox` | 8px |
| `stroke` | focus-visible | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `stroke-width` | focus-visible | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `gap` | focus-visible | `size-focus-offset` → `VpSize.focusOffset` | 3px |

**box**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-selection` → `VpSize.selection` | 24px |
| `radius` | default | `radius-checkbox` → `VpRadius.checkbox` | 8px |
| `stroke-width` | default | `size-selection-stroke` → `VpSize.selectionStroke` | 1px |
| `stroke` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `stroke` | high-contrast | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `stroke` | checked | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `fill` | checked | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `stroke` | disabled | `color-border-bold-primary` → `VpColors.borderBoldPrimary` | #a1a1a1 · dark #404040 · gsm #d0d9d9 |
| `fill` | disabled | `color-background-surface-tertiary` → `VpColors.backgroundSurfaceTertiary` | #e5e5e5 · dark #2e2e2e · gsm #e5e5e5 |

**glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-selection-glyph` → `VpSize.selectionGlyph` | 16px |
| `icon-color` | default | `color-foreground-inverse` → `VpColors.foregroundInverse` | #ffffff · dark #080808 · gsm #ffffff |
| `stroke-width` | default | `size-icon-stroke-base` → `VpSize.iconStrokeBase` | 3px |
| `icon-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |

## Usage rules

- **khi-dung** (bắt buộc) Dùng checkbox khi người dùng được chọn nhiều lựa chọn, mỗi ô không ảnh hưởng ô khác.
- **thay-bang** (bắt buộc) Chỉ được chọn một trong nhiều thì dùng radio; một ô bật/tắt đơn lẻ thì dùng checkbox. — [radio](./radio.md)
- **phan-biet** (bắt buộc) Cài đặt phải lưu mới có hiệu lực, hoặc phụ thuộc cài đặt khác, thì dùng checkbox thay toggle. — [toggle](./toggle.md)
- **ghep** Ô tích đặt bên trái nhãn; nhóm checkbox có tiêu đề khi mối liên hệ giữa các ô không rõ.
- **ghep** Trong luồng thanh toán, checkbox chỉ dùng để chọn nhiều, đặt ở cuối một dòng danh sách. — [item-list](./item-list.md)
- **trang-thai** Ô 'chọn tất cả' hiện trạng thái chọn một phần khi danh sách mới tích một số mục.
- **truy-cap** Checkbox luôn có nhãn chữ, và tên đọc cho trình đọc màn hình trùng nhãn đó.
- **truy-cap** Không chỉ dựa vào màu hay hình dạng ô để báo trạng thái hoặc số lựa chọn được chọn. — [radio](./radio.md)
- **noi-dung** Nhãn ngắn, rõ, nói theo hướng tích cực, không bị cắt, xếp theo thứ tự dễ hiểu; không dựa vào tooltip để giải thích. — [tooltip](./tooltip.md)

## Relations

- composition → [item-list](./item-list.md)
- confused-with → [toggle](./toggle.md)
- related-to → [radio](./radio.md), [tooltip](./tooltip.md)
- use-instead → [radio](./radio.md)
- used by (composition) ← [radio](./radio.md)
- used by (use-instead) ← [radio](./radio.md), [select](./select.md), [toggle](./toggle.md)
- used by (related-to) ← [terms](./terms.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

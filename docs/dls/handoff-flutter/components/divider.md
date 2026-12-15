# Divider (`divider`)

Separate adjacent content groups with an optional label.

Group: Support · tier: base · architecture checks 13/13 · reference picture: [divider.png](./divider.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `line` | yes |  |
| `label` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `variant` | full · inset | `full` | Selects full-width or inset separation. |
| `label` | string |  | Optional centered label; a falsy string renders a plain line. |
| `lineStyle` | solid · dash · big | `solid` | Selects a stroke, dashed rule, or filled horizontal section break. Vertical big uses a solid stroke. |
| `orientation` | horizontal · vertical | `horizontal` | Sets the separator axis within its parent. |

## States and variants

`full` · `inset` · `labeled` · `dash` · `vertical` · `big`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | inset | `space-divider-inset` → `VpSpace.dividerInset` | 16px |

**line**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-divider-stroke` → `VpSize.dividerStroke` | 1px |
| `fill` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `width` | dash | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `gap` | dash | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `height` | big | `size-divider-block` → `VpSize.dividerBlock` | 4px |
| `fill` | big | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-divider-label` → `VpSpace.dividerLabel` | 8px |
| `text` | default | `type-divider-label` → `VpType.dividerLabel` | Inter 12px/16px · weight 400 · dark Inter 12px/16px · weight 400 · gsm Google Sans Flex 12px/16px · weight 400 |
| `text-color` | default | `color-component-control-foreground-secondary` → `VpColors.componentControlForegroundSecondary` | #262626 · dark #e5e5e5 · gsm #262626 |
| `fill` | default | `color-component-control-background` → `VpColors.componentControlBackground` | #ffffff · dark #121212 · gsm #ffffff |
| `text` | dash | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| divider inset ↔ control | 0 | `space-divider-inset` → `VpSpace.dividerInset` | 16px |
| divider label ↔ control | 0 | `space-divider-label` → `VpSpace.dividerLabel` | 8px |

## Usage rules

- **khi-dung** (bắt buộc) Giữa các dòng chi tiết và dòng tổng tiền dùng đường kẻ nét đứt. — [item-list](./item-list.md)
- **khi-dung** Các nhóm nội dung lớn, khác nhau trên một màn ngăn bằng đường kẻ dày kéo hết bề ngang. — [item-list](./item-list.md), [section](./section.md)
- **khi-dung** Trong menu, các nhóm thao tác liên quan tách nhau bằng đường kẻ hoặc khoảng trống. — [dropdown-menu](./dropdown-menu.md)

## Relations

- related-to → [dropdown-menu](./dropdown-menu.md), [item-list](./item-list.md), [section](./section.md)
- used by (use-instead) ← [card](./card.md)
- used by (composition) ← [dropdown-menu](./dropdown-menu.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

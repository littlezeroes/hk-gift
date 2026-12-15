# SelectBox (`select-box`)

Toggle a card-shaped option with caller-owned content.

Group: Selections · tier: composite · architecture checks 13/13 · reference picture: [select-box.png](./select-box.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `content` | yes |  |
| `check-glyph` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `selected` | boolean |  | Controlled selected state. |
| `defaultSelected` | boolean | `false` | Initial selected state when uncontrolled. |
| `appearance` | card · seat | `card` | Seat maps use a numbered square with selected outline and a filled unavailable state. |
| `density` | regular · compact | `regular` | compact fills its grid cell with the small inline padding, for option grids (denominations, data packages). |

Callbacks: `onSelectedChange`.

## States and variants

`default` · `selected` · `disabled` · `selected-disabled` · `focus-visible` · `focus` · `indicator` · `seat` · `seat-selected` · `seat-unavailable` · `compact`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-select-box-width` → private constant | 150px |
| `padding-inline` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `padding-block` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `radius` | default | `radius-input-option` → `VpRadius.inputOption` | 16px |
| `stroke-width` | default | `x-select-box-stroke` → private constant | 1px |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `fill` | default | `color-background-surface-primary-muted` → `VpColors.backgroundSurfacePrimaryMuted` | #fdfdfd · dark #121212 · gsm #fdfdfd |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `stroke` | selected | `color-background-contextual-info` → `VpColors.backgroundContextualInfo` | #2b7fff · dark #4c94f8 · gsm #2b7fff |
| `fill` | selected | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `stroke` | disabled | `color-disabled-border` → `VpColors.disabledBorder` | #f5f5f5 · dark #343434 · gsm #f5f6f7 |
| `fill` | disabled | `color-disabled-background` → `VpColors.disabledBackground` | #e5e5e5 · dark #525252 · gsm #e5e5e5 |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `stroke-width` | focus | `x-select-box-focus-stroke` → private constant | 2px |
| `stroke` | focus | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `shadow` | focus | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `size` | seat | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `radius` | seat | `radius-surface-compact` → `VpRadius.surfaceCompact` | 8px |
| `stroke` | seat-selected | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `fill` | seat-unavailable | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `stroke-width` | seat-selected | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `padding-inline` | compact | `space-stack-xs` → `VpSpace.stackXs` | 4px |
| `padding-block` | compact | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `radius` | compact | `radius-field` → `VpRadius.field` | 16px |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | indicator | `size-icon-md` → `VpSize.iconMd` | 20px |
| `height` | indicator | `size-icon-sm` → `VpSize.iconSm` | 16px |
| `radius` | indicator | `radius-input-key` → `VpRadius.inputKey` | 8px |
| `fill` | indicator | `color-background-contextual-info` → `VpColors.backgroundContextualInfo` | #2b7fff · dark #4c94f8 · gsm #2b7fff |
| `fill` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `text` | seat | `type-control-seat-label` → `VpType.controlSeatLabel` | Google Sans Flex 8px/24px · weight 600 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| box edge ↔ content | 4 | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| box top/bottom ↔ content | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |

## Usage rules

- **khi-dung** Lưới chọn nhiều cột (mệnh giá, gói data) dùng SelectBox cỡ gọn (density compact): ô giãn theo cột, chữ không bị cắt.
- **trang-thai** Lựa chọn lọc xếp thành lưới ô; lựa chọn chưa có dữ liệu thì hiện mờ, không ẩn đi.

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

# FixedBottom (`fixed-bottom`)

Anchor caller-provided action content to the bottom of a screen.

Group: Actions · tier: composite · architecture checks 13/13 · reference picture: [fixed-bottom.png](./fixed-bottom.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `primary` | no | [button](./button.md) |
| `secondary` | no | [text-button](./text-button.md) |
| `home-indicator` | no |  |
| `home-indicator-bar` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `aria-label` | string |  | Accessible name when visible text does not provide one. |
| `presentation` | control · club · native-payment | `control` | Selects the screen action surface, native host padding and membership divider. |
| `placement` | viewport · payment | `viewport` | Payment actions stay in flow above the numeric keyboard. |
| `showHomeIndicator` | boolean | `false` | Show the device home indicator below the actions. |
| `primary` | object |  | Club vertical action group: props for the required primary button; selects an in-flow footer. |
| `secondary` | object |  | Optional secondary button props for the club vertical action group. |

## States and variants

`default` · `primary-disabled` · `primary-loading` · `safe-area` · `payment` · `club` · `native-payment` · `vertical-actions`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-block` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-block` | safe-area | `layout-home-indicator` → `VpLayout.homeIndicator` | 34px |
| `padding-inline` | native-payment | `space-card-padding` → `VpSpace.cardPadding` | 16px |
| `shadow` | club | `x-fixed-bottom-club-shadow` → private constant | color rgba(0,0,0,0.05), offsetX 0px, offsetY -4px, blur 12px, spread 0px |
| `stroke` | club | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `stroke-width` | club | `size-divider-stroke` → `VpSize.dividerStroke` | 1px |
| `gap` | payment | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-block` | payment | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `fill` | vertical-actions | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `padding-inline` | vertical-actions | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-block` | vertical-actions | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `gap` | vertical-actions | `space-stack-md` → `VpSpace.stackMd` | 12px |

**home-indicator**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-home-indicator-frame` → `VpSize.homeIndicatorFrame` | 21px |
| `gap` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |

**home-indicator-bar**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-home-indicator-width` → `VpSize.homeIndicatorWidth` | 139px |
| `height` | default | `size-home-indicator-height` → `VpSize.homeIndicatorHeight` | 5px |
| `fill` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| screen edge ↔ content | frame | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| area top ↔ content | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| content ↔ viewport bottom clearance | frame | `layout-home-indicator` → `VpLayout.homeIndicator` | 34px |

## Usage rules

- **ghep** (bắt buộc) Màn không có việc để chốt vẫn giữ vùng đáy, chỉ có thanh home; không đặt nút giả hay nút tắt. — [button](./button.md)
- **ghep** Vùng đáy xếp từ trên xuống: ghi chú hoặc nút phụ, nút chính, bàn phím số nếu có, thanh home. — [button](./button.md), [keypad-ios](./keypad-ios.md)
- **ghep** Ở màn nhập số tiền, nguồn tiền nằm ngay trên nút chính trong vùng đáy để không bị cuộn mất. — [payment-amount](./payment-amount.md), [button](./button.md)
- **ghep** Nhóm hành động dọc đặt nút chính trước nút phụ trong footer nằm trong luồng. — [button](./button.md)

## Relations

- composition → [button](./button.md), [keypad-ios](./keypad-ios.md), [payment-amount](./payment-amount.md)
- used by (composition) ← [button](./button.md), [feedback-state](./feedback-state.md), [header](./header.md), [template-result](./template-result.md), [text-field](./text-field.md)
- used by (use-instead) ← [text-button](./text-button.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-spacing-scale, R-spacing-proximity, R-touch-target, R-one-primary (see ../README.md).

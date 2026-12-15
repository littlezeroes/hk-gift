# Tooltip (`tooltip`)

Explain a focused or hovered trigger without changing the flow.

Group: Modals · tier: base · architecture checks 13/13 · reference picture: [tooltip.png](./tooltip.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `provider` | no |  |
| `trigger` | no |  |
| `content` | no |  |
| `arrow` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `tone` | dark · light | `dark` | Selects the dark or light surface. |
| `sideOffset` | number | `0` | Offsets live and preview content from its trigger. |
| `delayDuration` | number | `0` | Sets the provider delay before opening. |
| `open` | boolean |  | Controlled Root open state. |
| `defaultOpen` | boolean |  | Uncontrolled Root initial state. |

## States and variants

`closed` · `open` · `dark` · `light` · `top` · `right` · `bottom` · `left` · `read-only-preview`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-tooltip` → `VpRadius.tooltip` | 6px |
| `padding-inline` | default | `space-tooltip-inline` → `VpSpace.tooltipInline` | 12px |
| `padding-block` | default | `space-tooltip-block` → `VpSpace.tooltipBlock` | 6px |
| `text` | default | `type-control-caption` → `VpType.controlCaption` | Inter 12px/16px · weight 500 · dark Inter 12px/16px · weight 500 · gsm Google Sans Flex 12px/16px · weight 500 |
| `fill` | dark | `color-component-control-foreground` → `VpColors.componentControlForeground` | #080808 · dark #fdfdfd · gsm #080808 |
| `text-color` | dark | `color-component-control-background` → `VpColors.componentControlBackground` | #ffffff · dark #121212 · gsm #ffffff |
| `fill` | light | `color-background-contextual-white` → `VpColors.backgroundContextualWhite` | #ffffff |
| `text-color` | light | `color-foreground-black` → `VpColors.foregroundBlack` | #080808 |
| `shadow` | light | `elevation-sheet` → `VpShadow.elevationSheet` | color #00000026, offsetX 0px, offsetY 0px, blur 40px, spread 0px |
| `motion` | default | `motion-control-duration` → `VpMotion.motionControlDuration` | 150ms |
| `motion` | open | `motion-tooltip-easing` → `VpMotion.motionTooltipEasing` | 0 0.25, 1 0.1, 2 0.25, 3 1 |
| `gap` | open | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `width` | read-only-preview | `size-tooltip-preview-max` → `VpSize.tooltipPreviewMax` | 349px |
| `padding-inline` | read-only-preview | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `height` | read-only-preview | `size-tooltip-preview-top` → `VpSize.tooltipPreviewTop` | 120px |
| `min-width` | read-only-preview | `size-tooltip-preview-right` → `VpSize.tooltipPreviewRight` | 220px |
| `gap` | read-only-preview | `size-tooltip-preview-offset` → `VpSize.tooltipPreviewOffset` | 100px |
| `opacity` | closed | `x-tooltip-hidden` → private constant | {number.0} |
| `opacity` | open | `x-tooltip-visible` → private constant | {number.1} |
| `size` | open | `x-tooltip-enter-scale` → private constant | {number.0-95} |

**arrow**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-tooltip-arrow` → `VpSize.tooltipArrow` | 10px |
| `radius` | default | `radius-tooltip-arrow-base` → `VpRadius.tooltipArrowBase` | 4px |
| `gap` | default | `size-focus-ring` → `VpSize.focusRing` | 2px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| screen inset ↔ control | 0 | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| stack sm ↔ control | 0 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| tooltip block ↔ control | 0 | `space-tooltip-block` → `VpSpace.tooltipBlock` | 6px |
| tooltip inline ↔ control | 0 | `space-tooltip-inline` → `VpSpace.tooltipInline` | 12px |

## Usage rules

- **khi-dung** (bắt buộc) Dùng để nói ngắn nút chỉ có icon làm gì; phần tử đã có chữ thì không cần. — [icon-button](./icon-button.md)
- **khi-dung** Dùng tiết chế; cần nhiều chú thích tức là giao diện, câu chữ cần rõ hơn.
- **thay-bang** Chỉ chứa chữ; không link, không nút, không tiêu đề — cần thế thì dùng khung nổi. — [popover](./popover.md)
- **thay-bang** (bắt buộc) Không để thông tin quan trọng hay lỗi chỉ trong chú thích nổi; cần thì dùng dialog hoặc báo tại chỗ. — [dialog](./dialog.md)
- **trang-thai** Chú thích không che phần tử của nó hay nội dung người dùng đang cần.
- **noi-dung** Chữ chú thích ngắn, một–hai từ, nói rõ phần tử làm gì.

## Relations

- related-to → [icon-button](./icon-button.md)
- use-instead → [dialog](./dialog.md), [popover](./popover.md)
- used by (related-to) ← [checkbox](./checkbox.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

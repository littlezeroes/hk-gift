# TextButton (`text-button`)

Trigger a lightweight inline action.

Group: Actions · tier: base · architecture checks 13/13 · reference picture: [text-button.png](./text-button.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `leading` | no |  |
| `label` | yes |  |
| `trailing` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `label` | string |  | Action content. JSX children are also accepted. |
| `size` | 24 · 20 · small · regular · large | `24` | Standard TextButton uses 20 or 24. InlineTextButton uses small, regular or large. |
| `variant` | primary · secondary · success | `primary` | Selects primary foreground or secondary info color. |
| `leftIcon` | object |  | Optional leading React node. |
| `rightIcon` | object |  | Optional trailing React node. |
| `pressed` | boolean | `false` | Preserves the caller pressed-state hook. |
| `disabled` | boolean | `false` | Disables activation and applies disabled foreground. |
| `textRole` | button · title | `button` | Source rail action uses the title typography of its section. |
| `tone` | default · muted · success |  | InlineTextButton foreground treatment. |
| `fixedLeading` | boolean |  | Use the inline action line height supplied by the native transfer layout. |
| `surface` | wallet · payment |  | Named native text-action presets. Payment preserves its brand-colored direct text and wallet supports inherited legacy label styling. |

## States and variants

`default` · `small` · `secondary` · `active` · `disabled` · `focus-visible` · `title` · `small-title` · `success` · `wallet` · `payment`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | inline | `x-text-button-inline-size` → private constant | 13px |
| `text` | large-inline | `x-text-button-large-inline-size` → private constant | 15px |
| `text` | small-inline | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text` | inline-line | `x-text-button-inline-line` → private constant | 18px |
| `text` | large-inline-line | `x-text-button-large-inline-line` → private constant | 22px |
| `text-color` | muted | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | inline-success | `color-foreground-success` → `VpColors.foregroundSuccess` | #296b4d · dark #b3d8a9 · gsm #29bd4e |
| `height` | default | `size-text-button-lg` → `VpSize.textButtonLg` | 24px |
| `height` | small | `size-text-button-sm` → `VpSize.textButtonSm` | 20px |
| `min-height` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-inline` | default | `space-text-button-hit` → `VpSpace.textButtonHit` | 8px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | secondary | `color-foreground-info` → `VpColors.foregroundInfo` | #1e3a8a · dark #60a5fa · gsm #155dfc |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `opacity` | active | `x-text-button-active-opacity` → private constant | {number.0-7} |
| `text` | payment | `type-title-s` → `VpType.titleS` | Inter 16px/24px · weight 600 · dark Inter 16px/24px · weight 600 · gsm Google Sans Flex 16px/24px · weight 600 |
| `text-color` | payment | `color-foreground-brand-secondary` → `VpColors.foregroundBrandSecondary` | #00b182 · dark #00dda3 · gsm #1d858b |
| `radius` | payment | `radius-surface-compact` → `VpRadius.surfaceCompact` | 8px |
| `motion` | payment | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |
| `fill` | focus-offset | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `text-color` | wallet | `color-component-control-foreground` → `VpColors.componentControlForeground` | #080808 · dark #fdfdfd · gsm #080808 |
| `motion` | payment-easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `stroke-width` | focus-offset | `size-inputs-stroke` → `VpSize.inputsStroke` | 1px |
| `stroke` | focus | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `text` | wallet-small | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `stroke-width` | focus | `size-focus-ring` → `VpSize.focusRing` | 2px |

**leading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |
| `size` | small | `size-icon-sm` → `VpSize.iconSm` | 16px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-button-s` → `VpType.buttonS` | Inter_600SemiBold 16px/24px · weight 600 · dark Inter_600SemiBold 16px/24px · weight 600 · gsm GoogleSansFlex_600SemiBold 16px/24px · weight 600 |
| `text` | small | `type-button-xs` → `VpType.buttonXs` | Inter_600SemiBold 14px/20px · weight 600 · dark Inter_600SemiBold 14px/20px · weight 600 · gsm GoogleSansFlex_600SemiBold 14px/20px · weight 600 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | secondary | `color-foreground-info` → `VpColors.foregroundInfo` | #1e3a8a · dark #60a5fa · gsm #155dfc |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `text` | title | `type-title-s` → `VpType.titleS` | Inter 16px/24px · weight 600 · dark Inter 16px/24px · weight 600 · gsm Google Sans Flex 16px/24px · weight 600 |
| `text` | small-title | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `text-color` | success | `color-foreground-success` → `VpColors.foregroundSuccess` | #296b4d · dark #b3d8a9 · gsm #29bd4e |

**trailing**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |
| `size` | small | `size-icon-sm` → `VpSize.iconSm` | 16px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| icon ↔ label | 0 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| content ↔ horizontal hit edge | 0 | `space-text-button-hit` → `VpSpace.textButtonHit` | 8px |

## Usage rules

- **khi-dung** Nút chữ có màu riêng, không gạch chân; chỉ liên kết nằm giữa câu mới gạch chân.
- **thay-bang** (bắt buộc) Nút chữ chỉ cho việc phụ trong nội dung (trợ giúp, gửi lại mã, xem tất cả); không làm nút chốt bước. — [button](./button.md), [fixed-bottom](./fixed-bottom.md)
- **ghep** Nút chữ dùng cỡ 20.
- **trang-thai** Nút 'Gửi lại mã' tắt khi mã hiện tại còn hạn (còn đếm ngược). — [pin-input](./pin-input.md)
- **khac** Primary uses foregroundPrimary; secondary uses foregroundInfo (dark blue).

## Relations

- related-to → [pin-input](./pin-input.md)
- use-instead → [button](./button.md), [fixed-bottom](./fixed-bottom.md)
- used by (composition) ← [card](./card.md), [feedback-state](./feedback-state.md), [inform-message](./inform-message.md), [toast-bar](./toast-bar.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

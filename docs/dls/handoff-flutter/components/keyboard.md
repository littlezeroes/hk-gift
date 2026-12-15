# Keyboard (`keyboard`)

Enter digits on the payment keypad or use the system text keyboard for search and payment notes.

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [keyboard.png](./keyboard.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `key` | yes |  |
| `delete-icon` | no | [icon](./icon.md) |
| `key-content` | yes |  |
| `digit` | yes |  |
| `letters` | yes |  |
| `blank` | no |  |
| `text-key` | no |  |
| `key-glyph` | no |  |
| `key-mask` | no |  |
| `key-rows` | no |  |
| `key-row` | no |  |
| `accessories` | no |  |
| `accessory` | no |  |
| `text-home` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `deleteIcon` | object |  | Existing deleteIcon API: ReactNode. |
| `variant` | ios · payment · transfer-amount · transfer-pin · text-search | `ios` |  |
| `disabled` | boolean | `false` | Prevents activation of all keys. |

Callbacks: `onPress`, `onDel`, `onKey`, `onSubmit`, `onAccessory`.

## States and variants

`default` · `pressed` · `delete` · `blank` · `bottom` · `shadow` · `payment` · `payment-pressed` · `one` · `two-five` · `seven` · `triple-zero` · `transfer-amount` · `transfer-pin` · `transfer-disabled`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `padding-block` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-block` | bottom | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-block` | payment | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `height` | text | `layout-text-keyboard` → `VpLayout.textKeyboard` | 315px |
| `padding-block` | text | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `fill` | text | `color-background-surface-tertiary` → `VpColors.backgroundSurfaceTertiary` | #e5e5e5 · dark #2e2e2e · gsm #e5e5e5 |
| `radius` | text | `radius-card` → `VpRadius.card` | 28px |

**key**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-inputs-key` → `VpSize.inputsKey` | 46px |
| `radius` | default | `radius-input-key` → `VpRadius.inputKey` | 8px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `text` | default | `type-input-key-digit` → `VpType.inputKeyDigit` | Inter 22px/24px · weight 400 · dark Inter 22px/24px · weight 400 · gsm Google Sans Flex 22px/24px · weight 400 |
| `opacity` | pressed | `x-keyboard-pressed-opacity` → private constant | {number.0-6} |
| `shadow` | default | `color-component-input-shadow-soft` → `VpColors.componentInputShadowSoft` | rgba(0,0,0,0.1) |
| `stroke-width` | shadow | `size-inputs-stroke` → `VpSize.inputsStroke` | 1px |
| `radius` | shadow | `size-inputs-focus-halo` → `VpSize.inputsFocusHalo` | 3px |
| `height` | shadow | `size-inputs-focus-stroke` → `VpSize.inputsFocusStroke` | 2px |
| `height` | payment | `x-keyboard-payment-key-height` → private constant | 56px |
| `padding-block` | payment | `space-stack-xs` → `VpSpace.stackXs` | 4px |
| `opacity` | payment-pressed | `x-keyboard-payment-pressed-opacity` → private constant | {number.0-5} |
| `motion` | payment | `motion-control-duration` → `VpMotion.motionControlDuration` | 150ms |
| `motion` | payment-pressed | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `height` | transfer-amount | `x-keyboard-transfer-amount-height` → private constant | 56px |
| `height` | transfer-pin | `x-keyboard-transfer-pin-height` → private constant | 52px |
| `text` | transfer-line-height | `x-keyboard-transfer-line-height` → private constant | 28px |
| `text` | transfer-pin | `type-title-l` → `VpType.titleL` | Inter 24px/32px · weight 600 · spacing -0.25px · dark Inter 24px/32px · weight 600 · spacing -0.25px · gsm Google Sans Flex 24px/32px · weight 600 · spacing -0.25px |
| `text` | transfer-weight | `type-button-s` → `VpType.buttonS` | Inter_600SemiBold 16px/24px · weight 600 · dark Inter_600SemiBold 16px/24px · weight 600 · gsm GoogleSansFlex_600SemiBold 16px/24px · weight 600 |
| `radius` | transfer-amount | `radius-surface-compact` → `VpRadius.surfaceCompact` | 8px |
| `opacity` | transfer-disabled | `x-keyboard-transfer-disabled-opacity` → private constant | {number.0-4} |
| `motion` | transfer-amount | `motion-button-press-duration` → `VpMotion.motionButtonPressDuration` | 150ms |

**delete-icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `size` | payment | `x-keyboard-payment-delete-size` → private constant | 28px |

**digit**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-key-digit` → `VpType.inputKeyDigit` | Inter 22px/24px · weight 400 · dark Inter 22px/24px · weight 400 · gsm Google Sans Flex 22px/24px · weight 400 |
| `text` | payment | `type-title-xl` → `VpType.titleXl` | Inter 28px/40px · weight 600 · spacing -0.75px · dark Inter 28px/40px · weight 600 · spacing -0.75px · gsm Google Sans Flex 28px/40px · weight 600 · spacing -0.75px |
| `width` | payment | `x-keyboard-digit-width` → private constant | 19px |
| `width` | one | `x-keyboard-digit-one-width` → private constant | 14px |
| `width` | two-five | `x-keyboard-digit-two-five-width` → private constant | 18px |
| `width` | seven | `x-keyboard-digit-seven-width` → private constant | 17px |
| `width` | triple-zero | `x-keyboard-triple-zero-width` → private constant | 55px |

**letters**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-inputs-key-caption` → `VpSize.inputsKeyCaption` | 10px |
| `text` | default | `type-input-key-letter` → `VpType.inputKeyLetter` | Inter 8px/10px · weight 400 · spacing 2px · dark Inter 8px/10px · weight 400 · spacing 2px · gsm Google Sans Flex 8px/10px · weight 400 · spacing 2px |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**key-rows**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-item-gap-compact` → `VpSpace.itemGapCompact` | 10px |
| `padding-inline` | default | `space-inline-md` → `VpSpace.inlineMd` | 8px |

**key-row**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `padding-inline` | middle | `space-card-padding-spacious` → `VpSpace.cardPaddingSpacious` | 20px |
| `gap` | third | `space-item-content-gap` → `VpSpace.itemContentGap` | 14px |

**text-key**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `x-keyboard-text-key-height` → private constant | 45px |
| `radius` | default | `radius-surface-key` → `VpRadius.surfaceKey` | 8px |
| `text` | default | `type-input-key-digit` → `VpType.inputKeyDigit` | Inter 22px/24px · weight 400 · dark Inter 22px/24px · weight 400 · gsm Google Sans Flex 22px/24px · weight 400 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `fill` | pressed | `color-background-surface-tertiary` → `VpColors.backgroundSurfaceTertiary` | #e5e5e5 · dark #2e2e2e · gsm #e5e5e5 |
| `stroke-width` | shadow | `size-surface-stroke` → `VpSize.surfaceStroke` | 1px |
| `width` | submit | `x-keyboard-return-width` → private constant | 92px |
| `text` | mode | `type-body-m` → `VpType.bodyM` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |

**key-mask**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**accessories**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `x-keyboard-accessories-height` → private constant | 60px |
| `padding-block` | default | `space-stack-xl` → `VpSpace.stackXl` | 20px |
| `padding-inline` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |

**accessory**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `padding-block` | default | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |

**text-home**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-keyboard-indicator-width` → private constant | 134px |
| `height` | default | `size-home-indicator-height` → `VpSize.homeIndicatorHeight` | 5px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| key ↔ key | 1 | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| keyboard top ↔ keys | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| keys ↔ keyboard bottom | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

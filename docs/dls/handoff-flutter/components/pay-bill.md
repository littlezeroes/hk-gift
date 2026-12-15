# PayBill (`pay-bill`)

Display the payment breakdown, optional total and optional details action.

Group: Interface elements · tier: composite · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `paper` | yes |  |
| `rows` | yes |  |
| `row` | yes |  |
| `label` | yes |  |
| `value` | yes |  |
| `unit` | no |  |
| `divider` | no |  |
| `summary` | no |  |
| `total-label` | no |  |
| `total` | no |  |
| `loading` | no |  |
| `details` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `invalid` | boolean | `false` | Reports the validation state. The surface remains the neutral paper color in the shipped flow. |
| `details` | object |  | Existing TypeScript signature: { label: string; onPress: () => void }. |
| `rows` | array |  | Existing TypeScript signature: { label: string; value: React.ReactNode; strong?: boolean }[]. |
| `total` | object |  | Omit the total block with null, or pass { label, value }. A null value reserves a visible dash. |
| `state` | shown · loading · hidden | `shown` |  |

## States and variants

`shown` · `loading` · `hidden` · `invalid` · `strong` · `empty`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-block` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-inline` | default | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |

**paper**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-block` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `padding-block` | strong | `space-button-press-block` → `VpSpace.buttonPressBlock` | 2px |
| `fill` | default | `color-background-surface-sub-primary` → `VpColors.backgroundSurfaceSubPrimary` | #fafafa · dark #1c1c1c · gsm #f5f6f7 |
| `stroke` | default | `color-component-glass-ink` → `VpColors.componentGlassInk` | #080808 |
| `height` | default | `size-product-bill-tooth-height` → `VpSize.productBillToothHeight` | 7px |
| `radius` | default | `size-product-bill-tooth-radius` → `VpSize.productBillToothRadius` | 5px |
| `stroke-width` | default | `size-product-stroke` → `VpSize.productStroke` | 1px |
| `width` | default | `size-product-caption` → `VpSize.productCaption` | 12px |
| `motion` | default | `motion-product-bill-print-duration` → `VpMotion.motionProductBillPrintDuration` | 700ms |
| `motion` | shown | `motion-product-bill-print-easing` → `VpMotion.motionProductBillPrintEasing` | 0 0.22, 1 0.9, 2 0.24, 3 1 |

**rows**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**row**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `height` | default | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `height` | strong | `size-product-amount-size` → `VpSize.productAmountSize` | 40px |
| `padding-block` | strong | `space-stack-xs` → `VpSpace.stackXs` | 4px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text` | strong | `type-body-m` → `VpType.bodyM` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `text` | strong | `type-title-xl` → `VpType.titleXl` | Inter 28px/40px · weight 600 · spacing -0.75px · dark Inter 28px/40px · weight 600 · spacing -0.75px · gsm Google Sans Flex 28px/40px · weight 600 · spacing -0.75px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**total-label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-m` → `VpType.bodyM` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**divider**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |

**summary**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-lg` → `VpSpace.inlineLg` | 12px |
| `height` | default | `size-product-amount-size` → `VpSize.productAmountSize` | 40px |

**total**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-heading-m` → `VpType.headingM` | Inter 32px/40px · weight 600 · spacing -1px · dark Inter 32px/40px · weight 600 · spacing -1px · gsm Google Sans Flex 32px/40px · weight 600 · spacing -1px |
| `text` | shown | `type-product-bold` → `VpType.productBold` | Inter 14px/20px · weight 700 · dark Inter 14px/20px · weight 700 · gsm Google Sans Flex 14px/20px · weight 700 |
| `text` | empty | `type-product-extrabold` → `VpType.productExtrabold` | Inter 14px/20px · weight 800 · dark Inter 14px/20px · weight 800 · gsm Google Sans Flex 14px/20px · weight 800 |
| `text-color` | default | `color-foreground-amount-total` → `VpColors.foregroundAmountTotal` | #1e3a8a · dark #93b4f0 · gsm #1d858b |
| `text-color` | empty | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |

**details**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-text-button-lg` → `VpSize.textButtonLg` | 24px |
| `padding-block` | default | `space-stack-xs` → `VpSpace.stackXs` | 4px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| screen edge to bill | frame | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |
| bill top to rows | frame | `space-stack-md` → `VpSpace.stackMd` | 12px |
| payment breakdown rows | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| total label to value | 1 | `space-inline-lg` → `VpSpace.inlineLg` | 12px |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

# FundingSummary (`funding-summary`)

Render the existing wallet balance and optional yield toggle row.

Group: Interface elements · tier: composite · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `balance` | yes |  |
| `value` | yes |  |
| `yield` | no |  |
| `copy` | no |  |
| `label` | no |  |
| `toggle` | no |  |
| `details` | no |  |
| `banner` | no |  |
| `banner-row` | no |  |
| `banner-copy` | no |  |
| `rate` | no |  |
| `art` | no |  |
| `coin` | no |  |
| `pig` | no |  |
| `caption` | no |  |
| `table-frame` | no |  |
| `comparison` | no |  |
| `benefit` | no |  |
| `available` | no |  |
| `footnote` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `balance` | string |  |  |
| `balanceLabel` | string | `Số dư ví` |  |
| `yieldText` | string |  |  |
| `enabled` | boolean | `false` |  |
| `yieldLabel` | string |  | Optional prefix before the highlighted rate or daily earnings. |
| `rate` | string |  | Formatted rate displayed by FundingDetails. |
| `background` | object |  | Product artwork behind the details banner. |
| `pig` | string |  | Source of the pig illustration. |
| `coin` | string |  | Source of the coin illustration. |

Callbacks: `onEnabledChange`, `onDetails`, `onClose`.

## States and variants

`balance-only` · `yield-row` · `enabled` · `disabled` · `details` · `wallet`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**balance**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `text` | default | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | enabled | `color-foreground-success` → `VpColors.foregroundSuccess` | #296b4d · dark #b3d8a9 · gsm #29bd4e |

**yield**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-block` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |

**copy**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**toggle**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `stroke` | default | `color-foreground-success` → `VpColors.foregroundSuccess` | #296b4d · dark #b3d8a9 · gsm #29bd4e |
| `stroke-width` | default | `size-icon-stroke-base` → `VpSize.iconStrokeBase` | 3px |
| `gap` | default | `space-button-press-block` → `VpSpace.buttonPressBlock` | 2px |
| `motion` | default | `motion-product-funding-ring-duration` → `VpMotion.motionProductFundingRingDuration` | 3000ms |

**details**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**banner**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-block` | default | `space-stack-xl` → `VpSpace.stackXl` | 20px |
| `radius` | default | `radius-card` → `VpRadius.card` | 28px |
| `radius` | wallet | `radius-field` → `VpRadius.field` | 16px |
| `text-color` | default | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |

**banner-row**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-lg` → `VpSpace.inlineLg` | 12px |

**rate**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-heading-m` → `VpType.headingM` | Inter 32px/40px · weight 600 · spacing -1px · dark Inter 32px/40px · weight 600 · spacing -1px · gsm Google Sans Flex 32px/40px · weight 600 · spacing -1px |
| `gap` | default | `space-inline-md` → `VpSpace.inlineMd` | 8px |

**art**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-product-earn-art-frame` → `VpSize.productEarnArtFrame` | 64px |

**coin**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-product-earn-coin` → `VpSize.productEarnCoin` | 28px |

**pig**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-product-earn-pig` → `VpSize.productEarnPig` | 56px |

**table-frame**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `padding-inline` | default | `space-card-padding-compact` → `VpSpace.cardPaddingCompact` | 12px |
| `radius` | default | `radius-list-group` → `VpRadius.listGroup` | 14px |

**comparison**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `stroke-width` | default | `size-divider-stroke` → `VpSize.dividerStroke` | 1px |

**available**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| balance label to value | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| yield row vertical inset | frame | `space-inline-sm` → `VpSpace.inlineSm` | 6px |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

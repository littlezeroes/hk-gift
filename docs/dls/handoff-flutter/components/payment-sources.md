# PaymentSources (`payment-sources`)

Display selectable funding sources, an optional full-list action and an add-link action.

Group: Selections · tier: composite · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `header` | yes |  |
| `title` | yes |  |
| `track` | yes |  |
| `card` | no |  |
| `add` | no |  |
| `outline` | no |  |
| `corner` | no |  |
| `logo` | no |  |
| `copy` | no |  |
| `name` | no |  |
| `detail` | no |  |
| `alert` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `label` | string | `Nguồn thanh toán` |  |
| `options` | array |  | Existing TypeScript signature: SourceOption[]. |
| `selectedId` | string |  |  |
| `mode` | all · single | `all` |  |
| `invalid` | boolean | `false` |  |

Callbacks: `onSelect`, `onSeeAll`, `onAddLink`.

## States and variants

`all` · `single` · `selected` · `disabled` · `invalid` · `pressed` · `bank`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**header**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |

**title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `opacity` | default | `x-payment-sources-title-opacity` → private constant | {number.0-5} |

**track**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |

**card**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-product-source-card` → `VpSize.productSourceCard` | 52px |
| `radius` | default | `radius-input-option` → `VpRadius.inputOption` | 16px |
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `gap` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `opacity` | pressed | `x-payment-sources-pressed-opacity` → private constant | {number.0-6} |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `padding-inline` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `min-width` | bank | `size-product-source-minimum` → `VpSize.productSourceMinimum` | 96px |
| `min-width` | selected | `size-product-selected-source` → `VpSize.productSelectedSource` | 144px |
| `padding-inline` | selected | `space-input-option-indent` → `VpSpace.inputOptionIndent` | 28px |
| `fill` | selected | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `padding-inline` | invalid | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**add**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-product-source-card` → `VpSize.productSourceCard` | 52px |
| `radius` | default | `radius-list-group` → `VpRadius.listGroup` | 14px |
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**outline**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `stroke` | default | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `stroke-width` | default | `size-icon-stroke-base` → `VpSize.iconStrokeBase` | 3px |
| `stroke` | invalid | `color-border-danger` → `VpColors.borderDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

**corner**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-product-bank-icon` → `VpSize.productBankIcon` | 24px |
| `height` | default | `size-product-status-badge` → `VpSize.productStatusBadge` | 18px |
| `radius` | default | `radius-surface-key` → `VpRadius.surfaceKey` | 8px |
| `fill` | default | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `icon-color` | default | `color-foreground-inverse` → `VpColors.foregroundInverse` | #ffffff · dark #080808 · gsm #ffffff |
| `padding-block` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-inline` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |

**logo**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-product-source-logo` → `VpSize.productSourceLogo` | 32px |
| `radius` | default | `radius-media-round` → `VpRadius.mediaRound` | 10000px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |

**name**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**detail**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**alert**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-color` | default | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| screen edge to rail content | frame | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| adjacent cards | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| source logo to source name | 0 | `space-inline-sm` → `VpSpace.inlineSm` | 6px |

## Usage rules

- **trang-thai** Hàng nguồn cuộn ngang mờ dần ở mép phải (đặc → trong suốt, rộng bằng lề màn) để báo còn thẻ phía sau.

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

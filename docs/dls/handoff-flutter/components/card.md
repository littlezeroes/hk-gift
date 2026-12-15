# Card (`card`)

Group related content and optional media, heading and actions on a surface.

Group: Interface elements · tier: composite · architecture checks 13/13 · reference picture: [card.png](./card.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `wallet-action` | no |  |
| `wallet-leading` | no |  |
| `wallet-copy` | no |  |
| `wallet-title` | no |  |
| `wallet-description` | no |  |
| `root` | yes |  |
| `media` | no |  |
| `header` | no |  |
| `title` | no |  |
| `description` | no |  |
| `action` | no |  |
| `content` | no |  |
| `footer` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `title` | string |  | Optional card heading. |
| `description` | string |  | Optional supporting copy. |
| `action` | object |  | Optional heading action content. |
| `media` | object |  | Optional full-bleed media content. |
| `footer` | object |  | Optional footer content. |
| `tone` | primary · secondary | `primary` | Primary or secondary semantic surface. |
| `padding` | md · lg · none | `md` | Compact, regular or no content inset. |
| `bordered` | boolean | `false` | Shows the semantic card border. |
| `layout` | default · funding · notice · featured · compact · summary · carousel | `default` | Selects the default/funding Card layout or a notice, featured, compact, summary or carousel WalletActionCard. |
| `gap` | default · none | `default` | Join adjacent media and content without a gap. |
| `leading` | object |  | WalletActionCard leading icon. |

Callbacks: `onPress`.

## States and variants

`default` · `primary` · `secondary` · `bordered` · `interactive` · `media` · `footer` · `padding-md` · `padding-lg` · `padding-none` · `funding` · `funding-revolut` · `sectioned`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**wallet-action**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-card-medium` → `VpRadius.cardMedium` | 20px |
| `radius` | compact | `radius-list-group` → `VpRadius.listGroup` | 14px |
| `padding-inline` | default | `space-surface-inline-inset` → `VpSpace.surfaceInlineInset` | 14px |
| `padding-block` | compact | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |
| `gap` | default | `space-inline-lg` → `VpSpace.inlineLg` | 12px |
| `gap` | compact | `space-inline-md` → `VpSpace.inlineMd` | 8px |
| `gap` | featured | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `width` | carousel | `x-card-carousel-width` → private constant | 160px |

**wallet-leading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `size` | default | `size-control-md` → `VpSize.controlMd` | 40px |
| `radius` | default | `radius-control-round` → `VpRadius.controlRound` | 10000px |
| `icon-size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |
| `size` | compact | `x-card-compact-leading` → private constant | 34px |
| `radius` | compact | `radius-control-option` → `VpRadius.controlOption` | 10px |
| `icon-size` | compact | `x-card-compact-glyph` → private constant | 17px |

**wallet-title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | compact | `x-card-compact-title` → private constant | 13px |
| `text` | line | `x-card-compact-leading-factor` → private constant | {number.1-25} |
| `text` | featured | `type-product-bold` → `VpType.productBold` | Inter 14px/20px · weight 700 · dark Inter 14px/20px · weight 700 · gsm Google Sans Flex 14px/20px · weight 700 |

**wallet-description**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text` | compact | `type-caption-s` → `VpType.captionS` | Inter 10px/16px · weight 600 · dark Inter 10px/16px · weight 600 · gsm Google Sans Flex 10px/16px · weight 600 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `padding-inline` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-block` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `radius` | default | `radius-card` → `VpRadius.card` | 28px |
| `fill` | secondary | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `padding-inline` | padding-lg | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `padding-block` | padding-lg | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `stroke-width` | bordered | `size-surface-stroke` → `VpSize.surfaceStroke` | 1px |
| `stroke` | bordered | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `gap` | funding | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `radius` | funding | `radius-list-group` → `VpRadius.listGroup` | 14px |
| `radius` | funding-revolut | `radius-field` → `VpRadius.field` | 16px |
| `gap` | sectioned | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `radius` | sectioned | `radius-surface-inset` → `VpRadius.surfaceInset` | 12px |
| `shadow` | sectioned | `elevation-small` → `VpShadow.elevationSmall` | 0 color #0000001a, offsetX 0px, offsetY 1px, blur 3px, spread 0px, 1 color #0000001a, offsetX 0px, offsetY 1px, blur 2px, spread -1px |

**media**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `radius` | default | `radius-card` → `VpRadius.card` | 28px |
| `gap` | padding-lg | `space-stack-lg` → `VpSpace.stackLg` | 16px |

**header**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `gap` | sectioned | `space-inline-md` → `VpSpace.inlineMd` | 8px |

**description**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text-color` | sectioned | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text` | sectioned | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | sectioned | `space-section-gap` → `VpSpace.sectionGap` | 24px |

**title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | sectioned | `type-title-s` → `VpType.titleS` | Inter 16px/24px · weight 600 · dark Inter 16px/24px · weight 600 · gsm Google Sans Flex 16px/24px · weight 600 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| heading title ↔ description | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| content ↔ content | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| compact frame ↔ content | 3 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| regular frame ↔ content | 3 | `space-stack-lg` → `VpSpace.stackLg` | 16px |

## Usage rules

- **khi-dung** (bắt buộc) Mỗi thẻ chỉ nói về một chủ đề hoặc một luồng, gom các thông tin liên quan.
- **thay-bang** Không ép nội dung vào thẻ khi khoảng trống, tiêu đề hay đường kẻ đã đủ rõ. — [section](./section.md), [divider](./divider.md)
- **ghep** Thẻ bấm được cả khối thì bên trong không có nút hay link khác. — [button](./button.md), [text-button](./text-button.md)
- **ghep** Mỗi thẻ chỉ một nút chính, không quá nhiều nút hay link. — [button](./button.md)
- **noi-dung** Tiêu đề thẻ nói rõ thẻ để làm gì và không trùng với thẻ khác.
- **khac** Use existing semantic surface and card spacing/radius contract; no generic shadcn shadow/border.

## Relations

- composition → [button](./button.md), [text-button](./text-button.md)
- use-instead → [divider](./divider.md), [section](./section.md)
- used by (composition) ← [button](./button.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-spacing-proximity (see ../README.md).

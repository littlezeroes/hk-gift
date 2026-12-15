# Section (`section`)

Group a titled section with an optional trailing action and directional content.

Group: Interface elements · tier: composite · architecture checks 13/13 · reference picture: [section.png](./section.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `heading` | no |  |
| `title` | no |  |
| `action` | no |  |
| `content` | no |  |
| `card` | no |  |
| `card-title` | no |  |
| `page` | no |  |
| `page-heading` | no |  |
| `page-prefix` | no |  |
| `page-title` | no |  |
| `page-content` | no |  |
| `inner-content` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `title` | string |  | Optional section heading. |
| `actionLabel` | string |  | Label for the default trailing text action. |
| `action` | object |  | Custom trailing action that replaces the default text action. |
| `paddingTop` | boolean | `true` | Adds the standard section inset above the content. |
| `paddingBottom` | boolean | `true` | Adds the standard section inset below the content. |
| `direction` | vertical · horizontal | `vertical` | Direction of the section content layout. |
| `surface` | wallet · payment · club |  | Native Section preset. Membership retains its grouped cards. Wallet and payment expose cards and page sections. |
| `variant` | card · page | `card` | Native sections group children in a padded card or lay them out beside a page header. |
| `titlePrefix` | object |  | Optional 20-point icon before a native page title. |
| `layout` | vertical · horizontal | `vertical` | Direction of the native content slot. |
| `actionIcon` | object |  | Optional trailing glyph beside a wallet page action. |

Callbacks: `onActionPress`.

## States and variants

`title` · `no-title` · `action` · `vertical` · `horizontal` · `padding-disabled` · `card` · `page` · `club` · `payment` · `wallet`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-block` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |

**heading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `gap` | page | `space-inline-md` → `VpSpace.inlineMd` | 8px |

**title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-width` | default | `size-surface-stroke` → `VpSize.surfaceStroke` | 1px |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |

**card**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-card` → `VpRadius.card` | 28px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `padding-inline` | default | `space-card-padding` → `VpSpace.cardPadding` | 16px |

**card-title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-caption-m-caps` → `VpType.captionMCaps` | Inter 12px/20px · weight 500 · dark Inter 12px/20px · weight 500 · gsm Google Sans Flex 12px/20px · weight 500 |
| `text` | club | `type-control-caption` → `VpType.controlCaption` | Inter 12px/16px · weight 500 · dark Inter 12px/16px · weight 500 · gsm Google Sans Flex 12px/16px · weight 500 |
| `text` | weight | `type-title-s` → `VpType.titleS` | Inter 16px/24px · weight 600 · dark Inter 16px/24px · weight 600 · gsm Google Sans Flex 16px/24px · weight 600 |
| `text` | tracking | `type-surface-caption` → `VpType.surfaceCaption` | Inter 12px/20px · weight 600 · spacing 0.6px · dark Inter 12px/20px · weight 600 · spacing 0.6px · gsm Google Sans Flex 12px/20px · weight 600 · spacing 0.6px |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |

**page-prefix**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |
| `height` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `padding-block` | default | `space-stack-xs` → `VpSpace.stackXs` | 4px |

**page-title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text` | default | `type-title-s` → `VpType.titleS` | Inter 16px/24px · weight 600 · dark Inter 16px/24px · weight 600 · gsm Google Sans Flex 16px/24px · weight 600 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| title ↔ action | 2 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| heading ↔ content | 3 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| section boundary ↔ content | 4 | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| screen edge ↔ content | frame | `space-screen-inset` → `VpSpace.screenInset` | 22px |

## Usage rules

- **khi-dung** (bắt buộc) Nhóm nội dung có tiêu đề dùng khối nhóm dạng trang.

## Relations

- used by (use-instead) ← [card](./card.md)
- used by (related-to) ← [divider](./divider.md)
- used by (composition) ← [inform-message](./inform-message.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-spacing-proximity (see ../README.md).

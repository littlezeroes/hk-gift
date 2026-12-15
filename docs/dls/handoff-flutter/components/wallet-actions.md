# WalletActions (`wallet-actions`)

Render wallet shortcuts, the compact VinClub balance action, and the full-width membership CTA.

Group: Actions · tier: composite · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `button` | no |  |
| `strong` | no |  |
| `small` | no |  |
| `membership-action` | no |  |
| `membership-balance` | no |  |
| `balance-label` | no |  |
| `balance-value` | no |  |
| `pocket-button` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `items` | array |  | Existing TypeScript signature: WalletAction[]. |
| `label` | string |  | MembershipWalletButton caption, such as VinPay or Ví VinClub. |
| `balance` | string |  | Localized balance in MembershipWalletButton. |
| `trailingIcon` | object |  | MembershipWalletButton icon slot, rendered at size-product-small-icon. |
| `disabled` | boolean |  | Native availability of the membership action. |
| `variant` | primary · reward · inline · claim |  | MembershipActionButton layout, type and height. |
| `appearance` | pocket · home | `pocket` | WalletRoundAction selects the pocket label or the home shortcut label. |

## States and variants

`default` · `membership-default` · `membership-disabled` · `membership-poster` · `membership-balance` · `pocket-action` · `home-action`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**membership-action**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-control-lg` → `VpSize.controlLg` | 48px |
| `radius` | default | `radius-action-feature` → `VpRadius.actionFeature` | 24px |
| `text` | default | `type-home-membership-action` → `VpType.homeMembershipAction` | Inter 15px/24px · weight 600 · dark Inter 15px/24px · weight 600 · gsm Google Sans Flex 15px/24px · weight 600 |
| `fill` | default | `color-background-contextual-black` → `VpColors.backgroundContextualBlack` | #080808 |
| `text-color` | default | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `fill` | poster | `color-background-contextual-white` → `VpColors.backgroundContextualWhite` | #ffffff |
| `text-color` | poster | `color-component-vinclub-home-ink` → `VpColors.componentVinclubHomeInk` | #1f1a18 |
| `height` | reward | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `height` | inline | `size-chip-md` → `VpSize.chipMd` | 36px |
| `radius` | reward | `radius-action-panel` → `VpRadius.actionPanel` | 22px |
| `radius` | inline | `radius-action-tile` → `VpRadius.actionTile` | 18px |
| `fill` | claim | `color-component-vinclub-membership-gold-accent` → `VpColors.componentVinclubMembershipGoldAccent` | #f6d67e |
| `fill` | dark | `color-component-vinclub-home-ink-surface` → `VpColors.componentVinclubHomeInkSurface` | #1f1a18 |
| `text` | reward | `type-home-reward-action` → `VpType.homeRewardAction` | Inter 14px/24px · weight 600 · dark Inter 14px/24px · weight 600 · gsm Google Sans Flex 14px/24px · weight 600 |
| `text` | inline | `type-home-inline-action` → `VpType.homeInlineAction` | Inter 13px/24px · weight 600 · dark Inter 13px/24px · weight 600 · gsm Google Sans Flex 13px/24px · weight 600 |
| `gap` | claim | `space-item-content-gap` → `VpSpace.itemContentGap` | 14px |
| `gap` | reward | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-inline` | inline | `space-card-padding` → `VpSpace.cardPadding` | 16px |

**membership-balance**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `radius` | default | `radius-card-compact` → `VpRadius.cardCompact` | 16px |
| `gap` | default | `space-detail-gap` → `VpSpace.detailGap` | 2px |
| `padding-block` | default | `space-detail-stack` → `VpSpace.detailStack` | 6px |
| `padding-inline` | leading | `space-inline-lg` → `VpSpace.inlineLg` | 12px |
| `padding-inline` | trailing | `space-inline-md` → `VpSpace.inlineMd` | 8px |
| `shadow` | offset | `x-wallet-actions-shadow-offset` → private constant | 1px |
| `shadow` | blur | `x-wallet-actions-shadow-blur` → private constant | 2px |
| `shadow` | ink | `color-component-vinclub-home-shadow` → `VpColors.componentVinclubHomeShadow` | #1f1a18 |

**balance-label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-home-wallet-label` → `VpType.homeWalletLabel` | Inter 10px/12px · weight 400 · dark Inter 10px/12px · weight 400 · gsm Google Sans Flex 10px/12px · weight 400 |
| `text-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |

**balance-value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-home-wallet-balance` → `VpType.homeWalletBalance` | Inter 12px/16px · weight 600 · dark Inter 12px/16px · weight 600 · gsm Google Sans Flex 12px/16px · weight 600 |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

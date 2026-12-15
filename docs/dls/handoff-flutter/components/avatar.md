# Avatar (`avatar`)

Identify a person with an image or fallback.

Group: Indicator · tier: base · architecture checks 13/13 · reference picture: [avatar.png](./avatar.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `image` | no |  |
| `fallback` | no |  |
| `badge` | no |  |
| `group` | no |  |
| `group-count` | no |  |
| `recipient` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `size` | default · sm · lg · inline · compact · profile | `default` | Avatar supports default, sm and lg. RecipientAvatar supports default, inline, compact and profile. |
| `presentation` | control · surface | `control` | SurfaceAvatar and SurfaceAvatarGroup use the page tone between group members. In a mixed-size group the count follows the small members. |
| `variant` | default · bank | `default` | RecipientAvatar uses the bank destination treatment for bank transfers. |
| `initials` | string |  | Initials displayed by RecipientAvatar. |

## States and variants

`default` · `sm` · `lg` · `image` · `fallback` · `badge` · `group` · `group-count`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-avatar-md` → `VpSize.avatarMd` | 32px |
| `size` | sm | `size-avatar-sm` → `VpSize.avatarSm` | 24px |
| `size` | lg | `size-avatar-lg` → `VpSize.avatarLg` | 40px |
| `radius` | default | `radius-media-round` → `VpRadius.mediaRound` | 10000px |

**fallback**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `text` | default | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `text` | sm | `type-control-caption` → `VpType.controlCaption` | Inter 12px/16px · weight 500 · dark Inter 12px/16px · weight 500 · gsm Google Sans Flex 12px/16px · weight 500 |
| `text-color` | default | `color-component-control-muted-foreground` → `VpColors.componentControlMutedForeground` | #737373 · dark #737373 · gsm #828b8c |
| `radius` | default | `radius-action-pill` → `VpRadius.actionPill` | 10000px |
| `text-color` | surface | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |

**badge**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-inverse-strong` → `VpColors.backgroundInverseStrong` | #1f1f1f · dark #ffffff · gsm #2dccd3 |
| `text-color` | default | `color-foreground-inverse` → `VpColors.foregroundInverse` | #ffffff · dark #080808 · gsm #ffffff |
| `radius` | default | `radius-media-round` → `VpRadius.mediaRound` | 10000px |
| `stroke-width` | default | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `stroke` | default | `color-component-control-background` → `VpColors.componentControlBackground` | #ffffff · dark #121212 · gsm #ffffff |
| `size` | default | `size-avatar-badge-md` → `VpSize.avatarBadgeMd` | 10px |
| `size` | sm | `size-avatar-badge-sm` → `VpSize.avatarBadgeSm` | 8px |
| `size` | lg | `size-avatar-badge-lg` → `VpSize.avatarBadgeLg` | 12px |
| `icon-size` | default | `size-avatar-badge-sm` → `VpSize.avatarBadgeSm` | 8px |
| `stroke` | surface | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |

**group**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-avatar-overlap` → `VpSpace.avatarOverlap` | 8px |
| `stroke-width` | default | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `stroke` | default | `color-component-control-background` → `VpColors.componentControlBackground` | #ffffff · dark #121212 · gsm #ffffff |
| `stroke` | surface | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |

**group-count**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-avatar-md` → `VpSize.avatarMd` | 32px |
| `size` | sm | `size-avatar-sm` → `VpSize.avatarSm` | 24px |
| `size` | lg | `size-avatar-lg` → `VpSize.avatarLg` | 40px |
| `icon-size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |
| `icon-size` | sm | `size-icon-xs` → `VpSize.iconXs` | 12px |
| `icon-size` | lg | `size-icon-md` → `VpSize.iconMd` | 20px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `text` | default | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `text-color` | default | `color-component-control-muted-foreground` → `VpColors.componentControlMutedForeground` | #737373 · dark #737373 · gsm #828b8c |
| `radius` | default | `radius-media-round` → `VpRadius.mediaRound` | 10000px |
| `stroke` | default | `color-component-control-background` → `VpColors.componentControlBackground` | #ffffff · dark #121212 · gsm #ffffff |
| `stroke-width` | default | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `stroke` | surface | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |

**recipient**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-avatar` → `VpSize.avatar` | 44px |
| `size` | inline | `x-avatar-recipient-inline` → private constant | 20px |
| `size` | compact | `size-avatar-md` → `VpSize.avatarMd` | 32px |
| `size` | profile | `x-avatar-recipient-profile` → private constant | 48px |
| `text` | profile | `x-avatar-recipient-profile-type` → private constant | 15px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `fill` | bank | `color-component-transfer-destination-bank-fill` → `VpColors.componentTransferDestinationBankFill` | #eef2ff |
| `text-color` | bank | `color-component-transfer-destination-bank-ink` → `VpColors.componentTransferDestinationBankInk` | #4f46e5 |
| `text` | default | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text` | initials | `type-product-bold` → `VpType.productBold` | Inter 14px/20px · weight 700 · dark Inter 14px/20px · weight 700 · gsm Google Sans Flex 14px/20px · weight 700 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| avatar overlap ↔ control | 0 | `space-avatar-overlap` → `VpSpace.avatarOverlap` | 8px |

## Relations

- used by (composition) ← [bank-logo](./bank-logo.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

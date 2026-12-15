# Badge (`badge`)

Communicate passive status with Badge or compact label, number and dot BadgeIndicator.

Group: Indicator · tier: base · architecture checks 13/13 · reference picture: [badge.png](./badge.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `dot` | no |  |
| `indicator` | no |  |
| `destination` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `variant` | default · success · warning · danger · info | `default` | Selects the status palette. |
| `dot` | boolean | `false` | Adds a leading status dot. |
| `type` | label · number · dot | `dot` | BadgeIndicator only; null retains legacy CVA behavior. |
| `outline` | boolean | `false` | BadgeIndicator only; on-surface outline ring. |
| `destination` | wallet · bank |  | DestinationBadge only. Selects the wallet or bank recipient identity. |
| `presentation` | compact · detected · hint | `compact` | DestinationBadge only. Selects the row label, resolved account badge or search hint. |
| `surface` | club · payment |  | Applies the native membership or payment status palette supplied by the host theme. |

## States and variants

`default` · `success` · `warning` · `danger` · `info` · `dot` · `indicator-label` · `indicator-number` · `indicator-dot` · `indicator-outline` · `destination-wallet` · `destination-bank` · `destination-compact` · `destination-detected` · `destination-hint`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-badge` → `VpSize.badge` | 22px |
| `padding-inline` | default | `space-badge-inset` → `VpSpace.badgeInset` | 8px |
| `radius` | default | `radius-chip` → `VpRadius.chip` | 10000px |
| `text` | default | `type-control-caption` → `VpType.controlCaption` | Inter 12px/16px · weight 500 · dark Inter 12px/16px · weight 500 · gsm Google Sans Flex 12px/16px · weight 500 |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `text-color` | default | `color-component-control-foreground` → `VpColors.componentControlForeground` | #080808 · dark #fdfdfd · gsm #080808 |
| `fill` | success | `color-background-contextual-success-subtle` → `VpColors.backgroundContextualSuccessSubtle` | #f1f8ea · dark #253525 · gsm #eefbf2 |
| `text-color` | success | `color-foreground-success` → `VpColors.foregroundSuccess` | #296b4d · dark #b3d8a9 · gsm #29bd4e |
| `fill` | warning | `color-background-contextual-warning-subtle` → `VpColors.backgroundContextualWarningSubtle` | #fff4dd · dark #40311d · gsm #fbf8ed |
| `text-color` | warning | `color-foreground-warning` → `VpColors.foregroundWarning` | #77520e · dark #e4cf9a · gsm #8b6f1d |
| `fill` | danger | `color-background-contextual-danger-subtle` → `VpColors.backgroundContextualDangerSubtle` | #fff2ec · dark #49251f · gsm #fbf2ee |
| `text-color` | danger | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `fill` | info | `color-background-contextual-info-subtle` → `VpColors.backgroundContextualInfoSubtle` | #eff6ff · dark #162456 · gsm #eff6ff |
| `text-color` | info | `color-foreground-info` → `VpColors.foregroundInfo` | #1e3a8a · dark #60a5fa · gsm #155dfc |

**dot**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-badge-dot` → `VpSize.badgeDot` | 6px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `fill` | default | `color-component-control-foreground` → `VpColors.componentControlForeground` | #080808 · dark #fdfdfd · gsm #080808 |
| `fill` | success | `color-background-contextual-success` → `VpColors.backgroundContextualSuccess` | #296b4d · dark #b3d8a9 · gsm #29bd4e |
| `fill` | warning | `color-background-contextual-warning` → `VpColors.backgroundContextualWarning` | #f59e0b · dark #fbbf24 · gsm #d2a92d |
| `fill` | danger | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `fill` | info | `color-background-contextual-info` → `VpColors.backgroundContextualInfo` | #2b7fff · dark #4c94f8 · gsm #2b7fff |

**indicator**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-component-control-foreground-danger` → `VpColors.componentControlForegroundDanger` | #eb002b · dark #ef3355 · gsm #d3492d |
| `text-color` | default | `color-foreground-inverse` → `VpColors.foregroundInverse` | #ffffff · dark #080808 · gsm #ffffff |
| `text` | default | `type-caption-s` → `VpType.captionS` | Inter 10px/16px · weight 600 · dark Inter 10px/16px · weight 600 · gsm Google Sans Flex 10px/16px · weight 600 |
| `height` | indicator-label | `size-badge-indicator` → `VpSize.badgeIndicator` | 16px |
| `padding-inline` | indicator-label | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `min-width` | indicator-number | `size-badge-indicator` → `VpSize.badgeIndicator` | 16px |
| `size` | indicator-dot | `size-badge-indicator-dot` → `VpSize.badgeIndicatorDot` | 8px |
| `stroke-width` | indicator-outline | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `stroke` | indicator-outline | `color-border-on-surface` → `VpColors.borderOnSurface` | #ffffff · dark #080808 · gsm #ffffff |

**destination**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | destination-wallet | `color-component-transfer-destination-wallet-fill` → `VpColors.componentTransferDestinationWalletFill` | #fff0f2 |
| `text-color` | destination-wallet | `color-component-transfer-destination-wallet-ink` → `VpColors.componentTransferDestinationWalletInk` | #e31837 |
| `fill` | destination-bank | `color-component-transfer-destination-bank-fill` → `VpColors.componentTransferDestinationBankFill` | #eef2ff |
| `text-color` | destination-bank | `color-component-transfer-destination-bank-ink` → `VpColors.componentTransferDestinationBankInk` | #4f46e5 |
| `radius` | default | `radius-chip` → `VpRadius.chip` | 10000px |
| `text` | default | `type-transfer-destination-compact` → `VpType.transferDestinationCompact` | Inter 11px/16.5px · weight 700 · dark Inter 11px/16.5px · weight 700 · gsm Google Sans Flex 11px/16.5px · weight 700 |
| `text` | destination-hint | `type-transfer-destination-hint` → `VpType.transferDestinationHint` | Inter 13px/19.5px · weight 600 · dark Inter 13px/19.5px · weight 600 · gsm Google Sans Flex 13px/19.5px · weight 600 |
| `padding-inline` | default | `space-badge-inset` → `VpSpace.badgeInset` | 8px |
| `padding-block` | default | `space-detail-gap` → `VpSpace.detailGap` | 2px |
| `padding-inline` | destination-detected | `space-badge-detected-inset` → `VpSpace.badgeDetectedInset` | 10px |
| `padding-block` | destination-detected | `space-stack-xs` → `VpSpace.stackXs` | 4px |
| `padding-inline` | destination-hint | `space-chip-inset` → `VpSpace.chipInset` | 12px |
| `padding-block` | destination-hint | `space-detail-stack` → `VpSpace.detailStack` | 6px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| badge inset ↔ control | 0 | `space-badge-inset` → `VpSpace.badgeInset` | 8px |
| inline xs ↔ control | 0 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

## Usage rules

- **khi-dung** Chỉ gắn huy hiệu khi trạng thái thật sự quan trọng; hạn chế huy hiệu cảnh báo và lỗi.
- **khi-dung** Dùng huy hiệu trạng thái khi một thứ có nhiều trạng thái và người dùng cần biết nó đang ở đâu.
- **khi-dung** Đang lọc thì hiện số nhóm bộ lọc đang áp dụng trên nút icon lọc. — [icon-button](./icon-button.md)
- **ghep** (bắt buộc) Đặt huy hiệu sát thứ nó mô tả; trên icon thì ở góc trên bên phải, không đè lên icon. — [icon-button](./icon-button.md)
- **trang-thai** Xem xong nội dung liên quan thì số trên huy hiệu cập nhật hoặc huy hiệu biến mất.
- **truy-cap** (bắt buộc) Không báo trạng thái chỉ bằng màu; luôn kèm chữ hoặc icon, màu đủ tương phản.
- **noi-dung** (bắt buộc) Chỉ dùng các kiểu huy hiệu có sẵn, không tự chế; cùng trạng thái giữ cùng màu ở mọi nơi.
- **noi-dung** Số trên huy hiệu ngắn, tối đa 3–4 ký tự kể cả dấu +.
- **noi-dung** Chữ trên huy hiệu ngắn (1–2 từ), mô tả trạng thái đã có, không dùng động từ ra lệnh.

## Relations

- composition → [icon-button](./icon-button.md)
- related-to → [icon-button](./icon-button.md)
- used by (related-to) ← [item-list](./item-list.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

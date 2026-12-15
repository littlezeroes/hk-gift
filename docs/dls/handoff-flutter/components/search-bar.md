# SearchBar (`search-bar`)

Enter and clear a search query.

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [search-bar.png](./search-bar.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `leading` | yes |  |
| `search-glyph` | no | [icon](./icon.md) |
| `value` | yes |  |
| `input` | yes |  |
| `preview-caret` | no | [input-caret](./input-caret.md) |
| `clear` | no |  |
| `clear-glyph` | no | [clear-icon](./clear-icon.md) |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `value` | string |  | Controlled search query. |
| `placeholder` | string | `Search` | Prompt shown when the query is empty. |
| `appearance` | default · transfer-compact · transfer-recipient | `default` | Uses the standard search bar or the compact transfer sheet treatments. |
| `trailing` | object |  | Optional content beside the search field in the core compatibility composition. |
| `action` | object |  | Action shown inside the field while the query is empty. |
| `glass` | boolean | `false` | Apply the glass material to the field. |
| `closeLabel` | string | `Đóng tìm kiếm` | Accessible label for the glass row close button. |
| `rowClassName` | string |  | Compatibility classes on the glass row. |
| `rowProps` | object |  | Native attributes on the glass row. |

Callbacks: `onChange`, `onClear`, `onClose`.

## States and variants

`empty` · `focus` · `typing` · `filled` · `disabled` · `read-only` · `placeholder` · `easing`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `radius` | default | `radius-chip` → `VpRadius.chip` | 10000px |
| `fill` | default | `color-component-background-search` → `VpColors.componentBackgroundSearch` | #f3f3f3 · dark #171717 · gsm #eef1f2 |
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-inline` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `motion` | default | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `stroke-width` | focus | `x-search-bar-focus-stroke` → private constant | 2px |
| `stroke` | focus | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `gap` | transfer | `space-item-gap-compact` → `VpSpace.itemGapCompact` | 10px |
| `padding-block` | transfer | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |
| `padding-inline` | transfer | `space-surface-inline-inset` → `VpSpace.surfaceInlineInset` | 14px |
| `padding-block` | transfer-recipient | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `radius` | transfer | `radius-surface-inset` → `VpRadius.surfaceInset` | 12px |
| `fill` | transfer | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `gap` | trailing | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-inline` | action | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `gap` | action | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `height` | glass | `size-inputs-search-dock` → `VpSize.inputsSearchDock` | 64px |
| `gap` | glass | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-block` | glass | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |

**leading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `icon-size` | transfer-recipient | `size-product-status-badge` → `VpSize.productStatusBadge` | 18px |

**search-glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |

**value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-text` → `VpType.inputText` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |

**input**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-text` → `VpType.inputText` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `opacity` | default | `x-search-bar-input-opacity` → private constant | {number.1} |
| `text-color` | placeholder | `color-foreground-placeholder` → `VpColors.foregroundPlaceholder` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text` | transfer | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text` | transfer-recipient | `type-home-membership-action` → `VpType.homeMembershipAction` | Inter 15px/24px · weight 600 · dark Inter 15px/24px · weight 600 · gsm Google Sans Flex 15px/24px · weight 600 |
| `text` | transfer-weight | `type-title-xs-subtle` → `VpType.titleXsSubtle` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `gap` | transfer-recipient | `space-detail-gap` → `VpSpace.detailGap` | 2px |

**clear**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |
| `icon-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `icon-size` | transfer | `size-chip-close` → `VpSize.chipClose` | 14px |
| `fill` | glass | `color-background-contextual-overlay-evaluated` → `VpColors.backgroundContextualOverlayEvaluated` | #ffffff99 · dark #1e1e1e99 · gsm #ffffff99 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| root edge ↔ content | 3 | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| icon ↔ input ↔ clear | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Usage rules

- **khi-dung** Chỉ đặt ô tìm kiếm khi có nhiều mục; ít dữ liệu, nhìn một lần là thấy thì không cần.
- **ghep** Ô tìm người nhận có nút 'Dán' bên trong.
- **ghep** (bắt buộc) Hiển thị action khi ô tìm kiếm trống.
- **noi-dung** (bắt buộc) Placeholder bắt đầu bằng 'Tìm kiếm' rồi nói rõ tìm gì.

## Relations

- used by (related-to) ← [feedback-state](./feedback-state.md)
- used by (composition) ← [tab](./tab.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target, R-spacing-proximity (see ../README.md).

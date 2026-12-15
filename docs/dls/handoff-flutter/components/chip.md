# Chip (`chip`)

Select or dismiss a compact filter.

Group: Selections · tier: base · architecture checks 13/13 · reference picture: [chip.png](./chip.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `leading` | no |  |
| `label` | yes |  |
| `close` | no |  |
| `close-glyph` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `variant` | filled · outline | `filled` | Selects a filled or outlined surface. |
| `size` | sm · md | `md` | Selects the compact or regular height. |
| `selected` | boolean | `false` | Inverts the chip to show selection. MembershipFilterChip exposes the same selected prop for the VinClub feed. |
| `icon` | object |  | Optional leading React node. |
| `presentation` | control · surface | `control` | Selects the control or page-surface palette. |
| `closeIcon` | object |  | Optional dismiss glyph supplied through the existing close slot. |

Callbacks: `onClose`, `onPress`.

## States and variants

`default` · `filled` · `outline` · `selected` · `focus-visible` · `disabled` · `sm` · `md` · `membership-filter`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `radius` | default | `radius-chip` → `VpRadius.chip` | 10000px |
| `padding-inline` | default | `space-chip-inset` → `VpSpace.chipInset` | 12px |
| `text` | default | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `motion` | default | `motion-control-duration` → `VpMotion.motionControlDuration` | 150ms |
| `motion` | selected | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `height` | sm | `size-chip-sm` → `VpSize.chipSm` | 28px |
| `height` | md | `size-chip-md` → `VpSize.chipMd` | 36px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `text-color` | default | `color-component-control-foreground` → `VpColors.componentControlForeground` | #080808 · dark #fdfdfd · gsm #080808 |
| `fill` | selected | `color-component-control-foreground` → `VpColors.componentControlForeground` | #080808 · dark #fdfdfd · gsm #080808 |
| `text-color` | selected | `color-component-control-background` → `VpColors.componentControlBackground` | #ffffff · dark #121212 · gsm #ffffff |
| `stroke` | outline | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `stroke-width` | outline | `size-selection-stroke` → `VpSize.selectionStroke` | 1px |
| `stroke` | focus-visible | `color-component-control-ring` → `VpColors.componentControlRing` | #080808 · dark #ffffff · gsm #2dccd3 |
| `stroke-width` | focus-visible | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `fill` | focus-visible | `color-background-contextual-white` → `VpColors.backgroundContextualWhite` | #ffffff |
| `fill` | surface-selected | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `stroke` | surface-selected | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `padding-block` | membership-filter | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-inline` | membership-filter | `space-surface-inline-inset` → `VpSpace.surfaceInlineInset` | 14px |
| `radius` | membership-filter | `radius-action-tile` → `VpRadius.actionTile` | 18px |
| `text` | membership-filter | `type-home-inline-action` → `VpType.homeInlineAction` | Inter 13px/24px · weight 600 · dark Inter 13px/24px · weight 600 · gsm Google Sans Flex 13px/24px · weight 600 |
| `text` | membership-weight | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |

**leading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |

**close**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |

**close-glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-chip-close` → `VpSize.chipClose` | 14px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text-color` | surface-selected | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| chip inset ↔ control | 0 | `space-chip-inset` → `VpSpace.chipInset` | 12px |
| inline sm ↔ control | 0 | `space-inline-sm` → `VpSpace.inlineSm` | 6px |

## Usage rules

- **khi-dung** Trong luồng thanh toán, chip là lối tắt chạm một lần (như gợi ý số tiền), không phải bộ lọc.
- **thay-bang** Bước tiếp, quay lại hay mở trang khác dùng nút, không dùng chip. — [button](./button.md)
- **noi-dung** Nhãn chip ngắn, dưới 20 ký tự; chip lọc dùng danh từ, tránh câu phủ định.
- **noi-dung** Chip gợi ý số tiền ghi số có dấu chấm, không kèm chữ đ, ví dụ 100.000. — [payment-amount](./payment-amount.md)

## Relations

- related-to → [payment-amount](./payment-amount.md)
- use-instead → [button](./button.md)
- used by (composition) ← [segment-tab](./segment-tab.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

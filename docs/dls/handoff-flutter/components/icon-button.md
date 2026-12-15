# IconButton (`icon-button`)

Trigger an action represented by one icon.

Group: Actions · tier: base · architecture checks 13/13 · reference picture: [icon-button.png](./icon-button.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `glyph` | no |  |
| `circle` | no |  |
| `brand-glyph` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `appearance` | plain · round · surface · history-back | `plain` | SurfaceIconButton treatment for an existing host glyph. |
| `glyphSize` | small · compact · medium · regular · large |  | Rendered size of a surface button SVG, independent of the touch target. |
| `icon` | object |  | back, close, or an existing Hugeicons glyph. |
| `label` | string |  | Required accessible name. |
| `shape` | plain · circle | `plain` | Selects the plain or circular surface. |
| `tone` | inherit · default · white · inverse | `inherit` | Selects the inherited, default, white or inverse (filled dark circle) icon treatment. |
| `size` | 44 · 24 | `44` | Selects the regular or compact target. |
| `iconSize` | number |  | Legacy glyph dimension override; retain for compatibility, new callers use the default. |

## States and variants

`default` · `plain` · `circle` · `white` · `disabled` · `focus-visible` · `compact` · `trailing` · `wallet-navigation` · `history-back` · `inverse`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | surface | `size-control-md` → `VpSize.controlMd` | 40px |
| `fill` | surface | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `size` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `padding-block` | default | `space-icon-button-block` → `VpSpace.iconButtonBlock` | 10px |
| `padding-inline` | default | `space-icon-button-leading` → `VpSpace.iconButtonLeading` | 8px |
| `padding-inline` | trailing | `space-icon-button-trailing` → `VpSpace.iconButtonTrailing` | 12px |
| `icon-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `icon-color` | white | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `padding-inline` | circle | `space-icon-button-circle` → `VpSpace.iconButtonCircle` | 4px |
| `radius` | circle | `radius-control-round` → `VpRadius.controlRound` | 10000px |
| `fill` | circle | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `size` | compact | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `icon-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `stroke-width` | focus-visible | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `stroke` | focus-visible | `color-foreground-info` → `VpColors.foregroundInfo` | #1e3a8a · dark #60a5fa · gsm #155dfc |
| `gap` | focus-visible | `size-icon-button-focus-offset` → `VpSize.iconButtonFocusOffset` | 2px |
| `radius` | history-back | `radius-action-panel` → `VpRadius.actionPanel` | 22px |
| `icon-color` | inverse | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |

**glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | small | `size-icon-sm` → `VpSize.iconSm` | 16px |
| `size` | compact-artwork | `x-icon-button-compact-artwork` → private constant | 18px |
| `size` | medium | `size-icon-md` → `VpSize.iconMd` | 20px |
| `size` | regular | `x-icon-button-regular-artwork` → private constant | 22px |
| `size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `size` | history-back | `x-icon-button-wallet-history-glyph` → private constant | 26px |

**circle**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | inverse | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `stroke` | inverse | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `fill` | inverse-disabled | `color-disabled-background` → `VpColors.disabledBackground` | #e5e5e5 · dark #525252 · gsm #e5e5e5 |
| `stroke` | inverse-disabled | `color-disabled-border` → `VpColors.disabledBorder` | #f5f5f5 · dark #343434 · gsm #f5f6f7 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| icon button block ↔ control | 0 | `space-icon-button-block` → `VpSpace.iconButtonBlock` | 10px |
| icon button circle ↔ control | 0 | `space-icon-button-circle` → `VpSpace.iconButtonCircle` | 4px |
| icon button leading ↔ control | 0 | `space-icon-button-leading` → `VpSpace.iconButtonLeading` | 8px |
| icon button trailing ↔ control | 0 | `space-icon-button-trailing` → `VpSpace.iconButtonTrailing` | 12px |

## Usage rules

- **khi-dung** (bắt buộc) Nút icon dùng icon quen thuộc, nghĩa rõ, nhìn là hiểu không cần chữ.
- **khi-dung** Dùng ít nút icon, chỉ cho việc phổ biến, dễ hiểu; không lạm dụng kiểu có nền.
- **khi-dung** Cặp nút tăng/giảm (vd. Số lượng): nút + là hành động chính, dùng nút tròn nền đen (tone inverse); nút − giữ nút tròn viền.
- **ghep** Icon thao tác trong một dòng (sao chép, ẩn/hiện, mở rộng, sửa) dùng nút icon cỡ 24. — [item-list](./item-list.md)
- **truy-cap** Nút icon có vùng chạm tối thiểu 44×44, kể cả khi nằm trong component khác.
- **noi-dung** Nút quay lại trên header dùng icon mũi tên quay lại, tên đọc là 'Quay lại'. — [header](./header.md)

## Relations

- composition → [item-list](./item-list.md)
- related-to → [header](./header.md)
- used by (composition) ← [badge](./badge.md), [header](./header.md), [template-result](./template-result.md)
- used by (related-to) ← [badge](./badge.md), [bottom-sheet](./bottom-sheet.md), [header](./header.md), [text-field](./text-field.md), [toast-bar](./toast-bar.md), [tooltip](./tooltip.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

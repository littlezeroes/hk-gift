# GlassBar (`glass-bar`)

Navigate between tabs using the existing glass navigation material.

Group: Actions · tier: composite · architecture checks 13/13 · reference picture: [glass-bar.png](./glass-bar.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `lens` | no |  |
| `menu` | yes |  |
| `tabs` | yes |  |
| `item` | yes |  |
| `icon` | yes |  |
| `label` | yes |  |
| `action-slot` | no |  |
| `action` | no |  |
| `action-background` | no |  |
| `action-icon` | no |  |
| `home` | no |  |
| `home-bar` | no |  |
| `floating` | no |  |
| `floating-item` | no |  |
| `floating-icon` | no |  |
| `floating-caption` | no |  |
| `floating-label` | no |  |
| `floating-position` | no |  |
| `floating-action` | no |  |
| `floating-action-icon` | no |  |
| `floating-fade` | no |  |
| `thumb` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `items` | array |  | Existing icon/activeIcon/label/value/href item records. |
| `activeItem` | string |  |  |
| `mainItem` | object |  | Existing Home main action: icon, accessibilityLabel, onPress, background and style. |
| `homeIndicator` | true · false · auto | `true` |  |
| `floating` | boolean | `false` |  |
| `layout` | fill · hug | `hug` | Fill shares available width; Hug keeps each position at its measured width. |
| `value` | string |  | HomeGlassBar selected value compatibility. |
| `reserveActionSpace` | boolean |  | Reserve the centered main-action position when its content is absent. |
| `surface` | wallet · payment |  | Named native floating presets preserve compact navigation without a safe-area footer. Bar items expose aria-current. |
| `bottomFade` | boolean | `false` | Shows the wallet content gradient behind the floating menu. |
| `presentation` | standard · vinclub | `standard` | VinClub presentation places the main action beside the tabs and shows a moving selection thumb; source: apps/vinclub/home-kit/react/glass-bar.tsx. |

Callbacks: `onItemChange`, `onChange`.

## States and variants

`selected` · `unselected` · `main-action` · `reserve-action-space` · `floating` · `safe-area` · `preview-home` · `focus-visible` · `fill` · `hug` · `native-wallet` · `native-payment` · `native-current` · `native-inactive` · `bottom-fade` · `vinclub`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `layout-screen-width` → `VpLayout.screenWidth` | 390px |
| `width` | vinclub | `size-surface-glass-maximum` → `VpSize.surfaceGlassMaximum` | 480px |
| `fill` | vinclub | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |

**menu**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-card-padding` → `VpSpace.cardPadding` | 16px |
| `padding-block` | default | `space-card-padding` → `VpSpace.cardPadding` | 16px |
| `gap` | vinclub | `space-inline-lg` → `VpSpace.inlineLg` | 12px |
| `padding-inline` | vinclub | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-block` | vinclub | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `gap` | bottom | `space-stack-lg` → `VpSpace.stackLg` | 16px |

**tabs**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `x-glass-bar-pill-radius` → private constant | 100px |
| `height` | default | `layout-glass-bar` → `VpLayout.glassBar` | 66px |
| `padding-inline` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-block` | default | `x-glass-bar-bar-block-inset` → private constant | 10px |
| `fill` | default | `color-background-contextual-overlay-evaluated` → `VpColors.backgroundContextualOverlayEvaluated` | #ffffff99 · dark #1e1e1e99 · gsm #ffffff99 |
| `shadow` | default | `elevation-glass` → `VpShadow.elevationGlass` | color #00000026, offsetX 0px, offsetY 0px, blur 40px, spread 0px |
| `padding-block` | vinclub | `space-detail-stack` → `VpSpace.detailStack` | 6px |
| `radius` | vinclub | `radius-card` → `VpRadius.card` | 28px |

**item**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-glass-bar-position-width` → private constant | 66px |
| `height` | default | `x-glass-bar-item-height` → private constant | 46px |
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `icon-color` | selected | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `icon-color` | unselected | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `stroke-width` | focus-visible | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `stroke` | focus-visible | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |

**icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-caption-s` → `VpType.captionS` | Inter 10px/16px · weight 600 · dark Inter 10px/16px · weight 600 · gsm Google Sans Flex 10px/16px · weight 600 |
| `text-color` | selected | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | unselected | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**action-slot**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-glass-bar-position-width` → private constant | 66px |
| `height` | default | `x-glass-bar-item-height` → private constant | 46px |

**action**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-glass-bar-item-height` → private constant | 46px |
| `radius` | default | `radius-input` → `VpRadius.input` | 12px |
| `fill` | default | `color-background-inverse-strong` → `VpColors.backgroundInverseStrong` | #1f1f1f · dark #ffffff · gsm #2dccd3 |
| `icon-color` | default | `color-foreground-inverse` → `VpColors.foregroundInverse` | #ffffff · dark #080808 · gsm #ffffff |
| `size` | vinclub | `layout-glass-bar` → `VpLayout.glassBar` | 66px |
| `radius` | vinclub | `radius-control-round` → `VpRadius.controlRound` | 10000px |

**action-icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-glass-bar-main-icon` → private constant | 32px |

**home**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `layout-home-indicator` → `VpLayout.homeIndicator` | 34px |
| `height` | vinclub | `size-home-indicator-frame` → `VpSize.homeIndicatorFrame` | 21px |

**home-bar**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-glass-bar-home-width` → private constant | 139px |
| `height` | default | `x-glass-bar-home-height` → private constant | 5px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**floating**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-width` | default | `size-surface-glass-minimum` → `VpSize.surfaceGlassMinimum` | 180px |
| `padding-inline` | default | `space-inline-md` → `VpSpace.inlineMd` | 8px |
| `padding-block` | default | `x-glass-bar-bar-block-inset` → private constant | 10px |
| `radius` | default | `radius-control-round` → `VpRadius.controlRound` | 10000px |
| `fill` | default | `color-background-contextual-overlay-evaluated` → `VpColors.backgroundContextualOverlayEvaluated` | #ffffff99 · dark #1e1e1e99 · gsm #ffffff99 |
| `shadow` | default | `elevation-sheet` → `VpShadow.elevationSheet` | color #00000026, offsetX 0px, offsetY 0px, blur 40px, spread 0px |
| `size` | blur | `size-surface-scrollbar` → `VpSize.surfaceScrollbar` | 10px |
| `gap` | bottom | `space-section-gap` → `VpSpace.sectionGap` | 24px |

**floating-item**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-glass-bar-position-width` → private constant | 66px |
| `height` | default | `x-glass-bar-item-height` → private constant | 46px |
| `gap` | default | `space-stack-xs` → `VpSpace.stackXs` | 4px |
| `opacity` | inactive | `x-glass-bar-inactive-opacity` → private constant | {number.0-5} |
| `text-color` | inactive | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | current | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `motion` | default | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |

**floating-label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-caption-s` → `VpType.captionS` | Inter 10px/16px · weight 600 · dark Inter 10px/16px · weight 600 · gsm Google Sans Flex 10px/16px · weight 600 |

**floating-icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |

**floating-action**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-inverse-strong` → `VpColors.backgroundInverseStrong` | #1f1f1f · dark #ffffff · gsm #2dccd3 |
| `icon-color` | default | `color-component-surface-on-action` → `VpColors.componentSurfaceOnAction` | #ffffff · dark #080808 · gsm #ffffff |
| `fill` | pressed | `color-component-surface-action-pressed` → `VpColors.componentSurfaceActionPressed` | #121212 · dark #fdfdfd · gsm #1d858b |
| `radius` | default | `radius-surface-inset` → `VpRadius.surfaceInset` | 12px |
| `stroke` | focus | `color-component-surface-ring` → `VpColors.componentSurfaceRing` | #080808 · dark #ececec · gsm #3a3f40 |

**floating-fade**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-surface-bottom-fade` → `VpSize.surfaceBottomFade` | 160px |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |

**thumb**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-surface-glass-thumb` → `VpSize.surfaceGlassThumb` | 52px |
| `radius` | default | `radius-surface-glass-thumb` → `VpRadius.surfaceGlassThumb` | 24px |
| `fill` | default | `color-background-contextual-overlay-btn` → `VpColors.backgroundContextualOverlayBtn` | #0a0a0a0d · dark #ffffff1a · gsm #0a0a0a0d |
| `motion` | default | `motion-surface-glass-thumb-duration` → `VpMotion.motionSurfaceGlassThumbDuration` | 320ms |
| `motion` | easing | `motion-surface-glass-thumb-easing` → `VpMotion.motionSurfaceGlassThumbEasing` | 0 0.22, 1 0.8, 2 0.22, 3 1 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| wrapper edge ↔ bar | frame | `space-card-padding` → `VpSpace.cardPadding` | 16px |
| bar edge ↔ positions (inline) | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| bar edge ↔ positions (block) | 1 | `x-glass-bar-bar-block-inset` → private constant | 10px |
| icon ↔ label | 0 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

## Usage rules

- **trang-thai** Thanh luôn hiện khi đi trong các khu vực, chỉ bị che bởi màn mở dạng modal; toast không đè lên thanh. — [toast-bar](./toast-bar.md)
- **noi-dung** Mục nào cũng có nhãn một đến hai chữ, không bị cắt, thu nhỏ hay ẩn.

## Relations

- related-to → [toast-bar](./toast-bar.md)
- used by (use-instead) ← [tab](./tab.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-icon-set, R-touch-target (see ../README.md).

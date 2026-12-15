# Header (`header`)

Present status, navigation, expanded title, optional search and tabs at the top of a screen.

Group: Navigation · tier: composite · architecture checks 13/13 · reference picture: [header.png](./header.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `status-bar` | no |  |
| `status-time` | no |  |
| `status-icons` | no |  |
| `status-signal` | no |  |
| `status-wifi` | no |  |
| `status-battery` | no |  |
| `status-battery-frame` | no |  |
| `status-battery-fill` | no |  |
| `status-battery-cap` | no |  |
| `row` | no |  |
| `leading` | no | [icon-button](./icon-button.md) |
| `title` | no |  |
| `title-text` | no |  |
| `trailing` | no | [icon-button](./icon-button.md) |
| `large-title` | no |  |
| `heading` | no |  |
| `description` | no |  |
| `search` | no |  |
| `search-field` | no |  |
| `search-icon` | no |  |
| `search-input` | no |  |
| `search-action` | no |  |
| `tabs` | no | [tab](./tab.md) |
| `center-control` | no |  |
| `navigation-button` | no |  |
| `preview-status` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `surface` | club · payment |  | StatusBar or named surface header preset supplies its native inset, title and tab treatment. |
| `variant` | default · large-title · large-title-28 · only-title · vp-header | `default` | Selects the navigation and expanded-title arrangement. |
| `background` | boolean | `true` | Shows the standard surface in the default text theme. |
| `showNavigationBar` | boolean | `true` | Shows the navigation row. |
| `textTheme` | default · white | `default` | Selects default or white foregrounds. |
| `title` | string |  | Sets the centered navigation title. |
| `largeTitle` | object |  | React node for expanded title. |
| `description` | object |  | React node below expanded title. |
| `leading` | object |  | Caller-owned accessible back control; minimum size-touch-target. |
| `trailing` | object |  | Caller-owned trailing action control. |
| `showSearch` | boolean | `false` | Shows the embedded search field. |
| `searchProps` | object |  | Inherited input props plus wrapperClassName, actionLabel and onAction. |
| `tabs` | array |  | Items with label and value. |
| `activeTab` | string |  | activeTab |
| `showStatusBar` | boolean | `true` | Shows the decorative system status bar. |
| `hostTypography` | boolean | `false` | Compatibility typography selection; prototype defaults true. |
| `aria-label` | string |  | Accessible name when visible text does not provide one. |
| `actionLabel` | string |  | SearchBar only: optional trailing action label. |
| `centerControl` | object |  | Control centered between the leading and trailing actions of the payment header. |
| `backLabel` | string | `Quay lại` | Accessible name for the navigation button. |
| `icon` | back · close | `back` | Navigation button glyph. |
| `backIcon` | object |  | Optional caller-provided navigation glyph. |
| `statusChrome` | object |  | Optional preview status chrome placed before the navigation row. |
| `assetBase` | string |  | HeaderStatusChrome only: base URL for preview status artwork. |

Callbacks: `onTabChange`, `onAction`, `onBack`.

## States and variants

`club` · `payment` · `default` · `large-title` · `large-title-28` · `only-title` · `vp-header` · `white` · `transparent` · `without-status-bar` · `without-navigation` · `search` · `tabs` · `description` · `centered` · `plain` · `centered-plain` · `embedded` · `trailing` · `placeholder` · `large-title-twenty-eight` · `host-default` · `host-large-title-twenty-eight` · `vinclub`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**heading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | club | `x-header-club-heading-tracking` → private constant | {number.0-016} |
| `text` | default | `type-header-title-l` → `VpType.headerTitleL` | Inter_600SemiBold 24px/32px · weight 600 · spacing -0.25px · dark Inter_600SemiBold 24px/32px · weight 600 · spacing -0.25px · gsm GoogleSansFlex_600SemiBold 24px/32px · weight 600 · spacing -0.25px |
| `text` | host-default | `type-title-l` → `VpType.titleL` | Inter 24px/32px · weight 600 · spacing -0.25px · dark Inter 24px/32px · weight 600 · spacing -0.25px · gsm Google Sans Flex 24px/32px · weight 600 · spacing -0.25px |
| `text` | large-title-twenty-eight | `type-header-title-xl` → `VpType.headerTitleXl` | Inter_600SemiBold 28px/40px · weight 600 · spacing -0.75px · dark Inter_600SemiBold 28px/40px · weight 600 · spacing -0.75px · gsm GoogleSansFlex_600SemiBold 28px/40px · weight 600 · spacing -0.75px |
| `text` | host-large-title-twenty-eight | `type-title-xl` → `VpType.titleXl` | Inter 28px/40px · weight 600 · spacing -0.75px · dark Inter 28px/40px · weight 600 · spacing -0.75px · gsm Google Sans Flex 28px/40px · weight 600 · spacing -0.75px |

**tabs**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `stroke-width` | club | `x-header-club-tab-stroke-scale` → private constant | {number.2-5} |
| `padding-inline` | club | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |
| `padding-block` | club | `space-card-padding-compact` → `VpSpace.cardPaddingCompact` | 12px |
| `gap` | club | `space-item-gap` → `VpSpace.itemGap` | 16px |
| `gap` | label | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `motion` | club | `motion-button-press-duration` → `VpMotion.motionButtonPressDuration` | 150ms |
| `stroke` | club | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `stroke-width` | divider | `size-divider-stroke` → `VpSize.dividerStroke` | 1px |

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | white | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |

**status-bar**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `layout-status-bar` → `VpLayout.statusBar` | 54px |
| `padding-inline` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `padding-inline` | club | `space-section-gap` → `VpSpace.sectionGap` | 24px |

**status-time**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-header-status-time` → `VpType.headerStatusTime` | Inter 17px/17px · weight 600 · dark Inter 17px/17px · weight 600 · gsm Google Sans Flex 17px/17px · weight 600 |

**status-icons**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-header-back-inset` → `VpSpace.headerBackInset` | 6px |

**status-signal**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-status-signal-width` → `VpSize.statusSignalWidth` | 17px |
| `height` | default | `size-status-glyph-height` → `VpSize.statusGlyphHeight` | 12px |

**status-wifi**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-status-wifi-width` → `VpSize.statusWifiWidth` | 16px |
| `height` | default | `size-status-glyph-height` → `VpSize.statusGlyphHeight` | 12px |

**status-battery**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `size-status-battery-stroke` → `VpSize.statusBatteryStroke` | 1px |

**status-battery-frame**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-status-battery-width` → `VpSize.statusBatteryWidth` | 22px |
| `height` | default | `size-status-battery-height` → `VpSize.statusBatteryHeight` | 11px |
| `radius` | default | `size-status-battery-radius` → `VpSize.statusBatteryRadius` | 3px |
| `stroke-width` | default | `size-status-battery-stroke` → `VpSize.statusBatteryStroke` | 1px |
| `padding-inline` | default | `size-status-battery-stroke` → `VpSize.statusBatteryStroke` | 1px |

**status-battery-cap**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-status-battery-stroke` → `VpSize.statusBatteryStroke` | 1px |
| `height` | default | `size-status-battery-cap-height` → `VpSize.statusBatteryCapHeight` | 4px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `opacity` | default | `x-header-battery-cap-opacity` → private constant | {number.0-4} |

**row**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `layout-nav-bar` → `VpLayout.navBar` | 56px |
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-inline` | centered | `space-header-back-inset` → `VpSpace.headerBackInset` | 6px |
| `min-width` | centered | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `padding-inline` | payment | `space-card-padding` → `VpSpace.cardPadding` | 16px |
| `padding-inline` | club | `space-inline-md` → `VpSpace.inlineMd` | 8px |
| `gap` | vinclub | `space-inline-md` → `VpSpace.inlineMd` | 8px |

**leading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-header-close-offset` → `VpSpace.headerCloseOffset` | 2px |

**title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-control-md` → `VpSize.controlMd` | 40px |

**trailing**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | centered | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `gap` | plain | `space-header-trailing-offset` → `VpSpace.headerTrailingOffset` | 10px |
| `gap` | centered-plain | `space-header-back-inset` → `VpSpace.headerBackInset` | 6px |

**large-title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**search**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-inline` | default | `space-header-trailing-offset` → `VpSpace.headerTrailingOffset` | 10px |
| `padding-inline` | embedded | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**search-field**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `radius` | default | `radius-chip` → `VpRadius.chip` | 10000px |
| `padding-inline` | default | `space-header-search-leading` → `VpSpace.headerSearchLeading` | 14px |
| `padding-inline` | trailing | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**search-icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**search-input**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | placeholder | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text` | default | `type-header-title-xs-subtle` → `VpType.headerTitleXsSubtle` | Inter_500Medium 14px/20px · weight 500 · dark Inter_500Medium 14px/20px · weight 500 · gsm GoogleSansFlex_500Medium 14px/20px · weight 500 |
| `text` | host-default | `type-title-xs-subtle` → `VpType.titleXsSubtle` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |

**title-text**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-header-title-m` → `VpType.headerTitleM` | Inter_600SemiBold 18px/24px · weight 600 · spacing -0.018px · dark Inter_600SemiBold 18px/24px · weight 600 · spacing -0.018px · gsm GoogleSansFlex_600SemiBold 18px/24px · weight 600 · spacing -0.018px |
| `text` | host-default | `type-title-m` → `VpType.titleM` | Inter 18px/24px · weight 600 · spacing -0.1px · dark Inter 18px/24px · weight 600 · spacing -0.1px · gsm Google Sans Flex 18px/24px · weight 600 · spacing -0.1px |
| `text` | vinclub | `type-title-m` → `VpType.titleM` | Inter 18px/24px · weight 600 · spacing -0.1px · dark Inter 18px/24px · weight 600 · spacing -0.1px · gsm Google Sans Flex 18px/24px · weight 600 · spacing -0.1px |

**description**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-header-body-m` → `VpType.headerBodyM` | Inter_400Regular 16px/24px · weight 400 · dark Inter_400Regular 16px/24px · weight 400 · gsm GoogleSansFlex_400Regular 16px/24px · weight 400 |
| `text` | host-default | `type-body-m` → `VpType.bodyM` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |

**navigation-button**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | vinclub | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `icon-size` | vinclub | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `fill` | pressed | `color-background-contextual-overlay-btn` → `VpColors.backgroundContextualOverlayBtn` | #0a0a0a0d · dark #ffffff1a · gsm #0a0a0a0d |

**preview-status**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | vinclub | `size-touch-target` → `VpSize.touchTarget` | 44px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| navigation row edge ↔ content | frame | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| navigation row ↔ back target | 0 | `space-header-back-inset` → `VpSpace.headerBackInset` | 6px |
| navigation children | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| expanded heading ↔ description | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| search field ↔ action | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| search icon ↔ input | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| search field leading edge ↔ icon | 0 | `space-header-search-leading` → `VpSpace.headerSearchLeading` | 14px |

## Usage rules

- **khi-dung** (bắt buộc) Màn chọn người nhận chuyển tiền dùng header tiêu đề lớn 'Chuyển tiền' + nơi nhận, back ở đầu. — [icon-button](./icon-button.md)
- **khi-dung** Màn xác thực (OTP, PIN, mã ngân hàng, chờ ngân hàng) chỉ có back, không có tiêu đề trên header; tên màn là tiêu đề lớn kèm mô tả. — [pin-input](./pin-input.md)
- **khi-dung** Màn nhập số tiền dùng chung header đen, giữa là người nhận hoặc tab Nạp/Rút, không đặt tiêu đề riêng theo luồng. — [payment-amount](./payment-amount.md), [tab](./tab.md)
- **ghep** (bắt buộc) Màn kết quả không có nút back hay X trên header; người dùng rời màn bằng nút ở cuối. — [template-result](./template-result.md), [fixed-bottom](./fixed-bottom.md)
- **ghep** Màn mở ra như lối rẽ (webview, hướng dẫn, bộ lọc, mã toàn màn) dùng X; màn là một bước của luồng dùng back. — [icon-button](./icon-button.md)
- **ghep** Nút đầu header chỉ để điều hướng (back hoặc X), dùng icon chuẩn, không ghi chữ 'Quay lại'. — [icon-button](./icon-button.md)
- **ghep** Header có một nút hành động bên phải, nhiều nhất hai; không đặt nhiều nút nền đặc. — [icon-button](./icon-button.md), [button](./button.md)
- **noi-dung** Tiêu đề header ngắn (dưới 15 ký tự), không phải tên app, không bị cắt; dài thì dùng tiêu đề lớn.
- **khac** Current app Header is the visual source; preserve 22px ink alignment.
- **khac** The header title is centred, for every brand.
- **khac** Back is the Hugeicons ArrowLeft02Icon.

## Relations

- composition → [button](./button.md), [fixed-bottom](./fixed-bottom.md), [icon-button](./icon-button.md), [template-result](./template-result.md)
- related-to → [icon-button](./icon-button.md), [payment-amount](./payment-amount.md), [pin-input](./pin-input.md), [tab](./tab.md)
- used by (composition) ← [bottom-sheet](./bottom-sheet.md), [inform-message](./inform-message.md), [tab](./tab.md)
- used by (related-to) ← [icon-button](./icon-button.md), [tab](./tab.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-spacing-scale, R-spacing-proximity, R-no-back-and-close, R-title-left, R-touch-target (see ../README.md).

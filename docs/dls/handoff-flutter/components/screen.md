# Screen (`screen`)

Arrange the screen header, scrollable content, footer and navigation clearance.

Group: Interface elements · tier: composite · architecture checks 10/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `home` | no |  |
| `home-bar` | no |  |
| `root` | yes |  |
| `safe-top` | no |  |
| `content` | no |  |
| `tab-bar` | no |  |
| `system-home-bar` | no |  |
| `preview-bezel` | no |  |
| `preview-display` | no |  |
| `preview-island` | no |  |
| `device-frame` | no |  |
| `battery` | no |  |
| `battery-level` | no |  |
| `battery-terminal` | no |  |
| `status-battery` | no |  |
| `face-alignment` | no |  |
| `biometric-hud` | no |  |
| `biometric-prompt` | no |  |
| `native-sheet` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `header` | object |  | Existing signature: ReactNode. |
| `footer` | object |  | Existing signature: ReactNode. |
| `tabBar` | object |  | Existing signature: ReactNode. |
| `tabBarHomeIndicator` | boolean | `true` |  |
| `scroll` | boolean | `true` |  |
| `background` | object | `backgroundSurfacePrimary` | Existing signature: Extract<ColorToken,'backgroundSurfacePrimary'/'backgroundSurfaceSubPrimary'/'backgroundSurfaceSecondary'>. |
| `safeTop` | boolean | `true` |  |
| `profile` | compact-frame · showcase-frame · wallet-display · comparison · scanner-display · payment-display · festival-bezel · festival-display · driver-bezel · driver-display · loan-bezel · loan-display · mini-wallet |  | Physical preview bezel or display treatment. |
| `from` | compact · tablet |  | Viewport at which loan preview chrome is visible. |
| `body` | standard · soft |  | Native IA battery body contour. |
| `cap` | boolean |  | Show the terminal on the compact charge gauge. |
| `roundedTop` | boolean |  | Draw the curved top edge of the native sheet artwork. |

## States and variants

`safe-top` · `header` · `footer` · `tab-bar` · `scroll` · `static` · `secondary` · `sub-primary` · `inverse` · `white`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `fill` | secondary | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `fill` | sub-primary | `color-background-surface-sub-primary` → `VpColors.backgroundSurfaceSubPrimary` | #fafafa · dark #1c1c1c · gsm #f5f6f7 |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-block` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `height` | tab-bar | `layout-tab-bar` → `VpLayout.tabBar` | 64px |
| `gap` | tab-bar | `space-section-gap` → `VpSpace.sectionGap` | 24px |

**home**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-surface-home-area` → `VpSize.surfaceHomeArea` | 21px |
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**home-bar**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `width` | default | `size-surface-home-width` → `VpSize.surfaceHomeWidth` | 140px |
| `height` | default | `size-home-indicator-height` → `VpSize.homeIndicatorHeight` | 5px |

**system-home-bar**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-home-indicator-width` → `VpSize.homeIndicatorWidth` | 139px |
| `height` | default | `size-home-indicator-height` → `VpSize.homeIndicatorHeight` | 5px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `fill` | inverse | `color-foreground-inverse` → `VpColors.foregroundInverse` | #ffffff · dark #080808 · gsm #ffffff |
| `fill` | white | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |

**preview-bezel**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `layout-screen-width` → `VpLayout.screenWidth` | 390px |
| `height` | default | `layout-phone-preview-height` → `VpLayout.phonePreviewHeight` | 844px |
| `padding-inline` | default | `space-card-padding-compact` → `VpSpace.cardPaddingCompact` | 12px |
| `radius` | default | `x-screen-scanner-bezel-radius` → private constant | 64px |
| `fill` | default | `color-component-qr-preview-phone-inset` → `VpColors.componentQrPreviewPhoneInset` | #111111 |
| `shadow` | default | `elevation-preview-device` → `VpShadow.elevationPreviewDevice` | color rgba(0,0,0,0.25), offsetX 0px, offsetY 30px, blur 60px, spread 0px |
| `stroke-width` | inner | `size-button-stroke` → `VpSize.buttonStroke` | 2px |
| `stroke` | inner | `color-component-qr-preview-phone-inner-edge` → `VpColors.componentQrPreviewPhoneInnerEdge` | #3a3a3a |
| `stroke-width` | outer | `size-surface-stroke` → `VpSize.surfaceStroke` | 1px |
| `stroke` | outer | `color-component-qr-preview-phone-rim` → `VpColors.componentQrPreviewPhoneRim` | #b8b8b8 |

**preview-display**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `x-screen-scanner-display-radius` → private constant | 52px |
| `fill` | default | `color-background-absolute-black` → `VpColors.backgroundAbsoluteBlack` | #000000 |

**preview-island**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-screen-device-island-width` → private constant | 125px |
| `height` | default | `x-screen-device-island-height` → private constant | 37px |
| `radius` | default | `radius-card-medium` → `VpRadius.cardMedium` | 20px |
| `gap` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |

**device-frame**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | compact-frame | `x-screen-compact-device-frame-radius` → private constant | 44px |
| `radius` | showcase-frame | `x-screen-showcase-device-frame-radius` → private constant | 48px |
| `radius` | wallet-display | `x-screen-wallet-phone-display-radius` → private constant | 40px |
| `radius` | comparison | `x-screen-comparison-preview-radius` → private constant | 22px |
| `radius` | scanner-display | `x-screen-scanner-display-radius` → private constant | 52px |
| `radius` | payment-display | `x-screen-payment-phone-display-radius` → private constant | 42px |
| `radius` | festival-bezel | `x-screen-festival-bezel-radius` → private constant | 47px |
| `radius` | festival-display | `x-screen-festival-display-radius` → private constant | 39px |
| `radius` | driver-bezel | `x-screen-driver-home-bezel-radius` → private constant | 46px |
| `radius` | driver-display | `x-screen-driver-home-display-radius` → private constant | 38px |
| `radius` | loan-bezel | `x-screen-loan-phone-bezel-radius` → private constant | 67px |
| `radius` | loan-display | `x-screen-loan-phone-display-radius` → private constant | 55px |
| `radius` | mini-wallet | `x-screen-mini-wallet-preview-radius` → private constant | 32px |

**battery**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | soft | `x-screen-battery-body-radius` → private constant | 3px |
| `width` | default | `size-status-battery-width` → `VpSize.statusBatteryWidth` | 22px |
| `height` | default | `size-status-battery-height` → `VpSize.statusBatteryHeight` | 11px |

**battery-level**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `x-screen-battery-seam-radius` → private constant | 1px |

**status-battery**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | flow-preview | `x-screen-battery-rounded-body-radius` → private constant | 5px |
| `radius` | terminal | `x-screen-battery-cap-radius` → private constant | 2px |

**battery-terminal**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-status-battery-cap-height` → `VpSize.statusBatteryCapHeight` | 4px |

**native-sheet**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `x-screen-native-sheet-screen-radius` → private constant | 60px |

**face-alignment**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `x-screen-face-alignment-mask-radius` → private constant | 160px |

**biometric-hud**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `x-screen-biometric-hud-radius` → private constant | 44px |

**biometric-prompt**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `x-screen-biometric-preview-radius` → private constant | 42px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| section gap within screen | 1 | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| stack lg within screen | 1 | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| stack sm within screen | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

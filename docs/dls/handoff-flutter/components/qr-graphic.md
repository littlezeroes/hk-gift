# QrGraphic (`qr-graphic`)

Render a supplied QR payload or the shipped camera finder and its labelled controls.

Group: Support · tier: composite · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `window` | no |  |
| `corners` | no |  |
| `controls` | no |  |
| `info` | no |  |
| `instructions` | no |  |
| `upload` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `payload` | string |  |  |
| `label` | string |  |  |
| `corners` | string |  |  |
| `infoLabel` | string |  |  |
| `description` | string |  |  |
| `uploadLabel` | string |  |  |
| `infoGlyph` | object |  |  |
| `uploadGlyph` | object |  |  |

Callbacks: `onShowInfo`, `onUpload`.

## States and variants

`before-effect` · `generated` · `theme-regeneration`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `text-color` | default | `color-foreground-black` → `VpColors.foregroundBlack` | #080808 |
| `size` | default | `size-rest-qr-export` → `VpSize.restQrExport` | 232px |
| `text-color` | fallback | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**window**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-qr-graphic-scanner-window` → private constant | 276px |
| `radius` | default | `x-qr-graphic-scanner-window-radius` → private constant | 24px |
| `fill` | default | `color-background-contextual-overlay` → `VpColors.backgroundContextualOverlay` | #26262699 · dark #00000066 · gsm #26262699 |
| `gap` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `gap` | optical | `space-detail-gap` → `VpSpace.detailGap` | 2px |

**controls**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-qr-graphic-scanner-controls-width` → private constant | 290px |

**info**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `height` | default | `size-chip-md` → `VpSize.chipMd` | 36px |
| `padding-inline` | default | `space-inline-lg` → `VpSpace.inlineLg` | 12px |
| `padding-inline` | leading | `space-card-padding` → `VpSpace.cardPadding` | 16px |
| `radius` | default | `radius-media-round` → `VpRadius.mediaRound` | 10000px |
| `text-color` | default | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `stroke` | default | `color-component-surface-highlight-pigment` → `VpColors.componentSurfaceHighlightPigment` | #ffffff |
| `gap` | optical | `space-detail-stack` → `VpSpace.detailStack` | 6px |

**instructions**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |

**upload**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-chip` → `VpRadius.chip` | 10000px |
| `padding-block` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-inline` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

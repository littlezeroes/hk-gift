# ImageFrame (`image-frame`)

Display an image with existing aspect, loading, fallback and error states.

Group: Support · tier: composite · architecture checks 10/13 · reference picture: [image-frame.png](./image-frame.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `loading` | no |  |
| `error` | no |  |
| `error-icon` | no |  |
| `error-label` | no |  |
| `image` | no |  |
| `hotspot` | no |  |
| `artwork` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `src` | string |  | Primary image URL. |
| `fallbackSrc` | string |  | Fallback URL attempted after primary loading fails. |
| `alt` | string | `` | Accessible image description; empty for decorative imagery. |
| `ratio` | square · wide · tall | `square` | Square, wide or tall frame ratio. |
| `region` | object |  | ArtworkHotspot uses x, y, width and height in source frame coordinates and scales the target with its image. |
| `kind` | palette-value · confetti · award-spark · membership-clock · rewards-clock · envelope · envelope-fold · envelope-top · envelope-bottom · family-flower · flip-counter · counter-seam · folder · train · bill-note · banknote · receipt · voucher-artwork · flip-digit · service-crop · story-thumb |  | Native artwork silhouette, including the component-owned contour on child artwork and pseudo-elements. |

## States and variants

`square` · `wide` · `tall` · `loading` · `loaded` · `fallback` · `error` · `focus`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-list-group` → `VpRadius.listGroup` | 14px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |

**loading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `motion` | default | `motion-skeleton-duration` → `VpMotion.motionSkeletonDuration` | 2000ms |
| `motion` | loading | `motion-skeleton-easing` → `VpMotion.motionSkeletonEasing` | 0 0.4, 1 0, 2 0.6, 3 1 |
| `opacity` | loading | `x-image-frame-pulse-opacity` → private constant | {number.0-5} |

**error**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**error-icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**error-label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-caption` → `VpType.inputCaption` | Inter 12px/16px · weight 400 · dark Inter 12px/16px · weight 400 · gsm Google Sans Flex 12px/16px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**image**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `opacity` | default | `x-image-frame-loaded-opacity` → private constant | {number.1} |
| `opacity` | loading | `x-image-frame-loading-opacity` → private constant | {number.0} |

**hotspot**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `stroke` | focus | `color-decor-foreground-blue` → `VpColors.decorForegroundBlue` | #2b7fff |
| `stroke-width` | focus | `size-focus-ring` → `VpSize.focusRing` | 2px |

**artwork**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | palette-value | `x-image-frame-palette-swatch-radius` → private constant | 5px |
| `radius` | family-flower | `x-image-frame-family-flower-petal-radius` → private constant | 25px |
| `radius` | award-spark | `x-image-frame-celebration-diamond-radius` → private constant | 1px |
| `radius` | train | `x-image-frame-train-body-radius` → private constant | 3px |
| `radius` | train-train-roof | `x-image-frame-train-roof-radius` → private constant | 5px |
| `radius` | train-train-tab | `x-image-frame-train-tab-radius` → private constant | 2px |
| `radius` | flip-counter | `x-image-frame-flip-digit-corner-radius` → private constant | 3px |
| `radius` | bill-note | `x-image-frame-bill-note-radius` → private constant | 2px |
| `radius` | receipt | `x-image-frame-bill-paper-radius` → private constant | 3px |
| `radius` | banknote | `x-image-frame-bill-paper-radius` → private constant | 3px |
| `radius` | voucher-artwork | `x-image-frame-voucher-promo-art-radius` → private constant | 45px |
| `radius` | folder | `x-image-frame-folder-tab-radius` → private constant | 10px |
| `radius` | counter-seam | `x-image-frame-flip-digit-seam-radius` → private constant | 1px |
| `radius` | flip-digit | `x-image-frame-flip-digit-corner-radius` → private constant | 3px |
| `radius` | membership-clock | `x-image-frame-clock-hand-radius` → private constant | 7px |
| `radius` | rewards-clock | `x-image-frame-clock-hand-large-radius` → private constant | 10px |
| `radius` | envelope | `x-image-frame-envelope-corner-radius` → private constant | 3px |
| `radius` | envelope-fold | `x-image-frame-envelope-fold-mark-radius` → private constant | 2px |
| `radius` | envelope-top | `x-image-frame-envelope-corner-radius` → private constant | 3px |
| `radius` | envelope-bottom | `x-image-frame-envelope-corner-radius` → private constant | 3px |
| `radius` | confetti | `x-image-frame-celebration-confetti-radius` → private constant | 2px |
| `radius` | story-thumb | `x-image-frame-story-outline-outset` → private constant | 3px |
| `radius` | story-thumb-story-outline-inset | `x-image-frame-story-outline-inset` → private constant | 2.5px |
| `radius` | service-crop | `x-image-frame-service-icon-crop-radius` → private constant | 7px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| stack sm within image-frame | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

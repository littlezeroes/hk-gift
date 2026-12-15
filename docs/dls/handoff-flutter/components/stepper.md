# Stepper (`stepper`)

Show read-only progress through a sequence of steps.

Group: Navigation · tier: composite · architecture checks 13/13 · reference picture: [stepper.png](./stepper.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `list` | yes |  |
| `item` | yes |  |
| `marker` | yes |  |
| `complete-glyph` | no |  |
| `label` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `steps` | array |  | Labels for the ordered progress steps. |
| `current` | number |  | Zero-based index of the active step, clamped to the list. |
| `variant` | numbers · labeled | `labeled` | Shows only numbers or markers with labels. |

## States and variants

`upcoming` · `current` · `done` · `numbers` · `labeled` · `bottom` · `numbers-current`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-block` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-block` | bottom | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**item**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-inline` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `width` | default | `x-stepper-connector-inset` → private constant | 32px |
| `height` | default | `x-stepper-stroke` → private constant | 1px |
| `fill` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `fill` | done | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `padding-block` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |

**marker**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-stepper-marker-size` → private constant | 24px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `text-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text` | default | `type-inputnative-caption-m` → `VpType.inputnativeCaptionM` | Inter_600SemiBold 12px/20px · weight 600 · dark Inter_600SemiBold 12px/20px · weight 600 · gsm GoogleSansFlex_600SemiBold 12px/20px · weight 600 |
| `fill` | current | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `text-color` | current | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `stroke-width` | numbers | `x-stepper-stroke` → private constant | 1px |
| `stroke` | numbers | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `fill` | numbers | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `stroke` | numbers-current | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |
| `text-color` | numbers-current | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**complete-glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `x-stepper-check-size` → private constant | 14px |
| `stroke-width` | default | `x-stepper-check-stroke` → private constant | 2px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-caption-m` → `VpType.inputnativeCaptionM` | Inter_600SemiBold 12px/20px · weight 600 · dark Inter_600SemiBold 12px/20px · weight 600 · gsm GoogleSansFlex_600SemiBold 12px/20px · weight 600 |
| `text-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text-color` | current | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**list**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | numbers | `x-stepper-numbers-width` → private constant | 210px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| screen edge ↔ stepper | 4 | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| root top ↔ markers | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| markers ↔ labels | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| stepper ↔ following content | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| marker ↔ connector | 3 | `space-stack-lg` → `VpSpace.stackLg` | 16px |

## Usage rules

- **phan-biet** Báo tiến độ theo bước thì dùng stepper, không dùng pagination hay breadcrumb. — [breadcrumb](./breadcrumb.md)
- **trang-thai** Stepper cập nhật mỗi bước, hiện đang ở bước nào; bước có lỗi thì hiện trạng thái lỗi.

## Relations

- confused-with → [breadcrumb](./breadcrumb.md)
- used by (use-instead) ← [breadcrumb](./breadcrumb.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

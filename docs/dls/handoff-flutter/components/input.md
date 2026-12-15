# Input (`input`)

Render a native single-line form control.

Group: Forms · tier: base · architecture checks 13/13 · reference picture: [input.png](./input.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `type` | string |  | Selects the native input type, including file selection. |

## States and variants

`default` · `focus-visible` · `disabled` · `invalid` · `file` · `desktop` · `placeholder` · `selection` · `easing` · `shadow`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `x-input-control` → private constant | 36px |
| `stroke-width` | default | `x-input-stroke` → private constant | 1px |
| `radius` | default | `radius-input-corner` → `VpRadius.inputCorner` | 6px |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `fill` | default | `x-input-transparent` → private constant | #ffffff00 |
| `padding-inline` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-block` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `text` | default | `type-input-base` → `VpType.inputBase` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |
| `text` | desktop | `type-input-text` → `VpType.inputText` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | placeholder | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `fill` | selection | `color-background-inverse-strong` → `VpColors.backgroundInverseStrong` | #1f1f1f · dark #ffffff · gsm #2dccd3 |
| `text-color` | selection | `color-component-input-on-brand` → `VpColors.componentInputOnBrand` | #ffffff · dark #080808 · gsm #ffffff |
| `shadow` | default | `color-component-input-shadow-faint` → `VpColors.componentInputShadowFaint` | rgba(0,0,0,0.05) |
| `motion` | default | `motion-control-duration` → `VpMotion.motionControlDuration` | 150ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `stroke` | focus-visible | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `stroke` | invalid | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `stroke-width` | focus-visible | `x-input-focus-halo` → private constant | 3px |
| `stroke-width` | shadow | `x-input-focus-stroke` → private constant | 2px |
| `height` | file | `x-input-file-height` → private constant | 28px |
| `opacity` | disabled | `x-input-disabled-opacity` → private constant | {number.0-5} |
| `text-color` | file | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text` | file | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| inline xs within input | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| stack md within input | 1 | `space-stack-md` → `VpSpace.stackMd` | 12px |

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

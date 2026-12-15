# SlotPopup (`slot-popup`)

Semantic glyph for the Dialog icon slot. Figma [VSP] Slot Popup 4451:494.

Group: Modals · tier: base · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `glyph` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `type` | warning · error · info · verify |  | Selects the warning, error, info or verification glyph. |

## States and variants

`warning` · `error` · `info` · `verify`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-surface-dialog-icon` → `VpSize.surfaceDialogIcon` | 36px |
| `icon-color` | warning | `color-foreground-warning` → `VpColors.foregroundWarning` | #77520e · dark #e4cf9a · gsm #8b6f1d |
| `icon-color` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `icon-color` | info | `color-foreground-info` → `VpColors.foregroundInfo` | #1e3a8a · dark #60a5fa · gsm #155dfc |
| `icon-color` | verify | `color-foreground-info` → `VpColors.foregroundInfo` | #1e3a8a · dark #60a5fa · gsm #155dfc |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

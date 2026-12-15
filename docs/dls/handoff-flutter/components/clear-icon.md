# ClearIcon (`clear-icon`)

Draw the approved solid field-clear glyph.

Group: Support · tier: base · architecture checks 13/13 · reference picture: [clear-icon.png](./clear-icon.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `glyph` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `size` | number |  | Legacy numeric glyph dimension override; default uses size-icon-sm. |

## States and variants

`default`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

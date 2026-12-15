# PaymentNote (`payment-note`)

Open the payment note editor and display its saved text or placeholder.

Group: Interface elements · tier: composite · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `action` | yes |  |
| `text` | yes |  |
| `icon` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `text` | string |  |  |
| `placeholder` | string | `Thêm ghi chú` |  |

Callbacks: `onEdit`.

## States and variants

`empty` · `text` · `editable` · `read-only`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |

**action**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-inputs-control` → `VpSize.inputsControl` | 36px |
| `gap` | default | `space-inline-lg` → `VpSpace.inlineLg` | 12px |
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**text**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |

**icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-product-icon` → `VpSize.productIcon` | 16px |
| `icon-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| screen edge to note | frame | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| note to edit icon | 1 | `space-inline-lg` → `VpSpace.inlineLg` | 12px |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

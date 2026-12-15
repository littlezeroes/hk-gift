# OtpPhone (`otp-phone`)

Emphasize the destination phone within OTP instructions.

Group: Forms · tier: base · architecture checks 13/13 · reference picture: [otp-phone.png](./otp-phone.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| — | | | |

## States and variants

`phone` · `masked-phone` · `description-without-phone` · `non-string-description`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

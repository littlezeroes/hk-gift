# EmptyVisual (`empty-visual`)

Display decorative artwork selected by semantic empty-state kind.

Group: Feedback · tier: composite · architecture checks 13/13 · reference picture: [empty-visual.png](./empty-visual.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `kind` | search · bank-unlinked · bills-empty · contacts-empty · history-empty · contracts-empty · vouchers-empty · phones-empty · products-empty · packages-empty · dues-empty · pending-empty · events-empty · tickets-empty · notifications-empty · load-error · link-invalid |  | Semantic artwork kind used to select the existing image URL. |
| `size` | number | `112` | Compatibility artwork bounds; defaults to the shared empty-visual dimension. |

## States and variants

`default` · `custom-size`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-surface-empty-visual` → `VpSize.surfaceEmptyVisual` | 112px |

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

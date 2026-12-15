# DateWheel (`date-wheel`)

Pick a date/time by scrolling columns. Figma _Use system 5153:31812 (hour/day/month/year).

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [date-wheel.png](./date-wheel.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `column` | yes |  |
| `track` | yes |  |
| `item` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `value` | object |  | Selected date and time used to position each column. |
| `day` | boolean | `true` | Shows the day-of-month column. |
| `month` | boolean | `true` | Shows the month column. |
| `year` | boolean | `true` | Shows the year column. |
| `hour` | boolean | `false` | Shows hour and minute columns. |
| `weekday` | boolean | `false` | Replaces date columns with the weekday column. |
| `yearRange` | array | `1950,2100` | Inclusive first and last year for the year column. |

Callbacks: `onChange`.

## States and variants

`default` · `selected-row` · `selected` · `easing` · `position`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-wheel-height` → `VpSize.wheelHeight` | 120px |

**track**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `motion` | default | `motion-input-tab-duration` → `VpMotion.motionInputTabDuration` | 200ms |
| `motion` | easing | `motion-button-press-easing` → `VpMotion.motionButtonPressEasing` | 0 0, 1 0, 2 0.58, 3 1 |
| `motion` | position | `x-date-wheel-track-position` → private constant | {number.0} |
| `height` | default | `size-wheel-row` → `VpSize.wheelRow` | 24px |

**item**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-wheel-row` → `VpSize.wheelRow` | 24px |
| `text-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text` | default | `type-body-m` → `VpType.bodyM` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |
| `text-color` | selected | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text` | selected | `type-title-s` → `VpType.titleS` | Inter 16px/24px · weight 600 · dark Inter 16px/24px · weight 600 · gsm Google Sans Flex 16px/24px · weight 600 |

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

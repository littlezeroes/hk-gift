# DateField (`date-field`)

Enter a date through the native date picker.

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [date-field.png](./date-field.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `container` | yes |  |
| `content` | yes |  |
| `label` | no |  |
| `value` | yes |  |
| `input` | yes |  |
| `calendar` | yes |  |
| `help` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `label` | string |  | Caption above the displayed date. |
| `value` | object |  | Controlled selected date. |
| `min` | object |  | Earliest date allowed by the native picker. |
| `max` | object |  | Latest date allowed by the native picker. |
| `error` | string |  | Error copy replacing help text. |
| `helpText` | string |  | Supporting copy below the control. |
| `disabled` | boolean |  | Disables the native picker and trigger. |

Callbacks: `onChange`.

## States and variants

`empty` · `filled` · `focus` · `disabled` · `error` · `placeholder` · `easing`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**container**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-height` | default | `x-date-field-field-height` → private constant | 58px |
| `radius` | default | `radius-field` → `VpRadius.field` | 16px |
| `stroke-width` | default | `x-date-field-stroke` → private constant | 1px |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `gap` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `padding-inline` | default | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| `padding-block` | default | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |
| `motion` | default | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `stroke` | disabled | `color-disabled-border` → `VpColors.disabledBorder` | #f5f5f5 · dark #343434 · gsm #f5f6f7 |
| `fill` | disabled | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `stroke` | focus | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `stroke` | error | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-helper` → `VpType.inputHelper` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `text-color` | error | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

**value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | placeholder | `color-foreground-placeholder` → `VpColors.foregroundPlaceholder` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |

**input**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-date-field-stroke` → private constant | 1px |
| `padding-inline` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**calendar**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `icon-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |

**help**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-inline` | default | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| `stroke-width` | default | `x-date-field-stroke` → private constant | 1px |
| `text` | default | `type-input-helper` → `VpType.inputHelper` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | error | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| container edge ↔ content | 3 | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| container top/bottom ↔ content | 3 | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |
| label ↔ value | 1 | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |
| content ↔ calendar | 2 | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| container ↔ help | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target, R-spacing-proximity (see ../README.md).

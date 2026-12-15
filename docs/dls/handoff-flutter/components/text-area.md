# TextArea (`text-area`)

Enter multiline text with optional helper and character count.

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [text-area.png](./text-area.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `container` | yes |  |
| `label` | no |  |
| `value` | yes |  |
| `input` | yes |  |
| `preview-caret` | no | [input-caret](./input-caret.md) |
| `footer` | yes |  |
| `help` | no |  |
| `help-spacer` | no |  |
| `counter` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `label` | string |  | Caption above the multiline value. |
| `helpText` | string |  | Supporting copy below the control. |
| `error` | string |  | Error copy that replaces help text and changes the border. |
| `value` | string |  | Controlled multiline text. |
| `maxLength` | number |  | Native character limit and denominator of the counter. |
| `rows` | number | `4` | Initial number of visible text rows. |

Callbacks: `onChange`.

## States and variants

`default` · `focus` · `typing` · `disabled` · `error` · `with-count` · `placeholder` · `easing`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**container**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-height` | default | `x-text-area-min-height` → private constant | 120px |
| `radius` | default | `radius-field` → `VpRadius.field` | 16px |
| `stroke-width` | default | `x-text-area-stroke` → private constant | 1px |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `padding-inline` | default | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| `padding-block` | default | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |
| `motion` | default | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `stroke` | disabled | `color-disabled-border` → `VpColors.disabledBorder` | #f5f5f5 · dark #343434 · gsm #f5f6f7 |
| `fill` | disabled | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `stroke` | focus | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `stroke` | error | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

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
| `gap` | default | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |
| `text` | default | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |

**input**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `text-color` | placeholder | `color-foreground-placeholder` → `VpColors.foregroundPlaceholder` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text` | placeholder | `type-input-text` → `VpType.inputText` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |

**footer**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `stroke-width` | default | `x-text-area-stroke` → private constant | 1px |

**help**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-helper` → `VpType.inputHelper` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | error | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

**counter**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-helper` → `VpType.inputHelper` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| container edge ↔ content | 3 | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| container top/bottom ↔ content | 3 | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |
| label ↔ value | 1 | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |
| container ↔ footer | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| help ↔ counter | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Usage rules

- **phan-biet** (bắt buộc) Nội dung dài, có thể nhiều dòng thì dùng ô nhiều dòng; câu trả lời một dòng dùng ô nhập thường. — [text-field](./text-field.md)
- **ghep** Chỉ hiện bộ đếm ký tự khi thật cần giới hạn, và đặt giới hạn cao hơn mức đa số người cần.

## Relations

- confused-with → [text-field](./text-field.md)
- used by (use-instead) ← [text-field](./text-field.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target, R-spacing-proximity (see ../README.md).

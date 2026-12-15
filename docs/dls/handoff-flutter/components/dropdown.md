# Dropdown (`dropdown`)

Choose an option from a labeled dropdown field.

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [dropdown.png](./dropdown.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `container` | yes |  |
| `trigger` | yes |  |
| `content` | yes |  |
| `label` | no |  |
| `value` | yes |  |
| `indicator` | yes |  |
| `indicator-glyph` | no |  |
| `menu` | no |  |
| `option` | no |  |
| `option-label` | no |  |
| `selected-glyph` | no |  |
| `help` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `label` | string |  | Caption above the selected value. |
| `options` | array |  | Available label/value choices. |
| `value` | string |  | Controlled selected option value. |
| `placeholder` | string |  | Prompt when no option is selected. |
| `error` | string |  | Error copy beneath the control. |
| `helpText` | string |  | Supporting copy when there is no error. |
| `disabled` | boolean |  | Prevents opening and selecting options. |

Callbacks: `onChange`.

## States and variants

`closed` · `open` · `placeholder` · `selected` · `disabled` · `error` · `hover` · `easing` · `offset` · `blur` · `spread` · `secondary-offset` · `secondary-blur` · `enter-start` · `enter-end`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**trigger**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-height` | default | `x-dropdown-field-height` → private constant | 58px |
| `radius` | default | `radius-field` → `VpRadius.field` | 16px |
| `stroke-width` | default | `x-dropdown-stroke` → private constant | 1px |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `gap` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `padding-inline` | default | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| `padding-block` | default | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |
| `motion` | default | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `stroke` | disabled | `color-disabled-border` → `VpColors.disabledBorder` | #f5f5f5 · dark #343434 · gsm #f5f6f7 |
| `fill` | disabled | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `stroke` | open | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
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
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `text` | placeholder | `type-input-text` → `VpType.inputText` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | placeholder | `color-foreground-placeholder` → `VpColors.foregroundPlaceholder` | #737373 · dark #a1a1a1 · gsm #828b8c |

**indicator**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `motion` | default | `motion-input-tab-duration` → `VpMotion.motionInputTabDuration` | 200ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |

**indicator-glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |

**menu**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `radius` | default | `radius-field` → `VpRadius.field` | 16px |
| `stroke-width` | default | `x-dropdown-stroke` → private constant | 1px |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `height` | default | `x-dropdown-menu-height` → private constant | 220px |
| `shadow` | default | `color-component-input-shadow-soft` → `VpColors.componentInputShadowSoft` | rgba(0,0,0,0.1) |
| `shadow` | offset | `x-dropdown-shadow-offset` → private constant | 10px |
| `shadow` | blur | `x-dropdown-shadow-blur` → private constant | 15px |
| `shadow` | spread | `x-dropdown-shadow-spread` → private constant | 3px |
| `shadow` | secondary-offset | `x-dropdown-shadow-secondary-offset` → private constant | 4px |
| `shadow` | secondary-blur | `x-dropdown-shadow-secondary-blur` → private constant | 6px |
| `motion` | default | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |
| `motion` | easing | `motion-tooltip-easing` → `VpMotion.motionTooltipEasing` | 0 0.25, 1 0.1, 2 0.25, 3 1 |
| `opacity` | enter-start | `x-dropdown-hidden` → private constant | {number.0} |
| `opacity` | enter-end | `x-dropdown-visible` → private constant | {number.1} |

**option**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-height` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `padding-inline` | default | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| `text` | default | `type-input-text` → `VpType.inputText` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text` | selected | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `motion` | default | `motion-input-quick-duration` → `VpMotion.motionInputQuickDuration` | 100ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `fill` | hover | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |

**selected-glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `icon-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**help**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-inline` | default | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| `text` | default | `type-input-helper` → `VpType.inputHelper` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | error | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| trigger edge ↔ content | 3 | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| trigger top/bottom ↔ content | 3 | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |
| label ↔ value | 1 | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |
| content ↔ indicator | 2 | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| trigger ↔ menu / help | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| option label ↔ selected glyph | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Usage rules

- **phan-biet** Chọn một giá trị trong form hay để lọc thì dùng ô chọn này, không dùng menu hành động. — [dropdown-menu](./dropdown-menu.md)
- **trang-thai** Có lựa chọn mặc định hợp lý thì chọn sẵn; không có mới để lời nhắc chọn.
- **noi-dung** Luôn có nhãn nói rõ chọn gì, không thay nhãn bằng placeholder.

## Relations

- confused-with → [dropdown-menu](./dropdown-menu.md)
- used by (use-instead) ← [select](./select.md), [text-field](./text-field.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target, R-spacing-proximity (see ../README.md).

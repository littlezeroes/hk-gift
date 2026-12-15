# SpecialTextField (`special-text-field`)

Enter formatted currency, phone or card digits in the existing amount view.

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [special-text-field.png](./special-text-field.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `row` | yes |  |
| `caret` | no |  |
| `prefix` | no |  |
| `value` | no |  |
| `typing-caret` | no |  |
| `currency` | no |  |
| `empty-caret` | no |  |
| `placeholder` | no |  |
| `placeholder-value` | no |  |
| `placeholder-currency` | no |  |
| `currency-spacer` | no |  |
| `input` | yes |  |
| `help-container` | yes |  |
| `help` | no |  |
| `amount-root` | no |  |
| `amount-label` | no |  |
| `amount-measure` | no |  |
| `amount-sizer` | no |  |
| `amount-input` | no |  |
| `amount-currency` | no |  |
| `amount-help` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `label` | string | `Số tiền` | Accessible label for the numeric input. |
| `helpText` | string |  | Supporting copy below the formatted amount. |
| `error` | object |  | Marks invalid content and optionally replaces supporting copy. |
| `format` | currency · phone · card | `currency` | Formats digits as currency, phone or card number. |
| `prefix` | string |  | Optional text before the formatted value. |
| `value` | string |  | Controlled digit value. |
| `defaultValue` | string | `` | Initial digits for uncontrolled usage. |
| `forceFocus` | boolean | `false` | Shows the focused appearance in previews. |
| `variant` | field · amount | `field` | Selects the original numeric field or the direct, content-sized amount input. |
| `currencySymbol` | string | `đ` | Currency suffix for the amount variant. |

Callbacks: `onChange`.

## States and variants

`empty` · `focus` · `typing` · `filled` · `error` · `disabled` · `fitted`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-input-amount-inset` → `VpSpace.inputAmountInset` | 20px |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |

**row**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-height` | default | `x-special-text-field-row-height` → private constant | 56px |

**caret**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-input-corner-small` → `VpRadius.inputCornerSmall` | 4px |
| `width` | default | `x-special-text-field-caret-width` → private constant | 2px |
| `height` | default | `x-special-text-field-empty-caret-height` → private constant | 42px |
| `padding-block` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `padding-inline` | default | `x-special-text-field-caret-overlap` → private constant | 1px |
| `fill` | default | `color-foreground-caret` → `VpColors.foregroundCaret` | #edbb62 · dark #edbb62 · gsm #1d858b |
| `height` | typing | `x-special-text-field-typing-caret-height` → private constant | 36px |
| `padding-block` | typing | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |

**prefix**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-body-m` → `VpType.inputnativeBodyM` | Inter_400Regular 16px/24px · weight 400 · dark Inter_400Regular 16px/24px · weight 400 · gsm GoogleSansFlex_400Regular 16px/24px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-heading-xl` → `VpType.inputnativeHeadingXl` | Inter_600SemiBold 48px/56px · weight 600 · spacing -1.5px · dark Inter_600SemiBold 48px/56px · weight 600 · spacing -1.5px · gsm GoogleSansFlex_600SemiBold 48px/56px · weight 600 · spacing -1.5px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `size` | fitted | `x-special-text-field-fit` → private constant | {number.1} |
| `padding-inline` | fit | `space-stack-md` → `VpSpace.stackMd` | 12px |

**typing-caret**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**currency**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-title-l` → `VpType.inputnativeTitleL` | Inter_600SemiBold 24px/32px · weight 600 · spacing -0.25px · dark Inter_600SemiBold 24px/32px · weight 600 · spacing -0.25px · gsm GoogleSansFlex_600SemiBold 24px/32px · weight 600 · spacing -0.25px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `opacity` | default | `x-special-text-field-hint-opacity` → private constant | {number.0-2} |
| `padding-block` | default | `space-input-amount-inset` → `VpSpace.inputAmountInset` | 20px |
| `width` | fit | `size-icon-lg` → `VpSize.iconLg` | 24px |

**empty-caret**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**placeholder-value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-heading-xl` → `VpType.inputnativeHeadingXl` | Inter_600SemiBold 48px/56px · weight 600 · spacing -1.5px · dark Inter_600SemiBold 48px/56px · weight 600 · spacing -1.5px · gsm GoogleSansFlex_600SemiBold 48px/56px · weight 600 · spacing -1.5px |
| `text-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `opacity` | default | `x-special-text-field-hint-opacity` → private constant | {number.0-2} |

**placeholder-currency**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-title-m` → `VpType.inputnativeTitleM` | Inter_600SemiBold 18px/24px · weight 600 · spacing -0.018px · dark Inter_600SemiBold 18px/24px · weight 600 · spacing -0.018px · gsm GoogleSansFlex_600SemiBold 18px/24px · weight 600 · spacing -0.018px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `opacity` | default | `x-special-text-field-hint-opacity` → private constant | {number.0-2} |
| `gap` | default | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |
| `padding-block` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `padding-inline` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**currency-spacer**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-special-text-field-currency-spacer` → private constant | 14px |

**help-container**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-height` | default | `size-icon-md` → `VpSize.iconMd` | 20px |
| `padding-inline` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**help**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-body-xs` → `VpType.inputnativeBodyXs` | Inter_400Regular 12px/20px · weight 400 · dark Inter_400Regular 12px/20px · weight 400 · gsm GoogleSansFlex_400Regular 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

**amount-label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**amount-sizer**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |

**amount-input**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-heading-xl` → `VpType.inputnativeHeadingXl` | Inter_600SemiBold 48px/56px · weight 600 · spacing -1.5px · dark Inter_600SemiBold 48px/56px · weight 600 · spacing -1.5px · gsm GoogleSansFlex_600SemiBold 48px/56px · weight 600 · spacing -1.5px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |

**amount-currency**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-title-l` → `VpType.inputnativeTitleL` | Inter_600SemiBold 24px/32px · weight 600 · spacing -0.25px · dark Inter_600SemiBold 24px/32px · weight 600 · spacing -0.25px · gsm GoogleSansFlex_600SemiBold 24px/32px · weight 600 · spacing -0.25px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `opacity` | default | `x-special-text-field-hint-opacity` → private constant | {number.0-2} |

**amount-help**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-inputnative-body-xs` → `VpType.inputnativeBodyXs` | Inter_400Regular 12px/20px · weight 400 · dark Inter_400Regular 12px/20px · weight 400 · gsm GoogleSansFlex_400Regular 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `padding-inline` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| field edge ↔ amount | 3 | `space-input-amount-inset` → `VpSpace.inputAmountInset` | 20px |
| amount ↔ caret | 0 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| help container ↔ text | 0 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| placeholder ↔ currency suffix | 0 | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |

## Usage rules

- **khac** Large unboxed amount input from Figma 3667:3230; not the generic boxed TextField.
- **khac** Biến thể amount hiển thị input theo độ rộng nội dung, định dạng nhóm ba chữ số và hiển thị đơn vị cùng dòng; lời nhắc chỉ xuất hiện khi có nội dung.

## Relations

- used by (related-to) ← [payment-amount](./payment-amount.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

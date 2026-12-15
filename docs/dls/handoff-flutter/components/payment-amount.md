# PaymentAmount (`payment-amount`)

Render the shipped payment amount field with inline label, fitted digits, unit, caret and existing input behavior.

Group: Forms · tier: composite · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `label` | no |  |
| `field` | no |  |
| `hero` | yes |  |
| `value` | yes |  |
| `digit` | no |  |
| `separator` | no |  |
| `spoken-value` | no |  |
| `caret` | no |  |
| `unit` | yes |  |
| `input` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `value` | string |  | Formatted amount supplied by the screen controller. |
| `unit` | string |  | Currency unit from the existing transaction. |
| `label` | string |  | Visible inline label and accessible input name. |
| `invalid` | boolean | `false` |  |
| `readOnly` | boolean | `false` |  |
| `describedBy` | string |  | ID of screen-owned amount validation. |
| `inlineLabel` | boolean | `false` |  |
| `align` | start · end | `start` | AmountHero compatibility alignment. |
| `amountSize` | default · total | `default` | Shipped transfer amount or funding/total number scale. |

Callbacks: `onChange`.

## States and variants

`empty` · `filled` · `read-only` · `invalid` · `inline-label` · `start` · `end` · `default` · `total` · `fitted` · `reduced-motion`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-m` → `VpType.bodyM` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**hero**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `x-payment-amount-hero-height` → private constant | 48px |
| `gap` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `gap` | end | `x-payment-amount-inline-gap` → private constant | 2px |

**value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-heading-l` → `VpType.headingL` | Inter 40px/48px · weight 600 · spacing -1.5px · dark Inter 40px/48px · weight 600 · spacing -1.5px · gsm Google Sans Flex 40px/48px · weight 600 · spacing -1.5px |
| `text` | default | `type-title-xl` → `VpType.titleXl` | Inter 28px/40px · weight 600 · spacing -0.75px · dark Inter 28px/40px · weight 600 · spacing -0.75px · gsm Google Sans Flex 28px/40px · weight 600 · spacing -0.75px |
| `text` | total | `type-heading-m` → `VpType.headingM` | Inter 32px/40px · weight 600 · spacing -1px · dark Inter 32px/40px · weight 600 · spacing -1px · gsm Google Sans Flex 32px/40px · weight 600 · spacing -1px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | empty | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `motion` | default | `motion-product-amount-resize-duration` → `VpMotion.motionProductAmountResizeDuration` | 200ms |
| `motion` | fitted | `motion-product-resize-easing` → `VpMotion.motionProductResizeEasing` | 0 0, 1 0, 2 0.2, 3 1 |
| `motion` | invalid | `motion-product-amount-error-duration` → `VpMotion.motionProductAmountErrorDuration` | 180ms |
| `motion` | filled | `motion-button-press-easing` → `VpMotion.motionButtonPressEasing` | 0 0, 1 0, 2 0.58, 3 1 |
| `min-font-size` | fitted | `x-payment-amount-min-font` → private constant | 20px |

**caret**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-payment-amount-caret-width` → private constant | 2px |
| `height` | default | `x-payment-amount-caret-height` → private constant | 38px |
| `height` | end | `x-payment-amount-inline-caret-height` → private constant | 30px |
| `padding-block` | default | `x-payment-amount-caret-offset` → private constant | 1px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-foreground-caret` → `VpColors.foregroundCaret` | #edbb62 · dark #edbb62 · gsm #1d858b |

**unit**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-payment-amount-unit-width` → private constant | 48px |
| `padding-block` | default | `x-payment-amount-unit-offset` → private constant | 14px |
| `text` | default | `type-title-l` → `VpType.titleL` | Inter 24px/32px · weight 600 · spacing -0.25px · dark Inter 24px/32px · weight 600 · spacing -0.25px · gsm Google Sans Flex 24px/32px · weight 600 · spacing -0.25px |
| `text` | end | `type-title-m` → `VpType.titleM` | Inter 18px/24px · weight 600 · spacing -0.1px · dark Inter 18px/24px · weight 600 · spacing -0.1px · gsm Google Sans Flex 18px/24px · weight 600 · spacing -0.1px |
| `text-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text-color` | end | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `padding-inline` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**digit**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `motion` | default | `motion-product-digit-enter-duration` → `VpMotion.motionProductDigitEnterDuration` | 260ms |
| `motion` | filled | `motion-product-digit-enter-easing` → `VpMotion.motionProductDigitEnterEasing` | 0 0.22, 1 1, 2 0.36, 3 1 |
| `size` | default | `x-payment-amount-motion-distance` → private constant | 3px |

**spoken-value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-payment-amount-sr-size` → private constant | 1px |
| `height` | default | `x-payment-amount-sr-size` → private constant | 1px |
| `padding-inline` | default | `x-payment-amount-sr-size` → private constant | 1px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| screen edge ↔ inline amount row | frame | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| inline label ↔ amount | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| digits ↔ caret ↔ unit in inline row | 0 | `x-payment-amount-inline-gap` → private constant | 2px |

## Usage rules

- **khi-dung** Màn nhập số tiền dùng component nhập số tiền của DLS, không tự dựng ô và bàn phím riêng. — [special-text-field](./special-text-field.md), [keypad-ios](./keypad-ios.md)
- **trang-thai** Lỗi số tiền (dưới tối thiểu, vượt tối đa, vượt hạn mức, không đủ để rút) báo đỏ ngay dưới số tiền, nút chính bị khoá. — [button](./button.md), [dialog](./dialog.md)
- **trang-thai** Chưa có số tiền hợp lệ thì chưa hiện phí và tổng, nhưng giữ chỗ (skeleton hoặc gạch ngang) để màn không nhảy. — [skeleton](./skeleton.md)
- **noi-dung** (bắt buộc) Số tiền viết dấu chấm ngăn hàng nghìn, liền chữ 'đ' (1.000.000đ); ngoại tệ thì cách một khoảng rồi ghi mã.
- **noi-dung** (bắt buộc) Phí bằng 0 thì ghi 'Miễn phí', không ghi '0đ'.

## Relations

- related-to → [button](./button.md), [dialog](./dialog.md), [keypad-ios](./keypad-ios.md), [skeleton](./skeleton.md), [special-text-field](./special-text-field.md)
- used by (related-to) ← [button](./button.md), [chip](./chip.md), [header](./header.md)
- used by (composition) ← [fixed-bottom](./fixed-bottom.md)
- used by (use-instead) ← [inform-message](./inform-message.md)
- used by (confused-with) ← [keypad-ios](./keypad-ios.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

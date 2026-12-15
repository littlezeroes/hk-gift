# KeypadIos (`keypad-ios`)

Enter numeric digits through the shared iOS keypad.

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [keypad-ios.png](./keypad-ios.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `key` | yes |  |
| `delete-glyph` | no |  |
| `key-content` | no |  |
| `digit` | no |  |
| `letters` | no |  |
| `spacer` | no |  |
| `form` | no |  |
| `toolbar` | no |  |
| `home` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `deleteIcon` | object |  | Optional replacement for the delete glyph. |
| `doneLabel` | string |  | Accessible Done toolbar label for FormNumberPad. |

Callbacks: `onPress`, `onDel`, `onDone`.

## States and variants

`default` · `pressed` · `delete` · `blank` · `top` · `offset` · `blur` · `small-blur` · `form` · `form-top` · `form-bottom`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-block` | top | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `fill` | form | `color-background-surface-tertiary` → `VpColors.backgroundSurfaceTertiary` | #e5e5e5 · dark #2e2e2e · gsm #e5e5e5 |
| `radius` | form | `radius-input` → `VpRadius.input` | 12px |
| `padding-block` | form-top | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `padding-block` | form-bottom | `layout-clearance-form-keypad-home` → `VpLayout.clearanceFormKeypadHome` | calc(34px + 40px) |
| `padding-inline` | form | `space-inline-md` → `VpSpace.inlineMd` | 8px |

**key**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `x-keypad-ios-key-height` → private constant | 46px |
| `radius` | default | `radius-otp-cell` → `VpRadius.otpCell` | 8px |
| `text` | default | `type-input-text` → `VpType.inputText` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `shadow` | default | `color-component-input-shadow-soft` → `VpColors.componentInputShadowSoft` | rgba(0,0,0,0.1) |
| `shadow` | offset | `x-keypad-ios-stroke` → private constant | 1px |
| `shadow` | blur | `x-keypad-ios-shadow-blur` → private constant | 3px |
| `shadow` | small-blur | `x-keypad-ios-shadow-small-blur` → private constant | 2px |
| `opacity` | pressed | `x-keypad-ios-pressed-opacity` → private constant | {number.0-6} |
| `height` | form | `x-keypad-ios-form-key-height` → private constant | 50px |
| `radius` | form | `radius-surface-key` → `VpRadius.surfaceKey` | 8px |

**delete-glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |

**digit**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-key-digit` → `VpType.inputKeyDigit` | Inter 22px/24px · weight 400 · dark Inter 22px/24px · weight 400 · gsm Google Sans Flex 22px/24px · weight 400 |
| `text` | form | `type-input-form-digit` → `VpType.inputFormDigit` | Inter 25px/30px · weight 400 · dark Inter 25px/30px · weight 400 · gsm Google Sans Flex 25px/30px · weight 400 |

**letters**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `x-keypad-ios-letter-height` → private constant | 10px |
| `text` | default | `type-input-key-letter` → `VpType.inputKeyLetter` | Inter 8px/10px · weight 400 · spacing 2px · dark Inter 8px/10px · weight 400 · spacing 2px · gsm Google Sans Flex 8px/10px · weight 400 · spacing 2px |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**toolbar**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-control-md` → `VpSize.controlMd` | 40px |
| `padding-inline` | default | `space-card-padding` → `VpSpace.cardPadding` | 16px |

**home**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-surface-home-area` → `VpSize.surfaceHomeArea` | 21px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| key ↔ key | 1 | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| keyboard top ↔ keys | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| keys ↔ keyboard bottom | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Usage rules

- **phan-biet** (bắt buộc) Dùng cho OTP, PIN, số tài khoản và luôn gắn ở đáy màn hoặc sheet; nhập số tiền dùng bàn phím riêng có phím '000'. — [payment-amount](./payment-amount.md), [pin-input](./pin-input.md)
- **ghep** Khi bàn phím số hiện, dải dưới cùng màn hình cùng màu nền với bàn phím, không để dải trắng.

## Relations

- confused-with → [payment-amount](./payment-amount.md), [pin-input](./pin-input.md)
- used by (composition) ← [fixed-bottom](./fixed-bottom.md), [text-field](./text-field.md)
- used by (related-to) ← [payment-amount](./payment-amount.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

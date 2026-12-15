# PinInput (`pin-input`)

Enter numeric PIN or OTP digits with the existing cell navigation.

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [pin-input.png](./pin-input.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `cell` | yes |  |
| `field` | no |  |
| `caret` | no |  |
| `message` | no |  |
| `indicator-row` | no |  |
| `indicator-frame` | no |  |
| `indicator` | no |  |
| `digit` | no |  |
| `message-group` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `length` | 4 · 6 · 8 | `6` | Number of input cells. |
| `value` | string | `` | Controlled digit string. |
| `error` | boolean |  | Shows error borders instead of focus and disabled styling. |
| `secure` | boolean |  | Displays each entered digit as a dot. |
| `disabled` | boolean |  | Disables all native inputs. |
| `variant` | box · underline · asterisk | `box` | Box compatibility, underline OTP, or masked PIN indicators. |
| `autoFocus` | boolean | `false` | Focus the next empty cell on mount and controlled reset; shows active state in read-only previews. |
| `errorMessage` | string |  | Validation message below the cells. |
| `cellLayout` | fill · bank-code | `fill` | Bank OTP places six or eight digits in the first columns of an eight-column row, using the underline gap. |
| `boxAppearance` | default · club · payment | `default` | Selects the native membership or payment treatment for boxed inputs. |

Callbacks: `onChange`.

## States and variants

`resting` · `active` · `filled` · `error` · `disabled` · `box` · `underline` · `asterisk` · `easing` · `underline-resting` · `underline-filled` · `underline-active` · `underline-disabled` · `club` · `payment`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `gap` | underline | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `gap` | asterisk | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-block` | asterisk | `space-stack-md` → `VpSpace.stackMd` | 12px |

**cell**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-pin-input-width` → private constant | 48px |
| `height` | default | `x-pin-input-height` → private constant | 56px |
| `radius` | default | `radius-field` → `VpRadius.field` | 16px |
| `stroke-width` | default | `x-pin-input-stroke` → private constant | 1px |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `text` | default | `type-input-pin-cell` → `VpType.inputPinCell` | Inter 24px/40px · weight 600 · dark Inter 24px/40px · weight 600 · gsm Google Sans Flex 24px/40px · weight 600 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `motion` | default | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `stroke` | disabled | `color-disabled-border` → `VpColors.disabledBorder` | #f5f5f5 · dark #343434 · gsm #f5f6f7 |
| `fill` | disabled | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `stroke` | error | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `stroke` | active | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `height` | underline | `x-pin-input-underline-height` → private constant | 42px |
| `text` | underline | `type-title-m-subtle` → `VpType.titleMSubtle` | Inter 20px/24px · weight 500 · spacing -0.1px · dark Inter 20px/24px · weight 500 · spacing -0.1px · gsm Google Sans Flex 20px/24px · weight 500 · spacing -0.1px |
| `stroke-width` | underline | `x-pin-input-active-stroke` → private constant | 2px |
| `stroke` | underline-resting | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `stroke` | underline-filled | `color-border-bold-primary` → `VpColors.borderBoldPrimary` | #a1a1a1 · dark #404040 · gsm #d0d9d9 |
| `stroke` | underline-active | `color-border-inverse-strong` → `VpColors.borderInverseStrong` | #121212 · dark #ffffff · gsm #2dccd3 |
| `stroke` | underline-disabled | `color-border-secondary` → `VpColors.borderSecondary` | #f5f5f5 · dark #171717 · gsm #f5f6f7 |
| `radius` | club | `radius-list-group` → `VpRadius.listGroup` | 14px |
| `radius` | payment | `radius-otp-cell` → `VpRadius.otpCell` | 8px |
| `text` | payment | `type-title-m-subtle` → `VpType.titleMSubtle` | Inter 20px/24px · weight 500 · spacing -0.1px · dark Inter 20px/24px · weight 500 · spacing -0.1px · gsm Google Sans Flex 20px/24px · weight 500 · spacing -0.1px |
| `fill` | payment | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `stroke` | payment | `color-border-bold-primary` → `VpColors.borderBoldPrimary` | #a1a1a1 · dark #404040 · gsm #d0d9d9 |
| `stroke-width` | club | `x-pin-input-box-active-stroke` → private constant | 1.5px |
| `stroke-width` | payment | `x-pin-input-box-active-stroke` → private constant | 1.5px |

**caret**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `x-pin-input-stroke` → private constant | 1px |
| `height` | default | `x-pin-input-caret-height` → private constant | 28px |
| `padding-block` | default | `x-pin-input-caret-top` → private constant | 7px |
| `fill` | default | `color-foreground-caret` → `VpColors.foregroundCaret` | #edbb62 · dark #edbb62 · gsm #1d858b |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |

**message**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `text` | default | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `min-height` | default | `size-icon-md` → `VpSize.iconMd` | 20px |

**indicator-row**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-card-padding` → `VpSpace.cardPadding` | 16px |

**indicator-frame**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `height` | default | `x-pin-input-indicator-height` → private constant | 36px |

**indicator**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-pin-input-dot-size` → private constant | 18px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `stroke-width` | default | `x-pin-input-stroke` → private constant | 1px |
| `stroke-width` | active | `x-pin-input-active-stroke` → private constant | 2px |
| `stroke` | default | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `stroke` | active | `color-decor-foreground-blue` → `VpColors.decorForegroundBlue` | #2b7fff |
| `stroke` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `fill` | filled | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `fill` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `shadow` | active | `x-pin-input-active-shadow-blur` → private constant | 4px |
| `motion` | default | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |

**digit**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-l` → `VpType.titleL` | Inter 24px/32px · weight 600 · spacing -0.25px · dark Inter 24px/32px · weight 600 · spacing -0.25px · gsm Google Sans Flex 24px/32px · weight 600 · spacing -0.25px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| cell ↔ cell | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Usage rules

- **khi-dung** (bắt buộc) OTP và mã ngân hàng dùng kiểu gạch chân 6 hoặc 8 ô; PIN dùng kiểu dấu sao 6 ô, che số.
- **trang-thai** (bắt buộc) Sai OTP hay PIN thì báo ngay dưới các ô, không dùng toast hay dialog. — [toast-bar](./toast-bar.md), [dialog](./dialog.md)
- **trang-thai** (bắt buộc) Đang kiểm mã thì khoá các ô.
- **trang-thai** OTP qua SMS tự gửi khi nhập đủ số cuối, màn không có nút chính. — [button](./button.md)
- **noi-dung** Báo sai PIN thì nói rõ còn mấy lần thử.

## Relations

- related-to → [button](./button.md), [dialog](./dialog.md), [toast-bar](./toast-bar.md)
- used by (related-to) ← [header](./header.md), [text-button](./text-button.md)
- used by (confused-with) ← [keypad-ios](./keypad-ios.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

# Toggle (`toggle`)

Switch one setting on or off.

Group: Selections · tier: base · architecture checks 13/13 · reference picture: [toggle.png](./toggle.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `active-track` | no |  |
| `thumb` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `checked` | boolean |  | Controlled selected state; otherwise internal state is used. |
| `defaultChecked` | boolean | `false` | Sets the initial uncontrolled selection. |
| `disabled` | boolean | `false` | Disables setting changes. |
| `id` | string |  | DOM control identity. |
| `aria-label` | string |  | Accessible control name. |
| `variant` | default · recipient · payment · club | `default` | Selects the gallery, recipient, VinPay settings, or large VinClub settings presentation. |

Callbacks: `onChange`.

## States and variants

`off` · `on` · `disabled-off` · `disabled-on` · `focus-visible`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-toggle-track` → `VpSize.toggleTrack` | 39px |
| `height` | default | `size-selection` → `VpSize.selection` | 24px |
| `min-width` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-background-surface-tertiary` → `VpColors.backgroundSurfaceTertiary` | #e5e5e5 · dark #2e2e2e · gsm #e5e5e5 |
| `fill` | disabled-off | `color-disabled-background` → `VpColors.disabledBackground` | #e5e5e5 · dark #525252 · gsm #e5e5e5 |
| `stroke` | focus-visible | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `stroke-width` | focus-visible | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `gap` | focus-visible | `size-focus-offset` → `VpSize.focusOffset` | 3px |
| `width` | recipient | `x-toggle-recipient-width` → private constant | 44px |
| `height` | recipient | `x-toggle-recipient-height` → private constant | 26px |
| `fill` | recipient-off | `x-toggle-recipient-off` → private constant | #d4d4d4 |
| `width` | club | `x-toggle-club-width` → private constant | 52px |
| `height` | club | `x-toggle-club-height` → private constant | 32px |
| `fill` | club | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `fill` | club-on | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `opacity` | club-disabled | `x-toggle-club-disabled` → private constant | {number.0-5} |
| `fill` | payment-on | `color-background-contextual-inverse` → `VpColors.backgroundContextualInverse` | #080808 · dark #ffffff · gsm #080808 |

**active-track**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-background-inverse-strong` → `VpColors.backgroundInverseStrong` | #1f1f1f · dark #ffffff · gsm #2dccd3 |
| `stroke` | default | `color-border-inverse-strong` → `VpColors.borderInverseStrong` | #121212 · dark #ffffff · gsm #2dccd3 |
| `stroke-width` | default | `size-selection-stroke` → `VpSize.selectionStroke` | 1px |
| `motion` | default | `motion-toggle-duration` → `VpMotion.motionToggleDuration` | 200ms |
| `motion` | on | `motion-toggle-easing` → `VpMotion.motionToggleEasing` | 0 0.42, 1 0, 2 0.58, 3 1 |
| `opacity` | default | `x-toggle-hidden` → private constant | {number.0} |
| `opacity` | on | `x-toggle-visible` → private constant | {number.1} |
| `fill` | recipient-on | `color-foreground-success-on-inverse` → `VpColors.foregroundSuccessOnInverse` | #00b182 · dark #00dda3 · gsm #29bd4e |

**thumb**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `size` | default | `size-toggle-thumb` → `VpSize.toggleThumb` | 20px |
| `gap` | default | `space-toggle-inset` → `VpSpace.toggleInset` | 2px |
| `fill` | default | `color-background-contextual-white` → `VpColors.backgroundContextualWhite` | #ffffff |
| `fill` | on | `color-foreground-inverse` → `VpColors.foregroundInverse` | #ffffff · dark #080808 · gsm #ffffff |
| `opacity` | default | `x-toggle-visible` → private constant | {number.1} |
| `opacity` | disabled-off | `x-toggle-disabled-off` → private constant | {number.0-4} |
| `opacity` | disabled-on | `x-toggle-disabled-on` → private constant | {number.0-8} |
| `motion` | default | `motion-toggle-duration` → `VpMotion.motionToggleDuration` | 200ms |
| `motion` | on | `motion-toggle-easing` → `VpMotion.motionToggleEasing` | 0 0.42, 1 0, 2 0.58, 3 1 |
| `size` | recipient | `x-toggle-recipient-thumb` → private constant | 22px |
| `fill` | recipient | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `shadow` | recipient | `elevation-small` → `VpShadow.elevationSmall` | 0 color #0000001a, offsetX 0px, offsetY 1px, blur 3px, spread 0px, 1 color #0000001a, offsetX 0px, offsetY 1px, blur 2px, spread -1px |
| `size` | club | `x-toggle-club-thumb` → private constant | 28px |
| `shadow` | club | `x-toggle-club-shadow` → private constant | color #00000026, offsetX 0px, offsetY 2px, blur 4px, spread 0px |
| `fill` | payment | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| toggle inset ↔ control | 0 | `space-toggle-inset` → `VpSpace.toggleInset` | 2px |

## Usage rules

- **khi-dung** (bắt buộc) Dùng toggle cho cài đặt bật/tắt có hiệu lực ngay, không cần bấm xác nhận.
- **thay-bang** (bắt buộc) Chọn nhiều mục liên quan, cài đặt phải lưu hoặc phụ thuộc cài đặt khác thì dùng checkbox hoặc radio. — [checkbox](./checkbox.md), [radio](./radio.md)
- **thay-bang** Toggle không thay nút hành động; việc cần xác nhận như xoá thì không dùng toggle. — [button](./button.md)
- **phan-biet** Bật/tắt một thứ thì dùng toggle; chọn giữa hai phương án khác nhau hay hơn hai lựa chọn thì dùng segment-tab. — [segment-tab](./segment-tab.md)
- **noi-dung** (bắt buộc) Toggle luôn có nhãn nói rõ nó điều khiển gì, đặt bên ngoài; cần thì thêm dòng mô tả khi bật sẽ ra sao.

## Relations

- confused-with → [segment-tab](./segment-tab.md)
- use-instead → [button](./button.md), [checkbox](./checkbox.md), [radio](./radio.md)
- used by (confused-with) ← [checkbox](./checkbox.md), [radio](./radio.md), [segment-tab](./segment-tab.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

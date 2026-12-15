# TextField (`text-field`)

Enter a labeled value with clear, helper and error feedback.

Group: Forms · tier: composite · architecture checks 13/13 · reference picture: [text-field.png](./text-field.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `container` | yes |  |
| `leading` | no |  |
| `content` | yes |  |
| `label` | no |  |
| `value` | yes |  |
| `input` | yes |  |
| `preview-caret` | no | [input-caret](./input-caret.md) |
| `clear` | no |  |
| `clear-glyph` | no | [clear-icon](./clear-icon.md) |
| `trailing` | no |  |
| `help` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `variant` | string | `default` | Use vinclub for the always-visible label and input used by the VinClub field. |
| `label` | string |  | Label that floats when focused or filled. |
| `helpText` | string |  | Supporting text beneath the field. |
| `error` | string |  | Error copy that replaces help text and marks the field invalid. |
| `leadingIcon` | object |  | Icon before the field content. |
| `trailingIcon` | object |  | Icon after the field content; suppresses the clear action. |
| `clearable` | boolean | `true` | Allows clearing a focused, nonempty value. |
| `disabled` | boolean |  | Inherited native input contract. |
| `readOnly` | boolean |  | Inherited native input contract. |
| `value` | object |  | Inherited native input contract. |
| `defaultValue` | object |  | Inherited native input contract. |
| `type` | string |  | Inherited native input contract. |
| `autoFocus` | boolean |  | Inherited native input contract. |
| `aria-label` | string |  | Inherited native input contract. |

Callbacks: `onClear`, `onChange`, `onFocus`, `onBlur`.

## States and variants

`outfocus` · `resting` · `focus` · `typing` · `filled` · `filled-disabled` · `error` · `read-only` · `clear-visible` · `preview-focus` · `disabled` · `easing` · `placeholder`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**container**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-height` | default | `x-text-field-field-height` → private constant | 58px |
| `gap` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `radius` | default | `radius-field` → `VpRadius.field` | 16px |
| `stroke-width` | default | `x-text-field-stroke` → private constant | 1px |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `padding-inline` | default | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| `padding-block` | default | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |
| `motion` | default | `motion-input-control-duration` → `VpMotion.motionInputControlDuration` | 150ms |
| `motion` | easing | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `stroke` | disabled | `color-disabled-border` → `VpColors.disabledBorder` | #f5f5f5 · dark #343434 · gsm #f5f6f7 |
| `fill` | disabled | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `stroke` | focus | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `stroke` | error | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `stroke` | resting | `color-border-bold-primary` → `VpColors.borderBoldPrimary` | #a1a1a1 · dark #404040 · gsm #d0d9d9 |
| `stroke` | vinclub-focus | `color-border-inverse-strong` → `VpColors.borderInverseStrong` | #121212 · dark #ffffff · gsm #2dccd3 |
| `stroke` | vinclub-error | `color-border-danger` → `VpColors.borderDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

**leading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-helper` → `VpType.inputHelper` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text` | resting | `type-body-m` → `VpType.bodyM` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |
| `min-height` | resting | `type-input-helper` → `VpType.inputHelper` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `text-color` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

**value**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |

**input**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | placeholder | `color-foreground-placeholder` → `VpColors.foregroundPlaceholder` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text` | placeholder | `type-input-helper` → `VpType.inputHelper` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |

**clear**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |
| `icon-color` | default | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `padding-inline` | default | `space-clear-hit` → `VpSpace.clearHit` | 14px |
| `stroke-width` | focus | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `gap` | focus | `size-clear-focus-offset` → `VpSize.clearFocusOffset` | 4px |

**trailing**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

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
| container edge ↔ content | 3 | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| container top/bottom ↔ content | 3 | `space-input-block-inset` → `VpSpace.inputBlockInset` | 10px |
| label ↔ value | 1 | `space-input-label-gap` → `VpSpace.inputLabelGap` | 2px |
| icon ↔ content | 2 | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| container ↔ help | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| clear glyph ↔ hit area edge | 0 | `space-clear-hit` → `VpSpace.clearHit` | 14px |

## Usage rules

- **thay-bang** (bắt buộc) Nội dung dài, có thể nhiều dòng thì dùng ô nhiều dòng; ô nhập chỉ cho câu trả lời ngắn. — [text-area](./text-area.md)
- **thay-bang** Chọn từ danh sách có sẵn thì dùng ô chọn, không bắt người dùng gõ. — [dropdown](./dropdown.md), [select](./select.md)
- **ghep** (bắt buộc) Ô nhập nào cũng có nhãn luôn hiện; không dùng placeholder hay dòng gợi ý thay cho nhãn.
- **ghep** (bắt buộc) Bàn phím hợp với nội dung; ô chỉ nhập số như số tài khoản dùng bàn phím số gắn ở chân màn. — [keypad-ios](./keypad-ios.md), [fixed-bottom](./fixed-bottom.md)
- **ghep** Thông tin tra cứu được mà người dùng không sửa (vd tên người nhận) hiện trong ô nhập bị khoá; đang tải thì hiện khung chờ. — [skeleton](./skeleton.md)
- **trang-thai** (bắt buộc) Lỗi của ô nhập báo ngay dưới ô đó, không dùng toast hay dialog. — [toast-bar](./toast-bar.md), [dialog](./dialog.md)
- **trang-thai** (bắt buộc) Dòng lỗi hiện thay chỗ dòng gợi ý và mất ngay khi đã nhập đúng.
- **trang-thai** (bắt buộc) Chỉ kiểm lỗi khi người dùng đã nhập xong ô, không bắt lỗi lúc đang gõ dở.
- **trang-thai** Nút xoá nhanh ở cuối ô chỉ hiện khi ô đã có chữ. — [icon-button](./icon-button.md)
- **trang-thai** Ô nhập đã đủ độ dài thì không cho gõ thêm, hiện dòng gợi ý, không báo lỗi.
- **noi-dung** (bắt buộc) Câu báo lỗi ngắn (một câu), lời nhẹ nhàng, chỉ rõ cách sửa; ô bỏ trống thì nhắc cần nhập gì.
- **noi-dung** (bắt buộc) Đa số ô bắt buộc thì chỉ ghi '(không bắt buộc)' ở ô còn lại, không dùng dấu sao.
- **noi-dung** (bắt buộc) Nhãn ngắn, viết hoa chữ đầu, không có dấu hai chấm, không bị cắt hay xuống dòng.
- **noi-dung** Dòng gợi ý chỉ dùng khi thật cần: một câu ngắn, không dấu chấm cuối, không chứa link.

## Relations

- composition → [fixed-bottom](./fixed-bottom.md), [keypad-ios](./keypad-ios.md), [skeleton](./skeleton.md)
- related-to → [dialog](./dialog.md), [icon-button](./icon-button.md), [toast-bar](./toast-bar.md)
- use-instead → [dropdown](./dropdown.md), [select](./select.md), [text-area](./text-area.md)
- used by (related-to) ← [button](./button.md), [dialog](./dialog.md), [select](./select.md)
- used by (use-instead) ← [feedback-state](./feedback-state.md), [inform-message](./inform-message.md)
- used by (confused-with) ← [text-area](./text-area.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target, R-spacing-proximity (see ../README.md).

# InformMessage (`inform-message`)

Present contextual information and an optional inline action.

Group: Feedback · tier: composite · architecture checks 13/13 · reference picture: [inform-message.png](./inform-message.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `icon-frame` | no |  |
| `icon` | no |  |
| `content` | no |  |
| `body` | no |  |
| `action` | no | [text-button](./text-button.md) |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `presentation` | control · wallet · club · payment | `control` | Selects the established contextual information surface and typography. |
| `icon` | object |  | Optional replacement for the default Hugeicons InformationCircleIcon; null hides it. |
| `body` | object |  | Contextual information content. |
| `actionLabel` | string |  | Optional inline action label. |
| `hierarchy` | primary · secondary · warning · success · error | `secondary` | Contextual information hierarchy. |

Callbacks: `onAction`.

## States and variants

`wallet` · `club` · `payment` · `club-dark` · `primary` · `secondary` · `icon` · `action` · `warning` · `success` · `error`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | wallet | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `radius` | club | `x-inform-message-club-radius` → private constant | 14px |
| `fill` | club | `x-inform-message-club-info-fill` → private constant | #eff6ff |
| `fill` | club-dark | `x-inform-message-club-info-fill-dark` → private constant | #162456 |
| `radius` | payment | `radius-surface-inset` → `VpRadius.surfaceInset` | 12px |
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `radius` | default | `radius-input` → `VpRadius.input` | 12px |
| `padding-inline` | default | `space-surface-inline-inset` → `VpSpace.surfaceInlineInset` | 14px |
| `padding-block` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `fill` | secondary | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `fill` | primary | `color-background-contextual-info-subtle` → `VpColors.backgroundContextualInfoSubtle` | #eff6ff · dark #162456 · gsm #eff6ff |
| `fill` | warning | `color-background-contextual-warning-subtle` → `VpColors.backgroundContextualWarningSubtle` | #fff4dd · dark #40311d · gsm #fbf8ed |
| `fill` | success | `color-background-contextual-success-subtle` → `VpColors.backgroundContextualSuccessSubtle` | #f1f8ea · dark #253525 · gsm #eefbf2 |
| `fill` | error | `color-background-contextual-danger-subtle` → `VpColors.backgroundContextualDangerSubtle` | #fff2ec · dark #49251f · gsm #fbf2ee |
| `gap` | club | `space-inline-lg` → `VpSpace.inlineLg` | 12px |

**body**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | payment | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text` | default | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

**icon-frame**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |
| `padding-block` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-inform-message-glyph-size` → private constant | 18px |
| `icon-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `icon-color` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `size` | club | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `padding-block` | club | `space-stack-xs` → `VpSpace.stackXs` | 4px |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| body ↔ action | 1 | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| icon ↔ text | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| frame block ↔ content | 3 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| frame inline ↔ content | 3 | `space-surface-inline-inset` → `VpSpace.surfaceInlineInset` | 14px |

## Usage rules

- **khi-dung** (bắt buộc) Thông tin phụ không chặn (hạn dùng, hướng dẫn, lưu ý an toàn) đặt trong nội dung; không nút đóng, không báo lỗi ô nhập. — [dialog](./dialog.md)
- **thay-bang** (bắt buộc) Lỗi ô nhập hay số tiền báo ngay dưới ô đó, không dùng khối thông báo thay thế. — [text-field](./text-field.md), [payment-amount](./payment-amount.md)
- **phan-biet** (bắt buộc) Khối thông báo nằm yên, không tự biến mất, không che nội dung; thông tin quan trọng không để trong toast. — [toast-bar](./toast-bar.md)
- **ghep** (bắt buộc) Đặt sát thứ nó nói tới: của cả màn thì ngay dưới header, của một nhóm thì trong nhóm, dưới tiêu đề. — [header](./header.md), [section](./section.md)
- **ghep** (bắt buộc) Khối thông báo có tối đa một thao tác, là một nút chữ. — [text-button](./text-button.md)
- **ghep** Khối thông báo có icon ở đầu.
- **ghep** Mỗi màn chỉ một khối thông báo; nhiều thì gộp lại hoặc chỉ giữ cái quan trọng nhất.
- **trang-thai** Thông báo có nội dung quan trọng hoặc bước bắt buộc thì không cho đóng.
- **noi-dung** (bắt buộc) Nội dung 1–2 câu ngắn, một ý; chỉ có tiêu đề khi cần, thân không lặp lại tiêu đề.
- **noi-dung** (bắt buộc) Thông báo lỗi nói rõ lỗi từ đâu và cách đi tiếp, không đổ lỗi cho người dùng.

## Relations

- composition → [header](./header.md), [section](./section.md), [text-button](./text-button.md)
- confused-with → [toast-bar](./toast-bar.md)
- related-to → [dialog](./dialog.md)
- use-instead → [payment-amount](./payment-amount.md), [text-field](./text-field.md)
- used by (use-instead) ← [dialog](./dialog.md), [toast-bar](./toast-bar.md)
- used by (related-to) ← [template-result](./template-result.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-spacing-proximity, R-icon-set (see ../README.md).

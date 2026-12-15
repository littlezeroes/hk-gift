# ToastBar (`toast-bar`)

Present a compact status message with optional action and dismiss control.

Group: Feedback · tier: composite · architecture checks 13/13 · current variants: playbook → Toast Bar

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `icon-frame` | no |  |
| `icon` | no |  |
| `content` | no |  |
| `title` | no |  |
| `body` | no |  |
| `action` | no |  |
| `close` | no |  |
| `close-glyph` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `icon` | object |  | Defaults to the Hugeicons glyph for the status. Pass null to omit. |
| `title` | string |  | Optional status heading. |
| `body` | string |  | Optional message copy. |
| `actionLabel` | string |  | Shows an inline action with this label. |
| `type` | default · error · success | `default` | Default, error or success presentation. |

Callbacks: `onAction`, `onClose`.

## States and variants

`default` · `error` · `success` · `action` · `dismissible`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `radius` | default | `radius-input` → `VpRadius.input` | 12px |
| `padding-inline` | default | `space-surface-inline-inset` → `VpSpace.surfaceInlineInset` | 14px |
| `padding-block` | default | `space-surface-inline-inset` → `VpSpace.surfaceInlineInset` | 14px |
| `fill` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | default | `color-foreground-inverse` → `VpColors.foregroundInverse` | #ffffff · dark #080808 · gsm #ffffff |
| `fill` | error | `color-decor-background-rose-subtle` → `VpColors.decorBackgroundRoseSubtle` | #fff1f2 · dark #4c0519 · gsm #fff1f2 |
| `fill` | success | `color-decor-background-green-subtle` → `VpColors.decorBackgroundGreenSubtle` | #e5fcf6 · dark #001610 · gsm #e5fcf6 |
| `text-color` | error | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | success | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-md` → `VpSize.iconMd` | 20px |
| `icon-color` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `icon-color` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `icon-color` | success | `color-foreground-success` → `VpColors.foregroundSuccess` | #296b4d · dark #b3d8a9 · gsm #29bd4e |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |

**body**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | success | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | error | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**close**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-surface-corner-small` → `VpRadius.surfaceCornerSmall` | 4px |
| `stroke-width` | focus-visible | `size-surface-stroke` → `VpSize.surfaceStroke` | 1px |
| `stroke` | focus-visible | `color-component-surface-ring` → `VpColors.componentSurfaceRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `padding-block` | default | `space-button-press-block` → `VpSpace.buttonPressBlock` | 2px |

**close-glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-sm` → `VpSize.iconSm` | 16px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| toast edge ↔ content | 3 | `space-surface-inline-inset` → `VpSpace.surfaceInlineInset` | 14px |
| icon ↔ content ↔ action ↔ close | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| title ↔ body | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

## Usage rules

- **khi-dung** (bắt buộc) Toast báo kết quả việc vừa xảy ra trên màn (đổi tài khoản, đã lưu ảnh); không dùng để hỏi quyết định. — [dialog](./dialog.md)
- **thay-bang** (bắt buộc) Lỗi quan trọng, cần xử lý ngay hoặc kéo dài thì không dùng toast. — [dialog](./dialog.md), [inform-message](./inform-message.md)
- **ghep** (bắt buộc) Toast không có nút hành động. — [button](./button.md), [text-button](./text-button.md)
- **trang-thai** (bắt buộc) Toast tự ẩn sau vài giây và người dùng đóng được. — [icon-button](./icon-button.md)
- **trang-thai** Toast báo lỗi dùng kiểu lỗi, báo thành công dùng kiểu thành công.
- **trang-thai** Mỗi lúc chỉ hiện một toast; nhiều tin thì gộp lại hoặc chỉ hiện tin quan trọng nhất.
- **truy-cap** Thông tin trong toast phải tìm lại được ở chỗ khác, vì toast tự ẩn.
- **noi-dung** Nội dung toast ngắn, một hai câu, không quá 3 dòng, không lặp lại tiêu đề.
- **noi-dung** Câu thông báo luôn đặt cùng một chỗ trong toast, không lúc tiêu đề lúc nội dung.

## Relations

- composition → [button](./button.md), [text-button](./text-button.md)
- related-to → [dialog](./dialog.md), [icon-button](./icon-button.md)
- use-instead → [dialog](./dialog.md), [inform-message](./inform-message.md)
- used by (use-instead) ← [dialog](./dialog.md)
- used by (related-to) ← [glass-bar](./glass-bar.md), [pin-input](./pin-input.md), [template-result](./template-result.md), [text-field](./text-field.md)
- used by (confused-with) ← [inform-message](./inform-message.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-spacing-proximity (see ../README.md).

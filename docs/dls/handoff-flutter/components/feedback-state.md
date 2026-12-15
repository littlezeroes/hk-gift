# FeedbackState (`feedback-state`)

Present block or screen feedback with artwork, copy and an optional action.

Group: Feedback · tier: composite · architecture checks 13/13 · reference picture: [feedback-state.png](./feedback-state.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `content` | no |  |
| `visual` | no |  |
| `illustration` | no |  |
| `empty-visual` | no |  |
| `text` | no |  |
| `title` | no |  |
| `description` | no |  |
| `text-action` | no |  |
| `action-label` | no |  |
| `action` | no |  |
| `wallet` | no |  |
| `wallet-empty` | no |  |
| `wallet-icon` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `icon` | object |  | Optional icon content used when no illustration or semantic empty visual is selected. |
| `visual` | object |  | Optional custom visual content; nested semantic empty artwork is detected. |
| `illustration` | object |  | Approved task-specific illustration key. |
| `emptyKind` | object |  | Semantic empty artwork kind. |
| `visualSize` | number |  | Compatibility override for artwork dimensions. |
| `title` | string |  | Feedback heading. |
| `description` | string |  | Optional explanatory copy. |
| `actionLabel` | string |  | Label for the optional action. |
| `actionProps` | object |  | Additional attributes and handlers for the action component. |
| `size` | block · screen | `block` | Block or screen presentation. |
| `actionHierarchy` | primary · secondary | `primary` | Button hierarchy for button actions. |
| `actionVariant` | button · text | `button` | Renders a button or a text action. |
| `imageSrc` | string |  | Asset URL in the wallet feedback presentation. |
| `variant` | default · status | `default` | Wallet feedback uses a contained icon by default, or the full-screen size for a status result. |

Callbacks: `onAction`.

## States and variants

`block` · `screen` · `illustration` · `semantic-empty` · `text-action` · `button-action` · `no-action`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `padding-block` | default | `x-feedback-state-block-inset` → private constant | 40px |
| `padding-block` | screen | `x-feedback-state-screen-inset` → private constant | 40px |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `gap` | screen | `x-feedback-state-screen-gap` → private constant | 32px |
| `padding-inline` | screen | `x-feedback-state-screen-gap` → private constant | 32px |

**visual**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-surface-feedback-icon` → `VpSize.surfaceFeedbackIcon` | 64px |
| `size` | illustration | `size-surface-feedback-illustration` → `VpSize.surfaceFeedbackIllustration` | 200px |
| `size` | semantic-empty | `size-surface-empty-visual` → `VpSize.surfaceEmptyVisual` | 112px |
| `stroke-width` | default | `x-feedback-state-visual-stroke` → private constant | 3px |

**text**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-inline` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `gap` | screen | `x-feedback-state-text-gap` → private constant | 10px |

**text-action**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**wallet-icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**description**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| content ↔ button action | 4 | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| block visual ↔ text | 3 | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| block title ↔ description | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| text ↔ text action | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Usage rules

- **khi-dung** (bắt buộc) Tìm không ra kết quả thì hiện khối trống với tiêu đề 'Không tìm thấy …' và một dòng gợi ý. — [search-bar](./search-bar.md)
- **thay-bang** Lỗi của một ô nhập báo ngay cạnh ô đó, không dùng khối trạng thái. — [text-field](./text-field.md)
- **ghep** (bắt buộc) Tải lỗi thì khối báo lỗi có đúng một nút 'Thử lại'. — [button](./button.md)
- **ghep** (bắt buộc) Màn kết quả, giới thiệu hay lỗi toàn màn dùng khối trạng thái lớn; nút đặt ở đáy màn, không nằm trong khối. — [fixed-bottom](./fixed-bottom.md), [button](./button.md)
- **ghep** Khối trống có tối đa một nút, dành cho việc quan trọng nhất; không có việc gì thì ẩn nút. — [button](./button.md), [text-button](./text-button.md)
- **ghep** Danh sách trống mà người dùng không làm gì được ngay thì chỉ có tiêu đề và mô tả, không có nút. — [button](./button.md)
- **noi-dung** (bắt buộc) Khối trống chỉ cho người dùng bước tiếp theo, không để họ vào ngõ cụt.
- **noi-dung** (bắt buộc) Báo lỗi nói rõ chuyện gì xảy ra và cách xử lý; không mã lỗi, không tiêu đề chung chung kiểu 'Lỗi'.
- **noi-dung** (bắt buộc) Lời trong khối ngắn, dễ hiểu, lịch sự; không đổ lỗi, không đùa, không làm người dùng thấy mình sai.
- **noi-dung** Khối trống giải thích vì sao chưa có nội dung và tính năng giúp được gì.
- **khac** Use task-specific artwork from the approved Visual System.

## Relations

- composition → [button](./button.md), [fixed-bottom](./fixed-bottom.md), [text-button](./text-button.md)
- related-to → [search-bar](./search-bar.md)
- use-instead → [text-field](./text-field.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

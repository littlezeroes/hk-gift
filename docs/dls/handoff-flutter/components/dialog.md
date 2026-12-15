# Dialog (`dialog`)

Present a modal decision with optional icon or image and an action group.

Group: Modals · tier: composite · architecture checks 13/13 · reference picture: [dialog.png](./dialog.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `overlay` | no |  |
| `image` | no |  |
| `body` | no |  |
| `icon` | no | [slot-popup](./slot-popup.md) |
| `text` | no |  |
| `title` | no |  |
| `description` | no |  |
| `footer` | no |  |
| `actions` | no |  |
| `wallet-image` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `open` | boolean |  | Shows the modal while true. |
| `type` | default · icon · image | `default` | Chooses the default, icon or image composition. |
| `image` | object |  | Supplies the image frame content. |
| `icon` | object |  | Supplies the optional leading illustration. |
| `title` | string |  | Sets the modal heading. |
| `description` | string |  | Sets the supporting message. |
| `primaryLabel` | string | `Confirm` | Labels the primary action. |
| `secondaryLabel` | string | `Cancel` | Labels the secondary action. |
| `footerProps` | object |  | Configures the composed action group. |
| `surface` | wallet |  | WalletDialog groups native wallet actions and applies its image tile. |
| `iconType` | warning · error · info · verify |  | Selects the shared SlotPopup artwork when a custom icon is absent. |
| `intent` | action · choice |  | Action intent stacks the payment dialog actions vertically. |
| `layout` | horizontal · vertical |  | Explicit action group layout takes precedence over intent. |

Callbacks: `onClose`.

## States and variants

`closed` · `open` · `read-only-preview` · `default` · `icon` · `image`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `space-dialog-margin` → `VpSpace.dialogMargin` | 16px |
| `min-width` | default | `layout-screen-width` → `VpLayout.screenWidth` | 390px |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `radius` | default | `radius-card` → `VpRadius.card` | 28px |
| `shadow` | default | `elevation-dialog` → `VpShadow.elevationDialog` | 0 color #0000001a, offsetX 0px, offsetY 20px, blur 25px, spread -5px, 1 color #0000001a, offsetX 0px, offsetY 8px, blur 10px, spread -6px |
| `width` | wallet | `size-surface-compact-control` → `VpSize.surfaceCompactControl` | 32px |

**overlay**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-contextual-overlay` → `VpColors.backgroundContextualOverlay` | #26262699 · dark #00000066 · gsm #26262699 |
| `size` | default | `x-dialog-overlay-blur` → private constant | 5px |

**image**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `x-dialog-image-height` → private constant | 80px |

**body**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `padding-inline` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `padding-block` | default | `x-dialog-block-inset` → private constant | 20px |
| `padding-block` | open | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-dialog-icon-size` → private constant | 36px |
| `icon-color` | wallet-warning | `color-component-surface-warning` → `VpColors.componentSurfaceWarning` | #f59e0b · dark #fbbf24 · gsm #d2a92d |

**text**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-dialog-title` → `VpType.dialogTitle` | Inter 20px/24px · weight 600 · spacing -0.1px · dark Inter 20px/24px · weight 600 · spacing -0.1px · gsm Google Sans Flex 20px/24px · weight 600 · spacing -0.1px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**description**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-input-text` → `VpType.inputText` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**footer**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-block` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `padding-block` | image | `x-dialog-block-inset` → private constant | 20px |

**wallet-image**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-surface-dialog-image` → `VpSize.surfaceDialogImage` | 80px |
| `padding-block` | top | `space-surface-amount-inset` → `VpSpace.surfaceAmountInset` | 20px |
| `fill` | default | `color-background-surface-tertiary` → `VpColors.backgroundSurfaceTertiary` | #e5e5e5 · dark #2e2e2e · gsm #e5e5e5 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| title ↔ description | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| icon ↔ text | 3 | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| body sides ↔ content | 4 | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| body top ↔ content | 3 | `x-dialog-block-inset` → private constant | 20px |
| body bottom ↔ content | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| footer sides ↔ actions | 3 | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| default footer top ↔ actions | 3 | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| footer bottom / image footer top ↔ actions | 3 | `x-dialog-block-inset` → private constant | 20px |

## Usage rules

- **thay-bang** (bắt buộc) Chỉ dùng dialog cho việc quan trọng cần người dùng quyết; thông tin thường hiện ngay trong màn hoặc toast. — [toast-bar](./toast-bar.md), [inform-message](./inform-message.md)
- **thay-bang** (bắt buộc) Không dùng dialog cho form phức tạp hay nội dung dài; danh sách chọn dài dùng bottom sheet. — [bottom-sheet](./bottom-sheet.md)
- **ghep** (bắt buộc) Dialog có một hoặc hai nút, không bao giờ ba; đúng một nút chính. — [button](./button.md), [button-group](./button-group.md)
- **ghep** (bắt buộc) Nút của dialog dùng cụm nút chuẩn: huỷ bên trái, nút chính bên phải; xếp dọc thì nút chính trên. — [button-group](./button-group.md)
- **ghep** Dialog hai nút xếp ngang. — [button-group](./button-group.md)
- **ghep** Icon của dialog chỉ là không có hoặc icon trạng thái chuẩn (cảnh báo, lỗi, thông tin); không tự vẽ.
- **trang-thai** (bắt buộc) Dialog luôn có cách đóng rõ ràng (nút huỷ, chạm ra ngoài); nút huỷ không bao giờ bị tắt.
- **trang-thai** Nhập sai trong dialog thì dialog vẫn mở, báo lỗi ngay dưới ô nhập. — [text-field](./text-field.md)
- **trang-thai** Sinh trắc học sai lần đầu: 'Thử lại' và 'Hủy'; sai lần hai: chỉ còn 'Nhập mã PIN' kèm icon lỗi.
- **noi-dung** (bắt buộc) Dialog yêu cầu làm trước (xác thực, liên kết ngân hàng): nút chính 'làm ngay', nút phụ 'Để sau'.
- **noi-dung** (bắt buộc) Tiêu đề và nút nói rõ việc sẽ xảy ra; tránh 'Lỗi', 'OK', 'Bạn có chắc không?'.
- **noi-dung** Dialog một nút thì đó là nút xác nhận đã đọc, ghi 'Đã hiểu'.
- **noi-dung** Dialog 'thoát bước này?': nút chính giữ người dùng ở lại, nút phụ để thoát.

## Relations

- composition → [button](./button.md), [button-group](./button-group.md)
- related-to → [text-field](./text-field.md)
- use-instead → [bottom-sheet](./bottom-sheet.md), [inform-message](./inform-message.md), [toast-bar](./toast-bar.md)
- used by (composition) ← [button-group](./button-group.md), [dropdown-menu](./dropdown-menu.md)
- used by (related-to) ← [button](./button.md), [inform-message](./inform-message.md), [payment-amount](./payment-amount.md), [pin-input](./pin-input.md), [popover](./popover.md), [text-field](./text-field.md), [toast-bar](./toast-bar.md)
- used by (use-instead) ← [tip](./tip.md), [toast-bar](./toast-bar.md), [tooltip](./tooltip.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

# BottomSheet (`bottom-sheet`)

Present bottom-anchored modal content with optional header, footer and home indicator.

Group: Modals · tier: composite · architecture checks 13/13 · reference picture: [bottom-sheet.png](./bottom-sheet.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `overlay` | no |  |
| `title` | no |  |
| `grabber` | no |  |
| `handle` | no |  |
| `header` | no |  |
| `content` | no |  |
| `footer` | no |  |
| `home` | no |  |
| `home-bar` | no |  |
| `wallet-panel` | no |  |
| `wallet-overlay` | no |  |
| `wallet-inline-content` | no |  |
| `wallet-home` | no |  |
| `wallet-home-bar` | no |  |
| `wallet-header` | no |  |
| `wallet-header-row` | no |  |
| `wallet-back` | no |  |
| `wallet-trailing` | no |  |
| `wallet-heading` | no |  |
| `wallet-content` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `open` | boolean |  | Controls whether the modal sheet is open. |
| `header` | object |  | Optional fixed header content. |
| `footer` | object |  | Optional fixed footer content. |
| `contentClassName` | string |  | Compatibility classes for the scrollable content slot. |
| `layer` | number | `50` | Stacking layer shared by overlay and panel. |
| `showGrabber` | boolean | `true` | Shows the grabber region when true. |
| `aria-label` | string |  | Accessible sheet title. |
| `inline` | boolean |  | WalletBottomSheet only. Compose inside the host frame. |
| `showHomeIndicator` | boolean | `true` | Visibility in the inline wallet presentation. |
| `height` | hug · max | `hug` | Max fills the viewport below a touch-target-height backdrop strip. Hug caps content height at the same limit. |
| `slotLayout` | vertical · horizontal | `vertical` |  |
| `title` | object |  | Wallet sheet heading; omit to show the grabber. |
| `closeIcon` | chevron · x | `chevron` |  |
| `headerRight` | object |  | Trailing action in the wallet header. |

Callbacks: `onClose`, `onBack`.

## States and variants

`closed` · `open` · `read-only-preview` · `grabber-hidden` · `header` · `footer` · `wallet-inline` · `wallet-modal`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `x-bottom-sheet-maximum-height` → private constant | 790px |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `radius` | default | `radius-card` → `VpRadius.card` | 28px |

**overlay**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-contextual-overlay` → `VpColors.backgroundContextualOverlay` | #26262699 · dark #00000066 · gsm #26262699 |

**title**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-surface-stroke` → `VpSize.surfaceStroke` | 1px |

**grabber**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**handle**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-surface-dialog-icon` → `VpSize.surfaceDialogIcon` | 36px |
| `height` | default | `size-surface-grabber-height` → `VpSize.surfaceGrabberHeight` | 6px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-background-surface-tertiary` → `VpColors.backgroundSurfaceTertiary` | #e5e5e5 · dark #2e2e2e · gsm #e5e5e5 |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-block` | default | `space-stack-lg` → `VpSpace.stackLg` | 16px |

**home**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-surface-home-area` → `VpSize.surfaceHomeArea` | 21px |
| `padding-block` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**home-bar**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-home-indicator-width` → `VpSize.homeIndicatorWidth` | 139px |
| `height` | default | `size-home-indicator-height` → `VpSize.homeIndicatorHeight` | 5px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**wallet-panel**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-primary-muted` → `VpColors.backgroundSurfacePrimaryMuted` | #fdfdfd · dark #121212 · gsm #fdfdfd |
| `radius` | default | `radius-card` → `VpRadius.card` | 28px |
| `height` | max | `size-touch-target` → `VpSize.touchTarget` | 44px |

**wallet-header-row**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `layout-nav-bar` → `VpLayout.navBar` | 56px |
| `padding-block` | default | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |
| `padding-inline` | default | `space-screen-inset` → `VpSpace.screenInset` | 22px |

**wallet-heading**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-m` → `VpType.titleM` | Inter 18px/24px · weight 600 · spacing -0.1px · dark Inter 18px/24px · weight 600 · spacing -0.1px · gsm Google Sans Flex 18px/24px · weight 600 · spacing -0.1px |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**wallet-back**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |

**wallet-overlay**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `shadow` | default | `size-surface-overlay-blur` → `VpSize.surfaceOverlayBlur` | 5px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| grabber frame ↔ handle | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| screen edge ↔ content | frame | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| content ↔ bottom | 3 | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| indicator frame ↔ bar | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

## Usage rules

- **khi-dung** Trên điện thoại, menu và danh sách chọn dài dùng bottom sheet, không dùng popover hay sheet trượt cạnh. — [popover](./popover.md), [dropdown-menu](./dropdown-menu.md), [sheet](./sheet.md)
- **ghep** (bắt buộc) Sheet có nhiều nhất một nút chính, rộng hết sheet, đặt cuối nội dung, dùng cụm nút chuẩn. — [button](./button.md), [button-group](./button-group.md)
- **ghep** Sheet danh sách hay thông tin có tiêu đề ở header; sheet xác nhận để header trống, tiêu đề nằm trong nội dung. — [header](./header.md)
- **ghep** Sheet đổi được chiều cao thì có thanh kéo ở trên; chạm thanh kéo để đổi chiều cao.
- **trang-thai** (bắt buộc) Sheet mở đầu tiên có nút X; chỉ sheet mở tiếp bên trong sheet khác mới có mũi tên quay lại. — [icon-button](./icon-button.md)
- **trang-thai** Sheet luôn có cách đóng rõ ràng, không bắt làm xong mới thoát được.
- **trang-thai** Chạm một dòng radio trong sheet chọn một là chọn luôn và đóng sheet, không cần nút xác nhận. — [radio](./radio.md)

## Relations

- composition → [button](./button.md), [button-group](./button-group.md), [header](./header.md)
- related-to → [dropdown-menu](./dropdown-menu.md), [icon-button](./icon-button.md), [popover](./popover.md), [radio](./radio.md), [sheet](./sheet.md)
- used by (composition) ← [button](./button.md)
- used by (use-instead) ← [dialog](./dialog.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

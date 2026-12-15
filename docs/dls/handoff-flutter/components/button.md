# Button (`button`)

Trigger one user action with consistent intent, size and busy feedback.

Group: Actions · tier: base · architecture checks 13/13 · reference picture: [button.png](./button.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `background` | no |  |
| `spinner` | no |  |
| `icon` | no |  |
| `label` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `variant` | primary · secondary · surface | `primary` | Selects primary, secondary or surface treatment; null uses primary. |
| `intent` | default · danger · outlined | `default` | Selects default, danger or outlined intent; null uses default. |
| `size` | 48 · 40 · 32 | `48` | Selects large, regular or compact content; null uses large. |
| `isLoading` | boolean | `false` | Replaces content with a spinner and disables activation. |
| `leftIcon` | object |  | Optional React icon node. |
| `pressed` | boolean | `false` | Previews the active surface inset. |
| `disabled` | boolean | `false` | Disables activation and applies disabled colors. |
| `type` | button · submit · reset | `button` | Selects the native button action. |
| `aria-label` | string |  | Accessible name when visible text does not provide one. |
| `motion` | auto · none · glow · pulse | `none` | Opts into the wallet perimeter glow or pulse. |
| `presentation` | default · club · payment | `default` | Chooses canonical, Club or payment DOM and presentation; ClubButton and PaymentButton select their corresponding presentation. |
| `loadingIcon` | object |  | Optional loading icon component for Club and payment presentations. |

Callbacks: `onClick`.

## States and variants

`default` · `disabled` · `loading` · `pressed` · `focus-visible` · `danger` · `outlined` · `secondary` · `surface` · `compact` · `regular` · `gsm` · `motion-auto` · `motion-none` · `motion-glow` · `motion-pulse` · `reduced-motion` · `transparent-fill` · `danger-secondary` · `light-surface` · `outlined-disabled` · `compact-pressed` · `opacity-hidden` · `opacity-visible` · `pulse-opacity-start` · `pulse-opacity-end` · `reduced-glow-opacity` · `reduced-pulse-opacity` · `pulse-scale-start` · `pulse-scale-end` · `spin-turn` · `club` · `payment` · `club-danger-secondary` · `club-danger-secondary-dark`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `radius` | default | `radius-button-primary` → `VpRadius.buttonPrimary` | 10000px · dark 10000px · gsm 12px |
| `radius` | secondary | `radius-button-secondary` → `VpRadius.buttonSecondary` | 100px · dark 100px · gsm 12px |
| `padding-inline` | default | `space-button-padding-lg-inline` → `VpSpace.buttonPaddingLgInline` | 24px |
| `padding-block` | default | `space-button-padding-lg-block` → `VpSpace.buttonPaddingLgBlock` | 12px |
| `padding-inline` | regular | `space-button-padding-md-inline` → `VpSpace.buttonPaddingMdInline` | 16px |
| `padding-block` | regular | `space-button-padding-md-block` → `VpSpace.buttonPaddingMdBlock` | 8px |
| `padding-inline` | compact | `space-button-padding-sm-inline` → `VpSpace.buttonPaddingSmInline` | 12px |
| `padding-block` | compact | `space-button-padding-sm-block` → `VpSpace.buttonPaddingSmBlock` | 6px |
| `gap` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `gap` | compact | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `text` | default | `type-button-s` → `VpType.buttonS` | Inter_600SemiBold 16px/24px · weight 600 · dark Inter_600SemiBold 16px/24px · weight 600 · gsm GoogleSansFlex_600SemiBold 16px/24px · weight 600 |
| `text` | compact | `type-button-xs` → `VpType.buttonXs` | Inter_600SemiBold 14px/20px · weight 600 · dark Inter_600SemiBold 14px/20px · weight 600 · gsm GoogleSansFlex_600SemiBold 14px/20px · weight 600 |
| `text-color` | default | `color-button-primary-foreground` → `VpColors.buttonPrimaryForeground` | #2b2118 · dark #2b2118 · gsm #ffffff |
| `text-color` | secondary | `color-button-secondary-foreground` → `VpColors.buttonSecondaryForeground` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | danger | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `text-color` | danger-secondary | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `text-color` | light-surface | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `stroke` | focus-visible | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `stroke-width` | focus-visible | `size-focus-ring` → `VpSize.focusRing` | 2px |
| `gap` | focus-visible | `size-focus-offset` → `VpSize.focusOffset` | 3px |
| `stroke` | motion-glow | `color-foreground-brand-secondary` → `VpColors.foregroundBrandSecondary` | #00b182 · dark #00dda3 · gsm #1d858b |
| `stroke-width` | motion-glow | `x-button-glow-inset` → private constant | 1px |
| `padding-inline` | motion-pulse | `x-button-pulse-inset` → private constant | 3px |
| `shadow` | motion-glow | `x-button-glow-blur` → private constant | 4px |
| `motion` | motion-glow | `x-button-glow-duration` → private constant | 5200ms |
| `motion` | motion-pulse | `x-button-pulse-duration` → private constant | 2200ms |
| `motion` | motion-auto | `x-button-motion-easing` → private constant | 0 0.42, 1 0, 2 0.58, 3 1 |
| `opacity` | opacity-hidden | `x-button-opacity-hidden` → private constant | {number.0} |
| `opacity` | opacity-visible | `x-button-opacity-visible` → private constant | {number.1} |
| `opacity` | pulse-opacity-start | `x-button-pulse-opacity-start` → private constant | {number.0-2} |
| `opacity` | pulse-opacity-end | `x-button-pulse-opacity-end` → private constant | {number.0-65} |
| `opacity` | reduced-glow-opacity | `x-button-reduced-glow-opacity` → private constant | {number.0-45} |
| `opacity` | reduced-pulse-opacity | `x-button-reduced-pulse-opacity` → private constant | {number.0-25} |
| `motion` | pulse-scale-start | `x-button-pulse-scale-start` → private constant | {number.1-04} |
| `motion` | pulse-scale-end | `x-button-pulse-scale-end` → private constant | {number.1-18} |
| `motion` | spin-turn | `x-button-spin-turn` → private constant | {number.360} |
| `gap` | loading | `x-button-loading-gap` → private constant | 10px |
| `text-color` | club-danger-secondary-dark | `x-button-club-danger-ink-dark` → private constant | #ef3355 |

**background**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-button-primary-background` → `VpColors.buttonPrimaryBackground` | #edbb62 · dark #edbb62 · gsm #2dccd3 |
| `stroke` | default | `color-button-primary-border-color` → `VpColors.buttonPrimaryBorderColor` | #00000000 · dark #ffffff00 · gsm #00000021 |
| `stroke-width` | default | `size-button-border-primary` → `VpSize.buttonBorderPrimary` | 0px · dark 0px · gsm 1px |
| `fill` | secondary | `color-button-secondary-background` → `VpColors.buttonSecondaryBackground` | #0a0a0a0d · dark #ffffff1a · gsm #0a0a0a0d |
| `stroke` | secondary | `color-button-secondary-outline` → `VpColors.buttonSecondaryOutline` | #e5e5e5 · dark #262626 · gsm #2dccd3 |
| `stroke-width` | secondary | `size-button-border-secondary` → `VpSize.buttonBorderSecondary` | 0px |
| `fill` | danger | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `fill` | danger-secondary | `color-background-contextual-danger-subtle` → `VpColors.backgroundContextualDangerSubtle` | #fff2ec · dark #49251f · gsm #fbf2ee |
| `fill` | disabled | `color-disabled-background` → `VpColors.disabledBackground` | #e5e5e5 · dark #525252 · gsm #e5e5e5 |
| `fill` | outlined-disabled | `color-button-outlined-disabled-background` → `VpColors.buttonOutlinedDisabledBackground` | #f2f2f4 |
| `fill` | light-surface | `color-background-contextual-white` → `VpColors.backgroundContextualWhite` | #ffffff |
| `shadow` | default | `elevation-button-drop` → `VpShadow.elevationButtonDrop` | color #00000008, offsetX 0px, offsetY 0px, blur 0px, spread 0px · dark color #00000008, offsetX 0px, offsetY 0px, blur 0px, spread 0px · gsm color #00000008, offsetX 0px, offsetY 1px, blur 1px, spread -0.5px |
| `shadow` | primary | `elevation-button-inner` → `VpShadow.elevationButtonInner` | color #ffffff1f, offsetX 0px, offsetY 0px, blur 0px, spread 0px · dark color #ffffff1f, offsetX 0px, offsetY 0px, blur 0px, spread 0px · gsm color #ffffff1f, offsetX 0px, offsetY 3px, blur 3px, spread 0px |
| `size` | default | `size-button-backdrop-blur` → `VpSize.buttonBackdropBlur` | 0px · dark 0px · gsm 12px |
| `motion` | default | `motion-button-press-duration` → `VpMotion.motionButtonPressDuration` | 150ms |
| `motion` | pressed | `motion-button-press-easing` → `VpMotion.motionButtonPressEasing` | 0 0, 1 0, 2 0.58, 3 1 |
| `padding-inline` | pressed | `space-button-press-inline` → `VpSpace.buttonPressInline` | 4px |
| `padding-block` | pressed | `space-button-press-block` → `VpSpace.buttonPressBlock` | 2px |
| `padding-inline` | compact-pressed | `space-button-press-sm-inline` → `VpSpace.buttonPressSmInline` | 2px |
| `fill` | club-danger-secondary | `x-button-club-danger-fill` → private constant | #fde5ea |
| `fill` | club-danger-secondary-dark | `x-button-club-danger-fill-dark` → private constant | #180004 |

**spinner**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `size` | compact | `size-icon-md` → `VpSize.iconMd` | 20px |
| `stroke` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `icon-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `stroke-width` | default | `size-button-stroke` → `VpSize.buttonStroke` | 2px |
| `motion` | default | `motion-button-spin-duration` → `VpMotion.motionButtonSpinDuration` | 1000ms |
| `motion` | loading | `motion-button-spin-easing` → `VpMotion.motionButtonSpinEasing` | 0 0, 1 0, 2 1, 3 1 |

**icon**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-button-icon-lg` → `VpSize.buttonIconLg` | 22px |
| `size` | regular | `size-icon-md` → `VpSize.iconMd` | 20px |
| `size` | compact | `size-icon-sm` → `VpSize.iconSm` | 16px |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| large label ↔ button edge | 2 | `space-button-padding-lg-block` → `VpSpace.buttonPaddingLgBlock` | 12px |
| regular label ↔ button edge | 1 | `space-button-padding-md-block` → `VpSpace.buttonPaddingMdBlock` | 8px |
| compact label ↔ button edge | 1 | `space-button-padding-sm-block` → `VpSpace.buttonPaddingSmBlock` | 6px |
| large content ↔ inline edge | 3 | `space-button-padding-lg-inline` → `VpSpace.buttonPaddingLgInline` | 24px |
| regular content ↔ inline edge | 3 | `space-button-padding-md-inline` → `VpSpace.buttonPaddingMdInline` | 16px |
| compact content ↔ inline edge | 2 | `space-button-padding-sm-inline` → `VpSpace.buttonPaddingSmInline` | 12px |
| icon ↔ label | 0 | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| compact icon ↔ label | 0 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| label child ↔ child | 0 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| pressed surface ↔ horizontal edge | 0 | `space-button-press-inline` → `VpSpace.buttonPressInline` | 4px |
| pressed surface ↔ vertical edge | 0 | `space-button-press-block` → `VpSpace.buttonPressBlock` | 2px |
| compact pressed surface ↔ horizontal edge | 0 | `space-button-press-sm-inline` → `VpSpace.buttonPressSmInline` | 2px |

## Usage rules

- **khi-dung** (bắt buộc) Nút đỏ chỉ cho việc xoá, huỷ không hoàn tác được, và luôn hỏi lại bằng dialog. — [dialog](./dialog.md)
- **ghep** (bắt buộc) Nút chính dành cho việc chính của bước; mỗi màn chỉ có một nút chính.
- **ghep** (bắt buộc) Nút chốt bước đặt ở vùng đáy cố định, là nút chính cỡ 48, rộng hết màn. — [fixed-bottom](./fixed-bottom.md)
- **ghep** (bắt buộc) Hai nút nằm ngang thì nút phụ bên trái, nút chính bên phải. — [button-group](./button-group.md)
- **ghep** (bắt buộc) Nút cỡ 32 chỉ dùng trong nội dung (dòng, thẻ, thân sheet), kiểu nút phụ; không đặt ở đáy màn. — [fixed-bottom](./fixed-bottom.md), [item-list](./item-list.md), [card](./card.md), [bottom-sheet](./bottom-sheet.md)
- **ghep** (bắt buộc) Một cụm không quá 3 nút; việc ít quan trọng đưa vào menu hoặc tách sang màn khác. — [dropdown-menu](./dropdown-menu.md), [button-group](./button-group.md)
- **ghep** Hai nút xếp dọc thì nút chính ở trên, nút phụ ở dưới. — [button-group](./button-group.md)
- **ghep** Sheet chỉ để xem thông tin kết thúc bằng một nút phụ 'Đóng' rộng hết sheet. — [bottom-sheet](./bottom-sheet.md)
- **trang-thai** (bắt buộc) Khi hệ thống đang kiểm tra, nút giữ nguyên chỗ và hiện trạng thái loading, không bị thay bằng thứ khác.
- **trang-thai** Việc chưa làm được thì nút vẫn hiện ở trạng thái tắt, không ẩn đi.
- **trang-thai** (bắt buộc) Màn ngắn (nhập số tiền, OTP, đặt mật khẩu) được tắt nút chính tới khi đủ điều kiện, và phải thấy rõ còn thiếu gì; form dài thì để nút bật, bấm mới báo lỗi tại ô. — [text-field](./text-field.md), [payment-amount](./payment-amount.md)
- **noi-dung** (bắt buộc) Nhãn nút viết hoa chữ đầu, bắt đầu bằng động từ, không có dấu chấm cuối.
- **noi-dung** (bắt buộc) Nhãn nút ngắn (1–3 từ), nói đúng việc sẽ xảy ra và không bị cắt chữ.
- **noi-dung** Nút ở màn nhập số tiền ghi tên giao dịch ('Nạp tiền', 'Chuyển tiền'), không ghi số tiền. — [payment-amount](./payment-amount.md)

## Relations

- composition → [bottom-sheet](./bottom-sheet.md), [button-group](./button-group.md), [card](./card.md), [dropdown-menu](./dropdown-menu.md), [fixed-bottom](./fixed-bottom.md), [item-list](./item-list.md)
- related-to → [dialog](./dialog.md), [payment-amount](./payment-amount.md), [text-field](./text-field.md)
- used by (composition) ← [bottom-sheet](./bottom-sheet.md), [button-group](./button-group.md), [card](./card.md), [dialog](./dialog.md), [feedback-state](./feedback-state.md), [fixed-bottom](./fixed-bottom.md), [header](./header.md), [item-list](./item-list.md), [template-result](./template-result.md), [toast-bar](./toast-bar.md)
- used by (use-instead) ← [chip](./chip.md), [dropdown-menu](./dropdown-menu.md), [text-button](./text-button.md), [toggle](./toggle.md)
- used by (related-to) ← [dropdown-menu](./dropdown-menu.md), [payment-amount](./payment-amount.md), [pin-input](./pin-input.md), [terms](./terms.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-spacing-scale, R-spacing-proximity, R-touch-target, R-one-primary (see ../README.md).

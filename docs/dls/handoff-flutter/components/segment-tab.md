# SegmentTab (`segment-tab`)

Switch between existing controlled segmented options.

Group: Navigation · tier: base · architecture checks 13/13

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `thumb` | no |  |
| `option` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `items` | array |  | Existing items API: SegmentTabItem[]. |
| `value` | string |  | Existing value API: string. |
| `disabled` | boolean |  | Existing disabled API: boolean. |
| `appearance` | default · camera |  | The camera profile uses intrinsic-width options over the scanner feed. |

Callbacks: `onChange`.

## States and variants

`selected` · `unselected` · `disabled` · `focus-visible` · `reduced-motion`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-inputs-segment-track` → `VpSize.inputsSegmentTrack` | 232px |
| `min-height` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `padding-inline` | default | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `stroke-width` | default | `size-inputs-stroke` → `VpSize.inputsStroke` | 1px |
| `stroke` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `radius` | default | `radius-action-pill` → `VpRadius.actionPill` | 10000px |
| `shadow` | default | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `height` | blur | `size-inputs-pin-dot` → `VpSize.inputsPinDot` | 18px |
| `stroke-width` | shadow | `size-inputs-focus-stroke` → `VpSize.inputsFocusStroke` | 2px |
| `gap` | shadow | `size-inputs-key-inset` → `VpSize.inputsKeyInset` | 8px |
| `fill` | camera | `color-component-camera-segment-track` → `VpColors.componentCameraSegmentTrack` | rgba(167, 167, 167, 0.2) |
| `radius` | camera | `radius-chip` → `VpRadius.chip` | 10000px |
| `padding-inline` | camera | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**thumb**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `width` | default | `size-inputs-key-gap` → `VpSize.inputsKeyGap` | 6px |
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `gap` | shadow | `size-inputs-connector-offset` → `VpSize.inputsConnectorOffset` | 4px |
| `motion` | default | `motion-input-segment-duration` → `VpMotion.motionInputSegmentDuration` | 320ms |
| `motion` | easing | `motion-input-segment-easing` → `VpMotion.motionInputSegmentEasing` | 0 0.22, 1 1, 2 0.36, 3 1 |

**option**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-height` | default | `size-inputs-control` → `VpSize.inputsControl` | 36px |
| `padding-block` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-inline` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text` | default | `type-inputnative-title-xs` → `VpType.inputnativeTitleXs` | Inter_600SemiBold 14px/20px · weight 600 · dark Inter_600SemiBold 14px/20px · weight 600 · gsm GoogleSansFlex_600SemiBold 14px/20px · weight 600 |
| `text` | normal | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text` | selected | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `text-color` | selected | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | disabled | `color-disabled-foreground` → `VpColors.disabledForeground` | #a1a1a1 · dark #737373 · gsm #a1aaab |
| `stroke` | focus | `color-foreground-info` → `VpColors.foregroundInfo` | #1e3a8a · dark #60a5fa · gsm #155dfc |
| `padding-inline` | camera | `space-button-padding-md-inline` → `VpSpace.buttonPaddingMdInline` | 16px |
| `padding-block` | camera | `space-button-padding-md-block` → `VpSpace.buttonPaddingMdBlock` | 8px |
| `text-color` | camera | `color-component-qr-preview-disabled-tab-ink` → `VpColors.componentQrPreviewDisabledTabInk` | #a1a1a1 |
| `padding-inline` | camera-selected | `space-card-padding-spacious` → `VpSpace.cardPaddingSpacious` | 20px |
| `text` | camera | `type-title-s` → `VpType.titleS` | Inter 16px/24px · weight 600 · dark Inter 16px/24px · weight 600 · gsm Google Sans Flex 16px/24px · weight 600 |
| `fill` | camera-selected | `color-background-contextual-white` → `VpColors.backgroundContextualWhite` | #ffffff |
| `stroke` | camera-selected | `color-component-surface-highlight-pigment` → `VpColors.componentSurfaceHighlightPigment` | #ffffff |
| `shadow` | camera-selected | `color-component-rest-shadow` → `VpColors.componentRestShadow` | rgba(0, 0, 0, 0.1) |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| inline sm within segment-tab | 1 | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| stack md within segment-tab | 1 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| stack sm within segment-tab | 1 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Usage rules

- **phan-biet** Có/không, bật/tắt thì dùng toggle; hai phương án đối lập như danh sách/bản đồ thì dùng segment-tab. — [toggle](./toggle.md)
- **ghep** (bắt buộc) Các lựa chọn rộng bằng nhau.
- **ghep** Từ hai đến năm lựa chọn; nhiều hơn thì dùng chip. — [chip](./chip.md)
- **trang-thai** Luôn có đúng một lựa chọn được chọn; lựa chọn mặc định cố định, thường là ô đầu.
- **trang-thai** Mọi ô đều là lựa chọn giữ trạng thái chọn; không đặt ô làm hành động vào cùng. — [button-group](./button-group.md)
- **noi-dung** (bắt buộc) Nhãn là danh từ ngắn, hai đến ba chữ, không xuống dòng; dùng toàn chữ hoặc toàn icon, không trộn.

## Relations

- composition → [chip](./chip.md)
- confused-with → [toggle](./toggle.md)
- related-to → [button-group](./button-group.md)
- used by (confused-with) ← [toggle](./toggle.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

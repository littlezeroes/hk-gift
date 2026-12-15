# ItemList (`item-list`)

Present labeled rows with optional prefixes, metadata and trailing actions.

Group: Interface elements · tier: composite · architecture checks 13/13 · reference picture: [item-list.png](./item-list.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `recipient` | no |  |
| `recipient-copy` | no |  |
| `recipient-label` | no |  |
| `recipient-detail` | no |  |
| `root` | yes |  |
| `item` | no |  |
| `prefix` | no |  |
| `label-group` | no |  |
| `label` | no |  |
| `sublabel` | no |  |
| `subtitle-label` | no |  |
| `subtitle` | no |  |
| `metadata-group` | no |  |
| `metadata` | no |  |
| `sub-metadata` | no |  |
| `suffix` | no |  |
| `chevron` | no |  |
| `payment-recipient` | no |  |
| `payment-recipient-inner` | no |  |
| `payment-recipient-name` | no |  |
| `payment-recipient-account` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `label` | string |  | Primary row label. |
| `sublabel` | string |  | Secondary label beneath the primary label. |
| `subtitle` | string |  | Optional additional descriptive line. |
| `subtitleTone` | default · warning | `default` | Default or warning presentation for the subtitle. |
| `disabled` | boolean | `false` | Prevents row activation when disabled. |
| `metadata` | string |  | Primary trailing metadata. |
| `subMetadata` | string |  | Secondary trailing metadata. |
| `prefix` | object |  | Content displayed in the leading avatar-sized frame. |
| `showChevron` | boolean | `false` | Shows a chevron when no suffix is supplied. |
| `suffix` | object |  | Custom trailing content in place of the chevron. |
| `divider` | boolean | `false` | Shows the existing bottom divider. |
| `prefixType` | avatar · icon |  | Recipient rows keep the circular avatar frame. The icon presentation uses the compact, unframed leading slot. |
| `leading` | object |  | TransferRecipientRow leading artwork. |
| `detail` | object |  | TransferRecipientRow detail, including highlighted matches. |
| `trailing` | object |  | TransferRecipientRow destination badge or chevron. |
| `density` | compact · regular |  | Transfer recipient row vertical spacing. |
| `inset` | none · screen |  | Transfer recipient row horizontal spacing. |
| `truncateLabel` | boolean |  | Truncate the recipient label when necessary. |
| `truncateDetail` | boolean |  | Truncate the recipient detail when necessary. |

Callbacks: `onPress`.

## States and variants

`static` · `interactive` · `disabled` · `subtitle` · `warning-subtitle` · `metadata` · `divider` · `chevron` · `payment-header-recipient`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**recipient**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-lg` → `VpSpace.inlineLg` | 12px |
| `padding-block` | default | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |
| `padding-inline` | inset | `space-card-padding` → `VpSpace.cardPadding` | 16px |
| `motion` | default | `motion-button-press-duration` → `VpMotion.motionButtonPressDuration` | 150ms |

**recipient-label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `x-item-list-recipient-label-size` → private constant | 15px |
| `text` | line | `x-item-list-recipient-label-line` → private constant | 22px |
| `text` | weight | `type-button-s` → `VpType.buttonS` | Inter_600SemiBold 16px/24px · weight 600 · dark Inter_600SemiBold 16px/24px · weight 600 · gsm GoogleSansFlex_600SemiBold 16px/24px · weight 600 |

**recipient-detail**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `x-item-list-recipient-detail-size` → private constant | 13px |
| `text` | line | `x-item-list-recipient-detail-line` → private constant | 18px |
| `text` | weight | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |

**label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text-color` | disabled | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text` | default | `type-title-s` → `VpType.titleS` | Inter 16px/24px · weight 600 · dark Inter 16px/24px · weight 600 · gsm Google Sans Flex 16px/24px · weight 600 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**sublabel**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text-color` | disabled | `color-foreground-tertiary` → `VpColors.foregroundTertiary` | #737373 · dark #a1a1a1 · gsm #828b8c |
| `text` | default | `type-body-m` → `VpType.bodyM` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**item**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-block` | default | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `stroke-width` | divider | `size-surface-stroke` → `VpSize.surfaceStroke` | 1px |
| `stroke` | divider | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `radius` | interactive | `radius-surface-corner-small` → `VpRadius.surfaceCornerSmall` | 4px |
| `motion` | interactive | `x-item-list-press-duration` → private constant | 100ms |
| `motion` | pressed | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `fill` | pressed | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `stroke-width` | focus-visible | `size-surface-focus-stroke` → `VpSize.surfaceFocusStroke` | 2px |
| `stroke` | focus-visible | `color-component-surface-ring` → `VpColors.componentSurfaceRing` | #080808 · dark #ececec · gsm #3a3f40 |

**prefix**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-avatar` → `VpSize.avatar` | 44px |
| `radius` | default | `radius-chip` → `VpRadius.chip` | 10000px |
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `size` | icon | `size-surface-leading-icon` → `VpSize.surfaceLeadingIcon` | 24px |
| `icon-color` | icon | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**label-group**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**subtitle**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `gap` | subtitle | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `text-color` | warning-subtitle | `color-foreground-warning` → `VpColors.foregroundWarning` | #77520e · dark #e4cf9a · gsm #8b6f1d |

**metadata-group**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |

**metadata**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-s` → `VpType.titleS` | Inter 16px/24px · weight 600 · dark Inter 16px/24px · weight 600 · gsm Google Sans Flex 16px/24px · weight 600 |
| `text-color` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |

**sub-metadata**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-m` → `VpType.bodyM` | Inter 16px/24px · weight 400 · dark Inter 16px/24px · weight 400 · gsm Google Sans Flex 16px/24px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**chevron**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `size-icon-lg` → `VpSize.iconLg` | 24px |
| `icon-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |

**payment-recipient-name**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |

**payment-recipient-account**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |

**payment-recipient**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `stroke` | default | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `shadow` | stroke | `size-surface-stroke` → `VpSize.surfaceStroke` | 1px |
| `shadow` | offset | `size-surface-focus-stroke` → `VpSize.surfaceFocusStroke` | 2px |
| `shadow` | blur | `size-surface-key-inset` → `VpSize.surfaceKeyInset` | 8px |

**payment-recipient-inner**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `shadow` | blur | `size-surface-connector-offset` → `VpSize.surfaceConnectorOffset` | 4px |
| `gap` | default | `space-inline-md` → `VpSpace.inlineMd` | 8px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| label ↔ sublabel | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| metadata ↔ sub-metadata | 1 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| prefix ↔ label ↔ suffix | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |
| row boundary ↔ content | 3 | `space-stack-md` → `VpSpace.stackMd` | 12px |

## Usage rules

- **ghep** (bắt buộc) Chọn một trong nhiều thì nút radio nằm cuối dòng; radio không đứng ngoài dòng, mỗi lúc chỉ chọn một. — [radio](./radio.md)
- **ghep** Thao tác riêng của một dòng là nút phụ cỡ nhỏ ở cuối dòng. — [button](./button.md)
- **ghep** Các dòng cùng danh sách có cùng bố cục; hình đặt ở đầu dòng, không canh giữa.
- **trang-thai** (bắt buộc) Dòng bấm vào để mở màn khác thì có mũi tên phải và bấm được cả dòng.
- **trang-thai** (bắt buộc) Lựa chọn không dùng được vẫn nằm trong danh sách, bị mờ, bỏ radio và ghi lý do. — [radio](./radio.md), [badge](./badge.md)
- **trang-thai** (bắt buộc) Bấm vào đâu trên dòng cũng thực hiện việc của dòng; trạng thái chọn áp cho cả dòng.
- **trang-thai** Dòng chọn người nhận hay ngân hàng rồi đi tiếp luôn thì bấm được nhưng không có mũi tên.
- **noi-dung** (bắt buộc) Chữ trong dòng ngắn gọn, không nhiều đoạn, viết hoa đầu câu.

## Relations

- composition → [button](./button.md), [radio](./radio.md)
- related-to → [badge](./badge.md), [radio](./radio.md)
- used by (composition) ← [button](./button.md), [checkbox](./checkbox.md), [icon-button](./icon-button.md), [template-result](./template-result.md)
- used by (related-to) ← [divider](./divider.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-spacing-proximity (see ../README.md).

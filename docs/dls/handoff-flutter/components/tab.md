# Tab (`tab`)

Switch controlled standard/compact underline tabs or secondary pills using the core payment presentation.

Group: Navigation · tier: composite · architecture checks 12/13 · reference picture: [tab.png](./tab.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `navigation` | no |  |
| `navigation-list` | no |  |
| `navigation-action` | no |  |
| `navigation-glyph` | no |  |
| `navigation-label` | no |  |
| `navigation-home` | no |  |
| `root` | yes |  |
| `track` | no |  |
| `list` | yes |  |
| `trigger` | yes |  |
| `dot` | no |  |
| `indicator` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `labels` | array |  | Ordered labels for NavigationTabs. |
| `active` | string |  | Current destination label in NavigationTabs. |
| `presentation` | control · club · payment · notification | `control` | Keeps native membership or payment tab geometry. Notification preserves the accessible VinClub tab interaction. |
| `inset` | none · screen | `none` | Adds screen inset to the standard scrolling list. |
| `variant` | primary · secondary · funding | `primary` | Selects primary underline tabs or secondary pills. |
| `size` | 40 · 32 | `40` | Selects regular or compact presentation. |
| `tabs` | array |  | TabItem[] with label, value and optional notification dot or unread indicator. |
| `activeTab` | string |  | Existing activeTab API: string. |
| `idPrefix` | string |  | Prefix for notification tab IDs. |
| `controls` | string |  | Panel ID controlled by notification tabs. |
| `label` | string |  | Accessible label for notification tabs. |
| `layout` | fill · scroll | `scroll` | Notification tab distribution. |

Callbacks: `onTabChange`.

## States and variants

`club` · `payment` · `primary` · `secondary` · `active` · `inactive` · `screen-inset` · `embedded` · `compact` · `notification-dot` · `focus-visible` · `compact-active` · `primary-compact` · `funding` · `funding-selected` · `notification` · `notification-selected`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**navigation**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `stroke-width` | default | `size-divider-stroke` → `VpSize.dividerStroke` | 1px |

**navigation-list**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `x-tab-navigation-height` → private constant | 52px |

**navigation-action**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-width` | default | `x-tab-navigation-min-width` → private constant | 56px |
| `gap` | default | `space-detail-gap` → `VpSpace.detailGap` | 2px |

**navigation-glyph**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-tab-navigation-glyph` → private constant | 22px |
| `radius` | default | `radius-surface-corner` → `VpRadius.surfaceCorner` | 6px |
| `opacity` | default | `x-tab-navigation-ink-fraction` → private constant | {number.0-12} |

**navigation-label**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-caption-s` → `VpType.captionS` | Inter 10px/16px · weight 600 · dark Inter 10px/16px · weight 600 · gsm Google Sans Flex 10px/16px · weight 600 |
| `text` | semibold | `type-button-xs` → `VpType.buttonXs` | Inter_600SemiBold 14px/20px · weight 600 · dark Inter_600SemiBold 14px/20px · weight 600 · gsm GoogleSansFlex_600SemiBold 14px/20px · weight 600 |

**navigation-home**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-home-indicator-frame` → `VpSize.homeIndicatorFrame` | 21px |
| `padding-block` | default | `space-stack-xs` → `VpSpace.stackXs` | 4px |

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `stroke-width` | default | `size-selection-stroke` → `VpSize.selectionStroke` | 1px |
| `stroke` | default | `color-border-primary` → `VpColors.borderPrimary` | #e5e5e5 · dark #262626 · gsm #eef1f2 |
| `width` | funding | `size-inputs-segment-track` → `VpSize.inputsSegmentTrack` | 232px |
| `fill` | notification | `color-background-surface-primary` → `VpColors.backgroundSurfacePrimary` | #ffffff · dark #0f0f0f · gsm #ffffff |
| `stroke` | notification | `color-border-secondary` → `VpColors.borderSecondary` | #f5f5f5 · dark #171717 · gsm #f5f6f7 |

**track**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-inputs-focus-stroke` → `VpSize.inputsFocusStroke` | 2px |
| `fill` | default | `color-border-secondary` → `VpColors.borderSecondary` | #f5f5f5 · dark #171717 · gsm #f5f6f7 |

**list**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| `padding-inline` | screen-inset | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| `padding-inline` | secondary | `x-tab-alternate-inset` → private constant | 10px |
| `padding-block` | secondary | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-inline` | primary | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `gap` | primary | `space-stack-lg` → `VpSpace.stackLg` | 16px |
| `height` | compact | `size-inputs-control` → `VpSize.inputsControl` | 36px |
| `padding-inline` | compact | `x-tab-alternate-inset` → private constant | 10px |
| `gap` | compact | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `min-height` | funding | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `padding-inline` | funding | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `fill` | funding | `color-component-header-payment-foreground` → `VpColors.componentHeaderPaymentForeground` | #ffffff · dark #ffffff · gsm #080808 |
| `stroke-width` | funding | `size-inputs-stroke` → `VpSize.inputsStroke` | 1px |
| `radius` | funding | `radius-action-pill` → `VpRadius.actionPill` | 10000px |
| `gap` | notification | `space-item-gap` → `VpSpace.itemGap` | 16px |
| `padding-inline` | notification | `space-screen-inset` → `VpSpace.screenInset` | 22px |

**trigger**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `min-height` | default | `size-touch-target` → `VpSize.touchTarget` | 44px |
| `text` | default | `type-control-label` → `VpType.controlLabel` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text-color` | active | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `motion` | default | `motion-input-tab-duration` → `VpMotion.motionInputTabDuration` | 200ms |
| `motion` | active | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `gap` | secondary | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-inline` | secondary | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| `padding-block` | secondary | `x-tab-alternate-inset` → private constant | 10px |
| `radius` | secondary | `radius-action-pill` → `VpRadius.actionPill` | 10000px |
| `text` | secondary | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text` | active | `type-title-xs-subtle` → `VpType.titleXsSubtle` | Inter 14px/20px · weight 500 · dark Inter 14px/20px · weight 500 · gsm Google Sans Flex 14px/20px · weight 500 |
| `fill` | active | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `padding-block` | compact | `x-tab-compact-padding` → private constant | 6px |
| `text` | compact | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text` | compact-active | `type-caption-m-subtle` → `VpType.captionMSubtle` | Inter 12px/20px · weight 500 · dark Inter 12px/20px · weight 500 · gsm Google Sans Flex 12px/20px · weight 500 |
| `padding-block` | primary | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `text` | primary | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `padding-block` | primary-compact | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `text` | primary-compact | `type-caption-m` → `VpType.captionM` | Inter 12px/20px · weight 600 · dark Inter 12px/20px · weight 600 · gsm Google Sans Flex 12px/20px · weight 600 |
| `stroke-width` | focus-visible | `size-inputs-focus-stroke` → `VpSize.inputsFocusStroke` | 2px |
| `stroke` | focus-visible | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |
| `min-height` | funding | `size-inputs-control` → `VpSize.inputsControl` | 36px |
| `padding-block` | funding | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-inline` | funding | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `text` | funding | `type-body-s` → `VpType.bodyS` | Inter 14px/20px · weight 400 · dark Inter 14px/20px · weight 400 · gsm Google Sans Flex 14px/20px · weight 400 |
| `text` | funding-selected | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `text-color` | funding-selected | `color-foreground-black` → `VpColors.foregroundBlack` | #080808 |
| `motion` | funding | `motion-input-segment-label-duration` → `VpMotion.motionInputSegmentLabelDuration` | 180ms |
| `padding-inline` | club | `space-card-padding` → `VpSpace.cardPadding` | 16px |
| `gap` | notification | `space-inline-sm` → `VpSpace.inlineSm` | 6px |
| `padding-block` | notification | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `text` | notification | `type-title-xs` → `VpType.titleXs` | Inter 14px/20px · weight 600 · dark Inter 14px/20px · weight 600 · gsm Google Sans Flex 14px/20px · weight 600 |
| `stroke` | notification | `color-border-focus-ring` → `VpColors.borderFocusRing` | #080808 · dark #ececec · gsm #3a3f40 |

**dot**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `size` | default | `x-tab-notification-size` → private constant | 6px |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | default | `color-background-contextual-danger` → `VpColors.backgroundContextualDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |

**indicator**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `height` | default | `size-inputs-focus-stroke` → `VpSize.inputsFocusStroke` | 2px |
| `fill` | default | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `radius` | default | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `fill` | compact | `color-border-inverse-strong` → `VpColors.borderInverseStrong` | #121212 · dark #ffffff · gsm #2dccd3 |
| `motion` | default | `motion-input-tab-duration` → `VpMotion.motionInputTabDuration` | 200ms |
| `motion` | active | `motion-control-easing` → `VpMotion.motionControlEasing` | 0 0.4, 1 0, 2 0.2, 3 1 |
| `fill` | funding | `color-foreground-white` → `VpColors.foregroundWhite` | #ffffff |
| `motion` | funding | `motion-input-segment-duration` → `VpMotion.motionInputSegmentDuration` | 320ms |
| `motion` | funding-selected | `motion-input-segment-easing` → `VpMotion.motionInputSegmentEasing` | 0 0.22, 1 1, 2 0.36, 3 1 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| standard tab ↔ tab | 2 | `space-section-gap` → `VpSpace.sectionGap` | 24px |
| list edge ↔ first tab | frame | `space-screen-inset` → `VpSpace.screenInset` | 22px |
| secondary list edge ↔ pill | 0 | `x-tab-alternate-inset` → private constant | 10px |
| secondary pill edge ↔ label | 0 | `space-input-inline-inset` → `VpSpace.inputInlineInset` | 14px |
| label ↔ notification dot | 0 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| compact pill edge ↔ label | 0 | `x-tab-compact-padding` → private constant | 6px |

## Usage rules

- **khi-dung** (bắt buộc) Không dùng tab khi người dùng cần so sánh, đọc hết theo thứ tự hoặc phải qua lại giữa tab để làm xong việc.
- **khi-dung** Tab danh mục lọc danh sách đặt ngay dưới header, kiểu chính cao 40; chuyển hai chế độ thì dùng kiểu phụ. — [header](./header.md)
- **khi-dung** Thanh tab kiểu chính có đúng 2 tab thì chia đều bề ngang (fill); từ 3 tab trở lên tab ôm theo chữ.
- **thay-bang** (bắt buộc) Tab không dùng làm điều hướng chính hay chuyển trang; khu vực chính của app dùng glass-bar. — [glass-bar](./glass-bar.md)
- **ghep** Tab fill vẫn giữ lề màn: gạch chân bắt đầu và kết thúc thẳng hàng với icon header, ô tìm kiếm và nội dung bên dưới. — [header](./header.md), [search-bar](./search-bar.md)
- **trang-thai** (bắt buộc) Luôn có đúng một tab được chọn; tab đầu là phần người dùng cần nhất.
- **trang-thai** Đổi tab thì gạch chân trượt từ tab cũ sang tab mới (một gạch chung cho cả thanh), không nhảy; máy bật giảm chuyển động thì đổi ngay.
- **noi-dung** Nhãn tab một đến hai chữ, không bị cắt; các tab cùng kiểu nhãn (cùng có icon hoặc cùng không).

## Relations

- composition → [header](./header.md), [search-bar](./search-bar.md)
- related-to → [header](./header.md)
- use-instead → [glass-bar](./glass-bar.md)
- used by (related-to) ← [header](./header.md)

Shared rules: R-no-hardcode, R-tier-dependency, R-touch-target (see ../README.md).

# Terms (`terms`)

Render the existing terms text and optional controlled checkbox.

Group: Interface elements · tier: composite · architecture checks 13/13 · reference picture: [terms.png](./terms.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `content` | no |  |
| `div` | no |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `withCheckbox` | boolean |  | Shows the controlled checkbox beside the terms copy. |
| `checked` | boolean |  | Controlled checkbox state. |
| `variant` | default · fixed-bottom | `default` | Selects the standard or fixed-bottom terms presentation. |

Callbacks: `onChange`.

## States and variants

`text` · `checkbox` · `checked` · `unchecked` · `prototype-default` · `prototype-fixed-bottom` · `prototype-group` · `fixed-bottom`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `gap` | checkbox | `space-stack-md` → `VpSpace.stackMd` | 12px |
| `padding-block` | checkbox | `space-button-press-block` → `VpSpace.buttonPressBlock` | 2px |
| `gap` | fixed-bottom | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `padding-block` | fixed-bottom | `space-stack-sm` → `VpSpace.stackSm` | 8px |

**content**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-body-xs` → `VpType.bodyXs` | Inter 12px/20px · weight 400 · dark Inter 12px/20px · weight 400 · gsm Google Sans Flex 12px/20px · weight 400 |
| `text-color` | default | `color-foreground-secondary` → `VpColors.foregroundSecondary` | #262626 · dark #c4c4c4 · gsm #262626 |
| `text` | link | `type-caption-m-subtle` → `VpType.captionMSubtle` | Inter 12px/20px · weight 500 · dark Inter 12px/20px · weight 500 · gsm Google Sans Flex 12px/20px · weight 500 |
| `text-color` | link | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text` | fixed-bottom | `type-caption-s` → `VpType.captionS` | Inter 10px/16px · weight 600 · dark Inter 10px/16px · weight 600 · gsm Google Sans Flex 10px/16px · weight 600 |
| `text-color` | fixed-bottom | `color-foreground-success` → `VpColors.foregroundSuccess` | #296b4d · dark #b3d8a9 · gsm #29bd4e |
| `text` | fixed-bottom-family | `type-heading-xl` → `VpType.headingXl` | Inter 48px/56px · weight 600 · spacing -1.5px · dark Inter 48px/56px · weight 600 · spacing -1.5px · gsm Google Sans Flex 48px/56px · weight 600 · spacing -1.5px |
| `text` | fixed-bottom-line-height | `size-product-icon` → `VpSize.productIcon` | 16px |
| `text` | fixed-bottom-weight | `type-title-m-subtle` → `VpType.titleMSubtle` | Inter 20px/24px · weight 500 · spacing -0.1px · dark Inter 20px/24px · weight 500 · spacing -0.1px · gsm Google Sans Flex 20px/24px · weight 500 · spacing -0.1px |

**div**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-sub-primary` → `VpColors.backgroundSurfaceSubPrimary` | #fafafa · dark #1c1c1c · gsm #f5f6f7 |
| `radius` | default | `radius-input` → `VpRadius.input` | 12px |
| `padding-inline` | default | `space-surface-inline-inset` → `VpSpace.surfaceInlineInset` | 14px |
| `padding-block` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-block` | row | `space-surface-block-inset` → `VpSpace.surfaceBlockInset` | 10px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| .vp-product-mt-2px: margin-top frame/content or adjacent content | 2 | `space-button-press-block` → `VpSpace.buttonPressBlock` | 2px |
| .vp-product-gap-3: gap frame/content or adjacent content | 2 | `space-stack-md` → `VpSpace.stackMd` | 12px |

## Usage rules

- **ghep** Dòng dẫn tới chính sách là dòng điều khoản không có ô tích, đặt trên các ô đồng ý.
- **trang-thai** Xin đồng ý bằng dòng điều khoản có ô tích, mặc định chưa tích; nút tiếp tục khoá đến khi tích đủ. — [checkbox](./checkbox.md), [button](./button.md)

## Relations

- related-to → [button](./button.md), [checkbox](./checkbox.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

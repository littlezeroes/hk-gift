# ButtonGroup (`button-group`)

Arrange primary and secondary actions and stack them when labels do not fit.

Group: Actions · tier: composite · architecture checks 13/13 · reference picture: [button-group.png](./button-group.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `primary` | no | [button](./button.md) |
| `secondary` | no | [button](./button.md) |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `layout` | horizontal · vertical | `horizontal` | Preferred action direction; horizontal actions stack when labels do not fit. |
| `size` | object |  | Size passed to both Button children. |
| `primaryLabel` | object | `Label` | Primary action content. |
| `secondaryLabel` | object |  | Optional secondary action content. |
| `primaryProps` | object |  | Additional primary Button attributes and handlers. |
| `secondaryProps` | object |  | Additional secondary Button attributes and handlers. |
| `showSecondary` | boolean | `true` | WalletButtonGroup shows the secondary action unless explicitly hidden. |

## States and variants

`horizontal` · `vertical` · `auto-stacked` · `secondary-hidden` · `disabled` · `loading`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `gap` | default | `space-action-gap` → `VpSpace.actionGap` | 12px |

**primary**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | wrap-measurement | `type-title-m` → `VpType.titleM` | Inter 18px/24px · weight 600 · spacing -0.1px · dark Inter 18px/24px · weight 600 · spacing -0.1px · gsm Google Sans Flex 18px/24px · weight 600 · spacing -0.1px |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| secondary ↔ primary | 2 | `space-action-gap` → `VpSpace.actionGap` | 12px |

## Usage rules

- **ghep** (bắt buộc) Xếp ngang thì nút phụ bên trái, nút chính bên phải. — [button](./button.md)
- **ghep** (bắt buộc) Các nút trong cụm cùng cỡ, cùng độ rộng; nút ưu tiên phân biệt bằng kiểu, không bằng cỡ. — [button](./button.md)
- **ghep** (bắt buộc) Một cụm chỉ có một nút chính; nút chính nổi bật hơn nút phụ. — [button](./button.md)
- **ghep** (bắt buộc) Cụm có 2–3 nút; nhiều hơn thì gom vào menu hoặc tách màn. — [dropdown-menu](./dropdown-menu.md)
- **ghep** Cụm nút trong dialog có nhiều nhất hai nút. — [dialog](./dialog.md)
- **ghep** Chỉ gom các nút liên quan đến nhau vào một cụm.
- **trang-thai** Cụm nút phải gọn trên màn nhỏ, không để nút rớt dòng lộn xộn.
- **truy-cap** Mỗi nút trong cụm có vùng chạm đủ lớn và cách nhau đủ xa để không bấm nhầm.

## Relations

- composition → [button](./button.md), [dialog](./dialog.md), [dropdown-menu](./dropdown-menu.md)
- used by (composition) ← [bottom-sheet](./bottom-sheet.md), [button](./button.md), [dialog](./dialog.md), [template-result](./template-result.md)
- used by (related-to) ← [segment-tab](./segment-tab.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

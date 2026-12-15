# Label (`label`)

Display a compact status with a smooth background.

Group: Indicator · tier: base · architecture checks 13/13 · reference picture: [label.png](./label.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |
| `background` | no |  |
| `text` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `type` | string |  | Existing appearance map: general, success, info, warning, error, special. |
| `variant` | default · success · warning · danger |  | Legacy appearance alias; explicit type takes precedence. |

## States and variants

`general` · `success` · `info` · `warning` · `error` · `special` · `unmeasured` · `measured`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `padding-block` | default | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| `padding-inline` | default | `space-stack-sm` → `VpSpace.stackSm` | 8px |
| `radius` | default | `radius-label` → `VpRadius.label` | 6px |
| `fill` | general | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `fill` | success | `color-background-contextual-success-subtle` → `VpColors.backgroundContextualSuccessSubtle` | #f1f8ea · dark #253525 · gsm #eefbf2 |
| `fill` | info | `color-background-contextual-info-subtle` → `VpColors.backgroundContextualInfoSubtle` | #eff6ff · dark #162456 · gsm #eff6ff |
| `fill` | warning | `color-background-contextual-warning-subtle` → `VpColors.backgroundContextualWarningSubtle` | #fff4dd · dark #40311d · gsm #fbf8ed |
| `fill` | error | `color-background-contextual-danger-subtle` → `VpColors.backgroundContextualDangerSubtle` | #fff2ec · dark #49251f · gsm #fbf2ee |
| `fill` | special | `color-background-inverse-strong` → `VpColors.backgroundInverseStrong` | #1f1f1f · dark #ffffff · gsm #2dccd3 |

**text**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `text` | default | `type-button-xs` → `VpType.buttonXs` | Inter_600SemiBold 14px/20px · weight 600 · dark Inter_600SemiBold 14px/20px · weight 600 · gsm GoogleSansFlex_600SemiBold 14px/20px · weight 600 |
| `text-color` | general | `color-foreground-primary` → `VpColors.foregroundPrimary` | #080808 · dark #ececec · gsm #080808 |
| `text-color` | success | `color-foreground-success` → `VpColors.foregroundSuccess` | #296b4d · dark #b3d8a9 · gsm #29bd4e |
| `text-color` | info | `color-foreground-info` → `VpColors.foregroundInfo` | #1e3a8a · dark #60a5fa · gsm #155dfc |
| `text-color` | warning | `color-foreground-warning` → `VpColors.foregroundWarning` | #77520e · dark #e4cf9a · gsm #8b6f1d |
| `text-color` | error | `color-foreground-danger` → `VpColors.foregroundDanger` | #9b231b · dark #f4b4a4 · gsm #d3492d |
| `text-color` | special | `color-foreground-inverse` → `VpColors.foregroundInverse` | #ffffff · dark #080808 · gsm #ffffff |

**background**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | general | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `fill` | success | `color-background-contextual-success-subtle` → `VpColors.backgroundContextualSuccessSubtle` | #f1f8ea · dark #253525 · gsm #eefbf2 |
| `fill` | info | `color-background-contextual-info-subtle` → `VpColors.backgroundContextualInfoSubtle` | #eff6ff · dark #162456 · gsm #eff6ff |
| `fill` | warning | `color-background-contextual-warning-subtle` → `VpColors.backgroundContextualWarningSubtle` | #fff4dd · dark #40311d · gsm #fbf8ed |
| `fill` | error | `color-background-contextual-danger-subtle` → `VpColors.backgroundContextualDangerSubtle` | #fff2ec · dark #49251f · gsm #fbf2ee |
| `fill` | special | `color-background-inverse-strong` → `VpColors.backgroundInverseStrong` | #1f1f1f · dark #ffffff · gsm #2dccd3 |

## Spacing

| Between | Level | Token → Flutter | Value |
|---|---|---|---|
| inline xs ↔ control | 0 | `space-inline-xs` → `VpSpace.inlineXs` | 4px |
| stack sm ↔ control | 0 | `space-stack-sm` → `VpSpace.stackSm` | 8px |

## Usage rules

- **khi-dung** Chỉ gắn nhãn khi trạng thái thật sự quan trọng; hạn chế nhãn cảnh báo và lỗi.
- **ghep** Đặt nhãn sát nội dung nó mô tả.
- **trang-thai** Nhãn chỉ để phân loại, báo trạng thái; không bấm được, không có trạng thái nhấn.
- **truy-cap** Không báo trạng thái chỉ bằng màu; chấm màu luôn đi kèm chữ.
- **noi-dung** (bắt buộc) Chữ trên nhãn ngắn (vài từ), mô tả trạng thái đã có, không dùng động từ ra lệnh.
- **noi-dung** Chỉ dùng các kiểu nhãn có sẵn; cùng trạng thái giữ cùng màu ở mọi nơi.

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

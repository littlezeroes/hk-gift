# Skeleton (`skeleton`)

Represent content that is still loading.

Group: Support · tier: base · architecture checks 13/13 · reference picture: [skeleton.png](./skeleton.png) (web reference build, all variants)

## Parts (anatomy)

| Part | Required | Is component |
|---|---|---|
| `root` | yes |  |

## Parameters

| Name | Type / allowed values | Default | What it changes |
|---|---|---|---|
| `variant` | shape · text · circle · rect · card | `text` | Selects text, circle, rectangle or card shape. |
| `width` | string |  | Legacy CSS string or number dimension; keep only for compatibility. |
| `height` | string |  | Legacy CSS string or number dimension; keep only for compatibility. |
| `still` | boolean | `false` | Disables the pulse animation. |
| `surface` | wallet · native |  | Selects the host presentation for the loading placeholder. |

## States and variants

`text` · `circle` · `rect` · `card` · `animated` · `still` · `reduced-motion` · `native-text` · `native-rect` · `native-card`

A token entry `part.property@x` applies only when `x` is active; `x` is either a state above or a parameter value (e.g. a `size` or `variant` value). Entries without `@` are the default.

## Tokens by part

**root**

| Property | When | Token → Flutter | Value (light · dark · GreenSM) |
|---|---|---|---|
| `fill` | default | `color-background-surface-secondary` → `VpColors.backgroundSurfaceSecondary` | #f3f3f3 · dark #262626 · gsm #eef1f2 |
| `height` | text | `size-skeleton-text` → `VpSize.skeletonText` | 12px |
| `radius` | text | `radius-skeleton-text` → `VpRadius.skeletonText` | 12px |
| `radius` | circle | `radius-indicator-round` → `VpRadius.indicatorRound` | 10000px |
| `radius` | rect | `radius-skeleton-rect` → `VpRadius.skeletonRect` | 12px |
| `radius` | card | `radius-skeleton-card` → `VpRadius.skeletonCard` | 16px |
| `motion` | animated | `motion-skeleton-duration` → `VpMotion.motionSkeletonDuration` | 2000ms |
| `motion` | default | `motion-skeleton-easing` → `VpMotion.motionSkeletonEasing` | 0 0.4, 1 0, 2 0.6, 3 1 |
| `opacity` | animated | `x-skeleton-pulse-dim` → private constant | {number.0-5} |
| `opacity` | still | `x-skeleton-visible` → private constant | {number.1} |
| `height` | native-text | `size-icon-sm` → `VpSize.iconSm` | 16px |
| `radius` | native-text | `radius-surface-compact` → `VpRadius.surfaceCompact` | 8px |
| `radius` | native-rect | `radius-list-group` → `VpRadius.listGroup` | 14px |
| `radius` | native-card | `radius-card` → `VpRadius.card` | 28px |

## Usage rules

- **khi-dung** (bắt buộc) Đang tải thì hiện khung chờ đúng chỗ và gần đúng hình nội dung, không dùng vòng xoay cho cả màn.
- **ghep** Khung chờ bắt chước bố cục sắp hiện, số dòng khớp với nội dung, rồi được thay dần bằng nội dung thật.
- **ghep** Không hiện nhiều chỉ báo tải cùng lúc; nhiều thứ tải chung dùng một chỉ báo.
- **trang-thai** Khung chờ chỉ nên hiện vài giây; chờ lâu hoặc bị kẹt thì phải báo tiến độ hay lý do.
- **trang-thai** Cùng một kiểu chờ thì dùng cùng một cách báo tải, ở cùng một chỗ trong app.

## Relations

- used by (related-to) ← [payment-amount](./payment-amount.md)
- used by (composition) ← [text-field](./text-field.md)

Shared rules: R-no-hardcode, R-tier-dependency (see ../README.md).

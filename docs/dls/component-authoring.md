# Cách viết component (VSP DLS)

Ưu tiên [ARCHITECTURE.md](ARCHITECTURE.md) khi có mâu thuẫn. Nguồn token mới: `packages/tokens/source/*.tokens.json`; publish bằng `npm run tokens:publish`.

Bản nháp 23/11/2026. Các mục **[CẦN CHỐT]** là quyết định của Design, chưa áp.
Trang kiểm tra: `localhost:3355/component-standards` (bật Inspector, bấm vào phần tử để xem token hay gõ cứng).

## 1. Nguyên tắc

1. **Mọi giá trị đều là token.** Spacing, màu, cỡ chữ, bo góc, kích thước. Không gõ cứng `22px`, `#EDBB62`, `px-[22px]`, `gap-[12px]`.
2. Giá trị `0`, `auto`, `none`, `100%`, `transparent`, `currentColor` không cần token.
3. Component chỉ dùng **token component** hoặc **token ngữ nghĩa**. Token nền (scale) chỉ dùng khi định nghĩa token ngữ nghĩa/component.
4. Màn không sửa pixel của component. Lệch thì sửa ở component gốc (DLS), không vá trong màn.
5. Component gốc DLS chỉ đọc. Cần khác thì làm component mới ghép từ gốc.

## 2. Ba tầng token

| Tầng | Dùng ở đâu | Ví dụ |
|---|---|---|
| Nền (foundation, scale) | Chỉ để định nghĩa tầng trên | `space-16` = 16 (đề xuất, mục 5) |
| Ngữ nghĩa (semantic) | Màn, layout | `space-card-padding`, `--vsp-colors-backgroundSurfacePrimary` |
| Component | Bên trong component | `--vsp-component-button-largePaddingHorizontal` |

Tầng trên tham chiếu tầng dưới, không chứa số: `largePaddingHorizontal: space.space6`.

## 3. Cách đặt tên

Dạng mới: `--vp-{nhóm}-{tên}`, lowercase kebab-case. Ví dụ `--vp-color-foreground-primary`, `--vp-space-card-padding`, `--vp-type-title-m-size`. Tên `--vsp-*` bên dưới chỉ là hiện trạng legacy, không dùng cho code mới.

| Nhóm | Mẫu | Ví dụ có sẵn |
|---|---|---|
| Spacing nền | `space-{px}`, chỉ số chẵn + ngoại lệ 22 (đã chốt đặt tên theo px) | `space-4`, `space-12`, `space-24` |
| Spacing ngữ nghĩa | `space-{vai trò}-{cỡ}` | `space-screen-inset`, `space-section-gap`, `space-card-padding`, `space-stack-sm`, `space-inline-md` |
| Màu | `--vsp-colors-{vai trò}{Biến thể}` | `backgroundSurfacePrimary`, `foregroundPrimary` |
| Component | `--vsp-component-{component}-{phần}{Thuộc tính}` | `button-largePaddingHorizontal`, `button-largeGap` |

Tầng nền đặt tên theo px (`space-12`), nhưng **chỉ giá trị trong thang mới có token**. Màn dùng token vai trò (`space-card-padding`), không dùng thẳng tầng nền.

## 4. Hiện trạng spacing trong repo (đếm ngày 23/11)

| Cách viết | Số lần | Đánh giá |
|---|---|---|
| `--vsp-v15-space-{N}px` | 1848 | Có token cho cả giá trị lẻ (1.5, 11, 13, 113…): là bảng giá trị, không phải thang |
| `--vsp-space-space{N}` | 72 | Chuẩn (thang 4px) |
| `--vsp-space-s{px}` | 65 | Gần với thang mới nhưng thiếu 2, 6, 10, 14 |
| `--vsp-space-{vai trò}` | 85 | Chuẩn (ngữ nghĩa) |
| `--component-fixed-bottom-*` | 17 | Token cũ (legacy), tên chứa px |
| Gõ cứng `px-[Npx]`, `gap-[Npx]` | 3199+ | Sai quy tắc 1 |

## 5. Spacing system đề xuất [CẦN CHỐT]

Trang thử: `localhost:3355/spacing-system` (thang, token vai trò, số liệu thật, và đo trực tiếp trên màn Tiện ích).

**Quy tắc:** chỉ số chẵn. **22** là ngoại lệ duy nhất, chỉ cho lề màn.

**Tầng 1 · thang nền** (tên theo px, đã chốt 23/11):

| Token | px | Token | px | Token | px |
|---|---|---|---|---|---|
| `space-2` | 2 | `space-12` | 12 | `space-28` | 28 |
| `space-4` | 4 | `space-14` | 14 | `space-32` | 32 |
| `space-6` | 6 | `space-16` | 16 | `space-40` | 40 |
| `space-8` | 8 | `space-20` | 20 | `space-48` | 48 |
| `space-10` | 10 | `space-24` | 24 | `space-64` | 64 |

Ngoại lệ: `space-22`, chỉ dùng qua `space-screen-inset`.

**Tầng 2 · token vai trò** (màn chỉ dùng tầng này): `space-screen-inset` 22 · `space-screen-top` 8 · `space-section-gap` 24 · `space-section-title` 12 · `space-card-padding` 16 · `space-card-padding-compact` 12 · `space-stack-xs/sm/md/lg` 4/8/12/16 · `space-inline-xs/sm/md/lg` 4/6/8/12 · `space-action-gap` 12.

**Số liệu (117 màn Tiện ích):** 96,7% khoảng cách đang có đã nằm trong thang. Phần lệch chủ yếu là 1, 3, 5, 7, 9, 18, 19 và vài khoảng lớn (120…), gộp về bậc gần nhất.

Còn chốt:
1. Tên tầng 1 theo hệ số (`space-12`) hay theo px (`space-12`).
1. `1px` (khe hairline giữa các dòng) có được giữ làm ngoại lệ thứ hai không.
2. Các bộ cũ `--vsp-v15-space-*px`, `--vsp-space-s*`, `--vsp-space-spaceN`, `--component-*` chuyển thành alias rồi bỏ dần.
3. Khung màn chuẩn: 390 × 844 (Figma).

## 6. Cấu trúc một component

```
packages/design-system/components/ui/<name>.tsx   ← nguồn chuẩn (DLS)
apps/core/components/ui/<name>.tsx                ← adapter cho prototype, chỉ map props
```

- Phần tử gốc và từng phần có `data-slot="<name>"`, `data-slot="<name>-<phần>"` để Inspector và test tìm được.
- Props theo Figma: `variant`, `size`, `state`. Không có prop nhận px.
- Mọi spacing, màu, chữ lấy từ token component, không nhận `className` để đổi spacing hay màu.
- Ghi chú đầu file: node Figma, bảng token đang dùng. Ghi chú phải khớp code (Inspector đã phát hiện ghi chú cũ ở Header và FixedBottom).

## 7. Chuẩn 2 component đã kiểm

### Header
- Status bar 54, nav bar 56, nút quay lại 44 × 44 ở x = 6.
- Tiêu đề lớn: `typo-title-xl` 28/40/600, **căn trái**, mép 22. Mô tả `typo-body-m` 16/24, cách tiêu đề 8.
- Màn trong luồng: chỉ nút quay lại ←, không đặt X cạnh nút quay lại.
- Sheet mở đầu dùng X. Chỉ sheet lồng (bước tiếp theo) mới dùng <.
- Màn kết quả: Header `default`, tiêu đề nằm trong `FeedbackState`.
- Không tự thêm thanh tiến trình.

### Fixed Bottom
- Lề ngang 22, lề trên 12, không viền, không bóng. Có Home indicator thì lề dưới 0.
- Một nút chính `size="48"` hết chiều ngang. Hành động phụ là `TextButton` bên dưới, cách 12.
- Nút khoá tới khi đủ điều kiện, không ẩn nút.
- Màn không có hành động ở đáy thì **không** render Fixed Bottom.
- Không đổi màu nút trong màn; màu theo `data-brand`.

## 8. Cách kiểm trước khi xong

1. Mở `localhost:3355/component-standards`: mọi khung **Khớp**.
2. Mở màn với `?inspect=1`, bấm từng phần tử: mục "Token hay gõ cứng?" phải là **x/x dùng token**, không có chip **Gõ cứng**.
3. Chip **Token khác bộ**: đổi sang token chuẩn ở mục 5.1.

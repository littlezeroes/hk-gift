> **BẢN CŨ (0.2, 23/11/2026).** Bản hiện hành là `ARCHITECTURE.md` (0.3, 24/11/2026). File này chưa có: tầng token ngoại lệ, component sở hữu CSS, quy tắc viết component đi từ token, 4 cổng kiểm, danh mục component, mục Ontology.

# VSP DLS · Kiến trúc chuẩn

| | |
|---|---|
| Phiên bản | 0.2 · bản nháp 23/11/2026 |
| Phạm vi | DLS: token + component. Màn, template, Flutter nằm ngoài phạm vi tài liệu này |
| Người đọc | Designer, dev, và AI (agent đọc để tạo UI và convert sang nền tảng khác) |
| Nguồn chuẩn | `packages/tokens`, `packages/design-system` trong repo `littlezeroes/vinclub-handoff` |

---

## 0. Mục tiêu

DLS là **nguồn sự thật duy nhất** cho giao diện VSP. Nó phải:

1. **Nhất quán:** cùng một ý đồ thì ra cùng một giá trị, ở mọi màn.
2. **Diễn đạt được thứ bậc:** khoảng cách, chữ, màu nói lên cái gì quan trọng và cái gì liên quan tới cái gì.
3. **Máy đọc được:** AI tra cứu, tạo UI và kiểm mà không cần đoán.
4. **Không phụ thuộc nền tảng:** ý đồ ghi một lần. Web là bản review; nền tảng khác hiện thực cùng ý đồ.
5. **Kiểm được bằng số:** mọi luật trong tài liệu này đều có bước kiểm tự động (mục 8).

---

## 1. Nguyên tắc

| # | Nguyên tắc | Hệ quả |
|---|---|---|
| P1 | **Một nguồn, nhiều đầu ra** | Chỉ sửa ở nguồn. CSS, TS và ontology đều do máy publish ra |
| P2 | **Ý nghĩa trước giá trị** | Màn và component dùng token **vai trò** (`space-card-padding`), không dùng giá trị (`16`) |
| P3 | **Gần nhau = liên quan nhau** | Spacing là thứ bậc: bên trong nhóm ≤ giữa các nhóm |
| P4 | **Ít lựa chọn, rõ quyết định** | Mỗi nhu cầu có một cách đúng. Có lựa chọn thì có luật chọn (`usage.md`) |
| P5 | **Không vá ở nơi dùng** | Lệch thì sửa ở tầng sinh ra lỗi, không ghi đè trong màn |
| P6 | **Giải thích được** | Mọi quyết định có ngày, lý do, người chốt (`decisions.json`) |
| P7 | **Viết cho AI đọc** | Ngắn, có cấu trúc, mở dần: danh mục → spec → ví dụ |

---

## 2. Kiến trúc 4 tầng

```
┌─────────────────────────────────────────────────────────────────┐
│ Tầng 4 · Composite      Header · FixedBottom · Sheet · ItemList │  ghép từ tầng 3
├─────────────────────────────────────────────────────────────────┤
│ Tầng 3 · Base           Button · TextButton · Icon · Checkbox   │  dùng token vai trò
├─────────────────────────────────────────────────────────────────┤
│ Tầng 2 · Token vai trò  space-card-padding · color-foreground-primary │  trỏ về tầng 1
├─────────────────────────────────────────────────────────────────┤
│ Tầng 1 · Token nền      space-16 · palette-gold-400 · font-16   │  giá trị gốc
└─────────────────────────────────────────────────────────────────┘
        Rules (luật chung) + Decisions (quyết định) áp cho mọi tầng
```

| Tầng | Định nghĩa | Được dùng | Không được dùng |
|---|---|---|---|
| 1 · Token nền | Thang giá trị gốc, không mang nghĩa | Chỉ tầng 2 | Component, màn |
| 2 · Token vai trò | Giá trị gắn với một mục đích | Tầng 3, 4, màn | Giá trị số |
| 3 · Base | Phần tử nhỏ nhất có hành vi | Tầng 2 | Tầng 1, giá trị gõ cứng, tầng 4 |
| 4 · Composite | Ghép nhiều base theo cấu tạo cố định | Tầng 2, tầng 3 | Tầng 1, giá trị gõ cứng |

**Luật phụ thuộc:** chỉ dùng tầng dưới, không dùng ngang hàng ngược chiều, không đi tắt xuống tầng 1.

---

## 3. Token

### 3.1 Định dạng

Nguồn mới: `packages/tokens/source/*.tokens.json`; đầu ra mới: `packages/tokens/generated/`. Giữ nguyên `packages/tokens/src/` và các import hiện có.

Nguồn token viết theo **W3C Design Tokens** (`.tokens.json`), để Figma, Style Dictionary và AI cùng đọc được.

```json
{
  "space": {
    "12": { "$type": "dimension", "$value": { "value": 12, "unit": "px" } },
    "16": { "$type": "dimension", "$value": { "value": 16, "unit": "px" } },
    "card-padding": {
      "$type": "dimension",
      "$value": "{space.16}",
      "$description": "Padding card thường",
      "$extensions": { "vsp": { "level": 3, "relation": "khung card ↔ nội dung" } }
    }
  }
}
```

- Token vai trò **luôn tham chiếu** token nền (`{space.16}`), không chứa số.
- `$description` bắt buộc với token vai trò.
- `$extensions.vsp` chứa dữ liệu riêng của VSP: tầng thứ bậc, quan hệ, nền tảng.

### 3.2 Quy tắc đặt tên

Dạng chung: `{nhóm}-{tên}`, chữ thường, nối bằng gạch ngang. Trong CSS thêm tiền tố `--vp-` (VP = VinPay; tên cũ `--vsp-*` chỉ còn là alias).

| Nhóm | Tầng 1 · nền | Tầng 2 · vai trò | Trạng thái |
|---|---|---|---|
| **Spacing** | `space-{px}`: chỉ số chẵn `2…64`, ngoại lệ `22` | `space-{vai trò}-{cỡ}`: `space-card-padding`, `space-stack-sm` | ✅ Đã chốt |
| **Color** | `palette-{màu}-{bậc}`: `palette-gold-400`, `palette-grey-1000`, `palette-gsm-cyan-70` | `color-{vai trò}-{tên}-{trạng thái?}`, vai trò theo Figma (DS-20261123-05): `foreground`, `background`, `border`, `decor`, `disabled`, `component`, `button`. Ví dụ `color-foreground-primary`, `color-background-brand`, `color-button-primary-background` | Đang làm |
| **Typography** | `font-size-{px}`, `font-weight-{tên}`, `line-height-{px}` | `type-{vai trò}-{cỡ}`: `type-title-xl`, `type-body-m` (gộp cỡ + dòng + đậm + letter spacing) | Cần làm |
| **Radius** | `radius-{px}`: 0, 4, 6, 8, 12, 14, 16, 20, 24, 28, 32, 100, `radius-full` | `radius-card` 28, `radius-list-group` 14, `radius-button-primary` full (VP) / 12 (GSM), `radius-button-secondary` 100 / 12, `radius-chip` full, `radius-sheet` 24, `radius-input` 12 | Đang làm |
| **Size** | `size-{px}` | `size-touch-target` 44, `size-icon-sm/md/lg` 16/20/24, `size-control-sm/md/lg` 32/40/48, `size-avatar` 44 | Đang làm |
| **Shadow** | effect values from Figma | `elevation-border`, `elevation-subtle`, `elevation-card`, `elevation-sheet`, `elevation-glass` | Đang làm |
| **Layout** | — | `layout-screen-width` 390, `layout-inset` 22, `layout-status-bar` 54, `layout-nav-bar` 56, `layout-tab-bar` 64, `layout-home-indicator` 34, `layout-clearance-tabbar` = tab-bar + home-indicator + space-24 | Đang làm |
| **Motion** | `duration-{ms}`, `easing-{tên}` | `motion-{vai trò}`: `motion-sheet-enter` | Sau |

**Luật đặt tên:**
1. Tầng 1 theo **giá trị hoặc bậc**; tầng 2 theo **vai trò**. Tầng 2 không bao giờ chứa số px.
2. Chỉ giá trị có trong thang mới có token tầng 1. Không có `space-13`.
3. Tên mô tả **mục đích**, không mô tả hình thức: `color-text-danger`, không `color-red`.
4. Sáng/tối và brand là **mode** của cùng một token, không tạo tên mới. Mode: `vp-light`, `vp-dark`, `gsm`.
5. **Giá trị** màu theo màu component đang dùng (DS-20261123-06); mọi semantic trỏ về một token `palette-*` ở mọi mode. Không có mã hex ở tầng 2.
6. **Brand**: `color-background-brand` là màu brand của từng mode (VP vàng `palette-gold-400`, GSM `palette-gsm-cyan-70`); `color-button-primary-*` trỏ về nó. Nền đen trung tính dùng `color-background-inverse-strong`, không dùng `brand`.
7. Màu primitive **không có bậc số** (trong suốt, lớp phủ) đặt tên theo mục đích, không gán số tạm: `palette-white-transparent`, `palette-overlay-button-light`, `palette-overlay-button-dark`, `palette-overlay-grey-60` (DS-20261123-08).
8. Bậc màu chỉ lấy từ lưới chuẩn: 0, 25, 50, 75, 100, 150, 200, 250 … 900 (mỗi 50), 925, 950, 975, 1000. Màu mới lấy bậc trống gần độ sáng của nó nhất trong cùng họ màu; không tự đặt số lẻ (533, 910…). Màu thương hiệu bên ngoài (ngân hàng, đối tác) đặt theo chủ sở hữu: `palette-bank-techcombank`, `palette-bank-vietcombank`. (DS-20261123-10)

### 3.3 Spacing (đã chốt)

**Tầng 1:** `space-2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 64`. Ngoại lệ duy nhất: `space-22` (lề màn).

**Tầng 2 theo thứ bậc:**

| Tầng thứ bậc | Quan hệ | Token vai trò | px |
|---|---|---|---|
| 0 · trong phần tử | icon ↔ chữ | `space-inline-xs`, `space-inline-sm` | 4, 6 |
| 1 · trong cụm | nhãn ↔ giá trị, tiêu đề ↔ mô tả | `space-stack-xs`, `space-stack-sm` | 4, 8 |
| 2 · giữa mục cùng nhóm | dòng ↔ dòng, nút chính ↔ phụ | `space-stack-md`, `space-action-gap` | 12 |
| 3 · giữa nhóm | nhóm ↔ nhóm, padding card | `space-stack-lg`, `space-card-padding` | 16 |
| 4 · giữa section | section ↔ section | `space-section-gap` | 24 |
| Khung | lề màn | `space-screen-inset` | 22 |

**Khoảng chừa chỗ** (cho thanh tab, Fixed Bottom, bàn phím) **không phải spacing**. Chúng là `layout-clearance-*`, tính từ kích thước của vật, không lấy từ thang.

### 3.4 Token cũ

Mọi bộ cũ (`--vsp-v15-space-*px`, `--vsp-space-s*`, `--vsp-space-spaceN`, `--component-*`, `--background`…) được publish thành **alias** trỏ về token mới trong `legacy-aliases.css`. Alias chỉ để chuyển dần; không dùng cho code mới; bị xoá ở bước 6 của lộ trình.

---

## 4. Component

### 4.1 Mỗi component là một thư mục 3 file

```
components/composite/fixed-bottom/
├─ fixed-bottom.tsx     hiện thực web (bản review)
├─ spec.json            mô tả máy đọc được, không phụ thuộc nền tảng
└─ usage.md             quyết định dùng, cho người và AI
```

### 4.2 `spec.json`

```json
{
  "$schema": "../../../schema/component.schema.json",
  "id": "fixed-bottom",
  "name": "FixedBottom",
  "tier": "composite",
  "figma": { "file": "KzwbNKTQUkX6xnRSJhx411", "node": "…" },
  "purpose": "Vùng hành động cố định ở đáy màn",
  "anatomy": [
    { "slot": "primary",   "component": "button",      "required": true,  "props": { "size": "48", "fullWidth": true } },
    { "slot": "secondary", "component": "text-button", "required": false, "max": 1 },
    { "slot": "home-indicator", "required": false }
  ],
  "props": {
    "showHomeIndicator": { "type": "boolean", "default": false }
  },
  "states": ["default", "primary-disabled", "primary-loading"],
  "tokens": {
    "background": "color-bg-surface",
    "padding-inline": "space-screen-inset",
    "padding-top": "space-12"
  },
  "spacing": [
    { "relation": "mép màn ↔ nút",               "level": "frame", "token": "space-screen-inset" },
    { "relation": "mép trên vùng nút ↔ nút",     "level": 2,       "token": "space-12" },
    { "relation": "nút chính ↔ hành động phụ",   "level": 2,       "token": "space-action-gap" }
  ],
  "hierarchy": [["nút chính ↔ hành động phụ", "<=", "mép trên vùng nút ↔ nút"]],
  "rules": ["R-no-hardcode", "R-spacing-proximity", "R-one-primary"],
  "a11y": { "minTouchTarget": "size-touch-target" },
  "decisions": ["DS-20261117-shadow"]
}
```

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id`, `name`, `tier` | ✅ | Định danh, tầng (`base` / `composite`) |
| `purpose` | ✅ | Một câu: component để làm gì |
| `anatomy` | composite ✅ | Các slot, component nào được đặt vào, số lượng |
| `props` | ✅ | Props và giá trị cho phép. Không có prop nhận px hoặc màu |
| `states` | ✅ | Đủ mọi trạng thái nhìn thấy được |
| `tokens` | ✅ | Thuộc tính → token vai trò |
| `spacing` | ✅ | Mỗi khoảng cách bên trong: quan hệ, tầng thứ bậc, token |
| `hierarchy` | khi có | Ràng buộc "trong ≤ ngoài" để máy kiểm |
| `rules`, `decisions` | ✅ | Luật và quyết định áp dụng |
| `a11y` | ✅ | Vùng bấm, nhãn, tương phản |

### 4.3 `usage.md`

```markdown
# FixedBottom
Dùng khi: màn có hành động chính để kết thúc bước (Tiếp tục, Xác nhận, Đồng ý).
Không dùng khi: màn không có hành động ở đáy (ví dụ danh sách bấm từng dòng) → không render.
Luật: 1 nút chính. Hành động phụ là TextButton bên dưới. Nút khoá tới khi đủ điều kiện, không ẩn.
Đúng: [ảnh] · Sai: [ảnh] hai nút chính cạnh nhau.
```

### 4.4 Quy ước code (web)

1. Phần tử gốc và từng slot có `data-slot="{id}"`, `data-slot="{id}-{slot}"` để kiểm và Inspector tìm được.
2. Style **chỉ** qua token vai trò. Không `className` để đổi spacing hoặc màu ở nơi dùng.
3. Props khớp `spec.json`. Đổi props thì đổi spec trong cùng commit.
4. Ghi chú đầu file chỉ trỏ tới `spec.json`, không chép lại số (tránh ghi chú cũ lệch code).

---


## 4.5 Chất lượng code (mọi script, nguồn token và component)

Ưu tiên dễ đọc: designer hoặc dev mới đọc file là hiểu, không cần hỏi.
1. Mỗi file một việc. Phần dùng chung (đọc nguồn W3C, tra tham chiếu, ghi file sinh, alias cũ) nằm trong một module `packages/tokens/scripts/lib/`, không chép lại vào từng publisher.
2. Hàm nhỏ, có tên; mỗi dòng không quá ~120 ký tự; không nhồi nhiều lệnh trên một dòng, không lồng toán tử ba ngôi.
3. Tên nói rõ nó là gì: `resolveReference`, `writeGenerated`, không đặt `r`, `fn2`.
4. Đầu mỗi file có chú thích ngắn: đọc gì, ghi gì, làm theo mục nào của ARCHITECTURE. Chú thích giải thích vì sao, không lặp lại code làm gì.
5. Đặt tên thống nhất: tiền tố `vp` (`--vp-*`, `$extensions.vp`), tên token kebab-case; không còn `vsp` trừ alias cũ.
6. Đầu ra ổn định, thứ tự cố định, mọi bộ sinh đều có chế độ `--check`.
7. Không để code thừa, code bị comment, hay TODO không có người chịu trách nhiệm.

## 5. Luật chung (`rules/`)

Mỗi luật có mã, mô tả, và cách kiểm. Component tham chiếu luật bằng mã.

| Mã | Luật | Kiểm |
|---|---|---|
| R-no-hardcode | Mọi spacing, màu, chữ, bo góc, bóng là token | Inspector: 0 "gõ cứng" |
| R-tier-dependency | Chỉ dùng tầng dưới; không dùng token tầng 1 trong component | Quét import và `var(--…)` |
| R-spacing-scale | Chỉ giá trị trong thang (chẵn, ngoại lệ 22) | `/spacing-system` |
| R-spacing-proximity | Trong nhóm ≤ giữa nhóm; padding khối ≥ gap con | `/component-spacing` |
| R-one-primary | Tối đa 1 nút chính trên một màn | Spec + quét màn |
| R-sheet-header | Sheet mở đầu dùng X; chỉ sheet lồng dùng < | Spec SheetHeader |
| R-no-back-and-close | Màn trong luồng không đặt X cạnh ← | Spec Header |
| R-title-left | Tiêu đề lớn căn trái | Spec Header |
| R-touch-target | Vùng bấm ≥ `size-touch-target` (44) | Đo DOM |
| R-frame | Khung chuẩn 390 × 844 | Trang kiểm |

---

## 6. Quyết định (`decisions.json`)

```json
{
  "id": "DS-20261123-01",
  "date": "2026-11-23",
  "scope": "token:spacing",
  "decision": "Spacing chỉ số chẵn, ngoại lệ 22 cho lề màn; đặt tên tầng 1 theo px",
  "reason": "96,7% khoảng cách đo trên 117 màn Tiện ích đã nằm trong thang",
  "owner": "Design",
  "supersedes": []
}
```

Quyết định mới thắng quyết định cũ qua `supersedes`. Không xoá quyết định cũ.

---

## 7. Publish (`generated/`)

Giống "Publish library" trong Figma: sửa nguồn → chạy lệnh → máy tạo đầu ra.

| Nguồn | Lệnh | Đầu ra |
|---|---|---|
| `packages/tokens/source/*.tokens.json` | `npm run tokens:publish` | `packages/tokens/generated/{tokens.css,tokens.ts,legacy-aliases.css}` |
| `components/**/spec.json` + `rules/` + `decisions.json` | `npm run ds:ontology` | `design-system/generated/ontology.json` |

- Không sửa tay trong `generated/`. Mọi file sinh có dòng đầu `/* GENERATED — do not edit */`.
- Thêm nền tảng mới (ví dụ Dart) = thêm một đầu ra, không đổi nguồn.

---

## 8. Kiểm (gate)

| Gate | Kiểm gì | Công cụ | Điều kiện đạt |
|---|---|---|---|
| G1 · Token | Không gõ cứng, không dùng tầng 1 trong component | Inspector `?inspect=1` | 100% thuộc tính là token |
| G2 · Thang | Mọi spacing nằm trong thang | `/spacing-system` | 0 chỗ lệch |
| G3 · Thứ bậc | Ràng buộc `hierarchy` trong spec | `/component-spacing` | Tất cả ✓ |
| G4 · Spec | Giá trị đo khớp spec, đủ trạng thái | `/component-standards` | Khớp |
| G5 · Nguồn | `generated/` khớp nguồn | `npm run ds:check` | Không lệch |

Component chỉ được coi là "chuẩn" khi qua đủ G1–G5.

---

## 9. Cấu trúc file

```
packages/
├─ tokens/
│  ├─ src/                         FILE SINH HIỆN CÓ (giữ nguyên import)
│  ├─ source/                      NGUỒN
│  │  ├─ spacing.tokens.json
│  │  ├─ color.tokens.json
│  │  ├─ typography.tokens.json
│  │  ├─ radius.tokens.json
│  │  ├─ size.tokens.json
│  │  ├─ shadow.tokens.json
│  │  ├─ layout.tokens.json
│  │  └─ motion.tokens.json
│  ├─ generated/                   MÁY TẠO
│  │  ├─ tokens.css
│  │  ├─ tokens.ts
│  │  └─ legacy-aliases.css
│  └─ scripts/publish.mjs
│
└─ design-system/
   ├─ schema/
   │  └─ component.schema.json     khuôn kiểm cho mọi spec.json
   ├─ components/
   │  ├─ base/{id}/                {id}.tsx · spec.json · usage.md
   │  └─ composite/{id}/           {id}.tsx · spec.json · usage.md
   ├─ rules/{mã}.json
   ├─ decisions.json
   ├─ scripts/ontology.mjs
   └─ generated/ontology.json      MÁY TẠO

docs/dls/
├─ README.md                       cửa vào cho người và AI: đọc gì, theo thứ tự nào
├─ ARCHITECTURE.md                 tài liệu này
└─ component-authoring.md          hướng dẫn viết một component theo mục 4

app/(core)/                        trang kiểm (chỉ đọc)
├─ component-standards/            G4 + Inspector
├─ spacing-system/                 G2
└─ component-spacing/              G3
```

---

## 10. Quy trình thay đổi

| Muốn | Làm | Rồi |
|---|---|---|
| Đổi giá trị token | Sửa `*.tokens.json` | `tokens:publish` → G1, G2 |
| Thêm token vai trò | Thêm vào `*.tokens.json`, có `$description` | `tokens:publish` |
| Sửa component | Sửa `.tsx` + `spec.json` cùng lúc | `ds:ontology` → G1–G5 |
| Thêm component | Tạo thư mục 3 file theo mẫu | `ds:ontology` → G1–G5 |
| Quyết định thiết kế mới | Thêm vào `decisions.json` | Cập nhật spec liên quan |

Mỗi thay đổi đi trên một nhánh riêng và có commit. Không sửa trực tiếp trên nhánh chính.

---

## 11. Lộ trình refactor

UI không đổi ở bất kỳ bước nào: chỉ đổi bên trong.

| # | Việc | Xong khi |
|---|---|---|
| 0 | Nhánh `dls-refactor` trên `littlezeroes/vinclub-handoff` | Có nhánh, có commit đầu |
| 1 | Tạo khung thư mục (mục 9), schema, script publish rỗng | Lệnh chạy được |
| 2 | Spacing: `spacing.tokens.json` + alias bộ cũ | G2 xanh, UI không đổi |
| 3 | Color → typography → radius, size, shadow, layout | Mỗi nhóm có token 2 tầng + alias |
| 4 | 3 component mẫu: Button, Header, FixedBottom | G1–G5 xanh |
| 5 | Các component còn lại (127 file hiện có trong `components/ui`) | G1–G5 xanh từng cái |
| 6 | Xoá alias cũ, bật gate bắt buộc | Không còn token cũ |

---

## 12. Thuật ngữ

| Từ | Nghĩa |
|---|---|
| Token | Tên đặt cho một giá trị thiết kế (màu, khoảng cách…) |
| Token nền / vai trò | Giá trị gốc / giá trị gắn với mục đích |
| Alias | Token cũ trỏ sang token mới, để chuyển dần |
| Spec | Mô tả máy đọc được của một component |
| Ontology | Bản đồ toàn bộ DLS (token, component, luật, quyết định và quan hệ giữa chúng), máy tạo từ spec |
| Publish / generated | Máy tạo đầu ra từ nguồn; giống Publish library trong Figma |
| Gate | Bước kiểm phải qua trước khi coi là chuẩn |
| Tầng thứ bậc | Mức quan hệ giữa hai phần tử, quyết định khoảng cách |

---

## 13. Cần chốt

1. Sau spacing: làm **color** hay **typography** trước?
2. Nhánh làm refactor: `dls-refactor` trên `littlezeroes/vinclub-handoff`, đồng ý không?

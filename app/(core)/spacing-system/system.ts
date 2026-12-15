/* Đề xuất spacing system VSP (23/11/2026). Quy tắc của user: chỉ số chẵn; 22 là ngoại lệ duy nhất (lề màn).
 * Tên tầng nền theo px (user chốt 23/11: "theo px"), kiểu GitHub Primer base-size-N: space-12 = 12px.
 * Chỉ các giá trị trong thang mới có token, nên tên theo px vẫn giữ được kỷ luật thang. Bản nháp: chưa áp vào component. */

export type Step = { token: string; px: number; use: string }

/* Tầng 1 · thang nền. Bước 2 tới 16 (UI dày ở mobile), rồi bước 4 tới 32, rồi bước 8 / 16. */
export const SCALE: Step[] = [
  { token: "space-2", px: 2, use: "Khe mảnh: chấm trạng thái, gạch chân, badge" },
  { token: "space-4", px: 4, use: "Nhãn ↔ dòng phụ, icon ↔ chữ sát" },
  { token: "space-6", px: 6, use: "Icon ↔ chữ trong chip, nút nhỏ" },
  { token: "space-8", px: 8, use: "Khoảng cách cơ bản giữa phần tử liền nhau" },
  { token: "space-10", px: 10, use: "Padding nút icon (44 = 24 + 10 × 2)" },
  { token: "space-12", px: 12, use: "Padding card gọn, gap danh sách, cách nút chính ↔ phụ" },
  { token: "space-14", px: 14, use: "Padding chip, ô nhập dọc" },
  { token: "space-16", px: 16, use: "Padding card, khoảng cách nhóm nội dung" },
  { token: "space-20", px: 20, use: "Khoảng cách khối lớn trong card" },
  { token: "space-24", px: 24, use: "Khoảng cách giữa section" },
  { token: "space-28", px: 28, use: "Khoảng cách trên tiêu đề section" },
  { token: "space-32", px: 32, use: "Khoảng cách nhóm section, đầu màn kết quả" },
  { token: "space-40", px: 40, use: "Khoảng trống lớn: màn trống, minh hoạ" },
  { token: "space-48", px: 48, use: "Khoảng trống rất lớn" },
  { token: "space-64", px: 64, use: "Đệm cuối danh sách dài" },
]

/* Ngoại lệ duy nhất ngoài thang: lề trái/phải của màn. */
export const EXCEPTION: Step = { token: "space-22", px: 22, use: "Lề trái/phải của màn: Header, nội dung, Fixed Bottom. Chỉ dùng cho lề màn." }

/* Tầng 2 · token vai trò, trỏ vào tầng 1. Màn chỉ dùng tầng này. */
export const SEMANTIC: { token: string; ref: string; px: number; use: string }[] = [
  { token: "space-screen-inset", ref: "space-22 (ngoại lệ)", px: 22, use: "Lề màn" },
  { token: "space-screen-top", ref: "space-8", px: 8, use: "Từ Header tới nội dung đầu tiên" },
  { token: "space-section-gap", ref: "space-24", px: 24, use: "Giữa hai section" },
  { token: "space-section-title", ref: "space-12", px: 12, use: "Tiêu đề section ↔ nội dung của nó" },
  { token: "space-card-padding", ref: "space-16", px: 16, use: "Padding card thường" },
  { token: "space-card-padding-compact", ref: "space-12", px: 12, use: "Padding card gọn, dòng danh sách" },
  { token: "space-stack-xs", ref: "space-4", px: 4, use: "Dọc: nhãn ↔ dòng phụ" },
  { token: "space-stack-sm", ref: "space-8", px: 8, use: "Dọc: tiêu đề ↔ mô tả" },
  { token: "space-stack-md", ref: "space-12", px: 12, use: "Dọc: các dòng trong danh sách" },
  { token: "space-stack-lg", ref: "space-16", px: 16, use: "Dọc: các nhóm trong card" },
  { token: "space-inline-xs", ref: "space-4", px: 4, use: "Ngang: icon ↔ chữ sát" },
  { token: "space-inline-sm", ref: "space-6", px: 6, use: "Ngang: icon ↔ chữ trong chip" },
  { token: "space-inline-md", ref: "space-8", px: 8, use: "Ngang: phần tử trên một hàng" },
  { token: "space-inline-lg", ref: "space-12", px: 12, use: "Ngang: avatar/logo ↔ nội dung dòng" },
  { token: "space-action-gap", ref: "space-12", px: 12, use: "Nút chính ↔ hành động phụ ở đáy" },
]

export const ALLOWED = new Map<number, string>([...SCALE.map(s => [s.px, s.token] as [number, string]), [22, EXCEPTION.token]])
export function nearest(v: number) { let best = SCALE[0]; for (const s of SCALE) if (Math.abs(s.px - v) < Math.abs(best.px - v)) best = s; return best }

/* Tham khảo (công khai): cách các hệ lớn làm spacing. */
export const RESEARCH: { system: string; unit: string; naming: string; note: string }[] = [
  { system: "Material Design 3 (Google)", unit: "Lưới 4dp", naming: "Không có token spacing công khai theo bậc; dùng bội số 4", note: "Lề màn compact 16dp" },
  { system: "Apple HIG", unit: "Bội số 4/8pt", naming: "Layout margins hệ thống", note: "Lề màn iPhone 16pt (20pt ở màn lớn)" },
  { system: "IBM Carbon", unit: "Cơ sở 8, thêm 2 và 4 cho chỗ nhỏ", naming: "spacing-01 … spacing-13 (2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160)", note: "Tên theo bậc, không theo px" },
  { system: "Atlassian", unit: "Cơ sở 8", naming: "space.025 = 2, space.100 = 8, space.300 = 24 (px ÷ 8 × 100)", note: "Có bậc nhỏ 025/050/075 cho UI dày" },
  { system: "Shopify Polaris", unit: "Cơ sở 4", naming: "space-050 = 2, space-100 = 4, space-400 = 16 (px ÷ 4 × 100)", note: "Tên theo hệ số, kèm token vai trò" },
  { system: "GitHub Primer", unit: "Cơ sở 4", naming: "base-size-4 … base-size-48 (tên theo px) + stack.gap / stack.padding", note: "Hai tầng: nền + vai trò" },
]

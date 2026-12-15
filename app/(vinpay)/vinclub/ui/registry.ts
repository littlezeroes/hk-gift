/*
 * Mọi màn UI phải khai ở đây bằng MÃ IA, không gõ tên tay.
 * Tên và mục đích lấy thẳng từ app/vinclub/ia/model.ts, nên không thể lệch.
 * Thêm màn = thêm một dòng. Soát: npx tsx app/vinclub/ui/check-ia.ts
 */
import { modules, sharedScreens } from "../ia/model"

const all = new Map<string, { title: string; purpose: string; states: string[] }>()
for (const m of modules) for (const g of m.groups) for (const s of g.screens) all.set(s.id, s)
for (const s of sharedScreens) all.set(s.id, s)

export function ia(id: string) {
  const s = all.get(id)
  if (!s) throw new Error(`Mã IA không tồn tại: ${id}`)
  return s
}
export const iaTitle = (id: string) => ia(id).title
export const iaStates = (id: string) => ia(id).states
export const iaCount = all.size

/** Màn đã có bản UI: mã IA → state đang dựng (rỗng = state đầu tiên của IA). */
export const COVERAGE: Record<string, string[]> = {
  S01: ["Có dữ liệu"],
  V01: ["Có kết quả"],
  V02: ["Còn lượt"],
  V03: ["Đủ điều kiện"],
  V04: ["Thành công"],
  V05: ["Khả dụng", "Danh sách trống"],
  V07: ["Mã còn hiệu lực"],
  E01: ["Đang bán"],
  E02: ["Đang bán"],
  G03: ["Đang làm"],
  M03: ["Có hạng"],
  M06: ["Nâng hạng"],
  S03: ["Có số dư"],
  S09: ["Thẻ hội viên → M07"],
}

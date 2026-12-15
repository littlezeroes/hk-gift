/* Store mô phỏng cho cụm Bảo hiểm: hồ sơ đang mua dở (draft) + hợp đồng đã thanh toán.
   Lưu localStorage để màn Sản phẩm / Hợp đồng đọc được tiến độ của luồng mua. Không có backend. */

import { DRAFT_KEY } from "./tnds/model"

export const CONTRACTS_KEY = "vsp-insurance-contracts-v1"
export const VEHICLE_DRAFT_KEY = "vsp-vehicle-material-v4"
/** Id hợp đồng chưa hoàn tất người dùng đã xóa (vuốt trái → Xóa). Chỉ ghi ở chế độ live, không ghi khi mở `?state=`. */
export const DELETED_KEY = "vsp-insurance-deleted-v1"

export type ContractStatus = "pending" | "issuing" | "active" | "expired"
export type Contract = {
  id: string
  product: string
  category: "moto" | "car"
  provider: string
  plate: string
  holder: string
  phone: string
  email: string
  address: string
  updatedAt: string
  validUntil: string
  start: string
  end: string
  status: ContractStatus
  amount: number
  /** Ô tô: đủ trường; xe máy: chassis/engine/type (Figma 4:25083 "Loại xe"). Vật chất ô tô thêm năm sản xuất + giá trị xe. */
  vehicle?: { chassis: string; engine: string; type?: string; purpose?: string; make?: string; model?: string; weight?: string; seats?: string; passenger?: string; year?: string; value?: string }
  /** Vật chất ô tô: id quyền lợi nâng cao đã chọn (sheet Quyền lợi bảo hiểm 40025292:22764) */
  benefits?: string[]
  /** Đường dẫn để "Tiếp tục mua" / "Hoàn tất hợp đồng" */
  resume?: string
}

const OWNER = { holder: "Kiều Mạnh Huy", phone: "0299328830", email: "huy@example.com", address: "24 Nguyễn Văn Trỗi P. Sài Gòn, Thành Phố Hồ Chí Minh" }
const CAR = { chassis: "MR2KUAAGXM0011388", engine: "2ZYR699914", purpose: "Không kinh doanh vận tải", make: "VinFast", model: "VF 8", seats: "5 chỗ" }

/* Hợp đồng mẫu (Figma 1:15009 / 4:26765) — chỉ TNDS (D037: không có Vật chất ô tô):
   1234567890 TNDS xe máy · Chờ thanh toán (vuốt xóa 1:15051)
   1234567891 TNDS xe máy · Hết hạn (4:25083) → Tái tục
   1234567894 TNDS xe máy · Đang hoạt động (4:25086, giấy chứng nhận 1:15043)
   1234567893 TNDS ô tô · Hết hạn (4:25089) → Tái tục */
export const DEMO_CONTRACTS: Contract[] = [
  { id: "1234567890", product: "Bảo hiểm TNDS xe máy", category: "moto", provider: "Đối tác A", plate: "51A-99999", holder: "Nguyễn Văn Huy", phone: "0901234567", email: "huy@example.com", address: "24 Nguyễn Văn Trỗi, P. Sài Gòn, TP. Hồ Chí Minh", updatedAt: "30/03/2026", validUntil: "30/03/2027", start: "30/03/2026", end: "30/03/2027", status: "pending", amount: 66000, resume: "/insurance/register?product=xe_may&resume=1" },
  { id: "1234567891", product: "Bảo hiểm TNDS xe máy", category: "moto", provider: "Đối tác A", plate: "51A-99999", ...OWNER, updatedAt: "25/04/2024", validUntil: "25/04/2025", start: "25/04/2024", end: "25/04/2025", status: "expired", amount: 66000, vehicle: { chassis: "RLHJC5210KY123456", engine: "JC52E1234567", type: "Xe > 50cc" } },
  { id: "1234567894", product: "Bảo hiểm TNDS xe máy", category: "moto", provider: "Đối tác A", plate: "59X1-234.56", ...OWNER, updatedAt: "11/11/2026", validUntil: "11/11/2027", start: "11/11/2026", end: "11/11/2027", status: "active", amount: 66000, vehicle: { chassis: "RLHJF8710PY234567", engine: "JF87E2345678", type: "Xe > 50cc" } },
  { id: "1234567893", product: "Bảo hiểm TNDS ô tô", category: "car", provider: "Đối tác A", plate: "60G-6363", ...OWNER, address: "24 Nguyễn Văn Trỗi, Phường Sài Gòn, TP. Hồ Chí Minh", updatedAt: "08/07/2024", validUntil: "08/07/2025", start: "08/07/2024", end: "08/07/2025", status: "expired", amount: 480700, vehicle: CAR },
]

/* Hợp đồng mẫu chỉ mở bằng URL chi tiết, không nằm trong danh sách Hợp đồng:
   1234567895 TNDS xe máy · Đang phát hành GCN (vừa thanh toán xong, PRD US06 (3) "GCN chưa phát hành thì hiển thị trạng thái chờ").
   1234567892 Vật chất xe ô tô · Đang hoạt động — số liệu từ hợp đồng mẫu bản 18/11 (Figma 56:17090: 8.237.000đ, quyền lợi Mất cắp bộ phận /
   Thay phụ tùng / Garage); ngày hiệu lực dời theo HĐ TNDS đang hoạt động mẫu để không hiện "Đang hoạt động" với hạn đã qua.
   Đích "Xem hợp đồng" ở kết quả thanh toán Vật chất (?state=result-*). */
const DETAIL_ONLY_CONTRACTS: Contract[] = [
  { id: "1234567892", product: "Bảo hiểm Vật chất xe ô tô", category: "car", provider: "Đối tác A", plate: "30A-123.45", ...OWNER, updatedAt: "11/11/2026", validUntil: "11/11/2027", start: "11/11/2026", end: "11/11/2027", status: "active", amount: 8237000, vehicle: { chassis: "MR2KUAAGXM0011388", engine: "2ZYR699914", purpose: "Không kinh doanh", make: "VinFast", model: "VF 8", type: "Xe chở người", year: "2024", seats: "5 chỗ" }, benefits: ["theft", "parts", "garage"] },
  { id: "1234567895", product: "Bảo hiểm TNDS xe máy", category: "moto", provider: "Đối tác A", plate: "59X1-234.56", ...OWNER, updatedAt: "19/11/2026", validUntil: "19/11/2027", start: "19/11/2026", end: "19/11/2027", status: "issuing", amount: 66000, vehicle: { chassis: "RLHJF8710PY234567", engine: "JF87E2345678", type: "Xe > 50cc" } },
]

export type VehicleDraft = {
  version: 4
  step: number
  reached: number
  updatedAt: string
  form: { plate: string; name: string; make: string; model: string }
}

function read<T>(key: string): T | null {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : null } catch { return null }
}
function write(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true } catch { return false }
}

export function loadContracts(): Contract[] {
  const saved = read<Contract[]>(CONTRACTS_KEY) ?? []
  const ids = new Set(saved.map(c => c.id))
  const deleted = new Set(read<string[]>(DELETED_KEY) ?? [])
  /* Teams 30/11: Vật chất xe ô tô mở lại trên VinClub → hợp đồng Vật chất đã mua hiện cùng danh sách với TNDS. */
  return [...saved, ...DEMO_CONTRACTS.filter(c => !ids.has(c.id))].filter(c => !deleted.has(c.id))
}
/** Xóa hợp đồng chưa hoàn tất (Figma 1:15044). Ghi id vào DELETED_KEY để hợp đồng mẫu cũng biến mất. */
export function deleteContract(id: string) {
  write(DELETED_KEY, [...new Set([...(read<string[]>(DELETED_KEY) ?? []), id])])
  write(CONTRACTS_KEY, (read<Contract[]>(CONTRACTS_KEY) ?? []).filter(c => c.id !== id))
}
export function saveContract(contract: Contract) {
  const saved = (read<Contract[]>(CONTRACTS_KEY) ?? []).filter(c => c.id !== contract.id)
  write(CONTRACTS_KEY, [contract, ...saved])
}
export function findContract(id: string) { return loadContracts().find(c => c.id === id) ?? DETAIL_ONLY_CONTRACTS.find(c => c.id === id) ?? null }
/** Hợp đồng mẫu theo id, bỏ qua localStorage (dùng cho chế độ `?state=`). */
export const demoContract = (id: string) => [...DEMO_CONTRACTS, ...DETAIL_ONLY_CONTRACTS].find(c => c.id === id) ?? null

/** TNDS (bắt buộc, NĐ 67) hay Vật chất xe ô tô — quyết định nội dung sheet Quyền lợi, giấy chứng nhận và đích "Tái tục". */
export const isTnds = (c: Pick<Contract, "product">) => /TNDS/i.test(c.product)
/** "Hoàn tất hợp đồng" → bước mua đã dừng; "Tái tục" (chỉ HĐ Hết hạn) → luồng mua điền sẵn từ hợp đồng (PRD US07 (4)).
 *  Vật chất: luồng mua mới (bản 18/11 "/insurance/vehicle?new=1"; chưa có nguồn cho tái tục điền sẵn). */
export const buyHref = (c: Pick<Contract, "id" | "category" | "resume" | "status" | "product">) =>
  c.resume ?? (isTnds(c) ? `/insurance/register?product=${c.category === "moto" ? "xe_may" : "o_to"}${c.status === "expired" ? `&renew=${c.id}` : ""}` : "/insurance/vehicle?new=1")

/** Hồ sơ TNDS đang mua dở trên máy (tnds/model DRAFT_KEY) — hiện ở "Hợp đồng chưa hoàn tất". */
export function loadTndsDraft(): { product: "xe_may" | "o_to"; step: number; updatedAt: string; holder: string } | null {
  const d = read<{ version: number; product: "xe_may" | "o_to"; step: number; updatedAt: string; form?: { name?: string } }>(DRAFT_KEY)
  return d && d.version === 4 ? { product: d.product, step: d.step, updatedAt: d.updatedAt, holder: d.form?.name ?? "" } : null
}

export function loadVehicleDraft(): VehicleDraft | null {
  const d = read<VehicleDraft & { form?: VehicleDraft["form"] }>(VEHICLE_DRAFT_KEY)
  return d && d.version === 4 && d.form ? d : null
}

export const todayVN = () => { const d = new Date(); return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}` }

export const STATUS_LABEL: Record<ContractStatus, string> = { pending: "Chờ thanh toán", issuing: "Đang phát hành", active: "Đang hoạt động", expired: "Hết hạn" }

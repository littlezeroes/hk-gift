/* Bảo hiểm TNDS bắt buộc (xe máy / ô tô) — D040: flow ĐÚNG Figma handoff 61BEI0v00V6pcV0XxcLyvy (xe máy 1:14647, ô tô 1:14790, UI 4:26766),
   chỉ bỏ màn xác nhận giao dịch. D035: PRD cho câu chữ / case lỗi Figma không vẽ. Phiếu: docs/payment/flows/insurance/brief.json.
   3 bước như Figma: Thông tin chủ xe → Thông tin bảo hiểm → Xác nhận thông tin (+ 2 điều khoản, nút Thanh toán)
   → Thanh toán đi thẳng Face ID → Smart OTP (D031) → kết quả. */

export type Product = "xe_may" | "o_to"
export type Step = 0 | 1 | 2
/* User 30/11 "viết ngắn quá, viết dài đủ ý xuống dòng cũng được": nhãn đầy đủ; Stepper DLS chừa lề nhãn + tự xuống dòng nên không dính chữ. */
/* user 30/11 "chữ chủ xe ở progress bar xuống hàng luôn": cả 3 nhãn 2 dòng, đồng bộ mọi brand. */
export const STEPS = ["Thông tin\nchủ xe", "Thông tin\nbảo hiểm", "Xác nhận\nthông tin"] as const

/* Figma 1:14672 · 1:14809: thời hạn xe máy 1/2/3 năm, ô tô 1 năm. */
export const PRODUCT: Record<Product, { title: string; category: "moto" | "car"; years: readonly (1 | 2 | 3)[] }> = {
  xe_may: { title: "Bảo hiểm TNDS xe máy", category: "moto", years: [1, 2, 3] },
  o_to: { title: "Bảo hiểm TNDS ô tô", category: "car", years: [1] },
}

/* Figma 1:14672 "Công ty bảo hiểm": 2 thẻ nhà cung cấp, chọn một (thẻ đầu chọn sẵn). */
export const PROVIDERS = [
  { name: "Đối tác A", about: "Đối tác A là doanh nghiệp bảo hiểm phi nhân thọ được Bộ Tài chính cấp phép, cung cấp bảo hiểm bắt buộc trách nhiệm dân sự của chủ xe cơ giới theo Nghị định 67/2023/NĐ-CP. Giấy chứng nhận điện tử có giá trị như bản giấy." },
  { name: "Đối tác B", about: "Đối tác B là doanh nghiệp bảo hiểm phi nhân thọ được Bộ Tài chính cấp phép, cung cấp bảo hiểm bắt buộc trách nhiệm dân sự của chủ xe cơ giới theo Nghị định 67/2023/NĐ-CP." },
] as const
export const PROVIDER = PROVIDERS[0]

/* eKYC ví VinPay — Figma 1:14735 "Tự fill thông tin user từ data eKYC Ví", sửa được để mua cho người/xe khác. */
export const EKYC = { name: "Nguyễn Văn A", phone: "0987654321", address: "22 Lý Tự Trọng, Phường Sài Gòn, TP. Hồ Chí Minh", email: "" }

/* Chip loại xe máy (Figma 1:14672). Phí/năm: Figma vẽ 66.000đ cho "Xe > 50cc"; loại khác theo biểu phí NĐ 67/2023 (đã gồm VAT). */
export const MOTO_TYPES = [
  { id: "gt50", label: "Xe > 50cc", fee: 66_000 },
  { id: "le50", label: "Xe ≤ 50cc", fee: 60_500 },
  { id: "electric", label: "Xe máy điện", fee: 60_500 },
  { id: "tricycle", label: "Mô tô 3 bánh", fee: 319_000 },
] as const
export type MotoType = (typeof MOTO_TYPES)[number]["id"]
/* Phí ô tô do đối tác tính — số mẫu theo Figma. */
export const CAR_FEE = 480_700

/* Figma 1:14809: Mục đích sử dụng xe (dropdown); Trọng tải disabled khi bên cung cấp không yêu cầu (note Figma) — chỉ mở với Xe tải. */
export const TRUCK = "Xe tải"
export const PURPOSES = ["Không kinh doanh vận tải", "Kinh doanh vận tải", TRUCK]

export type Form = {
  name: string; phone: string; email: string; address: string
  provider: string
  motoType: MotoType
  purpose: string; weight: string; seats: string; make: string; model: string
  plate: string; chassis: string; engine: string
  years: 1 | 2 | 3; start: string
}
export type Errors = Partial<Record<keyof Form, string>>

export function isoDate(offset = 0, from?: string) {
  const d = from ? new Date(from + "T00:00:00") : new Date()
  d.setDate(d.getDate() + offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}
/* Ngày kết thúc = ngày bắt đầu + số năm đã chọn. */
export function endISO(start: string, years: number) {
  const d = new Date(start + "T00:00:00"); d.setFullYear(d.getFullYear() + years)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}
export const showDate = (iso: string) => { const [y, m, d] = iso.split("-"); return `${d}/${m}/${y}` }
export const brandLabel = (b: string) => (b === "VINFAST" ? "VinFast" : b ? b.charAt(0) + b.slice(1).toLowerCase() : "")
export const digits = (n: number) => new Intl.NumberFormat("vi-VN").format(Math.round(n))

export function initialForm(_product: Product = "xe_may"): Form {
  return {
    name: EKYC.name, phone: EKYC.phone, email: EKYC.email, address: EKYC.address,
    provider: PROVIDER.name,
    motoType: "gt50",
    purpose: "", weight: "", seats: "", make: "", model: "",
    plate: "", chassis: "", engine: "",
    years: 1, start: isoDate(),
  }
}

export function fee(product: Product, form: Pick<Form, "motoType" | "years">) {
  if (product === "o_to") return CAR_FEE
  return (MOTO_TYPES.find(t => t.id === form.motoType)?.fee ?? MOTO_TYPES[0].fee) * form.years
}

/* Figma 1:14691 · 1:14837: ô bắt buộc để trống → viền đỏ + "Thông tin bắt buộc". */
export const REQUIRED = "Thông tin bắt buộc"

export function validate(product: Product, form: Form, step: Step): Errors {
  const e: Errors = {}
  const car = product === "o_to"
  if (step === 0) {
    if (!form.name.trim()) e.name = REQUIRED
    if (!form.phone.trim()) e.phone = REQUIRED
    /* PRD (Figma không vẽ): "Chỉ 10 số, có số '0' ở đầu" */
    else if (!/^0\d{9}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Số điện thoại gồm 10 số, bắt đầu bằng số 0"
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Email chưa đúng định dạng"
    if (!form.address.trim()) e.address = REQUIRED
  }
  if (step === 1) {
    if (car) {
      if (!form.purpose) e.purpose = REQUIRED
      if (form.purpose === TRUCK) {
        if (!form.weight.trim()) e.weight = REQUIRED
        else if (!(+form.weight >= 0.5 && +form.weight <= 50)) e.weight = "Trọng tải từ 0,5 đến 50 tấn"
      }
      if (!form.seats.trim()) e.seats = REQUIRED
      else if (!/^\d+$/.test(form.seats) || +form.seats < 2 || +form.seats > 56) e.seats = "Số chỗ ngồi từ 2 đến 56"
      if (!form.make) e.make = REQUIRED
      if (!form.model) e.model = REQUIRED
    }
    if (!form.plate.trim()) e.plate = REQUIRED
    if (!form.chassis.trim()) e.chassis = REQUIRED
    if (!form.engine.trim()) e.engine = REQUIRED
  }
  return e
}

/* Dữ liệu điền mẫu cho state demo (Figma 1:14710 · 1:14850 · 1:14739 · 1:14878). */
export const DEMO_OWNER: Record<Product, Partial<Form>> = {
  xe_may: { name: "Kiều Mạnh Huy", phone: "0299328830", address: "24 Nguyễn Văn Trỗi, Phường Sài Gòn, TP. Hồ Chí Minh", email: "huykieu1996@gmail.com" },
  o_to: { name: "Kiều Mạnh Huy", phone: "0299328830", address: "24 Nguyễn Văn Trỗi, Phường Sài Gòn, TP. Hồ Chí Minh", email: "huykieu1996@gmail.com" },
}
export const DEMO_VEHICLE: Record<Product, Partial<Form>> = {
  xe_may: { motoType: "gt50", plate: "60G-6363", chassis: "MR2KUAAGXM0011388", engine: "2ZYR699914" },
  o_to: { purpose: "Không kinh doanh vận tải", weight: "", seats: "5", make: "VINFAST", model: "VF 8", plate: "60G-6363", chassis: "MR2KUAAGXM0011388", engine: "2ZYR699914" },
}

/* Hồ sơ dở — "Tiếp tục mua" quay lại đúng bước đã dừng (note Figma 1:14984 "Lần trước user nhập ở bước nào thì quay lại bước đó"). */
export const DRAFT_KEY = "vsp-insurance-tnds-v4"
export type Draft = { version: 4; product: Product; step: Step; form: Form; updatedAt: string }

/* Bấm Thanh toán ở Xác nhận thông tin → (không có màn xác nhận giao dịch, D040) Face ID → Smart OTP (D031) → kết quả.
   "start" = vừa bấm Thanh toán: kiểm số dư / hạn mức rồi mở Face ID. */
export type PayStep = "start" | "faceid" | "faceid-retry" | "faceid-failed" | "pin" | "pin-locked" | "otp" | "activate" | "insufficient" | "limit" | "wallet-locked" | "result"
export type Outcome = "success" | "processing" | "failed"

/* ?state=<key> — mở thẳng một trạng thái (Design Engine / review). Không đọc/ghi hồ sơ dở. */
export type DemoSheet = "specs" | "purpose" | "make" | "model" | "terms-rules" | "terms-privacy"
export type DemoState = {
  step: Step
  fill?: "none" | "owner" | "all"
  /** Bước 1 để trống các ô bắt buộc */
  emptyOwner?: boolean
  errors?: boolean
  sheet?: DemoSheet
  /** Gõ sẵn vào ô tìm kiếm của sheet hãng / dòng xe */
  query?: string
  /** State chỉ có ở ô tô (hãng xe, dòng xe, mục đích) */
  car?: boolean
  consent?: boolean
  consentError?: boolean
  /** Xác nhận: mở sẵn chế độ xem đầy đủ (Xem chi tiết) */
  expanded?: boolean
  /** Toast / dialog trên màn nhập */
  notice?: "quote-expired" | "maintenance"
  pay?: PayStep
  outcome?: Outcome
  /** Số dư ví thấp (10.000đ) */
  lowBalance?: boolean
  /** Mở thẳng màn Chi tiết giao dịch của kết quả */
  detail?: boolean
}

const PAID = { step: 2, fill: "all", consent: true } as const
export const TNDS_STATES: Record<string, DemoState> = {
  "owner": { step: 0 },
  "owner-error": { step: 0, emptyOwner: true, errors: true },
  "info": { step: 1, fill: "owner" },
  "info-filled": { step: 1, fill: "all" },
  "info-error": { step: 1, fill: "owner", errors: true },
  "specs": { step: 1, fill: "owner", sheet: "specs" },
  "purpose": { step: 1, fill: "owner", sheet: "purpose", car: true },
  "brand": { step: 1, fill: "owner", sheet: "make", car: true },
  "brand-search": { step: 1, fill: "owner", sheet: "make", car: true, query: "V" },
  "brand-empty": { step: 1, fill: "owner", sheet: "make", car: true, query: "Xyz" },
  "model": { step: 1, fill: "owner", sheet: "model", car: true },
  "model-search": { step: 1, fill: "owner", sheet: "model", car: true, query: "VF 3" },
  "model-empty": { step: 1, fill: "owner", sheet: "model", car: true, query: "Xyz" },
  "quote-expired": { step: 1, fill: "all", notice: "quote-expired" },
  "maintenance": { step: 1, fill: "all", notice: "maintenance" },
  "confirm": { step: 2, fill: "all" },
  "confirm-checked": { step: 2, fill: "all", consent: true },
  "confirm-error": { step: 2, fill: "all", consentError: true },
  /* review 01/12 v.aintn2 BH-tnds-confirm-moto: chế độ xem đầy đủ (Figma yUGm59 52:10157) */
  "confirm-full": { step: 2, fill: "all", expanded: true },
  "terms-rules": { step: 2, fill: "all", sheet: "terms-rules" },
  "terms-privacy": { step: 2, fill: "all", sheet: "terms-privacy" },
  /* Màn xác nhận giao dịch đã bỏ (D040): state cũ "payment" / "insufficient-bill" mở Xác nhận thông tin đã tick. */
  "payment": { ...PAID },
  "insufficient-bill": { ...PAID, lowBalance: true },
  "insufficient": { ...PAID, pay: "insufficient", lowBalance: true },
  "limit": { ...PAID, pay: "limit" },
  "wallet-locked": { ...PAID, pay: "wallet-locked" },
  "faceid": { ...PAID, pay: "faceid" },
  "faceid-retry": { ...PAID, pay: "faceid-retry" },
  "faceid-failed": { ...PAID, pay: "faceid-failed" },
  "pin": { ...PAID, pay: "pin" },
  "auth-locked": { ...PAID, pay: "pin-locked" },
  "otp": { ...PAID, pay: "otp" },
  "activate": { ...PAID, pay: "activate" },
  "result-success": { ...PAID, pay: "result", outcome: "success" },
  "result-processing": { ...PAID, pay: "result", outcome: "processing" },
  "result-failed": { ...PAID, pay: "result", outcome: "failed" },
  "detail-success": { ...PAID, pay: "result", outcome: "success", detail: true },
  "detail-processing": { ...PAID, pay: "result", outcome: "processing", detail: true },
  "detail-failed": { ...PAID, pay: "result", outcome: "failed", detail: true },
}

/* Bảo hiểm vật chất ô tô — data model theo Figma "[Financial] Insurance" (49:6195).
   Thứ tự bước (giữ nguyên nghiệp vụ): 1 Thông tin xe → 2 Gói & báo giá → 3 Thông tin chủ xe → 4 Ảnh thẩm định → 5 Xác nhận thông tin + thanh toán.
   Teams 30/11 (Ngọc Ái): triển khai trên SDK VinPay trong VinClub, không đổi luồng, chỉ đồng bộ khung với TNDS VinClub
   (header = tên bảo hiểm, stepper nhãn 2 dòng, Xác nhận + điều khoản + PaymentDock, Face ID → Smart OTP / SmartPinSheet, kết quả chung). */

export const STORAGE_KEY = "vsp-vehicle-material-v4"
/* Tên sản phẩm = tiêu đề header + tên hợp đồng (bản hub cũ 18/11: "Bảo hiểm Vật chất xe ô tô"). */
export const PRODUCT_TITLE = "Bảo hiểm Vật chất xe ô tô"
/* Nhãn 2 dòng như stepper TNDS (user 30/11 "chữ ... ở progress bar xuống hàng luôn"); bước 5 gọi như TNDS: Xác nhận thông tin. */
export const STEPS = ["Thông tin\nxe", "Gói &\nbáo giá", "Thông tin\nchủ xe", "Ảnh\nthẩm định", "Xác nhận\nthông tin"] as const
export type Step = 0 | 1 | 2 | 3 | 4

export const PROVIDER = {
  name: "Đối tác A",
  deductible: 500000,
  rate: 0.0085,
  /* Trường bên cung cấp yêu cầu ở bước Thông tin xe. Note Figma 140:18138: "field nào bên cung cấp không yêu cầu thì disabled".
     Trọng tải theo luật riêng ở note handoff 40025292:22788 (xem weightEnabled). */
  requires: ["purpose", "plate", "make", "model", "vehicleType", "year", "seats", "chassis", "engine"] as (keyof Form)[],
  about:
    "Công ty bảo hiểm Đối tác A là một nhà cung cấp hàng đầu trong lĩnh vực bảo hiểm xe máy và ô tô. Chúng tôi cung cấp các giải pháp bảo hiểm linh hoạt, giúp khách hàng yên tâm khi tham gia giao thông. Với các gói bảo hiểm toàn diện như Bảo hiểm Xe Máy An Toàn và Bảo hiểm Ô Tô Bảo Vệ Tối Đa, khách hàng có thể dễ dàng lựa chọn sản phẩm phù hợp với nhu cầu của mình. Chúng tôi cam kết mang đến dịch vụ tận tâm và hỗ trợ 24/7 để bảo vệ bạn và phương tiện của bạn.",
}

/* Hãng xe phổ biến (lưới logo) — chọn ở lưới thì list "Tất cả hãng xe" cũng chọn theo và ngược lại. */
export const POPULAR_BRANDS = [
  { id: "TOYOTA", logo: "/insurance/brands/toyota.png" },
  { id: "HONDA", logo: "/insurance/brands/honda.png" },
  { id: "HYUNDAI", logo: "/insurance/brands/hyundai.png" },
  { id: "KIA", logo: "/insurance/brands/kia.png" },
  { id: "MAZDA", logo: "/insurance/brands/mazda.png" },
  { id: "FORD", logo: "/insurance/brands/ford.png" },
  { id: "MITSUBISHI", logo: "/insurance/brands/mitsubishi.png" },
  { id: "VINFAST", logo: "/insurance/brands/vinfast.png" },
]

export const MODELS: Record<string, string[]> = {
  VINFAST: ["VF 3", "VF 5", "VF 6", "VF 7", "VF 8", "VF 9", "Lux A2.0", "Lux SA2.0"],
  TOYOTA: ["Vios", "Corolla Cross", "Yaris Cross", "Veloz", "Fortuner", "Camry", "Innova"],
  HONDA: ["City", "Civic", "HR-V", "CR-V", "BR-V"],
  HYUNDAI: ["Grand i10", "Accent", "Creta", "Tucson", "Santa Fe", "Stargazer"],
  KIA: ["Morning", "Sonet", "Seltos", "K3", "Sportage", "Carnival"],
  MAZDA: ["Mazda 2", "Mazda 3", "CX-3", "CX-5", "CX-8"],
  FORD: ["Ranger", "Territory", "Everest", "Transit"],
  MITSUBISHI: ["Attrage", "Xpander", "Xforce", "Outlander", "Triton"],
  "MERCEDES-BENZ": ["C 200", "C 300", "E 200", "GLC 200", "GLC 300"],
  BMW: ["320i", "520i", "X3", "X5"],
  NISSAN: ["Almera", "Kicks", "Navara"],
  PEUGEOT: ["2008", "3008", "5008"],
  SUZUKI: ["Swift", "Ertiga", "XL7"],
  VOLKSWAGEN: ["Virtus", "T-Cross", "Tiguan", "Teramont"],
  VOLVO: ["XC40", "XC60", "XC90", "S90"],
  "LAND ROVER": ["Defender", "Discovery", "Range Rover Evoque"],
}
export const ALL_BRANDS = Object.keys(MODELS).sort((a, b) => a.localeCompare(b))

/* Copy theo sheet Figma handoff: Mục đích sử dụng 40025292:22791 · Loại xe 40025292:22789 · Năm sản xuất 40025292:22790 (2026 → 2012). */
export const PURPOSES = ["Không kinh doanh", "Có kinh doanh"]
export const VEHICLE_TYPES = ["Xe chở hàng", "Xe chở người", "Xe chở người và hàng"]
export const YEARS = Array.from({ length: 15 }, (_, i) => String(2026 - i))

/* 6 nhóm rủi ro cơ bản — sheet S1 "Xe được bảo vệ trước" */
export const COVERAGE = [
  "Đâm, va, lật, đổ, chìm, rơi toàn bộ xe; bị vật thể khác rơi, va chạm vào xe",
  "Hỏa hoạn, cháy, nổ",
  "Thiên tai: bão, lũ, ngập lụt, sạt lở, mưa đá, sét đánh, động đất, sóng thần",
  "Mất toàn bộ xe do trộm, cướp",
  "Hành vi ác ý, cố tình phá hoại (trừ hành vi của chủ xe, người lái xe)",
  "Chi phí ngăn ngừa, hạn chế tổn thất; chi phí cứu hộ và vận chuyển xe đến nơi sửa chữa gần nhất, tối đa 10% số tiền bảo hiểm",
]

/* Sheet "Quyền lợi bảo hiểm" của vật chất (handoff 40025292:22764): quyền lợi cơ bản + quyền lợi nâng cao user đã chọn. */
export const BASIC_BENEFITS = (deductible: string) => [
  "Tai nạn, va chạm, lật, đổ, chìm, rơi xe",
  "Hoả hoạn, cháy nổ",
  "Thiên tai, bão lũ, ngập lụt, sạt lở, mưa đá, sét",
  "Mất toàn bộ xe do trộm, cướp",
  "Phá hoại cố ý từ bên thứ ba",
  "Cứu hộ khẩn cấp và chi phí hạn chế tổn thất",
  `Khấu trừ cố định ${deductible}/vụ tổn thất`,
]
/* Nhãn quyền lợi nâng cao trong sheet 40025292:22764. */
export const BENEFIT_LABELS: Record<string, string> = { theft: "Mất cắp bộ phận", parts: "Thay thế phụ tùng mới", garage: "Chọn garage sửa chữa", water: "Ngập nước / Thuỷ kích", battery: "Bảo hiểm pin" }

export const BENEFITS = [
  { id: "theft", title: "Mất cắp bộ phận", description: "Bảo vệ các bộ phận bị trộm cắp.", detail: "Gói mẫu: cần hồ sơ xác nhận sự việc. Mức khấu trừ và giới hạn số lần bồi thường được quy định trong hợp đồng thực tế.", rate: 0.0007 },
  { id: "parts", title: "Thay phụ tùng mới", description: "Thay mới phụ tùng, không trừ khấu hao.", detail: "Áp dụng cho phụ tùng hư hỏng trong sự kiện thuộc phạm vi bảo hiểm. Không áp dụng cho hao mòn trong quá trình sử dụng.", rate: 0.0008 },
  { id: "garage", title: "Garage chính hãng", description: "Chọn garage được ủy quyền của hãng.", detail: "Chi phí sửa chữa cần được công ty bảo hiểm chấp thuận trước. Danh sách garage thực tế phụ thuộc đối tác và khu vực.", rate: 0.0006 },
  { id: "water", title: "Ngập nước & thủy kích", description: "Bảo vệ động cơ khi xe bị ngập nước.", detail: "Gói mẫu: khấu trừ 20% số tiền bồi thường, tối thiểu bằng khấu trừ cơ bản. Không bao gồm cố khởi động lại động cơ sau khi ngập.", rate: 0.0012 },
  { id: "battery", title: "Bảo vệ pin xe điện", description: "Bảo vệ pin khi xảy ra tai nạn được bảo hiểm.", detail: "Không bao gồm suy giảm dung lượng tự nhiên hoặc lỗi thuộc bảo hành. Quyền lợi chỉ dành cho xe điện.", rate: 0.001 },
] as const

export const GARAGES = [
  { name: "Xưởng dịch vụ VinFast Thảo Điền", address: "159 Xa lộ Hà Nội, Phường An Khánh, TP. Hồ Chí Minh" },
  { name: "Xưởng dịch vụ VinFast Gò Vấp", address: "18 Phan Văn Trị, Phường Hạnh Thông, TP. Hồ Chí Minh" },
  { name: "Xưởng dịch vụ VinFast Tân Bình", address: "668 Cộng Hòa, Phường Tân Sơn Nhất, TP. Hồ Chí Minh" },
  { name: "Xưởng dịch vụ VinFast Nam Sài Gòn", address: "1058 Nguyễn Văn Linh, Phường Tân Mỹ, TP. Hồ Chí Minh" },
  { name: "Xưởng dịch vụ VinFast Thủ Đức", address: "216 Võ Văn Ngân, Phường Thủ Đức, TP. Hồ Chí Minh" },
  { name: "Xưởng dịch vụ VinFast Long Biên", address: "7 Nguyễn Văn Linh, Phường Long Biên, TP. Hà Nội" },
  { name: "Xưởng dịch vụ VinFast Mỹ Đình", address: "2 Phạm Hùng, Phường Từ Liêm, TP. Hà Nội" },
  { name: "Xưởng dịch vụ VinFast Hà Đông", address: "Km 10 Nguyễn Trãi, Phường Hà Đông, TP. Hà Nội" },
  { name: "Xưởng dịch vụ VinFast Hải Châu", address: "250 Nguyễn Văn Linh, Phường Hải Châu, TP. Đà Nẵng" },
]

/* 5 góc chụp — ảnh minh hoạ (intro + ô chưa chụp), outline (overlay hướng dẫn), mẫu (ảnh demo khi bấm chụp). */
export const ANGLES = [
  { title: "Trước xe · bên phải", short: "Trước · phải", group: "Phía trước", side: "Góc chéo bên phải", illus: "/insurance/angles/front-right.png", outline: "/insurance/angles/outline-1.png", sample: "/insurance/misc/camera-feed.png", tip: "Thấy rõ đầu xe, hông phải và biển số", guide: "Lấy đủ đầu xe và hông bên phải, nhìn rõ biển số." },
  { title: "Sau xe · bên phải", short: "Sau · phải", group: "Phía sau", side: "Góc chéo bên phải", illus: "/insurance/angles/rear-right.png", outline: "/insurance/angles/outline-2.png", sample: "/insurance/inspection/rear-right.webp", tip: "Thấy rõ đuôi xe, hông phải và biển số", guide: "Lấy đủ đuôi xe và hông bên phải, nhìn rõ biển số." },
  { title: "Sau xe · bên trái", short: "Sau · trái", group: "Phía sau", side: "Góc chéo bên trái", illus: "/insurance/angles/rear-left.png", outline: "/insurance/angles/outline-3.png", sample: "/insurance/inspection/rear-left.webp", tip: "Thấy rõ đuôi xe, hông trái và biển số", guide: "Lấy đủ đuôi xe và hông bên trái, nhìn rõ biển số." },
  { title: "Trước xe · bên trái", short: "Trước · trái", group: "Phía trước", side: "Góc chéo bên trái", illus: "/insurance/angles/front-left.png", outline: "/insurance/angles/outline-4.png", sample: "/insurance/inspection/front-left.webp", tip: "Thấy rõ đầu xe, hông trái và biển số", guide: "Lấy đủ đầu xe và hông bên trái, nhìn rõ biển số." },
  { title: "Tem kiểm định", short: "Tem kiểm định", group: "Tem kiểm định", side: "", illus: "/insurance/angles/stamp.png", outline: "/insurance/angles/outline-5.png", sample: "/insurance/inspection/stamp.webp", tip: "Chụp cận tem, đọc rõ biển số và hạn kiểm định", guide: "Chụp cận tem để đọc rõ biển số và ngày hết hạn." },
]

export const PHOTO_TIPS = [
  { icon: "landscape", text: "Giữ máy ngang khi chụp toàn xe." },
  { icon: "camera", text: "Cách xe 3–4 bước, thấy rõ biển số." },
  { icon: "image", text: "Đủ sáng, rõ nét, tránh ngược nắng." },
] as const

export type Form = {
  purpose: string; plate: string; make: string; model: string; vehicleType: string; year: string
  seats: string; weight: string; chassis: string; engine: string
  value: string; benefits: string[]; start: string
  ownerType: "personal" | "business"; name: string; identity: string; phone: string; address: string; email: string
  invoice: boolean; invoiceEmail: string
}
/** rejected: ảnh bị đối tác từ chối sau thẩm định (handoff 40025367:87230 "2/5 ảnh chưa đạt yêu cầu") */
export type Photo = { src: string; sample: boolean; rejected?: boolean }
export type Errors = Partial<Record<keyof Form, string>>

/* eKYC Ví — tự điền thông tin chủ xe (note Figma 51:9473). */
export const EKYC = { name: "Nguyễn Văn A", identity: "012345678901", phone: "0987654321", address: "22 Lý Tự Trọng, Phường Sài Gòn, TP.HCM", email: "" }

/* Luật DLS: tiền viết 500.000đ (không ₫, không khoảng trắng). */
export const money = (n: number) => new Intl.NumberFormat("vi-VN").format(Math.round(n)) + "đ"
export const digits = (n: number) => new Intl.NumberFormat("vi-VN").format(Math.round(n))

export function dateISO(offset = 0) {
  const d = new Date(); d.setDate(d.getDate() + offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}
export function displayDate(iso: string) { const [y, m, d] = iso.split("-"); return `${d}/${m}/${y}` }
export function endDate(start: string) {
  const d = new Date(start + "T00:00:00"); d.setFullYear(d.getFullYear() + 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

export function initialForm(): Form {
  return {
    purpose: "Không kinh doanh", plate: "", make: "", model: "", vehicleType: "Xe chở người", year: "",
    seats: "", weight: "", chassis: "", engine: "",
    value: "", benefits: [], start: dateISO(),
    ownerType: "personal", ...EKYC, invoice: false, invoiceEmail: "",
  }
}

/* Giá trị đề xuất theo dòng xe + năm (mẫu). */
const BASE_VALUE: Record<string, number> = { "VF 3": 299, "VF 5": 529, "VF 6": 689, "VF 7": 799, "VF 8": 1019, "VF 9": 1499 }
export function suggestedValue(form: Pick<Form, "model" | "year">) {
  const base = (BASE_VALUE[form.model] ?? 850) * 1_000_000
  const age = Math.max(0, 2026 - Number(form.year || 2026))
  return Math.round(base * Math.pow(0.95, age) / 1_000_000) * 1_000_000 || 969_000_000
}
export const VALUE_RANGE = (suggested: number) => ({ min: Math.round(suggested * 0.9), max: Math.round(suggested * 1.1) })

export const providerRequires = (field: keyof Form) => PROVIDER.requires.includes(field)
/* Note Figma 40025292:22788: "Nếu Loại xe = 'Xe chở hàng' và Số chỗ ngồi <= 3 chỗ → Enabled field 'Trọng tải'". */
export const weightEnabled = (form: Pick<Form, "vehicleType" | "seats">) => form.vehicleType === "Xe chở hàng" && /^\d+$/.test(form.seats) && +form.seats <= 3
export const isElectric = (form: Form) => form.make === "VINFAST"

export function price(form: Form) {
  const value = Number(form.value) || 0
  const purposeRate = form.purpose === "Có kinh doanh" ? 0.001 : 0
  const base = Math.round(value * (PROVIDER.rate + purposeRate) / 1000) * 1000
  const extras = BENEFITS.filter(b => form.benefits.includes(b.id)).reduce((s, b) => s + Math.round(value * b.rate / 1000) * 1000, 0)
  return { base, extras, total: base + extras }
}

const REQUIRED = "Thông tin bắt buộc"
const email = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export function validate(form: Form, step: Step): Errors {
  const e: Errors = {}
  if (step === 0) {
    if (!form.purpose) e.purpose = REQUIRED
    if (!form.plate.trim()) e.plate = REQUIRED
    else if (!/^\d{2}[A-Z]{1,2}\d{4,6}$/.test(form.plate.replace(/[\s.-]/g, "").toUpperCase())) e.plate = "Biển số chưa đúng định dạng, ví dụ 30A-123.45"
    if (!form.make) e.make = REQUIRED
    if (!form.model) e.model = REQUIRED
    if (!form.vehicleType) e.vehicleType = REQUIRED
    if (!form.year) e.year = REQUIRED
    if (!form.seats) e.seats = REQUIRED
    else if (!/^\d+$/.test(form.seats) || +form.seats < 2 || +form.seats > 56) e.seats = "Số chỗ ngồi từ 2 đến 56"
    if (weightEnabled(form)) {
      if (!form.weight) e.weight = REQUIRED
      else if (!(+form.weight >= 0.5 && +form.weight <= 50)) e.weight = "Trọng tải từ 0,5 đến 50 tấn"
    }
    if (!form.chassis.trim()) e.chassis = REQUIRED
    else if (!/^[A-Z0-9]{6,20}$/i.test(form.chassis)) e.chassis = "Số khung gồm 6–20 ký tự chữ và số"
    if (!form.engine.trim()) e.engine = REQUIRED
    else if (!/^[A-Z0-9-]{3,25}$/i.test(form.engine)) e.engine = "Số máy chưa đúng định dạng"
  }
  if (step === 1) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.start) || form.start < dateISO() || form.start > dateISO(90)) e.start = "Chọn ngày từ hôm nay đến 90 ngày tới"
  }
  if (step === 2) {
    if (!form.name.trim()) e.name = REQUIRED
    if (!form.identity.trim()) e.identity = REQUIRED
    else if (form.ownerType === "business" ? !/^\d{10}(\d{3})?$/.test(form.identity) : !/^\d{12}$/.test(form.identity)) e.identity = form.ownerType === "business" ? "Mã số thuế gồm 10 hoặc 13 chữ số" : "Số CCCD gồm 12 chữ số"
    if (!form.phone.trim()) e.phone = REQUIRED
    else if (!/^0\d{9}$/.test(form.phone.replace(/\s/g, ""))) e.phone = "Số điện thoại gồm 10 chữ số, bắt đầu bằng 0"
    if (!form.address.trim()) e.address = REQUIRED
    if (form.email && !email(form.email)) e.email = "Email chưa đúng định dạng"
    if (form.invoice) {
      if (!form.invoiceEmail.trim()) e.invoiceEmail = REQUIRED
      else if (!email(form.invoiceEmail)) e.invoiceEmail = "Email chưa đúng định dạng"
    }
  }
  return e
}

export const DEMO_VEHICLE: Partial<Form> = {
  purpose: "Không kinh doanh", plate: "30A-123.45", make: "VINFAST", model: "VF 8", vehicleType: "Xe chở người", year: "2024",
  seats: "5", weight: "", chassis: "MR2KUAAGXM0011388", engine: "2ZYR699914",
}

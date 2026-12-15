/**
 * VAS fixtures + pure helpers (no React, no browser APIs — safe on the server).
 *
 * Everything on screen comes from here so the 10 VAS screens stay consistent with each other.
 * Copy follows the Figma file "[Handoff] VAS"; names of providers are one string per provider
 * (PRD VAS Gateway: the same display name on input, saved list, sheet, result, detail).
 *
 * API
 *   Types      ServiceId · TxKind · TxStatus · FeeKind · Service · Provider · Carrier · DataPackage ·
 *              BillPeriod · SavedBill · SavedPhone · FeeRow · BillLookup · CarrierDetection
 *   Wallet     WALLET { name, holder, accountMask, phone, balance, lowBalance } · walletBalance(lowFlag)
 *   Services   SERVICES · SERVICE_GROUPS · getService(id) · serviceHref(id) · serviceOfType(type) · kindOfService(id)
 *              RELEASE_31_1 · serviceInRelease(id, release)   ?release=31-1 = build for release 31/1 (no Cước trả sau)
 *   Providers  PROVIDERS · providersOf(service) · getProvider(id) · defaultProvider(service) · searchProviders(service, q)
 *   Carriers   CARRIERS · getCarrier(id) · detectCarrier(phone) · isValidPhone(phone) · formatPhone(phone)
 *              TOPUP_DENOMINATIONS · CARD_DENOMINATIONS · dataPackagesOf(carrierId) · getDataPackage(id)
 *   Saved      SAVED_BILLS · SAVED_PHONES · billKey(bill) · billDue(bill) · billTitle(bill) · billSubtitle(bill)
 *              phoneTitle(phone) · NICKNAME_MAX · validateNickname(value)
 *   Lookup     lookupBill(service, providerId, code, savedBills) · isValidCustomerCode(code) · RATE_LIMIT_WAIT
 *   Fees       PROVIDER_FEE · VINPAY_FEE · FEE_LABEL · parseFee(v, fallback) · defaultFee(kind) ·
 *              feeRows(kind, amount, fee) · feeTotal(fee) · totalOf(amount, fee)
 */

/* ── Types ─────────────────────────────────────────────────────────────── */

export type ServiceId = "electric" | "water" | "internet" | "loan" | "postpaid" | "topup" | "card" | "data"
/** Result / transaction-detail content variant (`?kind=`). electric, water and internet are all "bill". */
export type TxKind = "bill" | "topup" | "data" | "card" | "loan"
export type TxStatus = "success" | "processing" | "failed"
/** `?fee=` — the 4 "Các loại phí" variants of the confirmation sheet. */
export type FeeKind = "none" | "fixed" | "percent" | "both"
/** Hugeicons glyph name, resolved in `_components/service-icon.tsx`. */
export type ServiceGlyph = "bulb" | "droplet" | "wifi" | "money-bag" | "phone" | "card" | "database"

export interface Service {
  id: ServiceId
  kind: TxKind
  group: "bill" | "phone"
  /** Short label on Home and in the "Thanh toán" sheet: Điện, Nước, Nạp tiền… */
  label: string
  /** Verb + coloured object of the sentence header: "Thanh toán" + "tiền nước". */
  verb: string
  object: string
  /** Title of the confirmation sheet and "Dịch vụ" on result / detail. */
  payTitle: string
  /** Value of the "Dịch vụ" row in the grouped confirmation sheet. */
  serviceName: string
  glyph: ServiceGlyph
  /** First route of the flow (query params included). */
  href: string
}

export type LookupMethod = "contract" | "cccd"

export interface Provider {
  id: string
  service: Extract<ServiceId, "electric" | "water" | "internet" | "loan" | "postpaid">
  name: string
  /** Path under /public, or null → neutral DLS fallback (never a drawn brand mark). */
  logo: string | null
  /** Section title in the provider list (water only). */
  region?: string
  maintenance?: boolean
  /** Loan only: how the debt can be looked up. More than one → the "Tra cứu theo" step is shown. */
  methods?: LookupMethod[]
  /** Sample value the "Dán" chip pastes. */
  sampleCode: string
  /** Label of the code field when the provider names it differently (PRD Internet: "Mã hợp đồng", "Mã khách hàng", "Số thuê bao"). */
  codeLabel?: string
}

export interface DataPackage {
  id: string
  /** Section title: "Gói 1 ngày". */
  group: string
  days: number
  volume: string
  price: number
}

export interface Carrier {
  id: string
  name: string
  logo: string | null
  prefixes: string[]
  /** VinPay does not sell this carrier at all ("Nhà mạng chưa hỗ trợ"). */
  unsupported?: boolean
  /** Maintenance per service ("Bảo trì" badge, not selectable). */
  maintenance: { topup: boolean; data: boolean; card: boolean }
  denominations: number[]
}

export interface BillPeriod { label: string; amount: number }

export interface SavedBill {
  /** Stable id used by `?id=`. */
  id: string
  service: Provider["service"]
  providerId: string
  code: string
  customerName: string
  address: string
  nickname?: string
  /** unchecked = "Kiểm tra" button · due = "Cần thanh toán" + amount · no-due = checked, nothing to pay ·
   *  pending = a payment of this bill is still processing (PRD Lưu HĐ State 4: card locked). */
  check: "unchecked" | "due" | "no-due" | "pending"
  /** What "Kiểm tra" answers for this bill. error = provider error / timeout (toast, card keeps its state). */
  checkResult: "due" | "no-due" | "rate-limit" | "error"
  /** "Kiểm tra" locked after the rate-limit dialog (PRD: disabled for z minutes; z = RATE_LIMIT_WAIT, chờ PO). */
  locked?: boolean
  periods: BillPeriod[]
}

export interface SavedPhone {
  id: string
  phone: string
  carrierId: string
  nickname?: string
}

export interface FeeRow { id: "provider" | "vinpay"; label: string; amount: number }

/* ── Wallet ────────────────────────────────────────────────────────────── */

export const WALLET = {
  name: "Ví VinPay",
  holder: "NGUYEN VAN A",
  accountMask: "***2321",
  /** Registered phone of the user: autofilled on Nạp tiền / Mua data / Mua mã thẻ. */
  phone: "0987654321",
  balance: 20_000_000,
  /** Balance used when the URL carries `?balance=low`. */
  lowBalance: 10_000,
} as const

export function walletBalance(low: boolean): number {
  return low ? WALLET.lowBalance : WALLET.balance
}

/* ── Services ──────────────────────────────────────────────────────────── */

export const SERVICES: Service[] = [
  { id: "electric", kind: "bill", group: "bill", label: "Điện", verb: "Thanh toán", object: "tiền điện", payTitle: "Thanh toán hóa đơn điện", serviceName: "Hóa đơn điện", glyph: "bulb", href: "/vas/bill/provider?type=electric" /* Huy 08/12: provider step for every bill */ },
  { id: "water", kind: "bill", group: "bill", label: "Nước", verb: "Thanh toán", object: "tiền nước", payTitle: "Thanh toán hóa đơn nước", serviceName: "Hóa đơn nước", glyph: "droplet", href: "/vas/bill/provider?type=water" },
  { id: "internet", kind: "bill", group: "bill", label: "Internet", verb: "Thanh toán", object: "internet", payTitle: "Thanh toán hóa đơn Internet", serviceName: "Hóa đơn Internet", glyph: "wifi", href: "/vas/bill/provider?type=internet" },
  { id: "loan", kind: "loan", group: "bill", label: "Khoản vay", verb: "Thanh toán", object: "khoản vay", payTitle: "Thanh toán khoản vay", serviceName: "Khoản vay", glyph: "money-bag", href: "/vas/bill/provider?type=loan" },
  /* VAS3_21 (PRD VAS 3.0, VPAY-20645): cước di động trả sau = Bill Payment — chọn nhà mạng, nhập SĐT thuê bao trả sau, tra cứu,
     tờ hóa đơn + dock thanh toán. Figma chưa có (Design TBA): dựng theo UI hóa đơn hiện có. */
  { id: "postpaid", kind: "bill", group: "bill", label: "Cước trả sau", verb: "Thanh toán", object: "cước trả sau", payTitle: "Thanh toán cước trả sau", serviceName: "Cước di động trả sau", glyph: "phone", href: "/vas/bill/provider?type=postpaid" },
  { id: "topup", kind: "topup", group: "phone", label: "Nạp tiền", verb: "Nạp", object: "tiền điện thoại", payTitle: "Nạp tiền điện thoại trả trước", serviceName: "Nạp tiền điện thoại", glyph: "phone", href: "/vas/topup" },
  { id: "card", kind: "card", group: "phone", label: "Mua mã thẻ", verb: "Mua", object: "mã thẻ", payTitle: "Mua mã thẻ", serviceName: "Mua mã thẻ", glyph: "card", href: "/vas/card" },
  { id: "data", kind: "data", group: "phone", label: "Mua data", verb: "Mua", object: "data", payTitle: "Mua data", serviceName: "Mua data", glyph: "database", href: "/vas/data" },
]

/** Sections of the "Thanh toán" service-switch sheet, in Figma order. */
export const SERVICE_GROUPS: { id: Service["group"]; title: string; services: ServiceId[] }[] = [
  { id: "bill", title: "Thanh toán hóa đơn", services: ["electric", "water", "internet", "loan", "postpaid"] },
  { id: "phone", title: "Điện thoại", services: ["topup", "card", "data"] },
]

/** `?release=` of the release 31/1 build (Teams VAS 01/12): Mua mã thẻ without quantity, and no "Cước trả sau" yet
 *  (v.thanhmt12, comment VS-home-no-saved: "Release 31/1 sẽ chưa có service cước trả sau, sẽ release sau đó"). Without it: full build. */
export const RELEASE_31_1 = "31-1"
/** Services not shipped in the release 31/1 build. */
const OFF_IN_RELEASE_31_1: readonly ServiceId[] = ["postpaid"]
/** Is `id` offered in the build named by `?release=` (null = full build)? */
export function serviceInRelease(id: ServiceId, release: string | null | undefined): boolean {
  return release !== RELEASE_31_1 || !OFF_IN_RELEASE_31_1.includes(id)
}

export function getService(id: ServiceId): Service {
  return SERVICES.find(service => service.id === id) ?? SERVICES[0]
}

export function serviceHref(id: ServiceId): string {
  return getService(id).href
}

/** `?type=` of /vas/bill/* and /vas/bill-detail → service. Unknown values fall back to electric. */
export function serviceOfType(type: string | null | undefined): Provider["service"] {
  return type === "water" || type === "internet" || type === "loan" || type === "postpaid" ? type : "electric"
}

export function kindOfService(id: ServiceId): TxKind {
  return getService(id).kind
}

/* ── Providers ─────────────────────────────────────────────────────────── */

const L = "/vas/logos"

export const PROVIDERS: Provider[] = [
  { id: "evn", service: "electric", name: "Điện lực Việt Nam", logo: `${L}/electric-evn.png`, sampleCode: "PE12345123451" },

  { id: "nuoc-da-nang", service: "water", name: "Nước Đà Nẵng", logo: `${L}/water-da-nang.png`, sampleCode: "1234512345" },
  { id: "nuoc-hcm", service: "water", name: "Nước Hồ Chí Minh", logo: `${L}/water-ho-chi-minh.png`, sampleCode: "1234512345" },
  { id: "nuoc-ha-noi", service: "water", name: "Nước Hà Nội", logo: `${L}/water-ha-noi.png`, sampleCode: "1234512345" },
  { id: "nuoc-dong-nai", service: "water", name: "Cấp nước Đồng Nai", logo: `${L}/water-dong-nai.png`, region: "Miền Nam", sampleCode: "1234512345" },
  { id: "nuoc-ca-mau", service: "water", name: "Cấp nước Cà Mau", logo: null, region: "Miền Nam", sampleCode: "1234512345" },
  { id: "nuoc-phu-qui", service: "water", name: "Cấp nước Phú Quí", logo: null, region: "Miền Nam", sampleCode: "1234512345" },
  { id: "nuoc-long-khanh", service: "water", name: "Cấp nước Long Khánh", logo: null, region: "Miền Nam", sampleCode: "1234512345" },
  { id: "nuoc-cao-bang", service: "water", name: "Cấp nước Cao Bằng", logo: null, region: "Miền Bắc", sampleCode: "1234512345" },

  /* Code-field label per provider (PRD Internet: label follows the provider). Sample values; Gateway sends the real label. */
  { id: "fpt-telecom", service: "internet", name: "FPT Telecom", logo: `${L}/internet-fpt-telecom.png`, sampleCode: "SGH123456" }, /* nhãn mặc định "Mã khách hàng" (PO 2dd6ab42, Huy 03/12) */
  { id: "viettel-telecom", service: "internet", name: "Viettel Telecom", logo: `${L}/internet-viettel-telecom.png`, sampleCode: "1234_abcde_fghijk", codeLabel: "Số thuê bao" },
  { id: "vnpt", service: "internet", name: "VNPT", logo: `${L}/internet-vnpt.png`, sampleCode: "HCM123456789", codeLabel: "Mã khách hàng" },

  { id: "fe-credit", service: "loan", name: "FE Credit", logo: `${L}/loan-fe-credit.png`, methods: ["contract", "cccd"], sampleCode: "ABCDEFG" },
  { id: "home-credit", service: "loan", name: "Home Credit", logo: `${L}/loan-home-credit.png`, methods: ["contract", "cccd"], maintenance: true, sampleCode: "ABCDEFG" },
  { id: "ocb", service: "loan", name: "OCB", logo: `${L}/loan-ocb.png`, methods: ["contract"], sampleCode: "ABCDEFG" },
  { id: "mcredit", service: "loan", name: "Mcredit", logo: `${L}/loan-mcredit.png`, methods: ["contract", "cccd"], sampleCode: "ABCDEFG" },
  { id: "shinhan-finance", service: "loan", name: "Shinhan Finance", logo: `${L}/loan-shinhan-finance.png`, methods: ["contract"], sampleCode: "ABCDEFG" },
  { id: "mirae-asset", service: "loan", name: "Mirae Asset", logo: `${L}/loan-mirae-asset.png`, methods: ["contract", "cccd"], sampleCode: "ABCDEFG" },
  /* Trả sau: nhà mạng là nhà cung cấp, mã định danh là SĐT thuê bao trả sau (PRD VAS3_21 bước 5). Cùng logo nhà mạng của Nạp tiền. */
  { id: "viettel-postpaid", service: "postpaid", name: "Viettel", logo: `${L}/carrier-viettel.png`, sampleCode: "0987654321", codeLabel: "Số điện thoại" },
  { id: "mobifone-postpaid", service: "postpaid", name: "MobiFone", logo: `${L}/carrier-mobifone.png`, sampleCode: "0901234567", codeLabel: "Số điện thoại" },
  { id: "vinaphone-postpaid", service: "postpaid", name: "Vinaphone", logo: `${L}/carrier-vinaphone.png`, sampleCode: "0912345678", codeLabel: "Số điện thoại" },
]

/** Sample CCCD the "Dán" chip pastes on the loan CCCD/CMND method. */
export const SAMPLE_CCCD = "079079079079"

/** Contracts a CCCD lookup returns (PRD Viettel: ListContractItem[]; ≥ 2 → the user picks one). */
/** Tra cứu khoản vay bằng CCCD/CMND trả nhiều hợp đồng (PRD Viettel ListContractItem[]; comment v.thanhmt12 VS-home-no-saved
 *  "inquiry bằng CCCD có thể ra các contract để chọn thanh toán"): mỗi hợp đồng một dòng — mã, chủ hợp đồng, số tiền đến hạn
 *  (dữ liệu mẫu). Chọn 1 → tờ hóa đơn của hợp đồng đó. */
export const LOAN_CONTRACTS = [
  { code: "HD0012345678", customerName: "NGUYEN VAN A", due: 240_000 },
  { code: "HD0098765432", customerName: "NGUYEN VAN A", due: 1_150_000 },
  { code: "HD0055512345", customerName: "NGUYEN VAN A", due: 0 },
]

/** Fixed copies (PRD VAS UI v2 / Lưu hóa đơn). */
export const VAS_COPY = {
  loadError: "Không tải được danh sách dịch vụ. Vui lòng thử lại.",
  checkError: "Không thể kiểm tra thông tin hóa đơn. Vui lòng thử lại sau",
  /* PRD VAS 3.0 corner cases (câu chữ tạm, chờ PO): CC10 NCC không trả dữ liệu · CC11 timeout · CC15 đã thanh toán · CC17 chưa đến kỳ · CC18 số tiền 0. */
  noBillData: "Nhà cung cấp chưa trả thông tin hóa đơn. Vui lòng thử lại sau",
  checkTimeout: "Kiểm tra hóa đơn quá thời gian. Vui lòng thử lại",
  guideError: "Không tải được hướng dẫn. Vui lòng thử lại.",
  /* Title + description like every other empty state (comment VS-card-no-denomination: sub message in its own style). */
  noDenomination: "Không có mệnh giá khả dụng",
  noDenominationHint: "Vui lòng thử lại.",
  /** PRD gives no exact text for these failures: same wording as the Figma "Lưu thất bại" toast. */
  saveError: "Lưu thất bại, vui lòng thử lại sau",
  deleteError: "Xóa thất bại, vui lòng thử lại sau",
  /** Open question 4 (mặc định, chờ PO): US_VAS_08 wording for every phone field. */
  phoneLength: "Số điện thoại phải có đúng 10 chữ số",
} as const

/** Last purchases used by the catalog states "theo lần gần nhất" (live: the stored transaction). */
export const LAST_TOPUP_AMOUNT = 100_000
export const LAST_CARD = { carrierId: "mobifone", amount: 200_000 } as const

export const LOOKUP_METHOD_LABEL: Record<LookupMethod, { option: string; sentence: string; field: string }> = {
  contract: { option: "Mã hợp đồng", sentence: "mã hợp đồng", field: "Mã" },
  cccd: { option: "CCCD/CMND", sentence: "CCCD/CMND", field: "Số CCCD/CMND" },
}

export function providersOf(service: Provider["service"]): Provider[] {
  return PROVIDERS.filter(provider => provider.service === service)
}

export function getProvider(id: string | null | undefined): Provider | undefined {
  return PROVIDERS.find(provider => provider.id === id)
}

/** Provider used when the URL names none (electric has exactly one). */
export function defaultProvider(service: Provider["service"]): Provider {
  const preferred: Record<Provider["service"], string> = { electric: "evn", water: "nuoc-hcm", internet: "viettel-telecom", loan: "fe-credit", postpaid: "viettel-postpaid" }
  return getProvider(preferred[service]) ?? providersOf(service)[0]
}

/** Lower-case, no Vietnamese marks: "Hồ Chí Minh" → "ho chi minh". */
export function plain(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim()
}

/** Filter by name, accent-insensitive ("ho" matches "Nước Hồ Chí Minh"). Empty query → all. */
export function searchProviders(service: Provider["service"], query: string): Provider[] {
  const q = plain(query)
  const all = providersOf(service)
  return q ? all.filter(provider => plain(provider.name).includes(q)) : all
}

/* ── Carriers ──────────────────────────────────────────────────────────── */

export const TOPUP_DENOMINATIONS = [10_000, 20_000, 50_000, 100_000, 200_000, 500_000]
/** Nạp tiền điện thoại / Mua mã thẻ: giá bán (giá phân phối) = mệnh giá trừ chiết khấu nhà mạng (comment v.thanhmt12 VS-home-no-saved
 *  "Research bổ sung giá bán gốc / giá phân phối"). 2% là số liệu mẫu (100.000đ → 98.000đ), chờ PO chốt tỷ lệ theo nhà mạng. */
export const VAS_DISCOUNT_RATE = 0.02
export function salePrice(denomination: number): number {
  return Math.floor(denomination * (1 - VAS_DISCOUNT_RATE) / 100) * 100
}
export const CARD_DENOMINATIONS = [10_000, 20_000, 30_000, 50_000, 100_000, 200_000, 300_000, 500_000, 1_000_000]

const ON = { topup: false, data: false, card: false }

export const CARRIERS: Carrier[] = [
  { id: "mobifone", name: "MobiFone", logo: `${L}/carrier-mobifone.png`, prefixes: ["089", "090", "093", "070", "076", "077", "078", "079"], maintenance: ON, denominations: TOPUP_DENOMINATIONS },
  { id: "viettel", name: "Viettel", logo: `${L}/carrier-viettel.png`, prefixes: ["086", "096", "097", "098", "032", "033", "034", "035", "036", "037", "038", "039"], maintenance: ON, denominations: TOPUP_DENOMINATIONS },
  { id: "vinaphone", name: "Vinaphone", logo: `${L}/carrier-vinaphone.png`, prefixes: ["088", "091", "094", "081", "082", "083", "084", "085"], maintenance: { topup: false, data: false, card: true }, denominations: [10_000, 20_000, 30_000, 50_000, 100_000, 200_000, 300_000, 500_000] },
  { id: "vietnamobile", name: "Vietnamobile", logo: `${L}/carrier-vietnamobile.png`, prefixes: ["092", "052", "056", "058"], maintenance: ON, denominations: [10_000, 20_000, 50_000, 100_000, 200_000, 300_000] },
  { id: "gmobile", name: "Gmobile", logo: `${L}/carrier-gmobile.png`, prefixes: ["099", "059"], maintenance: { topup: true, data: true, card: false }, denominations: [10_000, 20_000, 50_000, 100_000] },
  { id: "wintel", name: "Wintel", logo: `${L}/carrier-wintel.png`, prefixes: ["055"], maintenance: { topup: true, data: true, card: false }, denominations: [10_000, 20_000, 50_000, 100_000] },
  { id: "itel", name: "Itel", logo: null, prefixes: ["087"], unsupported: true, maintenance: ON, denominations: [] },
]

/** Carriers VinPay sells (lists, chips, sheets). Itel is only ever a detection result. */
export const SELLABLE_CARRIERS = CARRIERS.filter(carrier => !carrier.unsupported)

export function getCarrier(id: string | null | undefined): Carrier | undefined {
  return CARRIERS.find(carrier => carrier.id === id)
}

export function digitsOf(phone: string): string {
  return phone.replace(/\D/g, "")
}

/** 10 digits starting with 0. */
export function isValidPhone(phone: string): boolean {
  return /^0\d{9}$/.test(digitsOf(phone))
}

/** "0939399222" → "0939 399 222" (used where Figma groups the digits). */
export function formatPhone(phone: string): string {
  const d = digitsOf(phone)
  return d.length === 10 ? `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7)}` : d
}

export type CarrierDetection =
  | { status: "ok"; carrier: Carrier }
  | { status: "maintenance"; carrier: Carrier }
  | { status: "unsupported"; carrier: Carrier }
  /** Query failed: the prefix is not recognised → user picks a carrier by hand. */
  | { status: "unknown"; carrier: null }

/** Carrier of a complete phone number for one service. Call only with a valid phone. */
export function detectCarrier(phone: string, service: "topup" | "data" | "card" = "topup"): CarrierDetection {
  const prefix = digitsOf(phone).slice(0, 3)
  const carrier = CARRIERS.find(item => item.prefixes.includes(prefix))
  if (!carrier) return { status: "unknown", carrier: null }
  if (carrier.unsupported) return { status: "unsupported", carrier }
  if (carrier.maintenance[service]) return { status: "maintenance", carrier }
  return { status: "ok", carrier }
}

const DATA_BASE: Omit<DataPackage, "id">[] = [
  { group: "Gói 1 ngày", days: 1, volume: "1,2 GB", price: 8_000 },
  { group: "Gói 1 ngày", days: 1, volume: "2,5 GB", price: 12_000 },
  { group: "Gói 1 ngày", days: 1, volume: "7 GB", price: 15_000 },
  { group: "Gói 3 ngày", days: 3, volume: "5 GB", price: 20_000 },
  { group: "Gói 3 ngày", days: 3, volume: "25 GB", price: 36_000 },
  { group: "Gói 7 ngày", days: 7, volume: "15 GB", price: 50_000 },
  { group: "Gói 7 ngày", days: 7, volume: "65 GB", price: 85_000 },
]
/** Each carrier sells a slightly different list, so "đã cập nhật gói data tương ứng" is visible. */
const DATA_SKIP: Record<string, number[]> = { viettel: [], mobifone: [2], vinaphone: [3], vietnamobile: [2, 6], gmobile: [1, 3, 6], wintel: [2, 4, 6] }

export function dataPackagesOf(carrierId: string | null | undefined): DataPackage[] {
  const id = carrierId && DATA_SKIP[carrierId] ? carrierId : "viettel"
  return DATA_BASE.filter((_, index) => !DATA_SKIP[id].includes(index)).map((item, index) => ({ ...item, id: `${id}-${item.days}d-${index}` }))
}

export function getDataPackage(id: string | null | undefined): DataPackage | undefined {
  const carrierId = id?.split("-")[0]
  return dataPackagesOf(carrierId).find(item => item.id === id)
}

/** "1,2 GB · 1 ngày" */
export function dataPackageName(item: DataPackage): string {
  return `${item.volume} · ${item.days} ngày`
}

/* ── Saved bills / phones ──────────────────────────────────────────────── */

const ADDRESS = "245 Nguyễn Siêu\nPhường Sài Gòn, HCM"

/** 5 saved bills. "Kiểm tra": #1, #2, #5 have a debt · #3 nothing to pay · #4 hits the rate limit. */
export const SAVED_BILLS: SavedBill[] = [
  { id: "1", service: "electric", providerId: "evn", code: "PE0123456789", customerName: "NGUYEN VAN A", address: ADDRESS, check: "due", checkResult: "due",
    periods: [{ label: "Tháng 11/2025", amount: 750_000 }, { label: "Tháng 10/2025", amount: 400_000 }, { label: "Tháng 9/2025", amount: 100_000 }] },
  { id: "2", service: "water", providerId: "nuoc-hcm", code: "DB12345678", nickname: "Nước HCM", customerName: "NGUYEN VAN A", address: ADDRESS, check: "unchecked", checkResult: "due", /* có tên gợi nhớ (PO 0263b78a, Huy 03/12) */
    periods: [{ label: "Tháng 11/2025", amount: 320_000 }] },
  { id: "3", service: "electric", providerId: "evn", code: "PE09876543210", customerName: "TRAN THI B", address: "12 Lê Lợi\nPhường Bến Nghé, HCM", check: "unchecked", checkResult: "no-due", periods: [] },
  { id: "4", service: "internet", providerId: "viettel-telecom", code: "H012345678", customerName: "NGUYEN VAN A", address: ADDRESS, check: "unchecked", checkResult: "rate-limit", periods: [] },
  { id: "5", service: "internet", providerId: "fpt-telecom", code: "SGH654321", customerName: "NGUYEN VAN A", address: ADDRESS, check: "unchecked", checkResult: "due",
    periods: [{ label: "Tháng 11/2025", amount: 220_000 }] },
]

export const SAVED_PHONES: SavedPhone[] = [
  { id: "p1", phone: "0939399222", carrierId: "mobifone" },
  { id: "p2", phone: "0912345678", carrierId: "vinaphone", nickname: "Mẹ" },
  { id: "p3", phone: "0987123456", carrierId: "viettel", nickname: "Tuấn Anh" },
  { id: "p4", phone: "0923883233", carrierId: "vietnamobile", nickname: "Phát Nguyễn" },
  { id: "p5", phone: "0356789012", carrierId: "viettel" },
]

/** PRD: one saved record per (bill type + provider + code). */
export function billKey(bill: Pick<SavedBill, "service" | "providerId" | "code">): string {
  return `${bill.service}:${bill.providerId}:${bill.code.trim().toUpperCase()}`
}

export function billDue(bill: Pick<SavedBill, "periods">): number {
  return bill.periods.reduce((sum, period) => sum + period.amount, 0)
}

/** Provider display name of a bill. */
export function billTitle(bill: Pick<SavedBill, "providerId">): string {
  return getProvider(bill.providerId)?.name ?? ""
}

/** Label of a saved bill's code: the provider's own ("Mã hợp đồng", "Số thuê bao"…), khoản vay "Mã hợp đồng", else "Mã khách hàng". */
export function billCodeLabel(bill: Pick<SavedBill, "providerId" | "service">): string {
  return getProvider(bill.providerId)?.codeLabel ?? (bill.service === "loan" ? "Mã hợp đồng" : "Mã khách hàng")
}

/** Saved-bill rows (Home, Đã lưu, tờ hóa đơn): primary = nickname ?? provider; secondary = the code (Huy 03/12), formerly
 *  provider · code when a nickname led, else the labelled code "Mã khách hàng: …" (comment v.thanhmt12 VS-home-saved-unchecked "Label là Mã khách
 *  hàng"). No customer name (comments VS-home-saved-pending, user 2026-11-26). */
export function billName(bill: Pick<SavedBill, "providerId" | "nickname">): string {
  return bill.nickname ?? billTitle(bill)
}
export function billSubtitle(bill: Pick<SavedBill, "providerId" | "service" | "nickname" | "code">): string {
  /* user 01/12 "có cần viết cái text đó ko → bỏ đi": dòng hoá đơn đã lưu chỉ hiện mã, không kèm nhãn (PRD chỉ đổi nhãn ở ô nhập mã).
     Huy 03/12 (PO 0263b78a): tên gợi nhớ dòng 1, số nằm dưới — dòng 2 luôn là mã, logo đã cho biết nhà cung cấp. */
  return bill.code
}

/** First line of a saved-phone card: nickname if any, else the number. */
export function phoneTitle(phone: SavedPhone): string {
  return phone.nickname || phone.phone
}

export const NICKNAME_MAX = 35

/** PRD "Lưu hóa đơn / số điện thoại": at most 35 chars, Latin letters (with marks), digits and spaces. Empty is valid (clears the nickname). */
export function validateNickname(value: string): { ok: boolean; error?: string } {
  if (value.length > NICKNAME_MAX) return { ok: false, error: `Tối đa ${NICKNAME_MAX} ký tự` }
  if (value && !/^[\p{Script=Latin}\p{M}\d ]+$/u.test(value)) return { ok: false, error: "Chỉ dùng chữ cái, số và khoảng trắng" }
  return { ok: true }
}

/* ── Bill lookup ───────────────────────────────────────────────────────── */

/** Wait shown by the "Bạn đã kiểm tra quá nhiều lần" dialog = z of the PRD (open question 3, mặc định, chờ PO). */
export const RATE_LIMIT_WAIT = "15 phút"

/** PRD Viettel integration: 3–50 chars, letters, digits, "_" and "-". */
export function isValidCustomerCode(code: string): boolean {
  return /^[A-Za-z0-9_-]{3,50}$/.test(code.trim())
}

export type BillLookup =
  | { status: "not-found" }
  /** Found, nothing to pay. `saved` is set when this bill is already in the saved list. */
  | { status: "no-due"; bill: SavedBill; saved: boolean }
  | { status: "due"; bill: SavedBill; saved: boolean }

/**
 * Fixture answer of "Tiếp tục" on /vas/bill/input.
 *   saved bill           → that bill (its own periods)
 *   < 6 chars or "9999"  → not found
 *   code ending in "0"   → found, no debt
 *   anything else        → debt 1.250.000đ (loan: 240.000đ), not saved yet
 */
export function lookupBill(service: Provider["service"], providerId: string, code: string, savedBills: SavedBill[] = SAVED_BILLS): BillLookup {
  const clean = code.trim()
  const key = billKey({ service, providerId, code: clean })
  const saved = savedBills.find(bill => billKey(bill) === key)
  if (saved) return saved.checkResult === "due" ? { status: "due", bill: saved, saved: true } : { status: "no-due", bill: { ...saved, periods: [] }, saved: true }
  if (!(service === "postpaid" ? isValidPhone(clean) : isValidCustomerCode(clean)) || clean.includes("9999")) return { status: "not-found" }
  const bill: SavedBill = {
    id: `new-${plain(key).replace(/[^a-z0-9]+/g, "-")}`, service, providerId, code: clean, customerName: "NGUYEN VAN A", address: ADDRESS, check: "due", checkResult: "due",
    periods: service === "loan" ? [{ label: "Kỳ 11/2025", amount: 240_000 }] : service === "postpaid" ? POSTPAID_PERIODS : SAVED_BILLS[0].periods,
  }
  if (clean.endsWith("0")) return { status: "no-due", bill: { ...bill, check: "no-due", checkResult: "no-due", periods: [] }, saved: false }
  return { status: "due", bill, saved: false }
}

/** Kỳ cước mẫu của thuê bao trả sau (fixture, chờ API inquiry thật). */
export const POSTPAID_PERIODS = [{ label: "Cước tháng 10/2025", amount: 286_000 }]

/* ── Fees ──────────────────────────────────────────────────────────────── */

export const PROVIDER_FEE = 5_000
export const VINPAY_FEE = 5_000
/* Phí của VinPay = "Phí giao dịch" ở mọi màn VAS (comment v.thanhmt12 VS-detail-due 03/12 "Thêm phí giao dịch"; cùng tên khoản vay). */
export const FEE_LABEL = { provider: "Phí tiện ích từ nhà cung cấp", vinpay: "Phí giao dịch" } as const
export const FEE_LABEL_LOAN = { provider: "Phí thu hộ", vinpay: "Phí giao dịch" } as const
const FEE_KINDS: FeeKind[] = ["none", "fixed", "percent", "both"]

export function parseFee(value: string | null | undefined, fallback: FeeKind = "none"): FeeKind {
  return FEE_KINDS.includes(value as FeeKind) ? (value as FeeKind) : fallback
}

/** Fee variant used when the URL carries no `?fee=`: Mua data shows the provider fee (Figma 40018622:29196), the rest none. */
export function defaultFee(kind: TxKind): FeeKind {
  /* Khoản vay: phí thu hộ + phí giao dịch luôn hiện trên tờ hóa đơn (comment VS-loan-detail-due). */
  return kind === "data" ? "fixed" : kind === "loan" ? "both" : "none"
}

/** Fee lines of the confirmation sheet / transaction detail. `kind` and `amount` are part of the contract so a
 *  per-service or percentage rule can be added without touching the callers; today both fees are flat 5.000đ. */
export function feeRows(kind: TxKind, amount: number, fee: FeeKind): FeeRow[] {
  if (amount <= 0) return []
  /* Loan fees use the lender's names (comment VS-loan-detail-due: "phí thu hộ, phí giao dịch"). */
  const label = kind === "loan" ? FEE_LABEL_LOAN : FEE_LABEL
  const rows: FeeRow[] = []
  if (fee === "fixed" || fee === "both") rows.push({ id: "provider", label: label.provider, amount: PROVIDER_FEE })
  if (fee === "percent" || fee === "both") rows.push({ id: "vinpay", label: label.vinpay, amount: VINPAY_FEE })
  return rows
}

/** Fee lines as shown (tờ hóa đơn, Chi tiết thanh toán, Chi tiết giao dịch): every charged fee, and the VinPay "Phí giao dịch"
 *  always — "Miễn phí" when VinPay charges none (comment v.thanhmt12 VS-detail-due "Thêm phí giao dịch"). */
export function feeLines(kind: TxKind, amount: number, fee: FeeKind): { id: string; label: string; amount: number }[] {
  const rows = feeRows(kind, amount, fee)
  return rows.some(row => row.id === "vinpay") ? rows : [...rows, { id: "vinpay", label: (kind === "loan" ? FEE_LABEL_LOAN : FEE_LABEL).vinpay, amount: 0 }]
}

export function feeTotal(kind: TxKind, amount: number, fee: FeeKind): number {
  return feeRows(kind, amount, fee).reduce((sum, row) => sum + row.amount, 0)
}

/** Amount + every fee. */
export function totalOf(kind: TxKind, amount: number, fee: FeeKind): number {
  return amount + feeTotal(kind, amount, fee)
}

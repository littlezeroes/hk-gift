import { TYPE_ART, billArt } from "./history-art"
/** Kết quả + Chi tiết giao dịch: one shared screen each, content driven by transaction type.
 *  Copy and row sets read from Figma "Transaction history" (k8O71GbRiiWsL0xG0f1qSh, 40027454:36363).
 *  A fixture state picks its type from the variant: `result:<type>-<status>` / `detail:<type>-<status>`. */

export type HistoryStatus = "success" | "pending" | "failed"
/** [name, description, 44px party art] */
export type HistoryParty = [string, string, string]
export type HistoryProfile = {
  label: string; hero: string; height: number; title: string; service?: string; incoming: boolean
  parties: HistoryParty[]; note: string; balance: boolean; amount: boolean
  /** Fee row under "Số tiền": default Phí dịch vụ · Miễn phí; Cashloan/Paylater dư nợ use Phí thu hộ. */
  fee?: [string, string]
  /** Giao dịch không thu phí → không có dòng Phí dịch vụ (vd Hoàn tiền khuyến mại). */
  noFee?: boolean
  /** Fixture amount when Figma draws another value (dư nợ 14.059.300đ). */
  value?: number
  /** "Số tiền" row value in Figma (Earn prints the number, others the placeholder). */
  amountText?: string
  original?: boolean
  /** Only link a refund when its fixture explicitly identifies the original transaction. */
  originalTransactionId?: string
  /** Lý do thất bại BE trả về (message + mã lỗi) — thay câu chung "Chúng tôi rất tiếc…" khi có (PO 08/12 DC-detail-earn-rut-failed). */
  failReason?: string
  /** Extra metadata rows after Thời gian (Hoá đơn: Nhà cung cấp, Kỳ thanh toán). */
  extra?: [string, string][]
  /** Cross-currency QR (VietQR global): "Số tiền trước quy đổi" + "Tỷ giá" rows on Kết quả and Chi tiết. */
  fx?: { original: string; rate: string }
  /** Footer buttons, last one primary. Live receipts keep their own CTA set. */
  resultActions: Record<HistoryStatus, string[]>
  detailActions: Record<HistoryStatus, string[]>
  /** Flow that "làm thêm" (Nạp thêm / Chuyển thêm / Thử lại) opens. */
  origin: string
  /** Back-compat: detail success actions. */
  actions: string[]
}

const A = (node: string, party?: number) => `detail-${node}${party === undefined ? "" : `-party-${party}`}.png`
const ART = {
  /* user 2026-11-17 (later): VinPay = the glass logo (option2 glass-v4 logo-balance), the flat gold mark is wrong; banks = DLS bank logos. */
  /* user 2026-11-26 "icon Vinpay là 2D": LSGD party = DLS 2D VinPay logo (bank-logo style). */
  vinpay: "/vsp-dls/bank-logos/vinpay-black.svg", /* "2D màu đen" */ bank: "../../vsp-dls/bank-logos/techcombank.svg",
  /* Service parties = V-Smart service icons (same as Tiện ích), never the transaction-type art. */
  /* user 2026-11-26 "icon dịch vụ của VinPay Earn sai" + "icon sinh lời sai style này của GSM": Sinh lời = the VinClub gold piggy, not the VAS saving icon. */
  earn: "/sinhloi/intro/earn-hero-chart.webp?v=arrow-v1", /* user 02/12 "icon con heo → chart và xu hết rồi": logo VinPay Earn = biểu đồ + xu như thẻ Sinh lời */ loan: "../../vas/icons-service/loan.png",
  paylater: A("40028034-117148", 0), bike: "v2/bike.png", /* Huy 15/12 "cái này sao nói hoài ko fix": ảnh Figma có đĩa xám sẵn → icon sạch như food/delivery */ food: "v2/food.png", delivery: "v2/delivery.png", merchant: A("40028052-121641", 1),
  heroTopup: A("40027454-44521"), heroTransfer: A("40027454-44545"), heroReceive: A("40027454-44582"), heroRefund: A("40027454-44587"),
  heroBill: A("40027987-230256"), heroQr: A("40028052-121641"), heroEarn: A("40027987-106018"), heroLoan: A("40028034-80772"),
}
const ME_VINPAY: HistoryParty = ["NGUYỄN VĂN AN", "VinPay︱Tài khoản ***222", ART.vinpay]
/* Figma prints the template slot "{Tên Ngân Hàng}" — fixture uses a real bank (same rule as SAMPLE_TX for {{…}}). */
const ME_BANK: HistoryParty = ["NGUYỄN VĂN AN", "Techcombank︱Tài khoản ***789", ART.bank]
const EARN: HistoryParty = ["VinPay Earn", "", ART.earn]
const LOAN: HistoryParty = ["Vay nhanh", "", ART.loan]
const PAYLATER: HistoryParty = ["VinPaylater", "Tài khoản ***2321", ART.paylater]
const NOTE = "Chuyển tiền ăn trưa"
const BANK_NOTE = "Chuyen tien an trua"
const all = (a: string[]): Record<HistoryStatus, string[]> => ({ success: a, pending: a, failed: a })
const NONE = all([])
/* Dịch vụ thanh toán / chuyển: Chia sẻ chỉ khi thành công. */
/* Figma wROJ8 40025542:23244 (Kết quả Chuyển tiền P2P): Chia sẻ + Đóng (user 2026-11-19 "TẤT CẢ VỀ TRANG CHỦ -> ĐÓNG"; trước đó Về trang chủ theo Figma). Nạp/Rút giữ "Đóng" theo PRD. */
const SHARE_CLOSE: Record<HistoryStatus, string[]> = { success: ["Chia sẻ", "Đóng"], pending: ["Đóng"], failed: ["Đóng"] }

const base = { note: "", balance: true, amount: true, origin: "F06", incoming: false, resultActions: SHARE_CLOSE, detailActions: NONE }
const make = (p: Partial<HistoryProfile> & Pick<HistoryProfile, "label" | "hero" | "height" | "title" | "parties">): HistoryProfile => {
  const merged = { ...base, ...p } as Omit<HistoryProfile, "actions">
  return { ...merged, actions: merged.detailActions.success }
}

export const HISTORY_DETAIL_SOURCE = {
  topup: make({ label: "Nạp tiền", hero: ART.heroTopup, height: 881, title: "Nạp tiền", incoming: true, origin: "F01", parties: [ME_BANK, ME_VINPAY],
    resultActions: { success: ["Nạp thêm", "Đóng"], pending: ["Nạp thêm", "Đóng"], failed: ["Đóng", "Nạp lại"] }, detailActions: { success: ["Nạp thêm"], pending: ["Nạp thêm"], failed: [] } }),
  /* Rút tiền (k8O7 40028178:401420/401429/401438): ví → tài khoản ngân hàng, số tiền âm, không CTA dưới chi tiết. */
  withdraw: make({ label: "Rút tiền", hero: "service-4.png", height: 881, title: "Rút tiền", origin: "F05", parties: [ME_VINPAY, ME_BANK],
    resultActions: all(["Đóng"]) }),
  p2p: make({ label: "P2P", hero: ART.heroTransfer, height: 953, title: "Chuyển tiền", parties: [ME_VINPAY, ["KIỀU MẠNH HUY", "VinPay︱Tài khoản ***9999", ART.vinpay]], note: NOTE,
    detailActions: { success: ["Chia sẻ", "Chuyển thêm"], pending: ["Chuyển thêm"], failed: [] } }),
  bank: make({ label: "Ví & ngân hàng khác", hero: ART.heroTransfer, height: 953, title: "Chuyển tiền", parties: [ME_VINPAY, ["KIỀU MẠNH HUY", "Techcombank︱Thẻ ***2321", ART.bank]], note: BANK_NOTE,
    detailActions: { success: ["Chia sẻ"], pending: [], failed: [] } }),
  received: make({ label: "Nhận tiền từ ví VinPay", hero: ART.heroReceive, height: 956, title: "Nhận tiền", incoming: true, origin: "F01", parties: [["KIỀU MẠNH HUY", "VinPay︱Tài khoản ***9999", ART.vinpay], ME_VINPAY], note: NOTE }),
  "received-bank": make({ label: "Nhận tiền từ ví & ngân hàng khác", hero: ART.heroReceive, height: 953, title: "Nhận tiền", incoming: true, origin: "F01", parties: [["KIỀU MẠNH HUY", "Techcombank︱Thẻ ***2321", ART.bank], ME_VINPAY], note: BANK_NOTE }),
  /* PO 08/12 DC-detail-nhan-vi-nh-success f4a0de12: ngân hàng gửi không trả tên người gửi (một số NH qua NAPAS) → dòng tên = tên ngân hàng,
     mô tả = số thẻ / tài khoản che; không để trống, không ghi "Không xác định". */
  "received-bank-noname": make({ label: "Nhận tiền · NH không trả tên", hero: ART.heroReceive, height: 953, title: "Nhận tiền", incoming: true, origin: "F01", parties: [["Techcombank", "Người gửi︱Thẻ ***2321", ART.bank], ME_VINPAY], note: BANK_NOTE }),
  "earn-topup": make({ label: "Earn · Nạp tiền", hero: ART.heroEarn, height: 844, title: "Nạp Sinh lời" /* PO 08/12: không lặp "VinPay Earn" đã ở thẻ bên nhận */, incoming: true, origin: "F01", parties: [ME_VINPAY, EARN], balance: false, amountText: "1.000.000đ",
    resultActions: { success: ["Đóng", "Nạp thêm"], pending: ["Đóng", "Nạp thêm"], failed: ["Đóng", "Thử lại"] }, detailActions: { success: ["Nạp thêm"], pending: ["Nạp thêm"], failed: ["Thử lại"] } }),
  "earn-withdraw": make({ label: "Earn · Rút tiền", hero: ART.heroEarn, height: 844, title: "Rút Sinh lời" /* PO 08/12 e80f41a0: không lặp "VinPay Earn" đã ở thẻ bên gửi */, incoming: true, origin: "F01", parties: [EARN, ME_VINPAY], balance: false, amountText: "1.000.000đ",
    failReason: "Hệ thống VinPay Earn đang bận nên chưa rút được tiền. Tiền vẫn nằm trong Sinh lời, vui lòng thử lại sau. (Mã lỗi: EW5003)",
    resultActions: { success: ["Nạp tiền", "Đóng"], pending: ["Nạp tiền", "Đóng"], failed: ["Đóng", "Thử lại"] }, detailActions: { success: [], pending: [], failed: ["Thử lại"] } }),
  "earn-profit": make({ label: "Earn · Nhận lợi nhuận", hero: ART.heroEarn, height: 844, title: "Nhận lợi nhuận", incoming: true, origin: "F01", parties: [EARN], balance: false, amount: false }),
  "gsm-bike": make({ label: "GSM · Xe máy", hero: ART.heroBill, height: 881, title: "Thanh toán", parties: [ME_VINPAY, ["Xe máy", "", ART.bike]] }),
  "gsm-food": make({ label: "GSM · Đồ ăn", hero: ART.heroBill, height: 881, title: "Thanh toán", parties: [ME_VINPAY, ["Đồ ăn", "", ART.food]] }),
  "gsm-delivery": make({ label: "GSM · Giao hàng", hero: ART.heroBill, height: 881, title: "Thanh toán", parties: [ME_VINPAY, ["Giao hàng", "", ART.delivery]] }),
  "loan-disburse": make({ label: "Cashloan · Giải ngân", hero: ART.heroLoan, height: 844, title: "Giải ngân khoản vay", incoming: true, origin: "F01", parties: [LOAN, ME_VINPAY], balance: false, amount: false }),
  "loan-repay": make({ label: "Cashloan · Thanh toán dư nợ", hero: ART.heroBill, height: 881, title: "Thanh toán khoản vay", service: "Thanh toán dư nợ Vay nhanh", parties: [ME_VINPAY, LOAN], value: 14_059_300, fee: ["Phí thu hộ", "12.500đ"] }),
  "paylater-pay": make({ label: "Paylater · Thanh toán dịch vụ", hero: ART.heroBill, height: 953, title: "Thanh toán", parties: [PAYLATER, ["Xe máy", "", ART.bike]], note: NOTE }),
  "paylater-repay": make({ label: "Paylater · Thanh toán dư nợ", hero: ART.heroBill, height: 881, title: "Thanh toán", service: "Thanh toán dư nợ VinPaylater", parties: [ME_VINPAY, PAYLATER], value: 14_059_300, fee: ["Phí thu hộ", "12.500đ"] }),
  /* user 2026-11-26 "trống tự thêm": PRD 3.3 VAS "Trả sau" (Postpaid) — ví → nhà mạng; Chi tiết: Nhà cung cấp, kỳ thanh toán. */
  postpaid: make({ label: "VAS · Trả sau", hero: ART.heroBill, height: 881, title: "Thanh toán", service: "Thanh toán cước trả sau", parties: [ME_VINPAY, ["Viettel", "Thuê bao ***4321", "/vas/logos/carrier-viettel.png"]], value: 320_000,
    extra: [["Nhà cung cấp", "Viettel"], ["Kỳ thanh toán", "Tháng 10/2026"]] }),
  /* review 01/12 DC-detail-hoan-tien-success (v.thanhmt12): tên dịch vụ "Hoàn tiền khuyến mại"; giao dịch khuyến mãi hoàn tiền không có phí dịch vụ → không hiện dòng phí. */
  refund: make({ label: "Hoàn tiền", hero: ART.heroRefund, height: 849, title: "Hoàn tiền khuyến mại", service: "Hoàn tiền khuyến mại", noFee: true, incoming: true, origin: "F01", parties: [ME_VINPAY], original: true, originalTransactionId: "VSP20261030002",
    /* PO 08/12 LD-list-ready be571138 "thiếu info giao dịch gốc + action để view gd gốc": dòng Giao dịch gốc + "Xem giao dịch gốc" mở Chi tiết của nó. */
    extra: [["Giao dịch gốc", "Chuyển tiền đến Nguyễn Văn A"]], detailActions: all(["Chia sẻ"]) }),
  /* review 30/11 DC-result-tra-sau-success "Thiếu giao dịch hoàn tiền": hoàn tiền của một lần thanh toán Trả sau không thành công.
     Cùng mẫu Hoàn tiền (chỉ Chi tiết — hệ thống tự hoàn, người dùng không có màn Kết quả); dòng thêm chỉ ra giao dịch gốc
     theo mẫu Trả sau (Nhà cung cấp, Kỳ thanh toán). Nhãn "Giao dịch gốc" là đề xuất, chờ BA. */
  "refund-postpaid": make({ label: "Hoàn tiền · Trả sau", hero: ART.heroRefund, height: 881, title: "Hoàn tiền", service: "Hoàn tiền cước trả sau", incoming: true, origin: "F01",
    /* coordinator 01/12: hoàn tiền cước trả sau đến từ nhà cung cấp → bên gửi = thẻ nhà mạng y như mẫu Trả sau (postpaid) ở trên, bên nhận = ví mình. */
    parties: [["Viettel", "Thuê bao ***4321", "/vas/logos/carrier-viettel.png"], ME_VINPAY], original: true, value: 320_000,
    extra: [["Giao dịch gốc", "Thanh toán cước trả sau"], ["Nhà cung cấp", "Viettel"], ["Kỳ thanh toán", "Tháng 10/2026"]], detailActions: all(["Chia sẻ"]) }),
  /* Figma vẽ frame thất bại của Quét QR bằng layout Nạp tiền (copy nhầm) — giữ cùng nội dung Quét QR cho cả 3 trạng thái. */
  /* PO DC-result-quet-qr-success / DC-detail-quet-qr-success 05/12 (v.thanhmt12): "Thanh toán VinPay QR"; thanh toán QR tại merchant thì bên nhận là tên merchant
     (icon dịch vụ cửa hàng + mô tả merchant), không phải tài khoản ngân hàng. */
  qr: make({ label: "Quét QR", hero: ART.heroQr, height: 953, title: "Thanh toán VinPay QR", service: "Thanh toán VinPay QR", parties: [ME_VINPAY, ["Highlands Coffee", "Chi nhánh Vincom Bà Triệu", ART.merchant]], note: "Thanh toán đơn hàng HD-301026" }),
  /* PRD 10 CPQR (Mã thanh toán, merchant quét mã của khách) mục 9: Dịch vụ = "QR thanh toán" (cố định), Nhà cung cấp, Mã đơn hàng. */
  "qr-pay": make({ label: "QR thanh toán", hero: ART.heroQr, height: 953, title: "Thanh toán", service: "QR thanh toán", origin: "F14",
    parties: [ME_VINPAY, ["Highlands Coffee", "Thanh toán đơn hàng #HL20481", ART.merchant]], extra: [["Nhà cung cấp", "Highlands Coffee"], ["Mã đơn hàng", "HL20481"]] }),
  /* Cổng V-Smart Pay · quét V-Smart QR của đơn hàng (FigJam [INT] Wallet x Gateway 672:23669): cùng màn Kết quả / Chi tiết cho state catalog F30 và đi tay từ Quét QR. */
  "vsmart-qr": make({ label: "V-Smart QR", hero: ART.heroQr, height: 953, title: "Thanh toán VinPay QR", service: "Thanh toán VinPay QR", origin: "F30" /* PO QD-qr-result-* 05/12 (v.thanhmt12): "Thanh toán VinPay QR" */, value: 6_000_000,
    parties: [ME_VINPAY, ["Vinhomes Resident", "Qua cổng thanh toán V-Smart Pay", ART.merchant]], note: "Thanh toán đơn hàng UB8382R" }),
  vnpay: make({ label: "QR VNPAY", hero: ART.heroQr, height: 953, title: "Thanh toán VNPAY-QR", parties: [ME_VINPAY, ["Highlands Coffee", "Thanh toán đơn hàng #HL20481", ART.merchant]], note: "Cà phê sáng cho team" }),
  /* VietQR global (WIP wROJ 40025674:60578/60592/60606 · chi tiết 60615/60624/60633): mẫu "Thanh toán bằng mã QR" + quy đổi.
     Figma ghi placeholder 400 USD / 1 USD = 28.000đ; fixture dùng cùng số liệu LAK của màn số tiền (750.000 LAK × 12 + phí 12.000đ). */
  "vietqr-global": make({ label: "VietQR global", hero: ART.heroQr, height: 1041, title: "Thanh toán bằng mã QR", service: "Thanh toán bằng mã QR", origin: "F17",
    parties: [ME_VINPAY, ["Highlands Coffee Vientiane", "Thanh toán đơn hàng #VT20481", ART.merchant]], note: "Thanh toan hoa don abc", value: 9_012_000, fee: ["Phí dịch vụ", "12.000đ"],
    fx: { original: "750.000 LAK", rate: "1 LAK = 12đ" }, resultActions: all(["Đóng"]) }),
} satisfies Record<string, HistoryProfile>

/* TYPE_ART and billArt moved to registry/lib/fixtures/history-art.ts (Phase 2 · step 0); re-exported here for existing callers. */
export { TYPE_ART, billArt }
for (const [type, art] of Object.entries(TYPE_ART)) if (type in HISTORY_DETAIL_SOURCE) (HISTORY_DETAIL_SOURCE as Record<string, HistoryProfile>)[type].hero = art

/** Thanh toán hoá đơn (handoff 40018763:54458…58277): mẫu dùng cho các state phí & ưu đãi F21-S04…S07. */
export const BILL_DETAIL: HistoryProfile = make({ label: "Thanh toán dịch vụ", hero: TYPE_ART.bill, height: 969, title: "Thanh toán dịch vụ", origin: "F22",
  parties: [ME_VINPAY, ["Điện lực Việt Nam", "FE8388128182182", "../../vas/icons-service/electric.png"]], extra: [["Nhà cung cấp", "EVN Hà Nội"], ["Kỳ thanh toán", "Tháng 10/2026"]],
  detailActions: all(["Thanh toán hóa đơn khác"]) })

export type HistoryType = keyof typeof HISTORY_DETAIL_SOURCE

/** `topup-success` → { type: "topup", status: "success" }; plain variants (success, no-fee…) → no type. */
export function historyVariant(variant: string): { type?: HistoryType; status?: HistoryStatus } {
  const m = /^(.+)-(success|pending|failed)(?:-faq)?$/.exec(variant) /* -faq: case đề xuất Câu hỏi thường gặp (PO 08/12) */
  if (m && m[1] in HISTORY_DETAIL_SOURCE) return { type: m[1] as HistoryType, status: m[2] as HistoryStatus }
  return ["success", "pending", "failed"].includes(variant) ? { status: variant as HistoryStatus } : {}
}

const SOURCE: Record<string, HistoryProfile> = HISTORY_DETAIL_SOURCE

/** Live transactions / the "Mẫu dịch vụ" picker resolve a profile from a service title. */
export function historyDetailSource(service: string): HistoryProfile {
  if (service in SOURCE) return SOURCE[service]
  const S = HISTORY_DETAIL_SOURCE
  if (/dư nợ.*paylater|paylater.*dư nợ/i.test(service)) return S["paylater-repay"]
  if (/paylater|ví trả sau/i.test(service)) return S["paylater-pay"]
  if (/lợi nhuận|nhận lãi/i.test(service)) return S["earn-profit"]
  if (/earn/i.test(service)) return /rút|nhận tiền từ/i.test(service) ? S["earn-withdraw"] : S["earn-topup"]
  if (/khoản vay|dư nợ/i.test(service)) return S["loan-repay"]
  if (/cashloan|vay nhanh/i.test(service)) return S["loan-disburse"]
  if (/rút tiền/i.test(service)) return S.withdraw
  if (/nhận tiền.*ngân hàng/i.test(service)) return S["received-bank"]
  if (/nhận tiền/i.test(service)) return S.received
  if (/chuyển tiền.*ngân hàng/i.test(service)) return S.bank
  if (/v-smart qr|vinpay qr/i.test(service)) return S["vsmart-qr"]
  if (/vietqr global|bằng mã qr/i.test(service)) return S["vietqr-global"]
  if (/qr thanh toán/i.test(service)) return S["qr-pay"]
  if (/quét qr/i.test(service)) return S.qr
  if (/vnpay/i.test(service)) return S.vnpay
  if (/đồ ăn/i.test(service)) return S["gsm-food"]
  if (/giao hàng/i.test(service)) return S["gsm-delivery"]
  if (/gsm|xanh|thanh toán|xe máy/i.test(service)) return S["gsm-bike"]
  if (/hoàn tiền/i.test(service)) return S.refund
  if (/chuyển|quét qr/i.test(service)) return S.p2p
  return S.topup
}

/* Cấu trúc chuẩn Chi tiết giao dịch (Figma k8O7 40027454:36363): thẻ bên giao dịch luôn là 2 dòng gửi ↓ nhận, mỗi dòng
   tên đậm + mô tả "Nguồn︱Tài khoản". Dòng lịch sử chỉ có một chuỗi đối tác ("Đến A · VinPay · 0907…"), nên tách ra và
   thay vào đúng vị trí đối tác của mẫu loại đó (dùng chung: Chi tiết ví và HistoryRowDetail — Huy 15/12 "xem lại history để hiểu a->b"); Nạp/Rút chỉ đổi tên ngân hàng (user 2026-11-17 "lịch sử có 1 cấu trúc chuẩn"). */
export function historyParties(profile: HistoryProfile, t: { recipient: string; title: string; type?: string; provider?: string }): HistoryProfile["parties"] {
  const parts = t.recipient.replace(/^(Đến|Tới|Từ|Về|Vào|Tại)\s+/i, "").split(/\s+[·•|]\s+/).filter(Boolean)
  const [name = t.recipient, ...rest] = parts
  const rows = profile.parties.map(row => [...row] as HistoryProfile["parties"][number])
  /* Một bên (Hoàn tiền: chỉ ví của mình) → giữ nguyên mẫu. */
  if (rows.length < 2) return rows
  /* Hoá đơn: bên nhận là nhà cung cấp theo dịch vụ, mô tả là mã khách hàng của mẫu. */
  /* review 30/11 LD-list-ready: dòng có provider (Internet FPT Telecom) / loại VAS khác (Nạp ĐT, Khoản vay, Bảo hiểm…) lấy đúng bên nhận, không rơi về Điện lực. */
  if (t.type === "bill") { const text = `${t.title} ${t.recipient}`, svc = /nước/i.test(text) ? "water" : /internet/i.test(text) ? "internet" : /bảo hiểm/i.test(text) ? "insurance" : /khoản vay/i.test(text) ? "loan" : /điện thoại|mã thẻ|4G|5G/i.test(text) ? "topup" : /điện/i.test(text) ? "electric" : "bill"; const provider = t.provider ?? (svc === "water" ? "Cấp nước Sài Gòn" : svc === "internet" ? "Viettel Internet" : svc === "electric" ? "Điện lực Việt Nam" : name); rows[1] = [provider, rows[1][1], `../../vas/icons-service/${svc}.png`]; return rows }
  const bankLogo = (bank: string) => { const id = bank.toLowerCase().replace(/[^a-z]/g, ""); return ["techcombank","vietcombank","vietinbank","bidv","acb","mbbank","sacombank","vpbank"].includes(id) ? `../../vsp-dls/bank-logos/${id}.svg` : undefined }
  if (t.type === "topup" || t.type === "withdraw" || /^(Nạp|Rút) tiền$/.test(t.title)) return rows.map(([n, d, art]) => /Techcombank/.test(d) ? [n, d.replace("Techcombank", name), bankLogo(name) ?? art] : [n, d, art])
  const at = profile.incoming ? 0 : rows.length - 1
  rows[at] = [name, rest.length ? rest.join("︱") : rows[at][1], rows[at][2]]
  return rows
}

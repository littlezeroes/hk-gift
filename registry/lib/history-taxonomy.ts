export const historySourceLabel = (source: string) => ({ wallet:"Số dư VinPay", bank:"Ngân hàng liên kết", card:"Thẻ NAPAS", earn:"VinPay Earn", paylater:"VinPaylater", other:"Khác" }[source] ?? source)
export const historySourceGroup = (source: string) => ["tcb","techcombank","bidv","vcb","vietcombank","vtb","vietinbank","lpb","lpbank"].includes(source) ? "bank" : source === "napas" ? "card" : source

/** Lịch sử giao dịch: two tabs, VPoint · Ví — ONE definition for every entry point (F22, Tiện ích › Lịch sử, VPoint › Lịch sử).
 *  User 2026-11-20: no Tất cả tab, no search/filter in the header; each tab has its own search + filter under the tab bar.
 *  The old type tabs (Chuyển tiền, Nhận tiền, …) moved into the filter as "Loại giao dịch". */
export type HistoryTab = "vpoint" | "wallet"
export const HISTORY_TABS: { label: string; value: HistoryTab }[] = [{ label: "VPoint", value: "vpoint" }, { label: "VinPay", value: "wallet" }]
/* user 2026-11-26 "ví đổi thành gì đó khác" → "cái text tiền đổi thành gì": tab label = VinPay (VPoint · VinPay, both product names;
   PRD "Lịch sử giao dịch VinPay"). value vẫn "wallet". */

/** "Loại giao dịch" options in the filter, per tab. Ví = the former type tabs; VPoint = the ledger kinds (VPointKind). */
export const HISTORY_TYPES: Record<HistoryTab, { label: string; value: string }[]> = {
  /* PRD VinClub LSGD (SC_01 tab bar + bảng 3.3): Nhận tiền · Thanh toán · Chuyển tiền · Nạp tiền · Rút tiền · Hóa đơn · Khác.
     Hóa đơn gom cả VAS điện thoại (Nạp tiền điện thoại, 4G/5G, mua mã thẻ) như bảng 3.3; không còn mục "Điện thoại" riêng. */
  wallet: [{ label: "Nhận tiền", value: "receive" }, { label: "Thanh toán", value: "payment" }, { label: "Chuyển tiền", value: "transfer" }, { label: "Nạp tiền", value: "topup" }, { label: "Rút tiền", value: "withdraw" }, { label: "Hóa đơn", value: "bills" }, { label: "Khác", value: "other" }],
  vpoint: [{ label: "Tích", value: "earn" }, { label: "Nạp", value: "topup" }, { label: "Tiêu", value: "spend" }, { label: "Chuyển", value: "transfer" }, { label: "Hoàn", value: "refund" }],
}

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/đ/g, "d").replace(/[̀-ͯ\s]/g, "")
type TypedRow = { title: string; recipient: string; source?: string; kind?: string }
function walletTypeMatch(type: string, t: TypedRow): boolean {
  switch (type) {
    /* PRD 3.3: thanh toán VNPay QR / QR V-Smart nằm ở tab Chuyển tiền ("theo mapping hiện có"). */
    case "transfer": return t.title.includes("Chuyển") || /quét qr|vnpay qr|vietqr/i.test(t.title)
    /* PRD 3.3 E: Hoàn tiền từ Khuyến mãi (cashback) nằm ở Nhận tiền. */
    case "receive": return /Nhận tiền|Nhận lãi|Nhận thưởng/.test(t.title) || /khuyến mãi|cashback/i.test(`${t.title} ${t.recipient}`)
    case "payment": return t.title === "Thanh toán" && !walletTypeMatch("bills", t)
    case "topup": return t.title === "Nạp tiền"
    case "withdraw": return t.title === "Rút tiền"
    /* review 30/11 LD-list-ready (đủ loại giao dịch): dòng VAS theo tên dịch vụ ở dòng 1 (Nạp tiền điện thoại, Nạp 4G/5G, Mua mã thẻ, Khoản vay, Trả sau) cũng là Hóa đơn (PRD 3.3). */
    case "bills": return fold(t.recipient).includes("hoadon") || /điện thoại|4G|5G|mã thẻ/i.test(t.recipient) || /^(Nạp tiền điện thoại|Nạp 4G\/5G|Mua mã thẻ|Khoản vay|Trả sau)$/.test(t.title)
    /* Khác = every row no other type claims (Hoàn tiền, Quét QR, …). */
    default: return !HISTORY_TYPES.wallet.some(o => o.value !== "other" && walletTypeMatch(o.value, t))
  }
}
/** Does a row belong to the tab, and (when types are given) to one of the selected "Loại giao dịch"? */
export function historyRowMatch(tab: HistoryTab, types: string[], t: TypedRow): boolean {
  if ((t.source === "vpoint") !== (tab === "vpoint")) return false
  if (!types.length) return true
  return tab === "vpoint" ? types.includes(t.kind ?? "") : types.some(type => walletTypeMatch(type, t))
}

/** Type of a history row: its explicit `type`, else read from the title (old ledger / draft rows). */
/** VPoint kind → transaction icon (Nạp = topup, Chuyển = p2p, Nhận = received, Tích = received, Tiêu = spend (−), Hoàn = refund). */
export function vpointGlyph(kind?: string, amount = 0): string | undefined {
  if (kind === "topup") return "vp-topup"
  if (kind === "transfer") return amount < 0 ? "p2p" : "received"
  if (kind === "earn") return "received"
  if (kind === "spend") return "spend"
  if (kind === "refund") return "refund"
  return undefined
}

export function typeOfRow(row: { type?: string; title: string; recipient?: string; source?: string; image?: string; kind?: string; amount?: number; draft?: { purpose?: string } }): string | undefined {
  /* Figma Type Icon "Merchant": a row with its own logo (payment token) keeps the logo, no type glyph. */
  /* VPoint rows use the same transaction icon as VinPay for the same kind (user 2026-11-26 "bên Vpoint cũng là icon cùng loại");
     the VPoint coin stays as the wallet party. */
  if (row.source === "vpoint") return vpointGlyph(row.kind, row.amount)
  if (row.image && !row.type) return undefined
  /* A generic "bill" row still gets its own VAS icon from its text (user 2026-11-26 "hóa đơn nước là icon giọt nước chứ"). */
  if (row.type && row.type !== "bill") return row.type
  const purpose = row.draft?.purpose
  if (purpose === "topup") return "topup"
  if (purpose === "withdraw") return "withdraw"
  if (purpose === "transfer") return "p2p"
  const t = `${row.title} ${row.recipient ?? ""}`
  if (/hoàn tiền/i.test(t)) return "refund"
  /* user 30/11 "sai icon": giao dịch Bảo hiểm (TNDS…) = icon insurance, không phải 3D chuyển tiền */
  if (row.kind === "insurance" || /bảo hiểm/i.test(row.title)) return "insurance"
  /* review 30/11 LD-list-ready: Vé tàu = transaction icon train (Figma Type Icon), không rơi về icon Thanh toán chung. */
  if (/vé tàu/i.test(row.title)) return "train"
  /* PRD 3.3 VAS → its own transaction icon (điện, nước, internet, khoản vay, trả sau, điện thoại, data, mã thẻ); never the 3D service art. */
  if (/mua data|nạp data|4g|5g/i.test(t)) return "data"
  if (/nạp tiền điện thoại/i.test(t)) return "phone-topup"
  if (/mã thẻ/i.test(t)) return "card"
  if (/trả sau/i.test(t)) return "postpaid"
  if (/nước/i.test(t)) return "water"
  if (/internet/i.test(t)) return "internet"
  if (/điện(?! thoại)|evn/i.test(t)) return "electric"
  if (/khoản vay/i.test(row.title)) return "vas-loan"
  if (row.type === "bill") return "bill"
  if (/nạp tiền/i.test(row.title)) return "topup"
  if (/rút tiền/i.test(row.title)) return "withdraw"
  if (/nhận lãi|lợi nhuận/i.test(t)) return "earn-profit"
  if (/nhận tiền/i.test(row.title)) return "received"
  if (/quét qr|vnpay|qr/i.test(t)) return "qr"
  if (/chuyển tiền ngân hàng/i.test(row.title)) return "bank"
  if (/chuyển/i.test(row.title)) return "p2p"
  if (/ho[áa] đơn|dịch vụ/i.test(t)) return "bill"
  if (/thanh toán/i.test(row.title)) return "payment"
  return undefined
}

/** Tab match by row (Tiện ích history panel): VPoint tab = VPoint rows, VinPay tab = money rows. */
export function historyTabMatch(category: string, t: { title: string; recipient: string; source?: string }): boolean {
  if (category === "all") return true
  return category === "vpoint" ? t.source === "vpoint" : t.source !== "vpoint"
}

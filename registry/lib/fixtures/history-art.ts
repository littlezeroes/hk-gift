import type { WalletHistoryRow } from "@vinpay/lib/wallet-history"
import type { HistoryListRow } from "@registry/lib/contracts/history"

/** One 3D icon per transaction type (user 2026-11-17 "icon màn trong phải trùng màn ngoài"): the list row, Kết quả and
 *  Chi tiết all read this map. VinClub set, Codex 2026-11-17 (public/core-wallet/history/v2/tx-icons-prompt.txt). */
/* Transaction icons = glass set v3 (clear crystal, black → gold details; user 2026-11-17 "icon giao dịch… style glass ở icon noti").
   ONE map for history rows, detail heroes and receipts. Source renders: public/core-wallet/history/v3-glass (prompt.txt). */
export const TYPE_ART: Record<string, string> = {
  topup: "v3/tx-topup.png", withdraw: "v3/tx-withdraw.png", p2p: "v3/tx-transfer.png", transfer: "v3/tx-transfer.png", bank: "v3/tx-bank.png",
  received: "v3/tx-receive.png", "received-bank": "v3/tx-receive.png", payment: "v3/tx-payment.png",
  "earn-topup": "v3/tx-earn-topup.png", "earn-withdraw": "v3/tx-earn-withdraw.png", "earn-profit": "v3/tx-earn-profit.png",
  "loan-disburse": "v3/tx-loan-disburse.png", "loan-repay": "v3/tx-loan-repay.png", refund: "v3/tx-refund.png",
  qr: "v3/tx-qr.png", vnpay: "v3/tx-qr.png", "vsmart-qr": "v3/tx-qr.png", "vietqr-global": "v3/tx-qr.png", bill: "v3/tx-bill.png",
  "phone-topup": "v3/tx-phone-topup.png", data: "v3/tx-data.png", card: "v3/tx-card.png",
}
/** Hoá đơn / VAS rows pick the service variant from the row text. */
export const billArt = (text: string) => /nước/i.test(text) ? "v3/tx-bill-water.png" : /internet/i.test(text) ? "v3/tx-bill-internet.png" : /điện thoại|nạp tiền đt|vas-topup/i.test(text) ? TYPE_ART["phone-topup"] : /\bdata\b|vas-data/i.test(text) ? TYPE_ART.data : /mã thẻ|thẻ cào|vas-card/i.test(text) ? TYPE_ART.card : /khoản vay|vas-loan/i.test(text) ? TYPE_ART["loan-repay"] : /điện/i.test(text) ? "v3/tx-bill-electric.png" : TYPE_ART.bill

export const HISTORY_ART: Record<string,string> = { "figma-1":TYPE_ART.topup,"figma-2":"detail-40027987-106018-party-1.png","figma-3":"548c7.png","figma-4":"detail-40028034-80772-party-0.png","figma-5":TYPE_ART.withdraw,"figma-6":TYPE_ART.transfer,"figma-7":TYPE_ART.transfer,"figma-8":TYPE_ART.transfer,"figma-9":TYPE_ART.transfer }
const ROW_ART: Record<string,{art:string;ride?:boolean}> = { "figma-1":{art:"63c1f.png"},"figma-2":{art:"detail-40027987-106018-party-1.png"},"figma-3":{art:"548c7.png"},"figma-4":{art:"detail-40028034-80772-party-0.png"},"figma-5":{art:"4967e.png"},"figma-10":{art:"detail-40027454-44587.png"},"figma-11":{art:"1bf77.png"} }
/* Transfers, top-ups and withdrawals use the silver 3D v2 set (the flat green transfer icon 695cd.png clashed). */
const LEDGER_ART: Record<string,string> = { topup:TYPE_ART.topup, withdraw:TYPE_ART.withdraw, payment:TYPE_ART.payment }

/* Cùng nguồn với chuông thông báo Trang chủ VinClub (@vinpay/lib/wallet-history). */
/* Bills and VAS payments (Điện, Nước, Internet, Nạp tiền ĐT, Data, Mã thẻ…) use the shared service art (@vinpay/lib/service-art),
   the same icon as VAS Home and the Hóa đơn receipts on Tiện ích. */
const serviceRow = (r: WalletHistoryRow) => r.type === "bill" || r.kind === "bill" || !!r.kind?.startsWith("vas-")
export const withArt = (rows: WalletHistoryRow[]): HistoryListRow[] => rows.map(r => ({ ...r, ...(serviceRow(r) ? { art: billArt(`${r.kind ?? ""} ${r.title} ${r.recipient}`) } : r.type && TYPE_ART[r.type] ? { art: TYPE_ART[r.type] } : ROW_ART[r.id] ?? { art: r.kind ? LEDGER_ART[r.kind] ?? TYPE_ART.transfer : r.amount > 0 && /nạp/i.test(r.title) ? TYPE_ART.topup : /rút/i.test(r.title) ? TYPE_ART.withdraw : TYPE_ART.transfer }) }))

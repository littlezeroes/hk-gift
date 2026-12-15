"use client"
/* One row of "Lịch sử giao dịch" (F22 HistoryScreen): DLS ItemListItem + service art + status badge.
   Shared by HistoryScreen and the "Ví của bạn" deck (Tiện ích) so recent activity is the same component. */
import { HistoryTransactionRow as SharedHistoryTransactionRow } from "@vsp/design-system/components/composite/history-transaction-row/history-transaction-row"
import type { HistoryListRow } from "@registry/lib/contracts/history"
import { HISTORY_ART } from "@registry/lib/fixtures/history-art"
import { typeOfRow } from "@registry/lib/history-taxonomy"
import { TypeGlyph } from "./type-glyph"
import { useBrandText } from "@core-app/(vsp)/core-wallet/_brand-name"
import css from "./history-row.module.css"
import { serviceOfText, type ServiceArtKey } from "@vinpay/lib/service-art"

/** `image` (absolute URL) replaces the service art, e.g. the VPoint coin; `unit` defaults to "đ".
 *  User 2026-11-17: rows never show the funding-source badge (Số dư VinPay / Ngân hàng liên kết); `showSource` is kept only so callers compile. */
/* review 30/11 v.thanhmt12 LD-list-ready: hoá đơn có nhà cung cấp + kỳ (Internet) → dòng 1 = tên dịch vụ, dòng 2 = "<Nhà cung cấp> · <Kỳ thanh toán>"
   (PRD LSGD: "Tên dịch vụ · Tên nhà cung cấp", cùng bảng ROW_TYPES). Dòng không có provider giữ nguyên. */
const BILL_SERVICE: Partial<Record<ServiceArtKey, string>> = { internet: "Internet", water: "Nước", electric: "Điện" }
function billLines(t: HistoryListRow): Pick<HistoryListRow, "title" | "recipient"> {
  if (!t.provider) return t
  return { title: BILL_SERVICE[serviceOfText(t.recipient)] ?? t.title, recipient: [t.provider, t.period].filter(Boolean).join(" · ") }
}

export function HistoryTransactionRow({ t, onPress }: { t: HistoryListRow; onPress?: () => void; showSource?: boolean }) {
  const art = !t.image && !t.art.startsWith("/") && !t.type ? HISTORY_ART[t.id] || t.art : t.art /* service art (absolute URL, @vinpay/lib/service-art) wins over the per-id Figma art */
  const type = typeOfRow(t)
  const bt = useBrandText() /* GSM: VinPay Earn → V-Smart Earn ở mọi dòng LSGD */
  return <div data-history-transaction-id={t.id} className={css.row} data-unit={t.source === "vpoint" ? "vpoint" : undefined}><SharedHistoryTransactionRow t={{ ...t, ...billLines({ ...t, recipient: bt(t.recipient) }), amount: t.status === "failed" ? Math.abs(t.amount) : t.amount, art, v2: !t.image && /^v[23]\//.test(art) }} glyph={!t.image && type ? <TypeGlyph type={type} tone={t.source === "vpoint" ? "warn" : undefined} /> : undefined} onPress={onPress} /></div>
}

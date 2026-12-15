"use client"
/* Chi tiết hóa đơn › Lịch sử thanh toán (Teams 14/11, "[VAS] Revamp VinClub": "Chi tiết hoá đơn: bổ sung lịch sử thanh toán
   thành công"). Successful payments of THIS bill from the shared VAS ledger (useBillHistory), one row each: kỳ, ngày, số tiền.
   Same row as VAS Home › Lịch sử and core-wallet Lịch sử (HistoryTransactionRow); a tap opens the existing /vas/tx-detail.
   Luật tự chốt 01/12, user cho phép:
   - Chỉ hóa đơn đã lưu (hóa đơn vừa tra cứu chưa lưu: không có khu này — page gọi useBillHistory(saved ? b : undefined)).
   - Hiện tối đa 3 lần gần nhất (ngày thanh toán mới nhất trước); hơn 3 lần → TextButton "Xem tất cả" ở tiêu đề khu, dẫn về
     Lịch sử giao dịch chung của app (core-wallet F22) lọc sẵn Loại "Hóa đơn" (user Huy 01/12 "dẫn về history", v.huykm "history chung").
   - Số tiền trên dòng = tx.total = tổng đã trả (gồm phí, trừ ưu đãi), khớp Lịch sử ví.
   - Không nợ cước + chưa từng thanh toán: trống "Chưa có lần thanh toán nào". Bước có nợ: page chỉ hiện khu khi đã có lịch sử.
   - Kỳ: nhiều kỳ → "Tháng 9 – 11/2025"; không có kỳ → tên dịch vụ. */
import { Section } from "@vsp/design-system/components/composite/section/section"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { HistoryTransactionRow, withArt } from "../../core-wallet/flows/_history-row"
import { SOURCES } from "../../core-wallet/flows/_model"
import { getService } from "../_lib/data"
import type { TxContext } from "../_lib/store"

/** "Tháng 11/2025" · several periods → oldest – newest ("Tháng 9 – 11/2025" when the year is the same). */
export function periodsLabel(periods: string[] | undefined): string | null {
  if (!periods?.length) return null
  if (periods.length === 1) return periods[0]
  const newest = periods[0], oldest = periods[periods.length - 1]
  const a = /^Tháng (\d+)\/(\d{4})$/.exec(oldest), b = /^Tháng (\d+)\/(\d{4})$/.exec(newest)
  return a && b && a[2] === b[2] ? `Tháng ${a[1]} – ${b[1]}/${b[2]}` : `${oldest} – ${newest}`
}

/** Rows shown on the bill page before "Xem tất cả" (tự chốt 01/12, user cho phép). */
export const BILL_HISTORY_LIMIT = 3

function HistoryRows({ txs, onOpen }: { txs: TxContext[]; onOpen: (tx: TxContext) => void }) {
  const rows = withArt(txs.map(tx => {
    const [time, date] = tx.time.split(" • ")
    const bank = SOURCES.find(item => item.bank && item.id === tx.source)
    return {
      id: tx.id, type: "bill", kind: `vas-${tx.kind}`, status: "success" as const, source: bank ? "bank" : "wallet",
      /* Same reading as Home › Lịch sử: small "Thanh toán" over the main line = the kỳ (no period list → the service). */
      title: "Thanh toán", recipient: periodsLabel(tx.periods) ?? getService(tx.service).payTitle,
      /* Total paid (fees included, discount taken off) = the amount on the wallet history row. */
      amount: -tx.total, date: date ?? tx.time, time: date ? time : undefined,
    }
  }))
  return <div className="flex flex-col">{rows.map((row, index) => <HistoryTransactionRow key={row.id} t={row} onPress={() => onOpen(txs[index])} />)}</div>
}

/** `txs` newest first (useBillHistory). `onAll` opens the shared Lịch sử giao dịch; the action shows only with more than BILL_HISTORY_LIMIT. */
export function BillHistory({ txs, onOpen, onAll }: { txs: TxContext[]; onOpen: (tx: TxContext) => void; onAll: () => void }) {
  const more = txs.length > BILL_HISTORY_LIMIT
  return <div className="-mx-[var(--vp-space-screen-inset)]">
    <Section title="Lịch sử thanh toán" action={more ? <TextButton data-slot="section-action" size={24} variant="secondary" /* review 01/12 user Huy "Xem tất cả button màu xanh blue": TextButton DLS variant secondary = foreground-info (blue-925) */ onClick={onAll}>Xem tất cả</TextButton> : undefined} paddingTop={false} paddingBottom={false} aria-label="Lịch sử thanh toán">
      {txs.length
        ? <HistoryRows txs={txs.slice(0, BILL_HISTORY_LIMIT)} onOpen={onOpen} />
        : <EmptyState emptyKind="history-empty" title="Chưa có lần thanh toán nào" description="Các kỳ thanh toán thành công của hóa đơn này sẽ hiện ở đây." />}
    </Section>
  </div>
}

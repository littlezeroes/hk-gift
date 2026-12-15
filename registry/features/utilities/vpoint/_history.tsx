"use client"
/* VPoint › Lịch sử (shared Lịch sử giao dịch, VPoint tab) + chi tiết + kết quả.
   v1 fixes (board F8 / STG-B02): every row opens a detail, and a failed transfer reads as failed in the list. */
import { HistoryFrame, historyStyles as h } from "@core-app/(vsp)/core-wallet/flows/_history-parts"
import { TransactionHistory, historyViewState, useWalletHistoryRows, vpointHistoryRows } from "@core-app/(vsp)/core-wallet/flows/_history-screens"
import { TransactionDetailBody } from "@core-app/(vsp)/core-wallet/flows/_transaction-detail"
import { vpointDetailData } from "./_detail-data"
import { Button } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { formatPoints } from "./_data"
import { useVPoint } from "./_shared"

/* VPoint › Lịch sử = the shared Lịch sử giao dịch on its VPoint tab (user 2026-11-20 "unify"). Tab VPoint has no search and no
   "Loại giao dịch" filter: the VPoint backend has neither (dev, Teams 01/12/2026 "bên vpoint ko có search + type"). It still has
   the filter button (Thời gian · Trạng thái) with a label on its left (user 01/12).
   Rows still show their type (Tích · Nạp · Tiêu · Chuyển · Hoàn VPoint). VPoint rows open VPointDetail (Thử lại · Nạp lại);
   Ví rows open the shared Chi tiết. */
export function VPointHistory() {
  const { ledger, exit, push, toast } = useVPoint()
  const walletRows = useWalletHistoryRows()
  return <TransactionHistory scenarioId="vpoint-history" initial={historyViewState("vpoint")} walletRows={walletRows} vpointRows={vpointHistoryRows(ledger)} vpointLedger={ledger}
    onBack={exit} toast={toast} onOpen={row => { if (row.source !== "vpoint") return false; push({ screen: "detail", id: row.id }); return true }} />
}

const copyId = async (id: string, toast: (m: string) => void) => { try { await navigator.clipboard.writeText(id); toast("Đã sao chép mã giao dịch") } catch { toast("Bạn có thể ghi lại mã giao dịch hiển thị trên màn hình") } }

export function VPointDetail({ id }: { id: string }) {
  const { ledger, back, push, setTransfer, setTopup, toast, support } = useVPoint()
  const t = ledger.find(x => x.id === id)
  if (!t) return null
  const retryTransfer = t.kind === "transfer" && t.amount < 0 && t.status === "failed" && t.counterpart
  const footer = retryTransfer ? <Button onClick={() => { setTransfer({ recipient: t.counterpart!, points: String(Math.abs(t.amount)), note: t.note ?? "" }); push({ screen: "transfer-amount" }) }}>Thử lại</Button>
    : t.kind === "topup" && t.status !== "pending" ? <Button onClick={() => { setTopup({ points: "", invoice: null }); push({ screen: "topup" }) }}>{t.status === "failed" ? "Nạp lại" : "Nạp thêm"}</Button>
    : undefined
  return <HistoryFrame detail title="Chi tiết giao dịch" scenarioId="vpoint-detail" onBack={back} footer={footer ? <div className={h.filterActions}>{footer}</div> : undefined}>
    <TransactionDetailBody d={vpointDetailData(t)} onCopy={() => copyId(t.id, toast)} onSupport={support} />
  </HistoryFrame>
}

/* Result after Nạp / Chuyển: same detail layout, own heading and actions; back is not offered (the payment is done). */
export function VPointResult({ id }: { id: string }) {
  const { ledger, exit, reset, setTopup, setTransfer, available, toast, support } = useVPoint()
  const t = ledger.find(x => x.id === id)
  if (!t) return null
  const topup = t.kind === "topup"
  const heading = t.status === "success" ? (topup ? "Nạp VPoint thành công" : "Chuyển VPoint thành công") : t.status === "pending" ? "Giao dịch đang xử lý" : topup ? "Nạp VPoint không thành công" : "Chuyển VPoint không thành công" // dls-allow: receipt-shared — tiêu đề truyền vào receipt chung (statusTitle)
  const again = () => {
    if (topup) { setTopup({ points: "", invoice: null }); reset({ screen: "topup" }); return }
    setTransfer({ recipient: null, points: "", note: "" }); reset({ screen: "transfer" })
  }
  const retry = () => {
    if (topup) { reset({ screen: "topup-confirm" }); return }
    setTransfer({ recipient: t.counterpart ?? null, points: String(Math.abs(t.amount)), note: t.note ?? "" }); reset({ screen: "transfer-amount" })
  }
  return <HistoryFrame detail hideBack title="Kết quả giao dịch" scenarioId="vpoint-result" onBack={exit}
    footer={<div className={h.filterActions}>
      {t.status === "failed" ? <><Button variant="secondary" motion="none" onClick={exit}>Đóng</Button><Button motion="none" onClick={retry}>Thử lại</Button></>
        : t.status === "pending" ? <Button motion="none" onClick={exit}>Đóng</Button>
        : <><Button variant="secondary" motion="none" onClick={again}>{topup ? "Nạp thêm" : "Chuyển tiếp"}</Button><Button motion="none" onClick={exit}>Đóng</Button></>}
    </div>}>
    <TransactionDetailBody d={{ ...vpointDetailData(t), service: heading }} onCopy={() => copyId(t.id, toast)} onSupport={support}
      before={t.status === "success" ? <p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)] text-center vp-type-body-s text-foreground-secondary">VPoint khả dụng: {formatPoints(available)}</p> : undefined} />
  </HistoryFrame>
}

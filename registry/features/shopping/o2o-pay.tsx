"use client"
/* Thanh toán O2O (giữ căn Vinhomes, đặt cọc VinFast) — Huy 07/12.
   Không tự dựng màn kết quả: dùng đúng khung thanh toán của VinClub Thanh toán hoá đơn (bill-pay-flow.tsx):
   xác nhận → Face ID (FaceIdOverlay) → kết quả giao dịch chung của Core Payment (ReceiptResultScreen: thành công / đang xử lý / thất bại).
   Tiền đi thẳng từ Ví VinPay tới chủ đầu tư hoặc VinFast (nguồn: file "Đề xuất luồng O2O BĐS & Xe điện", ghi âm Vincom Center 4). */
import * as React from "react"
import { FaceIdOverlay } from "@core-app/(vsp)/sinhloi/activate/_faceid"
import { ReceiptResultScreen, type ReceiptData } from "@core-app/(vsp)/core-wallet/flows/_receipt-adapter"
import { Button } from "@core-app/(vsp)/core-wallet/flows/_ui"
import "./o2o-pay.css"

export type PayOutcome = "success" | "processing" | "failed"
const STATUS = { success: "success", processing: "pending", failed: "failed" } as const
/* Minh hoạ: số dư Ví VinPay của khách. ?funds=low → số dư không đủ. */
export const WALLET_BALANCE = 350_000_000
export const LOW_BALANCE = 5_000_000
export const vnd = (n: number) => `${Math.round(n).toLocaleString("vi-VN").replace(/,/g, ".")}đ`
const stamp = (d: Date) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")} • ${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`

/** Face ID sau khi khách bấm xác nhận: tự qua sau 1,4 giây; chạm vào khung Face ID = thất bại. */
export function useWalletAuth(onDone: (o: PayOutcome) => void) {
  const [on, setOn] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  const finish = (o: PayOutcome) => { clearTimeout(timer.current); setOn(false); onDone(o) }
  const start = () => { setOn(true); timer.current = setTimeout(() => finish("success"), 1400) }
  return { authing: on, start, overlay: on ? <FaceIdOverlay onFail={() => finish("failed")} /> : null }
}

/* Kết quả giao dịch: đúng mẫu của Tiện ích (Nạp VPoint · VPointResult): HistoryFrame "Kết quả giao dịch" + TransactionDetailBody,
   nút ở chân màn như VPoint. Huy 07/12: "cái nào reuse được của tiện ích thì phải reuse". */
export function PayResult({ outcome, amount, title, service, payee, payeeNote, id, primary, onPrimary, secondary, onRetry, onClose, refund, source }: {
  outcome: PayOutcome; amount: number; title: string; service: string; payee: string; payeeNote: string; id: string
  primary: string; onPrimary: () => void; onRetry: () => void; onClose: () => void
  secondary?: { label: string; onClick: () => void }
  refund?: boolean
  source?: { name: string; detail?: string; bank?: boolean }
}) {
  const [at] = React.useState(() => new Date())
  const from = !source || source.name === "VinPay" ? "Ví VinPay" : [source.name, source.detail].filter(Boolean).join(" ")
  /* Huy 07/12 "màn mày show không phải Kết quả giao dịch": dùng đúng màn Kết quả giao dịch chung của Core (ReceiptResultScreen),
     như Thanh toán hoá đơn VinClub (bill-pay-flow.tsx). */
  const data: ReceiptData = {
    amount, status: STATUS[outcome], id, time: stamp(at), title, service, incoming: !!refund,
    parties: refund ? [{ name: payee, description: payeeNote }, { name: "Nguyễn Văn An", description: from }] : [{ name: "Nguyễn Văn An", description: from }, { name: payee, description: payeeNote }],
    resultActions: outcome === "failed" ? [{ label: "Đóng", variant: "secondary", onClick: onClose }, { label: "Thử lại", onClick: onRetry }]
      : [secondary ? { label: secondary.label, variant: "secondary", onClick: secondary.onClick } : { label: "Đóng", variant: "secondary", onClick: onClose }, { label: primary, onClick: onPrimary }],
    detailActions: [],
  }
  return <div className="o2o-receipt"><ReceiptResultScreen data={data} onClose={onClose} onDetail={() => {}} onSupport={() => {}} /></div>
}

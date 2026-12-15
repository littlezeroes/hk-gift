"use client"

import * as React from "react"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button";
import { Home01Icon } from "@hugeicons/core-free-icons"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { ReceiptDetailScreen, ReceiptResultScreen, type ReceiptData } from "../../flows/_receipt-adapter"
import { CorePaymentApp } from "../../flows/_app"
import { Identity } from "../../flows/_ui"

function Preview() {
  const query = useSearchParams()
  const [view, setView] = React.useState(query.get("view") === "detail" ? "detail" : "result")
  const [lastAction, setLastAction] = React.useState("")
  const outcome = query.get("status")
  const status = outcome === "pending" || outcome === "failed" ? outcome : "success"
  const close = () => setLastAction("close")
  const data: ReceiptData = {
    id: "BH-RECEIPT-DEMO-001", time: "09:42 · 12/11/2026", amount: 480_700, status,
    title: "Thanh toán bảo hiểm", service: "Bảo hiểm TNDS ô tô",
    statusTitle: status === "success" ? "Thanh toán thành công" : undefined,
    statusDescription: status === "success" ? "Giấy chứng nhận đang phát hành." : undefined,
    parties: [{ name: "Nguyễn Văn An", description: "Nguồn thanh toán VinPay", icon: <Identity name="VinPay" size="lg" /> }, { name: "Bảo hiểm xe", description: "Gói TNDS ô tô" }],
    detailTrailing: <IconButton icon={Home01Icon} shape="circle" label="Về trang chủ" onClick={() => setLastAction("home")} />,
    metadata: [{ label: "Biển số xe", value: "30A-123.45" }], fee: { label: "Phí giao dịch", value: "Miễn phí" },
    resultActions: [{ label: "Xem chi tiết", variant: "secondary", onClick: () => setView("detail") }, { label: "Đóng", onClick: close }],
    detailActions: [{ label: "Đóng", onClick: close }],
  }
  const props = { data, onClose: close, onDetail: () => setView("detail"), onSupport: () => setLastAction("support"), onToast: (message: string) => setLastAction(message) }
  if (query.get("walletLive") === "earn") {
    const withdraw = query.get("operation") === "withdraw"
    return <div className="h-dvh w-full" data-live-earn-preview data-last-action={lastAction}><CorePaymentApp key={withdraw ? "withdraw" : "topup"} initialFlow={withdraw ? "F05" : "F01"} initialState={withdraw ? "F05-S02" : "F01-S02"}
      initialDraft={{ product: "earn", purpose: withdraw ? "withdraw" : "topup", amount: "500000", source: "wallet", beneficiary: "Nguyễn Văn An", bank: "Techcombank", earnBalance: 2_137_500 }}
      initialService="VinPay Earn" onExit={() => setLastAction("wallet-close")} startAuthentication embedded /></div>
  }
  return <main data-core-workspace data-core-ready="true" data-receipt-preview data-last-action={lastAction} className="h-dvh w-full bg-background text-foreground">
    {view === "detail" ? <ReceiptDetailScreen {...props} /> : <ReceiptResultScreen {...props} />}
  </main>
}

export default function ReceiptPreviewPage() {
  return <React.Suspense fallback={null}><Preview /></React.Suspense>
}

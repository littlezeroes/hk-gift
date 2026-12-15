"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { CheckCircle, XCircle, Clock } from "lucide-react"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Button } from "@vsp/design-system/components/base/button/button"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* ── Page ──────────────────────────────────────────────────────── */
function TransferResultContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const state = searchParams.get("state") ?? "success-p2p"

  const isSuccess = state.startsWith("success")
  const isPending = state === "pending"
  const isFailed = state.startsWith("failed")
  const isBank = state === "success-bank"

  const getTitle = () => {
    switch (state) {
      case "success-p2p":
      case "success-bank":
        return "Giao dịch thành công"
      case "failed":
        return "Giao dịch thất bại"
      case "failed-timeout":
        return "Giao dịch thất bại"
      case "pending":
        return "Đang xử lý"
      default:
        return "Giao dịch thất bại"
    }
  }

  const getDescription = () => {
    switch (state) {
      case "failed":
        return "Đã xảy ra lỗi trong quá trình xử lý. Vui lòng thử lại."
      case "failed-timeout":
        return "Hết thời gian xử lý giao dịch. Vui lòng thử lại."
      case "pending":
        return "Giao dịch đang được xử lý. Kết quả sẽ được thông báo qua tin nhắn."
      default:
        return undefined
    }
  }

  const getIcon = () => {
    if (isSuccess) return <CheckCircle size={48} className="text-success" />
    if (isPending) return <Clock size={48} className="text-warning" />
    return <XCircle size={48} className="text-danger" />
  }

  const getDetailRows = () => {
    if (isBank) {
      return (
        <ItemList>
          <ItemListItem label="Người nhận" metadata="NGUYEN VAN MANH" divider />
          <ItemListItem label="STK" metadata="19038291832" divider />
          <ItemListItem label="Ngân hàng" metadata="Techcombank" divider />
          <ItemListItem label="Số tiền" metadata="100.000đ" divider />
          <ItemListItem label="Phí" metadata="Miễn phí" divider />
          <ItemListItem label="Thời gian" metadata="09/03/2026 14:30" divider />
          <ItemListItem label="Mã giao dịch" metadata="TXN001234" showChevron />
        </ItemList>
      )
    }
    return (
      <ItemList>
        <ItemListItem label="Người nhận" metadata="LÊ VĂN HÙNG" divider />
        <ItemListItem label="SĐT" metadata="0987 654 321" divider />
        <ItemListItem label="Loại" metadata="Ví → Ví" divider />
        <ItemListItem label="Số tiền" metadata="100.000đ" divider />
        <ItemListItem label="Phí" metadata="Miễn phí" divider />
        <ItemListItem label="Thời gian" metadata="09/03/2026 14:30" divider />
        <ItemListItem label="Mã giao dịch" metadata="TXN001234" showChevron />
      </ItemList>
    )
  }

  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-secondary text-foreground flex flex-col">
      {/* Dark header */}
      <div className="bg-foreground pt-[var(--vp-space-section-break)] pb-[var(--vp-space-section-display-gap)] flex items-center justify-center">
        <span className="text-background text-lg font-semibold leading-6 tracking-[-0.005em]">
          VinPay
        </span>
      </div>

      {/* White card — overlaps dark header */}
      <div className="flex-1 flex flex-col -mt-[var(--vp-space-section-group-gap)]">
        <div className="mx-[var(--vp-space-item-gap)] bg-background rounded-[var(--vp-radius-card)] overflow-hidden">
          {/* Status section */}
          <div className="flex flex-col items-center text-center pt-[var(--vp-space-section-group-gap)] pb-[var(--vp-space-section-gap)] px-[var(--vp-space-section-gap)]">
            <div className="w-16 h-16 flex items-center justify-center mb-[var(--vp-space-stack-lg)]">
              {getIcon()}
            </div>
            <h3 className="text-lg font-medium leading-6 tracking-[-0.005em] text-foreground">
              {getTitle()}
            </h3>
            {isSuccess && (
              <p className="text-[28px] font-bold leading-[36px] tracking-[-0.3px] text-foreground mt-[var(--vp-space-stack-sm)]">
                100.000đ
              </p>
            )}
            {getDescription() && (
              <p className="text-sm font-normal leading-5 text-foreground-secondary mt-[var(--vp-space-stack-xs)]">
                {getDescription()}
              </p>
            )}
          </div>

          {/* Detail rows — success only */}
          {isSuccess && (
            <div className="px-[var(--vp-space-card-padding-spacious)] pb-[var(--vp-space-card-padding)]">
              {getDetailRows()}
            </div>
          )}
        </div>

        {/* Spacer to push CTA to bottom */}
        <div className="flex-1" />
      </div>

      {/* Fixed CTAs */}
      <div className="shrink-0 bg-secondary px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-group-gap)] pt-[var(--vp-space-stack-md)] space-y-[var(--vp-space-stack-md)]">
        {isSuccess && (
          <>
            <Button
              variant="primary"
              size="48"
              className="w-full"
              onClick={() => router.push("/transfer/entry")}
            >
              Chuyển tiền khác
            </Button>
            <Button
              variant="secondary"
              size="48"
              className="w-full"
              onClick={() => router.push("/")}
            >
              Đóng
            </Button>
          </>
        )}
        {isPending && (
          <Button
            variant="primary"
            size="48"
            className="w-full"
            onClick={() => router.push("/")}
          >
            Đóng
          </Button>
        )}
        {isFailed && (
          <>
            <Button
              variant="primary"
              size="48"
              className="w-full"
              onClick={() => router.push("/transfer/amount?state=filled")}
            >
              Thử lại
            </Button>
            <Button
              variant="secondary"
              size="48"
              className="w-full"
              onClick={() => router.push("/")}
            >
              Đóng
            </Button>
          </>
        )}
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-0 inset-x-0 h-[21px] flex items-end justify-center pb-[var(--vp-space-stack-xs)] pointer-events-none">
        <HomeIndicatorBar />
      </div>
    </div>
  )
}

export default function TransferResultPage() {
  return (
    <React.Suspense fallback={null}>
      <TransferResultContent />
    </React.Suspense>
  )
}

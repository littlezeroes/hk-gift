"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import * as React from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { FaceIdOverlay } from "../activate/_faceid"
import { ChevronLeft, AlertTriangle } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { MOCK_BALANCE, MOCK_PROFIT, formatVND, MOCK_MONTHLY_STATS } from "../data"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* ── Page ─────────────────────────────────────────────────────── */
export default function CancelPage() {
  const router = useRouter()
  const params = useSearchParams()
  const fixtureAuth = params.get("reviewEarn") === "cancel-faceid"
  const [authenticating, setAuthenticating] = React.useState(fixtureAuth)
  const [showDialog, setShowDialog] = React.useState(false)
  const [loading, setLoading] = React.useState(false)

  const { balance } = MOCK_BALANCE

  // Total profit earned
  const totalProfit = MOCK_PROFIT.reduce((sum, y) => sum + y.total, 0)
  // Current month unpaid interest
  const currentMonthInterest = MOCK_MONTHLY_STATS.interestMonth

  // Projected payout = balance + current month interest
  const projectedPayout = balance + currentMonthInterest

  const handleConfirmCancel = () => {
    if (loading) return
    setShowDialog(false)
    setAuthenticating(true)
  }
  React.useEffect(() => {
    if(!authenticating || fixtureAuth)return
    const timer=setTimeout(()=>router.push("/sinhloi/result/cancel?status=processing"),1200)
    return()=>clearTimeout(timer)
  },[authenticating,fixtureAuth,router])

  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <Header hostTypography
        variant="default"
        title="Hủy dịch vụ"
        leading={
          <SurfaceIconButton
            type="button"
            onClick={() => router.back()}
            appearance="round" glyphSize="compact" aria-label="Quay lại"
          >
            <ChevronLeft className="text-foreground" />
          </SurfaceIconButton>
        }
      />

      <div className="flex-1 overflow-y-auto pb-[var(--vp-layout-clearance-action-spacious)]">
        {/* Warning message */}
        <div className="pt-[var(--vp-space-stack-lg)] px-[var(--vp-space-card-padding)]">
          <InformMessage
            hierarchy="secondary"
            icon={<AlertTriangle size={20} className="text-warning" />}
            body={
              <span>
                Sau khi hủy dịch vụ sinh lời:
                <br />• Tiền lời sẽ ngừng được tính
                <br />• Số dư hiện tại sẽ được chuyển về ví
                <br />• Dữ liệu lịch sử vẫn được lưu
                <br />• Bạn có thể đăng ký lại bất kỳ lúc nào
              </span>
            }
          />
        </div>

        {/* Summary section */}
        <div className="pt-[var(--vp-space-section-group-gap)] px-[var(--vp-space-card-padding)]">
          <Section title="TÓM TẮT">
            <ItemList>
              <ItemListItem
                label="Số dư hiện tại"
                metadata={formatVND(balance)}
                divider
              />
              <ItemListItem
                label="Dự kiến nhận về"
                metadata={formatVND(projectedPayout)}
                divider
              />
              <ItemListItem
                label="Lãi tích lũy đã nhận"
                metadata={`+${formatVND(totalProfit)}`}
              />
            </ItemList>
          </Section>
        </div>
      </div>

      {/* Fixed bottom — ButtonGroup */}
      <FixedBottom>
        <ButtonGroup
          layout="horizontal"
          primaryLabel="Xác nhận hủy"
          secondaryLabel="Quay lại"
          primaryProps={{
            intent: "danger",
            isLoading: loading,
            onClick: () => setShowDialog(true),
          }}
          secondaryProps={{
            onClick: () => router.back(),
          }}
        />
      </FixedBottom>

      {/* Home indicator */}
      <div className="absolute bottom-0 inset-x-0 h-[21px] flex items-end justify-center pb-[var(--vp-space-stack-xs)] pointer-events-none">
        <HomeIndicatorBar />
      </div>

      {/* Confirmation dialog */}
      {authenticating && <FaceIdOverlay onFail={() => setAuthenticating(false)} />}
      <Dialog
        open={showDialog}
        onClose={() => setShowDialog(false)}
        type="icon"
        icon={<AlertTriangle size={36} className="text-danger" />}
        title="Bạn chắc chắn muốn hủy?"
        description="Tiền lời sẽ ngừng được tính sau khi hủy. Số dư sẽ được chuyển về ví VinPay."
        primaryLabel="Xác nhận hủy"
        secondaryLabel="Giữ dịch vụ"
        footerProps={{
          primaryProps: {
            intent: "danger",
            onClick: handleConfirmCancel,
          },
          secondaryProps: {
            onClick: () => setShowDialog(false),
          },
        }}
      />
    </div>
  )
}

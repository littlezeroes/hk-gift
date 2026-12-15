"use client"
import { transferBanks as BANKS } from "@core/lib/transfer-banks"


import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import * as React from "react"
import { SaveRecipient } from "../_save-recipient"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronLeft, ChevronDown, Check, Loader2, AlertTriangle } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Button } from "@vsp/design-system/components/base/button/button"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* ── Mock Data ──────────────────────────────────────────────── */
const SAVED_RECIPIENTS = [
  { id: 1, name: "NGUYEN VAN MANH", stk: "19038291832", bank: "Techcombank", bankShort: "TCB", avatar: "NM" },
  { id: 2, name: "TRẦN THỊ LAN", stk: "1023456789", bank: "Vietcombank", bankShort: "VCB", avatar: "TL" },
]


/* ── Bank Logo ──────────────────────────────────────────────── */
function BankLogo({ short, color }: { short: string; color: string }) {
  return (
    <div
      className="w-[32px] h-[32px] rounded-[var(--vp-radius-surface-compact)] flex items-center justify-center shrink-0"
      style={{ backgroundColor: `${color}15` }}
    >
      <span className="text-[10px] font-bold" style={{ color }}>{short}</span>
    </div>
  )
}

/* ── Page ──────────────────────────────────────────────────────── */
function TransferBankContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const state = searchParams.get("state") ?? "default"
  const savedId = searchParams.get("saved")

  const isSaved = state === "saved" || !!savedId
  const isTyping = state === "typing"
  const isAutoDetected = state === "auto-detected"
  const isResolved = state === "resolved" || isSaved
  const isManualBank = state === "manual-bank"
  const isNotFound = state === "not-found"
  const isErrorLookup = state === "error-lookup"
  const isErrorFormat = state === "error-format"

  const savedRecipient = isSaved
    ? SAVED_RECIPIENTS.find((r) => r.id === Number(savedId)) ?? SAVED_RECIPIENTS[0]
    : null

  const getStkValue = () => {
    if (isSaved && savedRecipient) return savedRecipient.stk
    switch (state) {
      case "typing": return "19038"
      case "auto-detected": return "19038291832"
      case "resolved": return "19038291832"
      case "not-found": return "99999999999"
      case "error-lookup": return "19038291832"
      case "error-format": return "123"
      default: return ""
    }
  }

  const getStkError = () => {
    if (isNotFound) return "Số tài khoản không tồn tại"
    if (isErrorFormat) return "Số tài khoản không hợp lệ"
    return undefined
  }

  const getBankValue = () => {
    if (isSaved && savedRecipient) return savedRecipient.bank
    if (isAutoDetected || isResolved || isErrorLookup) return "Techcombank"
    return ""
  }

  const getNameValue = () => {
    if (isSaved && savedRecipient) return savedRecipient.name
    if (isResolved) return "NGUYEN VAN MANH"
    return ""
  }

  const showBankDetected = isAutoDetected || isResolved || isErrorLookup || isSaved
  const showNameResolved = isResolved || isSaved
  const showNameLoading = isAutoDetected
  const canContinue = isResolved || isSaved

  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      <Header hostTypography
        variant="large-title"
        largeTitle="Đến ngân hàng"
        leading={
          <SurfaceIconButton
            type="button"
            onClick={() => router.push("/transfer/entry")}
            appearance="round" glyphSize="compact" aria-label="Quay lại"
          >
            <ChevronLeft className="text-foreground" />
          </SurfaceIconButton>
        }
      />

      <div className="flex-1 overflow-y-auto pb-[var(--vp-layout-clearance-action-spacious)]">
        {/* ── STK Input ── */}
        <div className="pt-[var(--vp-space-stack-xs)]">
          <div className="px-[var(--vp-space-card-padding)]">
            <TextField
              label="Số tài khoản"
              placeholder="Nhập số tài khoản"
              type="text"
              inputMode="numeric"
              value={getStkValue()}
              readOnly
              error={getStkError()}
              helpText={state === "default" ? "Hệ thống sẽ tự nhận diện ngân hàng từ STK" : undefined}
              trailingIcon={
                (isResolved || isAutoDetected) && !isNotFound && !isErrorFormat
                  ? <Check size={16} className="text-success" />
                  : undefined
              }
            />
          </div>
        </div>

        {/* ── Bank Field ── */}
        <div className="pt-[var(--vp-space-stack-lg)]">
          <div className="px-[var(--vp-space-card-padding)]">
            {showBankDetected ? (
              /* Auto-detected bank — show as filled field */
              <div className="w-full min-h-[58px] rounded-[var(--vp-radius-list-group)] border border-border flex items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
                <BankLogo short="TCB" color={BANKS[0].color} />
                <div className="flex flex-col flex-1 min-w-0 gap-[var(--vp-space-detail-gap)]">
                  <span className="text-xs font-normal leading-5 text-foreground-secondary">Ngân hàng</span>
                  <span className="text-sm font-medium leading-5 text-foreground">{getBankValue()}</span>
                </div>
                <Check size={16} className="text-success shrink-0" />
              </div>
            ) : isManualBank ? (
              /* Bank picker open state */
              <div>
                <button
                  type="button"
                  className="w-full min-h-[58px] rounded-[var(--vp-radius-list-group)] border-[1.5px] border-brand-secondary flex items-center gap-[var(--vp-space-item-gap)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]"
                >
                  <div className="flex flex-col flex-1 min-w-0 gap-[var(--vp-space-detail-gap)]">
                    <span className="text-xs font-normal leading-5 text-foreground-secondary">Ngân hàng</span>
                    <span className="text-sm font-medium leading-5 text-foreground-secondary">Chọn ngân hàng</span>
                  </div>
                  <ChevronDown size={16} className="text-foreground-secondary shrink-0" />
                </button>

                {/* Dropdown list */}
                <div className="mt-[var(--vp-space-stack-sm)] bg-background rounded-[var(--vp-radius-list-group)] border border-border overflow-hidden shadow-lg">
                  {BANKS.map((bank) => (
                    <button
                      key={bank.short}
                      type="button"
                      className="w-full flex items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-stack-md)] text-left active:bg-secondary transition-colors border-b border-border last:border-b-0"
                    >
                      <BankLogo short={bank.short} color={bank.color} />
                      <span className="text-[14px] font-medium leading-[20px] text-foreground">{bank.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* Default: bank selector button */
              <button
                type="button"
                className="w-full min-h-[58px] rounded-[var(--vp-radius-list-group)] border border-border flex items-center gap-[var(--vp-space-item-gap)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]"
              >
                <div className="flex flex-col flex-1 min-w-0 gap-[var(--vp-space-detail-gap)]">
                  <span className="text-xs font-normal leading-5 text-foreground-secondary">Ngân hàng</span>
                  <span className="text-sm font-normal leading-5 text-grey-300">Tự động nhận diện</span>
                </div>
                <ChevronDown size={16} className="text-foreground-secondary shrink-0" />
              </button>
            )}
          </div>
        </div>

        {/* ── Name Field ── */}
        <div className="pt-[var(--vp-space-stack-lg)]">
          <div className="px-[var(--vp-space-card-padding)]">
            {showNameLoading ? (
              <div className="w-full min-h-[58px] rounded-[var(--vp-radius-list-group)] border border-border flex items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
                <div className="flex flex-col flex-1 min-w-0 gap-[var(--vp-space-detail-gap)]">
                  <span className="text-xs font-normal leading-5 text-foreground-secondary">Tên người nhận</span>
                  <div className="flex items-center gap-[var(--vp-space-inline-md)]">
                    <Loader2 size={16} className="animate-spin text-foreground-secondary" />
                    <span className="text-sm font-normal leading-5 text-foreground-secondary">Đang xác minh...</span>
                  </div>
                </div>
              </div>
            ) : showNameResolved ? (
              <div className="w-full min-h-[58px] rounded-[var(--vp-radius-list-group)] border border-border flex items-center gap-[var(--vp-space-item-gap)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
                <div className="flex flex-col flex-1 min-w-0 gap-[var(--vp-space-detail-gap)]">
                  <span className="text-xs font-normal leading-5 text-foreground-secondary">Tên người nhận</span>
                  <span className="text-sm font-medium leading-5 text-foreground">{getNameValue()}</span>
                </div>
                <Check size={16} className="text-success shrink-0" />
              </div>
            ) : isErrorLookup ? (
              <div>
                <div className="w-full min-h-[58px] rounded-[var(--vp-radius-list-group)] border border-warning flex items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
                  <AlertTriangle size={20} className="text-warning shrink-0" />
                  <div className="flex flex-col flex-1 min-w-0 gap-[var(--vp-space-detail-gap)]">
                    <span className="text-xs font-normal leading-5 text-foreground-secondary">Tên người nhận</span>
                    <span className="text-sm font-normal leading-5 text-warning">Không thể xác minh tên</span>
                  </div>
                </div>
                <p className="mt-[var(--vp-space-stack-xs)] px-[var(--vp-space-surface-inline-inset)] text-xs font-normal leading-5 text-warning">
                  Không thể xác minh tên. Bạn có muốn tiếp tục?
                </p>
                <div className="mt-[var(--vp-space-stack-md)]">
                  <TextField
                    label="Nhập tên thủ công"
                    placeholder="Nhập tên người nhận"
                    value=""
                    readOnly
                  />
                </div>
              </div>
            ) : (
              <div className="w-full min-h-[58px] rounded-[var(--vp-radius-list-group)] border border-border flex items-center gap-[var(--vp-space-item-gap)] px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-surface-block-inset)]">
                <div className="flex flex-col flex-1 min-w-0 gap-[var(--vp-space-detail-gap)]">
                  <span className="text-xs font-normal leading-5 text-foreground-secondary">Tên người nhận</span>
                  <span className="text-sm font-normal leading-5 text-grey-300">Tự động hiển thị</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Save toggle ── */}
        {(canContinue) && (
          <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
            <SaveRecipient initiallySaved={isSaved} />
          </div>
        )}
      </div>

      {/* ── Fixed CTA ── */}
      <div className="absolute bottom-0 inset-x-0 bg-background px-[var(--vp-space-card-padding)] pb-[var(--vp-layout-home-indicator)] pt-[var(--vp-space-stack-md)]">
        <Button
          variant="primary"
          size="48"
          className="w-full"
          disabled={!canContinue}
          onClick={() => router.push("/transfer/amount?type=bank")}
        >
          Tiếp tục
        </Button>
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-0 inset-x-0 h-[21px] flex items-end justify-center pb-[var(--vp-space-stack-xs)] pointer-events-none">
        <HomeIndicatorBar />
      </div>
    </div>
  )
}

export default function TransferBankPage() {
  return (
    <React.Suspense fallback={null}>
      <TransferBankContent />
    </React.Suspense>
  )
}

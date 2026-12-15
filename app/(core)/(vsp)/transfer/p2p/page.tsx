"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import * as React from "react"
import { RecipientAvatar } from "@vsp/design-system/components/base/avatar/avatar"
import { DestinationBadge } from "@vsp/design-system/components/base/badge/badge"
import { SaveRecipient } from "../_save-recipient"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronLeft, Loader2, Check } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Button } from "@vsp/design-system/components/base/button/button"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* ── Mock Data ──────────────────────────────────────────────── */
const SAVED_RECIPIENTS = [
  { id: 1, name: "PHẠM VĂN NAM", phone: "0983 882 233", avatar: "PN" },
  { id: 2, name: "ĐÀO VĂN NAM", phone: "0901 232 512", avatar: "ĐN" },
]

/* ── Resolved Card ──────────────────────────────────────────── */
function ResolvedCard({ name, phone }: { name: string; phone: string }) {
  return (
    <div className="flex items-center gap-[var(--vp-space-inline-lg)] bg-secondary rounded-[var(--vp-radius-card-medium)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-surface-inline-inset)]">
      <RecipientAvatar size="profile" initials={name.split(" ").map((w) => w[0]).join("").slice(0, 2)} />
      <div className="flex-1 min-w-0">
        <p className="text-[15px] font-semibold leading-[22px] text-foreground">{name}</p>
        <p className="text-[13px] font-normal leading-[18px] text-foreground-secondary">{phone}</p>
      </div>
      <DestinationBadge destination="wallet">
        Ví VSP
      </DestinationBadge>
    </div>
  )
}

/* ── Page ──────────────────────────────────────────────────────── */
function TransferP2PContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const state = searchParams.get("state") ?? "default"
  const savedId = searchParams.get("saved")

  const isSaved = state === "saved" || !!savedId
  const isTyping = state === "typing"
  const isResolving = state === "resolving"
  const isResolved = state === "resolved" || isSaved
  const isNotFound = state === "not-found"
  const isErrorFormat = state === "error-format"

  const getPhoneValue = () => {
    if (isSaved) {
      const saved = SAVED_RECIPIENTS.find((r) => r.id === Number(savedId)) ?? SAVED_RECIPIENTS[0]
      return saved.phone
    }
    switch (state) {
      case "typing": return "0983"
      case "resolving": return "0983 882 233"
      case "resolved": return "0983 882 233"
      case "not-found": return "0999 111 222"
      case "error-format": return "098"
      default: return ""
    }
  }

  const getError = () => {
    if (isNotFound) return "Số điện thoại chưa đăng ký ví VSP"
    if (isErrorFormat) return "Số điện thoại không hợp lệ"
    return undefined
  }

  const savedRecipient = isSaved
    ? SAVED_RECIPIENTS.find((r) => r.id === Number(savedId)) ?? SAVED_RECIPIENTS[0]
    : null

  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      <Header hostTypography
        variant="large-title"
        largeTitle="Đến ví VSP"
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
        {/* ── Saved recipient card (skip input) ── */}
        {isSaved && savedRecipient && (
          <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xs)]">
            <ResolvedCard name={savedRecipient.name} phone={savedRecipient.phone} />
            <p className="text-[13px] font-normal leading-[18px] text-foreground-secondary mt-[var(--vp-space-stack-md)] text-center">
              Người nhận đã lưu — chuyển đến nhập số tiền
            </p>
          </div>
        )}

        {/* ── Phone input ── */}
        {!isSaved && (
          <div className="pt-[var(--vp-space-stack-xs)]">
            <div className="px-[var(--vp-space-card-padding)]">
              <TextField
                label="Số điện thoại"
                placeholder="Nhập số điện thoại"
                type="tel"
                inputMode="numeric"
                maxLength={12}
                value={getPhoneValue()}
                readOnly
                error={getError()}
                helpText={state === "default" ? "Nhập SĐT 10 số để tìm ví VSP" : undefined}
                trailingIcon={
                  isResolved ? <Check size={16} className="text-success" /> : undefined
                }
              />
            </div>
          </div>
        )}

        {/* ── Resolving spinner ── */}
        {isResolving && (
          <div className="flex items-center justify-center gap-[var(--vp-space-inline-md)] pt-[var(--vp-space-section-gap)] px-[var(--vp-space-card-padding)]">
            <Loader2 size={20} className="animate-spin text-foreground" />
            <p className="text-[14px] font-medium leading-[20px] text-foreground-secondary">
              Đang tìm ví VSP...
            </p>
          </div>
        )}

        {/* ── Resolved card ── */}
        {isResolved && !isSaved && (
          <div className="pt-[var(--vp-space-section-gap)] px-[var(--vp-space-card-padding)]">
            <ResolvedCard name="PHẠM VĂN NAM" phone="0983 882 233" />
          </div>
        )}

        {/* ── Save toggle ── */}
        {(isResolved || isSaved) && (
          <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
            <SaveRecipient initiallySaved={isSaved} />
          </div>
        )}

        {/* ── Not found: invite CTA ── */}
        {isNotFound && (
          <div className="flex flex-col items-center pt-[var(--vp-space-section-group-gap)] px-[var(--vp-space-card-padding)]">
            <div className="w-[56px] h-[56px] rounded-full bg-secondary flex items-center justify-center mb-[var(--vp-space-stack-md)]">
              <span className="text-[24px]">?</span>
            </div>
            <p className="text-[14px] font-medium leading-[20px] text-foreground-secondary text-center mb-[var(--vp-space-stack-lg)]">
              Không tìm thấy ví VSP cho số điện thoại này
            </p>
            <Button variant="secondary" size="32">
              Mời đăng ký
            </Button>
          </div>
        )}
      </div>

      {/* ── Fixed CTA ── */}
      <div className="absolute bottom-0 inset-x-0 bg-background px-[var(--vp-space-card-padding)] pb-[var(--vp-layout-home-indicator)] pt-[var(--vp-space-stack-md)]">
        <Button
          variant="primary"
          size="48"
          className="w-full"
          disabled={!isResolved && !isSaved}
          onClick={() => router.push("/transfer/amount?type=p2p")}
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

export default function TransferP2PPage() {
  return (
    <React.Suspense fallback={null}>
      <TransferP2PContent />
    </React.Suspense>
  )
}

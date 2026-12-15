"use client"

import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard";
import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Loader2, Lock } from "lucide-react"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* ── PIN Dots ──────────────────────────────────────────────────── */
function PinDots({ filled, total = 6, error }: { filled: number; total?: number; error?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-[var(--vp-space-inline-lg)]">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`w-[14px] h-[14px] rounded-full transition-colors ${
            error
              ? i < filled
                ? "bg-danger"
                : "border-2 border-danger"
              : i < filled
              ? "bg-foreground"
              : "border-2 border-border"
          }`}
        />
      ))}
    </div>
  )
}

/* ── Page ──────────────────────────────────────────────────────── */
function TransferConfirmContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const state = searchParams.get("state") ?? "review"

  const getPinFilled = () => {
    switch (state) {
      case "pin-typing": return 3
      case "pin-filled": return 6
      case "pin-error": return 0
      case "pin-locked": return 0
      default: return 0
    }
  }

  const isLoading = state === "loading" || state === "pin-filled"
  const isPinError = state === "pin-error"
  const isPinLocked = state === "pin-locked"

  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      {/* Status bar */}
      <div className="w-full shrink-0 h-[44px]" aria-hidden="true" />

      {/* Sheet handle */}
      <div className="w-full flex justify-center py-[var(--vp-space-stack-sm)]">
        <div className="w-9 h-[6px] rounded-full bg-grey-200" />
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Amount */}
        <div className="flex flex-col items-center pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-section-gap)]">
          <p className="text-sm font-normal leading-5 text-foreground-secondary">Số tiền chuyển</p>
          <p className="text-[28px] font-bold leading-[36px] tracking-[-0.3px] text-foreground mt-[var(--vp-space-stack-xs)]">
            100.000đ
          </p>
        </div>

        {/* Confirm detail card */}
        <div className="mx-[var(--vp-space-item-gap)] bg-secondary rounded-[var(--vp-radius-card)] overflow-hidden">
          <div className="px-[var(--vp-space-card-padding-spacious)] py-[var(--vp-space-stack-lg)]">
            <ItemList>
              <ItemListItem
                label="Người nhận"
                metadata="LÊ VĂN HÙNG"
                divider
              />
              <ItemListItem
                label="SĐT"
                metadata="0987 654 321"
                divider
              />
              <ItemListItem
                label="Loại"
                metadata="Ví → Ví"
                divider
              />
              <ItemListItem
                label="Nội dung"
                metadata="Chuyển tiền"
                divider
              />
              <ItemListItem
                label="Phí"
                metadata="Miễn phí"
              />
            </ItemList>
          </div>
        </div>

        {/* PIN section */}
        <div className="pt-[var(--vp-space-section-group-gap)] px-[var(--vp-space-card-padding)]">
          <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)]">
            <div className="w-[36px] h-[36px] rounded-full bg-secondary flex items-center justify-center">
              <Lock size={18} className="text-foreground" />
            </div>
            <p className="text-sm font-semibold leading-5 text-foreground">Nhập mã PIN</p>

            <PinDots filled={getPinFilled()} error={isPinError} />

            {/* Error messages */}
            {isPinError && (
              <p className="text-sm font-normal leading-5 text-danger text-center">
                PIN sai, còn 2 lần thử
              </p>
            )}
            {isPinLocked && (
              <div className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
                <p className="text-sm font-semibold leading-5 text-danger text-center">
                  Tài khoản tạm khóa
                </p>
                <p className="text-sm font-normal leading-5 text-foreground-secondary text-center">
                  Bạn đã nhập sai PIN quá nhiều lần. Vui lòng thử lại sau 30 phút.
                </p>
              </div>
            )}

            {/* Loading spinner */}
            {isLoading && (
              <div className="flex items-center gap-[var(--vp-space-inline-md)]">
                <Loader2 size={20} className="animate-spin text-foreground" />
                <p className="text-sm font-normal leading-5 text-foreground-secondary">Đang xử lý...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Numpad */}
      {!isPinLocked && (
        <div className="shrink-0 pb-[var(--vp-space-section-group-gap)]">
          <Keyboard variant="transfer-pin" onPress={() => {}} onDel={() => {}}
            disabled={isLoading}
          />
        </div>
      )}

      {/* Locked: back to home CTA */}
      {isPinLocked && (
        <div className="shrink-0 px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-group-gap)] pt-[var(--vp-space-stack-md)]">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="w-full h-12 rounded-full bg-foreground text-background font-semibold text-md leading-md"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Loading overlay */}
      {state === "loading" && (
        <div className="absolute inset-0 bg-overlay flex items-center justify-center z-50">
          <div className="flex flex-col items-center gap-[var(--vp-space-stack-md)]">
            <Loader2 size={40} className="animate-spin text-background" />
            <p className="text-md font-semibold leading-6 text-background">Đang xử lý giao dịch...</p>
          </div>
        </div>
      )}

      {/* Home indicator */}
      <div className="absolute bottom-0 inset-x-0 h-[21px] flex items-end justify-center pb-[var(--vp-space-stack-xs)] pointer-events-none">
        <HomeIndicatorBar />
      </div>
    </div>
  )
}

export default function TransferConfirmPage() {
  return (
    <React.Suspense fallback={null}>
      <TransferConfirmContent />
    </React.Suspense>
  )
}

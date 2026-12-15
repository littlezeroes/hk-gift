"use client"

/*
 * NFC — Figma "[Screen] NFC reader v2" 64:214604 (Full) · 88:68173 (NFC riêng)
 * "Bắt đầu quét" mở bottom sheet mô phỏng quét chip bằng timer:
 *   đang quét (2.5s) → thành công (1.2s) → Kiểm tra thông tin.
 * Figma chưa có màn trạng thái quét; sheet dùng [VSP] bottomSheet + FeedbackState.
 */

import { useEffect, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { CheckmarkCircle02Icon, NfcIcon } from "@hugeicons/core-free-icons"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { ASSET, useEkycMode, type EkycMode } from "./shared"

type ScanState = "idle" | "scanning" | "success"

function NfcReader({ entry }: { entry?: EkycMode }) {
  useEkycMode(entry)
  const { go } = useFlow()
  const [scan, setScan] = useState<ScanState>("idle")

  useEffect(() => {
    if (scan === "scanning") {
      const t = window.setTimeout(() => setScan("success"), 2500)
      return () => window.clearTimeout(t)
    }
    if (scan === "success") {
      const t = window.setTimeout(() => go("ekyc-check-info"), 1200)
      return () => window.clearTimeout(t)
    }
  }, [scan, go])

  return (
    <>
      <Screen
        header={<FlowHeader nav="close" variant="large-title" largeTitle="Bổ sung thông tin từ căn cước gắn chíp" />}
        bottom={
          <FixedBottom showHomeIndicator>
            <Button className="w-full" onClick={() => setScan("scanning")}>
              Bắt đầu quét
            </Button>
          </FixedBottom>
        }
      >
        <div className="flex flex-col gap-[var(--vp-space-stack-xl)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-lg)]">
          {/* Video hướng dẫn (Figma: khung video 346×287) */}
          <div className="flex h-[287px] w-full items-end justify-center bg-brand-subtle pb-[var(--vp-space-section-group-gap)]">
            <p className="typo-title-xs text-center text-foreground">Tháo vỏ bọc thẻ &amp; làm sạch bề mặt chip</p>
          </div>

          <div className="flex items-start gap-[var(--vp-space-inline-lg)]">
            <div className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-item-gap-compact)]">
              <p className="typo-title-s text-foreground">iPhone 15 Pro Max</p>
              <p className="typo-body-s text-foreground">
                Vị trí đọc NFC nằm ở mặt lưng điện thoại (vùng được đánh dấu trên hình minh họa).
              </p>
            </div>
            <img
              src={`${ASSET}/nfc-iphone.png`}
              alt="Vị trí NFC ở mặt lưng iPhone"
              width={103}
              height={201}
              className="h-auto w-[103px] shrink-0"
            />
          </div>
        </div>
      </Screen>

      {/* Sheet đặt sau Screen để nằm trên FixedBottom (cùng z-50) */}
      <BottomSheet open={scan !== "idle"} onClose={() => setScan("idle")}>
        <FeedbackState
          aria-live="polite"
          icon={
            <HugeiconsIcon
              icon={scan === "success" ? CheckmarkCircle02Icon : NfcIcon}
              size={64}
              strokeWidth={1.5}
              className={scan === "success" ? "text-foreground-success" : "animate-pulse text-foreground-brand"}
            />
          }
          title={scan === "success" ? "Quét thành công" : "Đang quét chip"}
          description={
            scan === "success"
              ? "Đã đọc thông tin từ căn cước gắn chíp"
              : "Áp căn cước gắn chíp vào vùng NFC ở mặt lưng điện thoại và giữ yên đến khi hoàn tất"
          }
        />
      </BottomSheet>
    </>
  )
}

export function NfcFull() {
  return <NfcReader />
}
export function NfcOnly() {
  return <NfcReader entry="nfc" />
}

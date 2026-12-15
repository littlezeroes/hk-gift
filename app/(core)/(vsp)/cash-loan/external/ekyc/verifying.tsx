"use client"

/*
 * Đang xác thực — Figma "Status Screen" 64:214546 (Full) · 64:214613 (OCR riêng)
 * Sau ~2.5s (mô phỏng) → nhánh YES: Full đi NFC, OCR riêng đi Kiểm tra thông tin.
 * Nhánh NO ("Các lỗi xác thực") là flow riêng, không thuộc section này.
 */

import { useEffect } from "react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { ASSET, nextAfterOcr, useEkycMode } from "./shared"

export function Verifying() {
  const mode = useEkycMode()
  const { go } = useFlow()

  useEffect(() => {
    const t = window.setTimeout(() => go(nextAfterOcr(mode)), 2500)
    return () => window.clearTimeout(t)
  }, [go, mode])

  return (
    <Screen header={<Header hostTypography showNavigationBar={false} />} bodyClassName="flex items-center justify-center pb-[calc(var(--vp-space-section-break)_+_var(--vp-space-stack-xs))]">
      <FeedbackState
        variant="status"
        icon={<img src={`${ASSET}/verifying.gif`} alt="" width={200} height={200} className="size-[200px] object-cover" />}
        title="Đang xác thực"
        description="Chúng tôi đang xác thực và đối chiếu với thông tin của bạn. Vui lòng chờ trong giây lát"
        aria-live="polite"
      />
    </Screen>
  )
}

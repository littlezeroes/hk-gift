"use client"

// Figma B59vkwL2oTi5tjhBfNij3p — khung chung cho "[VSP] Status Screen" (64:367905):
//   Header trống (status bar + nav 56) → gap 80 → Illustration 200 + title/desc → [VSP] fixedBottom 1 nút.
import Image from "next/image"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Screen } from "../_kit/screen"

export const ASSET = "/cash-loan/external/trang-thai"

export function StatusResult({
  illustration,
  title,
  description,
  actionLabel,
  onAction,
}: {
  illustration: string
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}) {
  return (
    <Screen
      header={<Header hostTypography />}
      bottom={
        <FixedBottom showHomeIndicator>
          <Button variant="primary" size="48" className="w-full" onClick={onAction}>
            {actionLabel}
          </Button>
        </FixedBottom>
      }
    >
      {/* Figma: Container bắt đầu ở y=180 (Header 100 + gap 80). VSP Header cao 110 → pt 70. */}
      <FeedbackState
        variant="status"
        className="pt-[calc(var(--vp-space-section-display-gap)_+_var(--vp-space-detail-stack))] [&_h3]:whitespace-pre-line"
        icon={<Image src={illustration} alt="" width={200} height={200} className="size-[200px] object-contain" />}
        title={title}
        description={description}
      />
    </Screen>
  )
}

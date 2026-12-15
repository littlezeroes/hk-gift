"use client"

/*
 * Màn lỗi dùng chung — instance "[VSP] Status Screen" (64:367905) trong section "Error" (314:138273)
 * Figma B59vkwL2oTi5tjhBfNij3p. Mọi màn lỗi cùng khung:
 *   [VSP] Header (nút X đóng) → gap 80 → Illustration 200×200 → gap 32 → Title/L + Body/M (gap 10, px 32)
 *   [VSP] fixedBottom + buttonGroup 1 nút primary.
 * Map VSP DLS: Header → <Header>, khối giữa → <FeedbackState variant="status">, CTA → <FixedBottom> + <Button>.
 */

import Image from "next/image"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"

export const ERROR_IMG_BASE = "/cash-loan/external/errors"

export interface ErrorConfig {
  /** mã lỗi backend, chỉ để tra cứu */
  code: string
  /** file trong public/cash-loan/external/errors/ */
  image: string
  title: string
  /** xuống dòng bằng "\n" như Figma */
  description: string
  ctaLabel: string
  /** id màn CTA đi tới */
  ctaTo: string
}

export function ErrorScreen({ config }: { config: ErrorConfig }) {
  const { go } = useFlow()
  const exit = () => go("onboarding-intro")

  return (
    <Screen
      header={<FlowHeader nav="close" onNav={exit} />}
      bottom={
        <FixedBottom showHomeIndicator>
          <Button variant="primary" size="48" className="w-full" onClick={() => go(config.ctaTo)}>
            {config.ctaLabel}
          </Button>
        </FixedBottom>
      }
      bodyClassName="pt-[calc(2_*_var(--vp-space-section-break))]"
    >
      <FeedbackState
        variant="status"
        // Figma: mô tả Foreground/Secondary, giữ xuống dòng của Figma
        className="[&_p]:whitespace-pre-line [&_p]:text-foreground-secondary"
        icon={
          <Image
            src={`${ERROR_IMG_BASE}/${config.image}`}
            alt=""
            width={200}
            height={200}
            className="h-[200px] w-[200px] object-contain"
            priority
          />
        }
        title={config.title}
        description={config.description}
      />
    </Screen>
  )
}

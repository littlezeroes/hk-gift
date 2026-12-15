"use client"

import { useRouter } from "next/navigation"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { useDC } from "../../_ui"
import { ART, BottomCta, Screen, StatusHeader } from "./_shared"

/* [VSP] Status Screen — Header → 80px → illustration 200 + title/desc → fixedBottom */
export function StatusScreen({ image, title, description, cta, to, toState }: {
  image: string
  title: string
  description: string
  cta: string
  to: string
  /** ?state= for the destination (e.g. home card state) */
  toState?: string
}) {
  const router = useRouter()
  const { href } = useDC()
  return (
    <Screen>
      <StatusHeader />
      <FeedbackState
        variant="status"
        className="mt-[calc(2_*_var(--vp-space-section-break))] pb-[var(--vp-layout-clearance-action-spacious)] [&_h3]:whitespace-pre-line"
        icon={<img src={ART + image} alt="" width={200} height={200} decoding="async" fetchPriority="high" className="size-[200px] object-contain" />}
        title={title}
        description={description}
      />
      <BottomCta label={cta} onClick={() => router.push(href(to, toState ? { state: toState } : {}))} />
    </Screen>
  )
}

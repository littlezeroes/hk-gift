"use client"

import { useParams } from "@registry/lib/preview-navigation"
import { Suspense } from "react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { HeaderBack, HomeIndicator, PhoneShell } from "../../_ui"
import { findFaq } from "../../_faq"
import { useInsuranceHost } from "../../_host"

/* Figma 4:20692 "Chi tiết FAQ": Header Default "Chi tiết" (chevron back),
   [VSP] Section v2 (py 16, slot inset 22, gap 16): câu hỏi Title/M + câu trả lời Body/S; fixedBottom chỉ có Home Indicator.
   Mở từ dòng câu hỏi ở tab Hỏi đáp (3:22720); back về tab Hỏi đáp. */

function FaqDetail() {
  const host = useInsuranceHost()
  const { id } = useParams<{ id: string }>()
  const item = findFaq(id)
  const back = () => host.go("/insurance?tab=faq")

  return <PhoneShell>
    <Header hostTypography variant="default" showStatusBar={host.statusBar} title="Chi tiết" leading={<HeaderBack onClick={back} />} />
    <main className="flex-1 overflow-y-auto">
      {item
        ? <div className="px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-lg)] text-foreground">
          <p className="typo-title-m">{item.q}</p>
          <p className="typo-body-s whitespace-pre-line">{item.a}</p>
        </div>
        : <EmptyState emptyKind="search" className="pt-[var(--vp-space-section-display-gap)]" title="Không tìm thấy câu hỏi" description="Câu hỏi không tồn tại hoặc đã được cập nhật" actionLabel="Về Hỏi đáp" actionProps={{ onClick: back }} />}
    </main>
    <HomeIndicator />
  </PhoneShell>
}

export default function FaqDetailPage() {
  return <Suspense><FaqDetail /></Suspense>
}

"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import { useParams } from "next/navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { ChevronLeft, Check } from "../../../../_icons"
import { PROGRAMS } from "../data"
import { DetailPage, DetailHero, TicketCard, DetailBlock, Steps, useBack } from "../../detail-kit"

export default function ProgramDetail() {
  const { id } = useParams<{ id: string }>()
  const back = useBack()
  const program = PROGRAMS.find(item => item.id === id)
  return <DetailPage id="program">
    {!program && <Header hostTypography title="Chi tiết chương trình" leading={<Button variant="secondary" size="32" className="size-[44px] p-0 [&>span:first-child]:hidden" aria-label="Quay lại" onClick={back}><ChevronLeft size={22} /></Button>} />}
    {!program ? <FeedbackState title="Không tìm thấy chương trình" description="Chương trình này không còn trong danh sách." actionLabel="Về trang chủ" actionProps={{ onClick: back }} /> : <>
      {/* Khuôn chi tiết chung (detail-kit): hero cảnh GSM · vé răng cưa (mức thưởng lớn) · khối trắng. Thứ tự nội dung theo Confluence 15/10. */}
      <DetailHero bg={driverAsset(`/driver-care/visuals/gsm-reward-emotion/${program.id}.webp`) ?? ""} alt={program.title} />
      <TicketCard title={program.title} value={program.reward} desc={program.sub} titleId="program-title" info={[[program.rewardLabel, program.reward], ["Thời gian áp dụng", program.period]]} />
      <DetailBlock title="Điều kiện chương trình" id="terms-title">
        <ul className="flex flex-col gap-[var(--vp-space-stack-md)]">{program.conditions.map(condition => <li key={condition} className="flex items-start gap-[var(--vp-space-inline-md)] typo-body-s text-foreground-secondary"><Check size={16} className="mt-[var(--vp-space-detail-gap)] shrink-0 text-foreground-brand" /><span>{condition}</span></li>)}</ul>
      </DetailBlock>
      <DetailBlock title="Cách nhận thưởng" id="steps-title"><Steps items={program.steps.map(description => ({ description }))} /></DetailBlock>
    </>}
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto" />
  </DetailPage>
}

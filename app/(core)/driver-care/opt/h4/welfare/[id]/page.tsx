"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import { useParams } from "next/navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { ChevronLeft, Check, FileText, Headset } from "../../../../_icons"
import { WELFARE, welfareArt } from "../data"
import { DetailPage, DetailHero, TicketCard, DetailBlock, useBack } from "../../detail-kit"

// Hotline minh hoạ, chờ HR chốt kênh hỗ trợ.
const HOTLINE = "1900 2088"

export default function WelfareDetail() {
  const { id } = useParams<{ id: string }>()
  const item = WELFARE.find(w => w.id === id)
  const [support, setSupport] = React.useState(false)
  const [sent, setSent] = React.useState(false)
  const goHome = useBack()
  return <DetailPage id="welfare">
    {!item ? <>
      <Header hostTypography title="Bảo hiểm & phúc lợi" leading={<Button variant="secondary" size="32" className="size-[44px] p-0 [&>span:first-child]:hidden" aria-label="Quay lại" onClick={goHome}><ChevronLeft size={22} /></Button>} />
      <FeedbackState title="Không tìm thấy quyền lợi" description="Quyền lợi này không còn trong danh sách." actionLabel="Về trang chủ" actionProps={{ onClick: goHome }} />
    </> : <>
      {/* Khuôn chi tiết chung (detail-kit): hero cảnh GSM · vé (tiêu đề + mô tả) · mỗi nhóm chính sách là 1 khối trắng */}
      <DetailHero bg={driverAsset(welfareArt(item.id)) ?? ""} alt={item.title} />
      <TicketCard title={item.title} desc={item.sub} titleId="welfare-title" />
      {item.sections.map((section, i) => <DetailBlock key={section.title} title={section.title} id={`welfare-section-${i}`}>
        <ul className="flex flex-col gap-[var(--vp-space-stack-md)]">{section.items.map(text => <li key={text} className="flex items-start gap-[var(--vp-space-inline-md)] typo-body-s text-foreground-secondary"><Check size={16} className="mt-[var(--vp-space-detail-gap)] shrink-0 text-foreground-brand" /><span>{text}</span></li>)}</ul>
      </DetailBlock>)}
    </>}
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">{item && <Button variant="primary" size="48" className="w-full" onClick={() => { setSent(false); setSupport(true) }}>Liên hệ hỗ trợ</Button>}</FixedBottom>
    <BottomSheet open={support} onClose={() => setSupport(false)} title="Liên hệ hỗ trợ" className="max-w-[390px]">
      {sent ? <div role="status" className="flex flex-col gap-[var(--vp-space-stack-lg)] pb-[var(--vp-space-section-gap)]">
        <p className="typo-body-m">Đã gửi yêu cầu hỗ trợ về <strong>{item?.title}</strong>. Nhân viên sẽ liên hệ lại với bạn trong giờ làm việc.</p>
        <Button variant="secondary" size="48" onClick={() => setSupport(false)}>Đóng</Button>
      </div> : <div className="flex flex-col pb-[var(--vp-space-section-gap)]">
        <ItemListItem prefixType="avatar" label="Gửi yêu cầu hỗ trợ" sublabel="Nhân viên sẽ gọi lại cho bạn" showChevron divider onPress={() => setSent(true)} prefix={<FileText size={22} className="text-foreground-brand" />} />
        <a href={`tel:${HOTLINE.replace(/\s/g, "")}`} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-8">
          <ItemListItem prefixType="avatar" label={`Gọi hotline ${HOTLINE}`} sublabel="Hỗ trợ 24/7" showChevron prefix={<Headset size={22} className="text-foreground-brand" />} />
        </a>
      </div>}
    </BottomSheet>
  </DetailPage>
}

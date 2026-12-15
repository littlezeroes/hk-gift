"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { useDC } from "../../../_ui"
import { personaOf } from "../../../_persona"
import { reached } from "../../../_content"
import { VOUCHER_DETAILS } from "./details"
import { useBack } from "../detail-kit"
import { useVinClubConsent } from "./consent"

export function ExternalPreview({ kind }: { kind: "entry" | "summary" }) {
  const sp = useSearchParams(), router = useRouter(), back = useBack()
  const { tier, phase, href } = useDC()
  const consent = useVinClubConsent()
  const eligible = sp.get("eligible") !== "false"
  const entry = kind === "entry"
  const rank = personaOf(tier, sp.get("persona")).rank
  const showBanner = VOUCHER_DETAILS.some(v => v.cat === "an-uong" && v.uses !== 0 && reached(phase, v.from)) && eligible && sp.get("onTrip") !== "true" && sp.get("offers") !== "empty"
  const count = VOUCHER_DETAILS.filter(v => v.uses !== 0 && reached(phase, v.from)).length
  return <main className="mx-auto max-w-[390px] min-h-screen bg-sub-primary text-foreground pb-[calc(var(--vp-layout-clearance-action)_+_var(--vp-space-item-gap-compact))]">
    <Header hostTypography title={entry ? "Green SM Driver" : "Tổng kết ca"} leading={<Button variant="secondary" size="32" aria-label="Quay lại" onClick={back}><ChevronLeft size={22} /></Button>} />
    <section className="px-[var(--vp-space-card-padding)]">
      <h1 className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-l">{entry ? "Chào bạn, chúc một ngày thuận lợi" : "Bạn đã hoàn thành ca hôm nay"}</h1>
      <p className="pb-[var(--vp-space-stack-md)] typo-body-s text-foreground-secondary">Màn minh họa của team {entry ? "Green SM Driver" : "Thu nhập / Tổng kết ca"}. Nội dung và bố cục cần phối hợp với team phụ trách.</p>
      {!entry && <div className="rounded-28 bg-background p-[var(--vp-space-card-padding)]"><p className="typo-caption-m text-foreground-secondary">Thu nhập trong ca · Dữ liệu minh họa</p><p className="pt-[var(--vp-space-stack-sm)] typo-heading-m">650.000đ</p><p className="pt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">12 chuyến hoàn thành</p></div>}
      {(entry || showBanner) && <div className="mt-[var(--vp-space-section-gap)] rounded-28 bg-background p-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-md)]">
        <img src="/driver-care/visuals/gsm-voucher-icons/voucher-stack.webp" alt="" className="h-[100px] w-[140px] object-contain" />
        <h2 className="typo-title-m">{entry ? "Ưu đãi dành riêng cho tài xế" : "Nghỉ một chút, dùng ưu đãi ăn uống"}</h2>
        <p className="typo-body-s text-foreground-secondary">{entry ? eligible ? `Quyền lợi hạng ${rank}: ${count} ưu đãi đang chờ bạn dùng.` : "Khám phá quyền lợi dành cho bạn trên Driver Care." : "Bạn có ưu đãi ăn uống có thể dùng sau ca. Xem điều kiện và điểm áp dụng trước khi sử dụng."}</p>
        <Button variant="primary" className="w-full" onClick={() => entry ? router.push( `${href("/driver-care/opt/h4", { vc: eligible ? "" : "locked", lv: eligible ? "l2" : "l0", focus: "offers" })}#offers`) : consent.go(href("/driver-care/opt/h4/voucher", { sub: "an-uong", state: "", group: "category" }))}>{entry ? "Mở Driver Care" : "Dùng ưu đãi"}<ChevronRight size={18} /></Button>
      </div>}
      {!entry && !showBanner && <p className="pt-[var(--vp-space-section-gap)] typo-body-s text-foreground-secondary">Chưa có gợi ý ưu đãi trong ca này.</p>}
    </section>
    {consent.sheet}
    <FixedBottom showHomeIndicator className="mx-auto max-w-[390px]" />
  </main>
}

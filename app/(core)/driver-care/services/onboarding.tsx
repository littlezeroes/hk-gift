"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, Check, ArrowUpRight } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { useDC } from "../_ui"
import { rankVisual } from "../rank-config"
import { SERVICE_INTROS, type ServiceKey } from "./content"

export function ServiceOnboarding({ service }: { service: ServiceKey }) {
  const router = useRouter()
  const { href, tier, lv, state } = useDC()
  const [showDetails, setShowDetails] = useState(false)
  const content = SERVICE_INTROS[service]
  const visual = rankVisual(tier)
  const needsAccount = lv !== "l2" && service !== "loan" && service !== "insurance"
  const proceed = () => {
    if (service === "loan") return setShowDetails(true)
    router.push(href(needsAccount ? (lv === "l0" ? "/driver-care/activate" : "/driver-care/ekyc") : content.next!, { from: service, state }))
  }
  return <main data-service-onboarding={service} className="relative mx-auto min-h-dvh w-full max-w-[390px] bg-background text-foreground pb-[calc(3_*_var(--vp-space-section-break-spacious))]">
    <Header hostTypography title={content.name} leading={<TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => router.push(href("/driver-care/opt/h4"))}><ChevronLeft size={24} /></TextButton>} />
    <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
      <div className="relative isolate h-[172px] overflow-hidden rounded-28 bg-brand-subtle flex items-center justify-center">
        <div aria-hidden="true" className="absolute size-[240px] rounded-full ring-[32px] ring-background/40 -right-[80px] -top-[108px]" />
        <div aria-hidden="true" className="absolute size-[128px] rounded-full bg-background/40 -left-[var(--vp-space-section-break)] -bottom-[calc(var(--vp-space-section-break-spacious)_+_var(--vp-space-stack-xs))]" />
        <img decoding="async" src={driverAsset(visual.financeIcons[service])} alt="" className="relative size-[144px] object-contain" />
        <span className="absolute left-[var(--vp-space-card-padding)] top-[var(--vp-space-stack-lg)] typo-caption-s text-foreground-brand">DRIVER CARE</span>
        <ArrowUpRight aria-hidden="true" className="absolute bottom-[var(--vp-space-stack-lg)] right-[var(--vp-space-card-padding)] text-foreground-brand" size={20} />
      </div>
      <h1 className="typo-title-xl whitespace-pre-line pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">{content.title}</h1>
      <p className="typo-body-s text-foreground-secondary">{content.description}</p>
    </section>
    <section aria-label={`Tìm hiểu ${content.name}`} className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] flex flex-col gap-[var(--vp-space-stack-lg)]">
      {content.benefits.map(([title, description]) => <div key={title} className="flex gap-[var(--vp-space-inline-lg)]">
        <span className="mt-[var(--vp-space-detail-gap)] size-[28px] shrink-0 rounded-full bg-brand-subtle text-foreground-brand flex items-center justify-center"><Check size={16} /></span>
        <div><h2 className="typo-title-xs">{title}</h2><p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-xs)]">{description}</p></div>
      </div>)}
      <p className="typo-caption-s text-foreground-secondary rounded-14 bg-secondary p-[var(--vp-space-card-padding-compact)]">{content.note}</p>
    </section>
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">
      {needsAccount && <p className="typo-caption-s text-foreground-secondary mb-[var(--vp-space-stack-sm)]">{lv === "l0" ? "Kích hoạt VinPay để tiếp tục sử dụng dịch vụ." : "Xác thực tài khoản để tiếp tục sử dụng dịch vụ."}</p>}
      <Button variant="primary" size="48" className="w-full" onClick={proceed}>{needsAccount ? (lv === "l0" ? "Kích hoạt VinPay" : "Xác thực tài khoản") : content.cta}</Button>
    </FixedBottom>
    <BottomSheet open={showDetails} onClose={() => setShowDetails(false)} title="Trước khi quyết định vay">
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] py-[var(--vp-space-stack-lg)]">
        <p className="typo-body-s">Hãy kiểm tra lãi suất, toàn bộ phí, lịch trả nợ và điều kiện tất toán sớm trong đề nghị của đối tác.</p>
        <p className="typo-body-s text-foreground-secondary">Dịch vụ chưa mở đăng ký trong bản xem trước này. Chưa có hạn mức hoặc đề nghị vay được cấp cho bạn.</p>
        <Button variant="secondary" className="w-full" onClick={() => setShowDetails(false)}>Đã hiểu</Button>
      </div>
    </BottomSheet>
  </main>
}

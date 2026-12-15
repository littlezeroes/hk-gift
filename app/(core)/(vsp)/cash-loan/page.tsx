"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { CalendarCheckIn01Icon, CheckmarkBadge01Icon, PercentCircleIcon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"

const benefits = [
  { icon: CheckmarkBadge01Icon, title: "Không cần chứng minh thu nhập", description: "Chỉ cần căn cước, tiền về sau vài phút" },
  { icon: PercentCircleIcon, title: "0đ lãi khoản vay dưới 3 triệu", description: "Đủ xoay tiền sửa xe, đóng tiền nhà. Áp dụng cho bác tài đủ điều kiện" },
  { icon: CalendarCheckIn01Icon, title: "Dư tiền lúc nào, trả lúc đó", description: "Tất toán bất kỳ lúc nào, không phải chờ tới kỳ" },
]

export default function CashLoanOnboarding() {
  const router = useRouter()
  const [consent, setConsent] = useState(false)
  return (
    <main data-brand="gsm" className="relative mx-auto min-h-dvh max-w-[430px] bg-background text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[310px] bg-gradient-to-b from-brand-subtle to-background" />
      <Header hostTypography className="relative !bg-transparent" leading={<IconButton icon="close" label="Đóng" shape="circle" onClick={() => router.push('/driver-care/home?brand=gsm')} />} />
      <div className="relative px-[var(--vp-space-screen-inset)]">
        <div className="relative h-[150px] w-full">
          <Image src="/cash-loan/greensm-driver.png" alt="Tài xế GreenSM cầm điện thoại bên xe điện" fill priority sizes="(max-width: 430px) 100vw, 398px" className="object-contain" />
        </div>
      </div>
      {/* Tiêu đề lớn nằm dưới ảnh hero — khối large title của Header DLS (không lặp status bar / nav). */}
      <Header hostTypography variant="large-title" showStatusBar={false} showNavigationBar={false} background={false} className="relative pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-xs)]" largeTitle="Bác tài cần tiền, vài phút có liền" />
      <section className="relative px-[var(--vp-space-screen-inset)] pb-[var(--vp-layout-clearance-loan-onboarding)]">
        <div className="rounded-28 bg-background p-[var(--vp-space-card-padding)] shadow-[var(--shadow-soft)]">
          {benefits.map(({icon, title, description}, index) => (
            <div key={title} className={`flex items-start gap-[var(--vp-space-inline-lg)] ${index ? 'pt-[var(--vp-space-stack-xl)]' : ''}`}>
              <span className="flex size-[40px] shrink-0 items-center justify-center rounded-8 bg-brand-subtle text-foreground-brand"><HugeiconsIcon icon={icon} size={24} strokeWidth={1.5} color="currentColor" /></span>
              <div className="min-w-0"><h2 className="typo-title-s">{title}</h2><p className="typo-body-s pt-[var(--vp-space-stack-xs)] text-foreground-secondary">{description}</p></div>
            </div>
          ))}
        </div>
      </section>
      <FixedBottom showHomeIndicator className="!left-1/2 !right-auto w-full max-w-[430px] -translate-x-1/2">
        <div className="flex items-start gap-[var(--vp-space-inline-lg)] pb-[var(--vp-space-stack-xl)]">
          <Checkbox id="loan-sharing-consent" checked={consent} onChange={setConsent} aria-label="Đồng ý chia sẻ dữ liệu cá nhân" />
          <label htmlFor="loan-sharing-consent" className="typo-body-xs text-foreground-secondary">Tôi đồng ý với các điều khoản, điều kiện cho phép <span className="text-foreground-brand">GreenSM chia sẻ dữ liệu cá nhân với VinPay</span> để đăng ký ví VinPay và sử dụng các dịch vụ.</label>
        </div>
        <Button variant="primary" className="w-full" disabled={!consent} onClick={() => router.push('/driver-care/home/quy-du-phong?brand=gsm')}>Khám phá ngay</Button>
      </FixedBottom>
    </main>
  )
}

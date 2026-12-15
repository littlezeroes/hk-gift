"use client"

import { useRouter } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft02Icon, ArrowRight01Icon, Clock03Icon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { useDC } from "../../../_ui"
import { ART, ONBOARDING, Screen } from "../_shared"
import { CARD_STATES, LoanCard, type CardState } from "../_loan-card"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * Figma 156:48523 · Danh sách khoản vay ("Quản lý khoản vay") — card = [Component] Thanh toán dư nợ 217:46761.
 * ?state=<card state> picks one of the 11 card variants (default chua-den-han).
 * 64:214685 (older "Vay nhanh" home, "Chưa hoàn thành" column) is covered by ?state=cho-hoan-tat.
 * Geometry: header 196 (title block px22) · sheet top 235, radius 28, pt22 · Section v2 slot px10 (card 370) · footer section py24 px10.
 */
export default function Page() {
  const router = useRouter()
  const { href, state } = useDC()
  const card: CardState = state in CARD_STATES ? (state as CardState) : "chua-den-han"
  const onCta = card === "cho-hoan-tat" ? () => router.push(href("/driver-care/vay-nhanh/hop-dong/ky-hop-dong")) : undefined
  return (
    <Screen className="bg-brand">
      <img src={ART + "home-header.webp"} alt="" aria-hidden="true" width={390} height={257} decoding="async" fetchPriority="high" className="absolute inset-x-0 top-0 h-[257px] w-full object-cover" />
      <Header hostTypography variant="large-title" className="relative bg-transparent pl-0 [&_p]:whitespace-pre-line [&>div:last-child]:px-[var(--vp-space-screen-inset)] [&>div:nth-child(2)]:pl-[var(--vp-space-inline-sm)]"
        leading={<button type="button" aria-label="Quay lại" onClick={() => router.push(href(ONBOARDING))} className="flex h-[44px] items-center pl-[var(--vp-space-inline-md)] pr-[var(--vp-space-card-padding-compact)] text-foreground"><HugeiconsIcon icon={ArrowLeft02Icon} size={24} strokeWidth={1.5} /></button>}
        largeTitle="Quản lý khoản vay" description={"Gói vay dành riêng cho\ntài xế GreenSM"} />
      <div className="relative mt-[var(--vp-space-section-break)] min-h-[calc(100dvh-235px)] rounded-t-[var(--vp-radius-card)] bg-background pt-[var(--vp-space-card-padding-spacious)] pb-[var(--vp-layout-clearance-stacked-actions)]">
        <section className="px-[var(--vp-space-surface-block-inset)]">
          <LoanCard state={card} onCta={onCta} />
        </section>
        <section className="flex flex-col gap-[var(--vp-space-section-gap)] px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-section-gap)]">
          <p className="px-[var(--vp-space-card-padding-compact)] typo-body-xs text-foreground-tertiary">Khoảng vay nhanh được cung cấp và chi trách nhiệm bởi<br />Tổ chức Tài chính. GSM là giải pháp nền trảng </p>
          <button type="button" className="flex w-full items-center gap-[var(--vp-space-inline-lg)] p-[var(--vp-space-card-padding-compact)] text-left">
            <HugeiconsIcon icon={Clock03Icon} size={24} strokeWidth={1.5} className="shrink-0 text-foreground" />
            <span className="flex-1 typo-title-s-subtle text-foreground truncate">Lịch sử khoản vay</span>
            <HugeiconsIcon icon={ArrowRight01Icon} size={20} strokeWidth={1.5} className="shrink-0 text-foreground-tertiary" />
          </button>
        </section>
      </div>
      <div aria-hidden="true" className="fixed bottom-0 inset-x-0 z-40 mx-auto h-[119px] max-w-[390px] bg-gradient-to-b from-transparent to-background to-90%" />
      <GlassBar className="bottom-[37px] bg-background shadow-[var(--shadow-sheet),var(--shadow-sheet)]" activeItem="loan" items={[
        { value: "loan", label: "Khoản vay", icon: <img src={ART + "nav-loan.svg"} alt="" width={20} height={22} decoding="async" /> },
        { value: "tx", label: "Giao dịch", icon: <img src={ART + "nav-tx.svg"} alt="" width={22} height={22} decoding="async" /> },
        { value: "faq", label: "Hỏi đáp", icon: <img src={ART + "nav-help.svg"} alt="" width={22} height={22} decoding="async" /> },
      ]} />
      <div aria-hidden="true" className="fixed bottom-0 inset-x-0 z-50 mx-auto max-w-[390px] h-[21px] flex items-center justify-center">
        <HomeIndicatorBar />
      </div>
    </Screen>
  )
}

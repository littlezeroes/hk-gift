"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — 1746:92007 "[Screen] Vay nhanh - 4 bước"
 * Thẻ bước: [Component] Thẻ bước - Vay nhanh 1746:92312..92315 (DS chưa có, ghép từ token + [VSP] Image).
 * CTA "Bắt đầu" → Flow shape "Đủ điều kiện vay?": YES → offering-main · NO → onboarding-ineligible.
 */

import { useRef, useState } from "react"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { cn } from "@core/lib/utils"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader, LargeTitle } from "../_kit/ui"
import { ASSET } from "./_shared"

const STEPS = [
  { label: "Bước 1", title: "Kiểm tra điều kiện vay", img: "step-1.png", tone: "brand" },
  { label: "Bước 2", title: "Xác thực CCCD, mở Ví Vinpay", desc: "Chỉ đối với bác tài chưa có Ví Vinpay", img: "step-2.png", tone: "info" },
  { label: "Bước 3", title: "Bổ sung thông tin và ký hợp đồng bằng OTP", img: "step-3.png", tone: "brand" },
  { label: "Bước 4", title: "Chờ duyệt & nhận giải ngân", img: "step-4.png", tone: "brand" },
] as const

const USPS = [
  { img: "usp-card.png", lines: ["Thủ tục", "100% online"] },
  { img: "usp-0.png", lines: ["Lãi 0%*", "vay đến 3tr"] },
  { img: "usp-calendar.png", lines: ["Chủ động", "tất toán"] },
]

export function OnboardingSteps() {
  const { go } = useFlow()
  const [active, setActive] = useState(0)
  const rail = useRef<HTMLDivElement>(null)

  const onScroll = () => {
    const el = rail.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    const step = card ? card.offsetWidth + 10 : 252
    setActive(Math.max(0, Math.min(STEPS.length - 1, Math.round(el.scrollLeft / step))))
  }

  return (
    <Screen
      header={
        <FlowHeader title="Vay nhanh VinPay" />
      }
      bottom={
        <FixedBottom showHomeIndicator>
          <Button className="w-full" onClick={() => go("offering-main")}>Bắt đầu</Button>
        </FixedBottom>
      }
    >
      {/* Section - Hero */}
      <div className="flex items-center pr-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)]">
        <LargeTitle
          className="min-w-0 flex-1 [&>div]:pb-0"
          title={
            <>
              Đăng ký đơn giản
              <br />
              <span className="text-foreground-brand">Nhận tiền liền tay</span>
            </>
          }
        />
        <div className="size-[88px] shrink-0 overflow-hidden">
          <img src={`${ASSET}/steps-hero.png`} alt="" className="size-full scale-[1.19] object-contain" />
        </div>
      </div>

      {/* Section - 4 bước: carousel lướt ngang */}
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-section-gap)]">
        <div
          ref={rail}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory gap-[var(--vp-space-item-gap-compact)] overflow-x-auto scroll-px-[var(--vp-space-screen-inset)] px-[var(--vp-space-screen-inset)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {STEPS.map((s) => (
            <div
              key={s.label}
              className={cn(
                "flex w-[242px] shrink-0 snap-start flex-col items-center gap-[var(--vp-space-stack-sm)] rounded-20 p-[var(--vp-space-card-padding-compact)]",
                s.tone === "info" ? "bg-info-subtle" : "bg-brand-subtle",
              )}
            >
              <p className="typo-title-xs w-full text-foreground-brand-secondary">{s.label}</p>
              <div className="flex h-[92px] w-full flex-col gap-[var(--vp-space-stack-xs)]">
                <p className="typo-title-m text-foreground">{s.title}</p>
                {"desc" in s ? <p className="typo-body-xs text-foreground-tertiary">{s.desc}</p> : null}
              </div>
              <img src={`${ASSET}/${s.img}`} alt="" className="size-[124px] object-contain" />
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-[var(--vp-space-inline-md)]" aria-hidden>
          {STEPS.map((s, i) => (
            <span key={s.label} className={cn("size-[8px] rounded-full", i === active ? "bg-brand" : "bg-tertiary")} />
          ))}
        </div>
      </div>

      {/* Section - Lợi ích */}
      <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)]">
        <div className="flex gap-[var(--vp-space-inline-md)]">
          {USPS.map((u) => (
            <div key={u.img} className="flex flex-1 flex-col items-center gap-[var(--vp-space-stack-sm)]">
              <img src={`${ASSET}/${u.img}`} alt="" className="size-[56px] object-contain" />
              <p className="typo-title-s-subtle text-center text-foreground">
                {u.lines[0]}
                <br />
                {u.lines[1]}
              </p>
            </div>
          ))}
        </div>
        <p className="typo-body-xs text-center text-foreground-tertiary">*Chỉ dành cho bác tài đủ điều kiện ưu đãi</p>
      </div>
    </Screen>
  )
}

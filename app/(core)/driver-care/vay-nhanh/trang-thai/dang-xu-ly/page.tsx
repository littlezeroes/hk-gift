"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import { MultiplicationSignIcon } from "@hugeicons/core-free-icons"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { useDC } from "../../../_ui"
import { ART, BASE, HomeIndicator, Screen, StatusHeader } from "../_shared"

/*
 * Figma 308:77079 · [Screen] kích hoạt — first status screen after SMS OTP.
 * Decision "Thành công?" (section 64:216283): Approved → giải ngân · NO → không được duyệt · Chờ duyệt → chờ duyệt.
 * Auto-advances after the progress fills. Pick the branch with ?result=approved (default) | no | pending.
 * ?state=static keeps the screen for review.
 */
const RESULT: Record<string, string> = { approved: "/giai-ngan-thanh-cong", no: "/khong-duoc-duyet", pending: "/cho-duyet" }
const BENEFITS = [
  ["kh-ic-1.webp", "Không cần chứng minh thu nhập", "Chỉ cần căn cước tiền về sau vài phút"],
  ["kh-ic-2.webp", "0% lãi khoản vay dưới 3 triệu", "Áp dụng cho bác tài đủ điều kiện"],
  ["kh-ic-3.webp", "Dư tiền lúc nào, trả lúc đó", "Tất toán ngay, không phải chờ tới kỳ"],
] as const
const DURATION = 6000

export default function Page() {
  const router = useRouter()
  const { href, state } = useDC()
  const result = RESULT[useSearchParams().get("result") ?? "approved"] ?? RESULT.approved
  useEffect(() => {
    if (state === "static") return
    const t = window.setTimeout(() => router.replace(href(BASE + result)), DURATION)
    return () => window.clearTimeout(t)
  }, [state, result, href, router])

  return (
    <Screen className="bg-brand-subtle">
      <img src={ART + "kh-bg.webp"} alt="" aria-hidden="true" width={390} height={812} decoding="async" className="absolute inset-x-0 top-0 h-[812px] w-full object-cover" />
      <StatusHeader leading={
        <button type="button" aria-label="Đóng" onClick={() => router.back()} className="flex h-[44px] items-center px-[var(--vp-space-surface-block-inset)] text-foreground">
          <HugeiconsIcon icon={MultiplicationSignIcon} size={24} strokeWidth={1.5} />
        </button>
      } />
      <section className="relative mt-[var(--vp-space-detail-stack)] flex flex-col items-center gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-card-padding)] text-center">
        <h1 className="typo-title-l text-foreground">Khoản vay của bạn<br />đang được phê duyệt</h1>
        <p className="typo-body-s text-foreground">Kết quả sẽ có ngay trong <span className="font-semibold text-brand-pressed">3 phút</span></p>
      </section>
      <div role="progressbar" aria-label="Tiến trình phê duyệt" className="relative mx-auto mt-[var(--vp-space-section-gap)] h-[6px] w-[251px] overflow-hidden rounded-full bg-overlay-evaluated">
        <div className="h-full rounded-full bg-foreground-brand" style={{ animation: state === "static" ? undefined : `tt-progress ${DURATION}ms linear forwards`, width: "67%" }} />
      </div>
      <img src={ART + "kh-driver.webp"} alt="" aria-hidden="true" width={311} height={185} decoding="async" fetchPriority="high" className="relative ml-[var(--vp-space-section-break)] mt-[var(--vp-space-section-gap)] h-[185px] w-[311px] object-contain" />
      <section className="relative -mt-[var(--vp-space-stack-lg)] min-h-[421px] rounded-t-[var(--vp-radius-card-feature)] bg-background px-[var(--vp-space-surface-block-inset)] pt-[var(--vp-space-surface-inline-inset)] pb-[var(--vp-space-section-gap)]">
        <div className="rounded-[var(--vp-radius-card-compact)] bg-background px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)] shadow-[0_8px_20px_0_color-mix(in_srgb,var(--color-foreground)_10%,transparent)]">
          {BENEFITS.map(([icon, label, sub]) => (
            <ItemListItem prefixType="avatar" key={label} label={label} subtitle={sub}
              prefix={<img src={ART + icon} alt="" width={44} height={44} decoding="async" className="size-[44px] object-contain" />}
              className="[&>div:first-child]:bg-transparent" />
          ))}
        </div>
      </section>
      <HomeIndicator />
      <style>{`@keyframes tt-progress { from { width: 67% } to { width: 100% } }`}</style>
    </Screen>
  )
}

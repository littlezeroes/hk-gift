"use client"

// Figma B59vkwL2oTi5tjhBfNij3p — 308:77079 "[Screen] kích hoạt" (component 308:77013)
//   Nền "color" 390×812 → Header (multiplication-sign) → title "Khoản vay của bạn đang được phê duyệt"
//   + "Kết quả sẽ có ngay trong 3 phút" → thanh tiến trình 251px → nhân vật (image 3047, 311×185)
//   → Slot trắng rounded-t-24 chứa card 3 [VSP] itemList (lợi ích).
// Figma vẽ tiến trình, không có CTA → prototype tự chạy thanh tiến trình rồi sang nhánh "Approved"
//   (trang-thai-disbursed) theo mũi tên "Thành công?" của section 64:216283.
import { useEffect, useState } from "react"
import Image from "next/image"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { ASSET } from "./status-result"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


const perks = [
  { src: "perk-id.png", label: "Không cần chứng minh thu nhập", subtitle: "Chỉ cần căn cước tiền về sau vài phút" },
  { src: "perk-zero.png", label: "0% lãi khoản vay dưới 3 triệu", subtitle: "Áp dụng cho bác tài đủ điều kiện" },
  { src: "perk-calendar.png", label: "Dư tiền lúc nào, trả lúc đó", subtitle: "Tất toán ngay, không phải chờ tới kỳ" },
]

/** Thời gian demo cho thanh tiến trình (Figma ghi "3 phút"). */
const DEMO_MS = 4000

export function ProcessingScreen() {
  const { go } = useFlow()
  const [progress, setProgress] = useState(0.67) // Figma: 169 / 251

  useEffect(() => {
    const raf = requestAnimationFrame(() => setProgress(1))
    const t = setTimeout(() => go("trang-thai-disbursed"), DEMO_MS + 400)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t)
    }
  }, [go])

  return (
    <main className="absolute inset-0 overflow-y-auto bg-background text-foreground">
      <div className="relative min-h-[844px]">
        {/* "color" — nền 390×812 */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[812px]">
          <Image src={`${ASSET}/activate-bg.png`} alt="" fill sizes="390px" className="object-cover" priority />
        </div>

        <FlowHeader background={false} className="absolute inset-x-0 top-0 z-10" nav="close" onNav={() => go("trang-thai-pending")} />

        {/* Title block — top 106, căn giữa: tiêu đề = DLS FeedbackState (status, Title/L); mô tả có "3 phút" màu brand nên đặt ngay dưới */}
        <div className="absolute inset-x-0 top-[106px] flex flex-col items-center gap-[var(--vp-space-stack-sm)] px-[var(--vp-space-screen-inset)] text-center">
          <FeedbackState variant="status" className="px-0 [&_h3]:whitespace-pre-line" title={"Khoản vay của bạn\nđang được phê duyệt"} />
          <p className="typo-body-s">
            Kết quả sẽ có ngay trong <span className="typo-title-xs text-foreground-brand">3 phút</span>
          </p>
        </div>

        {/* Tiến trình — top 224, 251×6 */}
        <div
          role="progressbar"
          aria-label="Tiến trình phê duyệt"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="absolute left-1/2 top-[224px] h-[6px] w-[251px] -translate-x-1/2 overflow-hidden rounded-12 bg-overlay-evaluated"
        >
          <div
            className="h-full origin-left rounded-12 bg-brand transition-transform ease-linear motion-reduce:transition-none"
            style={{ transform: `scaleX(${progress})`, transitionDuration: `${DEMO_MS}ms` }}
          />
        </div>

        {/* image 3047 — nhân vật, 311×185 tại top 256 */}
        <div aria-hidden="true" className="absolute left-1/2 top-[256px] h-[185px] w-[311px] -translate-x-1/2">
          <Image src={`${ASSET}/activate-driver.png`} alt="" fill sizes="311px" className="object-contain" />
        </div>

        {/* Slot — top 423, rounded-t-24 */}
        <div className="absolute inset-x-0 top-[423px] bottom-0 rounded-t-[var(--vp-radius-card-feature)] bg-background px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-gap)]">
          <ItemList className="rounded-16 bg-background px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)] shadow-soft">
            {perks.map((p) => (
              <ItemListItem prefixType="avatar"
                key={p.label}
                label={p.label}
                subtitle={p.subtitle}
                className="[&>div:first-child]:bg-transparent"
                prefix={<Image src={`${ASSET}/${p.src}`} alt="" width={44} height={44} className="size-[44px] object-contain" />}
              />
            ))}
          </ItemList>
        </div>

        {/* Home Indicator Bar */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-[21px] items-center justify-center">
          <HomeIndicatorBar />
        </div>
      </div>
    </main>
  )
}

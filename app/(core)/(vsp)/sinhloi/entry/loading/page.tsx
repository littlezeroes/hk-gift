"use client"

/* Figma 40027140:64431 "[Screen] Service Loading" — note 40027140:64433:
 * "Giả lập progress chạy từ 0→100% · Duration: 1 giây", then open VinPay Earn intro.
 * `?state=hold` freezes the bar at the Figma frame (136/220) for visual QA. */
import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { StatusBar, HomeIndicator } from "../_chrome"
import { useEarnName } from "@core-app/(vsp)/core-wallet/_brand-name"

const DURATION = 1000

export default function ServiceLoading() {
  const earn = useEarnName()
  const router = useRouter()
  const hold = useSearchParams().get("state") === "hold"
  const [pct, setPct] = useState(hold ? 136 / 220 : 0)

  useEffect(() => {
    if (hold) return
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / DURATION)
      setPct(p)
      if (p < 1) raf = requestAnimationFrame(tick)
      else router.replace("/sinhloi/intro")
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [hold, router])

  return (
    <main className="relative mx-auto flex h-dvh min-h-[844px] w-full max-w-[390px] flex-col items-center justify-center bg-background px-[var(--vp-space-section-group-gap)] text-foreground">
      <StatusBar className="absolute left-0 top-0" />
      <div className="flex w-full flex-col items-center gap-[var(--vp-space-stack-lg)] pb-[var(--vp-space-section-break-spacious)] pt-[var(--vp-space-section-gap)]">
        <div className="rounded-full bg-secondary/40 p-[var(--vp-space-surface-block-inset)]">
          <img src="/sinhloi/entry/loading-icon.webp" alt="" width={60} height={60} decoding="async" fetchPriority="high" className="size-[60px]" />
        </div>
        <div className="flex w-full flex-col items-start gap-[var(--vp-space-stack-sm)] text-center">
          <h1 className="w-full font-title text-[20px] font-semibold leading-[24px] tracking-[-0.02px]">Sinh lời mỗi ngày</h1>
          <p className="w-full typo-body-s">Tối ưu tiền nhàn rỗi để tạo lợi nhuận</p>
        </div>
        <div className="flex w-full flex-col items-center py-[var(--vp-space-section-gap)]">
          <div
            role="progressbar"
            aria-label={`Đang mở ${earn}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pct * 100)}
            className="h-[6px] w-[220px] overflow-clip rounded-full bg-disabled-bg"
          >
            <div className="h-[6px] bg-foreground" style={{ width: `${pct * 100}%` }} />
          </div>
        </div>
      </div>
      <HomeIndicator className="absolute inset-x-0 bottom-0" />
    </main>
  )
}

"use client"

import { Suspense, useEffect, useRef, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowDown02Icon } from "../_icons"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { useDC } from "@core-app/driver-care/_ui"
import { BASE, HI, NavHeader, Stepper } from "../_shared"

/*
 * Figma 64:214742 (đang đọc — FAB "Bấm để cuộn xuống"), 64:214741 (cuộn tới cuối → hiện bottom bar),
 * 64:214743 (bottom bar, consent). Tick consent → enable CTA.
 * CTA: nếu lần xác thực khuôn mặt gần nhất > 1h (?face=expired) → eKYC xác thực khuôn mặt, ngược lại → SMS OTP.
 * ?state=end | consent để review từng trạng thái.
 */
function Screen() {
  const router = useRouter()
  const { href, state } = useDC()
  const sp = useSearchParams()
  const faceExpired = sp.get("face") === "expired"
  const [atEnd, setAtEnd] = useState(state === "end" || state === "consent")
  const [consent, setConsent] = useState(state === "consent")
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = endRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAtEnd(true) }, { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const next = () => {
    const face = faceExpired ? "/driver-care/vay-nhanh/ekyc/xac-thuc-khuon-mat" : BASE + "/otp"
    router.push(href(face))
  }

  return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-sub-primary text-foreground">
    <div className="sticky top-0 z-10">
      <NavHeader title="Đăng ký khoản vay" glyph="arrow" onBack={() => router.push(href(BASE + "/xac-nhan"))} />
      <Stepper current={2} />
    </div>
    {/* Contract HTML (webview) */}
    <div className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-card-padding-spacious)] pb-[var(--vp-layout-clearance-loan-contract)]">
      <article aria-label="Hợp đồng tín dụng" className="h-[489px] rounded-[var(--vp-radius-card-compact)] bg-background flex items-center justify-center typo-title-s-subtle text-foreground">HTML</article>
      <div className="h-[489px] rounded-[var(--vp-radius-card-compact)] bg-background" />
      <div ref={endRef} aria-hidden="true" className="h-px" />
    </div>

    {!atEnd && <button type="button" onClick={() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })}
      className="fixed bottom-[calc(var(--vp-space-section-break-spacious)_+_var(--vp-space-detail-stack))] left-1/2 z-20 -translate-x-1/2 flex items-center gap-[var(--vp-space-inline-md)] rounded-full bg-toast text-inverse-foreground pl-[var(--vp-space-surface-inline-inset)] pr-[var(--vp-space-card-padding-spacious)] py-[var(--vp-space-surface-inline-inset)] typo-body-s shadow-lg active:opacity-80">
      <HI icon={ArrowDown02Icon} size={16} /> Bấm để cuộn xuống
    </button>}

    {atEnd && <FixedBottom showHomeIndicator className="mx-auto max-w-[390px] px-0 pt-0 pb-0">
      <label htmlFor="contract-consent" className="flex items-center gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-stack-sm)] cursor-pointer">
        <Checkbox id="contract-consent" checked={consent} onChange={setConsent} />
        <span className="flex-1 typo-body-xs text-foreground-secondary">
          Tôi đã đọc, hiểu rõ và đồng ý với nội dung Hợp đồng vay với TNEX. Tôi cam kết các thông tin cung cấp là chính xác và đồng ý cho phép VinPay chia sẻ dữ liệu cá nhân cho TNEX nhằm mục đích ký kết hợp đồng.
        </span>
      </label>
      <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-md)]">
        <Button variant="primary" className="w-full" disabled={!consent} onClick={next}>Ký hợp đồng</Button>
      </div>
    </FixedBottom>}
  </main>
}

export default function Page() {
  return <Suspense><Screen /></Suspense>
}

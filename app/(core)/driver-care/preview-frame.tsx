"use client"

import * as React from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { DeviceMotion } from "./device-motion"
import { RANK_CONFIG } from "./rank-config"
import { previewFinance } from "./home-release"

/** Panel xem thử số dịch vụ tài chính trên Home (?svc=1…12, >8 → "Xem tất cả") — thay Timeline release (22/10) */
const SERVICE_COUNTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const

export function DriverCareFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const params = useSearchParams()
  const [desktop, setDesktop] = React.useState<boolean | null>(null)
  const [inFrame, setInFrame] = React.useState<boolean | null>(null)
  const [tier, setTier] = React.useState<string | null>(null)
  const [seg, setSeg] = React.useState<string | null>(null)
  React.useEffect(() => {
    setInFrame(window.self !== window.top)
    const media = window.matchMedia("(min-width: 768px)")
    const update = () => setDesktop(media.matches)
    update(); media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])
  if (params.get("embedded") === "1" && inFrame !== false) return children
  if (desktop === null) return <div aria-label="Đang tải giao diện" className="min-h-screen bg-background" />
  // Máy chụp ảnh canvas (Playwright, navigator.webdriver) → giữ khung giả lập, không popup / chế độ điện thoại thật
  if (!desktop) return typeof navigator !== "undefined" && navigator.webdriver ? children : <div data-dc-device><DeviceMotion>{children}</DeviceMotion><InstallGuide /></div>
  const query = new URLSearchParams(params.toString())
  query.set("embedded", "1")
  if (tier) { query.set("tier", tier); query.delete("persona") }
  if (seg) query.set("seg", seg)
  const activeSeg = (seg ?? params.get("seg") ?? "2w-pf").startsWith("4w") ? "4w-pf" : "2w-pf"
  const activeTier = tier ?? params.get("tier") ?? "D2"
  const activeSvc = Number(params.get("svc")) || null
  const activeFlow = /\/(activate|ob|ekyc)(\/|$)/.test(pathname) ? "onboarding" : "home"
  const selectFlow = (flow: "onboarding" | "home") => {
    const next = new URLSearchParams(params.toString())
    next.delete("embedded")
    next.delete("state")
    next.delete("bank")
    next.delete("activated")
    next.set("from", "h4")
    next.set("lv", flow === "onboarding" ? "l0" : "l2")
    if (tier) { next.set("tier", tier); next.delete("persona") }
    if (seg) next.set("seg", seg)
    router.push(`${flow === "onboarding" ? "/driver-care/activate" : "/driver-care/opt/h4"}?${next}`, { scroll: false })
  }
  const selectSvc = (n: number) => {
    const next = new URLSearchParams(params.toString())
    next.set("svc", String(n))
    if (tier) { next.set("tier", tier); next.delete("persona") }
    if (seg) next.set("seg", seg)
    router.replace(`${pathname}?${next}`, { scroll: false })
  }
  return <div data-driver-preview className="min-h-screen bg-secondary text-foreground px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-gap)] flex flex-col items-center gap-[var(--vp-space-stack-lg)]">
    <div className="w-full max-w-[710px] flex flex-wrap items-center justify-between gap-[var(--vp-space-inline-lg)]">
      <div><h1 className="typo-title-m">Driver Care</h1><p className="typo-body-xs text-foreground-secondary">Click để xem giao diện theo hạng</p></div>
      <div role="group" aria-label="Loại xe" className="flex gap-[var(--vp-space-inline-md)]">
        {([["2w-pf", "2W"], ["4w-pf", "4W"]] as const).map(([value, label]) => <Button key={value} variant="secondary" size="32" aria-pressed={activeSeg === value} onClick={() => setSeg(value)} className={activeSeg === value ? "ring-2 ring-ring" : ""}>{label}</Button>)}
      </div>
      <div role="group" aria-label="Xem theo hạng" className="flex gap-[var(--vp-space-inline-md)]">
        {[1, 2, 3, 4].map(rank => <Button key={rank} variant="secondary" size="32" aria-pressed={activeTier === `D${rank}`} onClick={() => setTier(`D${rank}`)} className={activeTier === `D${rank}` ? "ring-2 ring-ring" : ""}>{RANK_CONFIG[rank].label}</Button>)}
      </div>
    </div>
    <div className="flex items-start justify-center gap-[var(--vp-space-section-gap)]">
    <div className="shrink-0 rounded-28 bg-foreground p-[var(--vp-space-inline-md)] shadow-card">
      <iframe title="Driver Care — bản xem trước điện thoại" src={`${pathname}?${query}`} className="block w-[390px] h-[844px] rounded-28 bg-background" allow="clipboard-write" />
    </div>
    <aside data-release-panel aria-label="Xem thử" className="w-[280px] shrink-0 rounded-28 bg-background p-[var(--vp-space-card-padding-spacious)] shadow-subtle">
      <nav aria-label="Navigation flow" className="pb-[var(--vp-space-section-gap)]">
        <h2 className="typo-title-s">Navigation flow</h2>
        <div className="mt-[var(--vp-space-stack-md)] flex gap-[var(--vp-space-inline-md)]">
          {(["onboarding", "home"] as const).map(flow => <Button key={flow} variant="secondary" size="32" aria-pressed={activeFlow === flow} onClick={() => selectFlow(flow)} className={`flex-1 ${activeFlow === flow ? "ring-2 ring-ring" : ""}`}>{flow === "onboarding" ? "Onboarding" : "Home"}</Button>)}
        </div>
      </nav>
      <h2 className="typo-title-s">Số dịch vụ</h2>
      <p className="mt-[var(--vp-space-stack-xs)] typo-body-xs text-foreground-secondary">Chọn số dịch vụ để xem khối Đặc quyền tài chính.</p>
      <div role="group" aria-label="Số dịch vụ" className="mt-[var(--vp-space-stack-xl)] grid grid-cols-4 gap-[var(--vp-space-inline-md)]">
        {SERVICE_COUNTS.map(n => <Button key={n} variant="secondary" size="32" aria-pressed={n === activeSvc} onClick={() => selectSvc(n)} className={n === activeSvc ? "ring-2 ring-ring" : ""}>{n}</Button>)}
      </div>
      {activeSvc && <p className="mt-[var(--vp-space-stack-md)] typo-caption-s text-foreground-secondary">{previewFinance(activeSvc).filter(item => item.group === "service").map(item => item.name).join(" · ")}</p>}
    </aside>
    </div>
  </div>
}

/** Mở trên điện thoại bằng trình duyệt → hướng dẫn thêm vào màn hình chính để xem như app thật (1 lần, nhớ bằng localStorage) */
function InstallGuide() {
  const [show, setShow] = React.useState(false)
  const [ios, setIos] = React.useState(true)
  React.useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true
    let seen = false
    try { seen = localStorage.getItem("dc-install-guide") === "1" } catch { /* storage có thể bị chặn */ }
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent))
    // Chỉ máy cảm ứng (điện thoại thật) — cửa sổ desktop thu nhỏ không hiện popup
    if (!standalone && !seen && window.matchMedia("(pointer: coarse)").matches) setShow(true)
  }, [])
  const close = () => { setShow(false); try { localStorage.setItem("dc-install-guide", "1") } catch { /* noop */ } }
  return <Dialog open={show} onClose={close} title="Xem như app thật"
    description={ios
      ? "1. Bấm nút Chia sẻ (ô vuông có mũi tên) ở thanh dưới Safari\n2. Chọn \"Thêm vào MH chính\" → Thêm\n3. Mở Driver Care từ icon trên màn hình chính\n\nApp sẽ mở toàn màn hình, không còn thanh Safari."
      : "1. Bấm nút ⋮ ở góc trên Chrome\n2. Chọn \"Thêm vào màn hình chính\" hoặc \"Cài đặt ứng dụng\"\n3. Mở Driver Care từ icon trên màn hình chính\n\nApp sẽ mở toàn màn hình, không còn thanh trình duyệt."}
    primaryLabel="Đã hiểu" secondaryLabel="Xem trên trình duyệt"
    footerProps={{ primaryProps: { onClick: close }, secondaryProps: { onClick: close } }} />
}

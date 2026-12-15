"use client"

import * as React from "react"
import { usePathname, useRouter } from "next/navigation"

/* Cảm giác app native khi mở Driver Care trên điện thoại thật ([data-dc-device]):
 *  - Chuyển màn: màn mới trượt từ phải vào (push), back trượt từ trái (pop); đổi tab dưới thì mờ dần
 *  - Vuốt từ mép trái sang phải để quay lại (iOS edge swipe)
 *  - Bật :active cho iOS để card/nút có phản hồi khi chạm (CSS ở globals.css) */
const TABS = ["/driver-care/opt/h4", "/driver-care/opt/h4/hang", "/driver-care/opt/h4/voucher"]

export function DeviceMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const prev = React.useRef(pathname)
  const back = React.useRef(false)
  const [anim, setAnim] = React.useState<"" | "push" | "pop" | "fade">("")
  const page = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    const onPop = () => { back.current = true }
    window.addEventListener("popstate", onPop)
    document.addEventListener("touchstart", () => {}, { passive: true })
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  React.useLayoutEffect(() => {
    if (prev.current === pathname) return
    const tab = TABS.includes(prev.current) && TABS.includes(pathname)
    setAnim(tab ? "fade" : back.current ? "pop" : "push")
    back.current = false
    prev.current = pathname
  }, [pathname])

  // Vuốt mép trái để back
  React.useEffect(() => {
    let x0 = -1, y0 = 0, dx = 0, active = false
    const start = (e: TouchEvent) => { const t = e.touches[0]; if (t.clientX > 24 || TABS.includes(location.pathname)) return; x0 = t.clientX; y0 = t.clientY; dx = 0; active = false }
    const move = (e: TouchEvent) => {
      if (x0 < 0) return
      const t = e.touches[0]; dx = Math.max(0, t.clientX - x0)
      if (!active && Math.abs(t.clientY - y0) > 12 && Math.abs(t.clientY - y0) > dx) { x0 = -1; return }
      if (dx > 8) active = true
      const el = page.current
      if (active && el) { e.preventDefault(); el.style.transition = "none"; el.style.transform = `translateX(${dx}px)`; el.style.boxShadow = "-12px 0 32px var(--vp-color-component-driver-back-swipe-shadow)" }
    }
    const end = () => {
      if (x0 < 0) return
      x0 = -1
      const el = page.current
      if (!active || !el) return
      const go = dx > window.innerWidth * 0.3
      el.style.transition = "transform 220ms cubic-bezier(.2,.8,.2,1)"
      el.style.transform = go ? `translateX(${window.innerWidth}px)` : "translateX(0)"
      window.setTimeout(() => { el.style.transition = ""; el.style.transform = ""; el.style.boxShadow = ""; if (go) { back.current = true; router.back() } }, go ? 200 : 230)
    }
    const d = document
    d.addEventListener("touchstart", start, { passive: true })
    d.addEventListener("touchmove", move, { passive: false })
    d.addEventListener("touchend", end); d.addEventListener("touchcancel", end)
    return () => { d.removeEventListener("touchstart", start); d.removeEventListener("touchmove", move); d.removeEventListener("touchend", end); d.removeEventListener("touchcancel", end) }
  }, [router])

  return <div ref={page} data-dc-page key={pathname} className={anim ? `dc-anim-${anim}` : undefined} onAnimationEnd={() => setAnim("")}>{children}</div>
}

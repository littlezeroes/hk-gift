"use client"
/* user 2026-11-26 "để animation ở đó mô tả luôn": vòng lặp Kích hoạt thành công → Tiện ích cho chart Authen (bước 7).
   Tiện ích nằm dưới, lớp kích hoạt nằm trên; tự bấm "Tiếp tục" sau khi thẻ bay lên, ví bay vào ô ví Tiện ích, nghỉ rồi chạy lại.
   Viết bằng React (không dùng file .html tĩnh): Design Engine trên Vercel bật cleanUrls nên đường dẫn .html bị cắt đuôi và 404. */
import { useEffect, useRef } from "react"

const UTIL = "/preview-embed/utility-home?visual=V15&layout=2&tier=V%C3%A0ng&bar=labels&walletDesign=noir&host=vinclub&header=glass&walletLook=whiteglass&homeUI=v15&reminders=0&embedded=1&hostBack=1&hostTab=1&mode=light&previewHostBar=1&state=inactive"
/* smartOtp=active: vòng animation này là nhánh thiết bị đã bật Smart OTP (Tiếp tục vào thẳng ví). Chưa bật thì Tiếp tục mở Kích hoạt Smart OTP trước (A-sotp-*). */
const ACT = "/driver-care/activate/success?embedded=1&wallet=1&hostCanvas=sumeria&channel=vinclub&brand=vsp&theme=light&goal=transfer&needLevel=3&walletLevel=3&smartOtp=active"
const HOLD_SUCCESS = 1800, HOLD_END = 2600

export default function SuccessHandoffPage() {
  const utilRef = useRef<HTMLIFrameElement>(null), actRef = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const util = utilRef.current, act = actRef.current
    if (!util || !act) return
    let run = 0, alive = true
    const timers = new Set<ReturnType<typeof setTimeout>>()
    const later = (fn: () => void, ms: number) => { const t = setTimeout(() => { timers.delete(t); if (alive) fn() }, ms); timers.add(t) }
    const start = () => {
      const id = ++run
      util.src = UTIL + "&_=" + Date.now()
      act.style.display = ""; act.style.opacity = ""
      act.src = ACT + "&_=" + Date.now()
      const t0 = Date.now()
      /* chờ cả hai màn sẵn sàng (màn kích hoạt đã hydrate: data-interactive), giữ màn thành công cho thẻ bay lên, rồi bấm Tiếp tục */
      const poll = () => {
        if (id !== run) return
        let button: HTMLButtonElement | null = null, wallet: Element | null = null
        try {
          if (act.contentDocument?.querySelector('[data-activation-screen][data-interactive="true"]')) button = act.contentDocument.querySelector('[data-slot="fixed-bottom"] button')
          wallet = util.contentDocument?.querySelector(".vh-wallet .lw") ?? null
        } catch { /* khác origin: bỏ qua */ }
        if (button && wallet) { const b = button; later(() => { if (id === run) b.click() }, HOLD_SUCCESS); return }
        if (Date.now() - t0 > 20000) { start(); return }
        later(poll, 150)
      }
      later(poll, 300)
    }
    const receive = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== act.contentWindow) return
      if (event.data?.type === "vsp-activation-handoff") {
        let rect: { x: number; y: number; w: number; h: number } | null = null
        try {
          const lw = util.contentDocument?.querySelector(".vh-wallet .lw")
          if (lw) { const u = util.getBoundingClientRect(), a = act.getBoundingClientRect(), l = lw.getBoundingClientRect(); rect = { x: u.left + l.left - a.left, y: u.top + l.top - a.top, w: l.width, h: l.height } }
        } catch { /* khác origin */ }
        act.contentWindow?.postMessage({ type: "vsp-activation-target", rect }, location.origin)
        if (rect) util.contentWindow?.postMessage({ type: "vsp-wallet-hide" }, location.origin)
      }
      if (event.data?.type === "vsp-activation-complete") {
        const id = run
        act.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: "ease-out" }).finished.then(() => { if (alive) act.style.display = "none" })
        util.contentWindow?.postMessage({ type: "vsp-wallet-activated" }, location.origin)
        later(() => { if (id === run) start() }, HOLD_END)
      }
    }
    window.addEventListener("message", receive)
    start()
    return () => { alive = false; timers.forEach(clearTimeout); window.removeEventListener("message", receive) }
  }, [])
  const frame = { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, display: "block", background: "transparent" } as const
  return <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "var(--background, #fff)" }}>{/* dls-allow: hex-color — nền dự phòng khi token chưa nạp */}
    <iframe ref={utilRef} title="Tiện ích" style={frame} />
    <iframe ref={actRef} title="Kích hoạt VinPay" style={frame}/>
  </div>
}

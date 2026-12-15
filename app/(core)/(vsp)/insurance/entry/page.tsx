"use client"

import { useSearchParams } from "@registry/lib/preview-navigation"
import { Suspense, useEffect, useRef, useState } from "react"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { StatusBar } from "@core/components/ui/device"
import { PhoneShell } from "../_ui"
import { useInsuranceHost } from "../_host"
import { INSURANCE_ENTRY_MESSAGE } from "./entry-card"

/* Legacy wallet-gate routes remain reachable, but the Insurance start is its Home at /insurance.
   No insurance banner is injected into Utilities. Activation/eKYC/link still return to Insurance Home;
   locked/error states keep their DLS feedback and maintenance keeps the entry hidden. */

type Level = "lv3" | "no-wallet" | "lv0" | "lv4" | "lv2" | "locked" | "load-error" | "maintenance"
const LEVELS: readonly Level[] = ["lv3", "no-wallet", "lv0", "lv4", "lv2", "locked", "load-error", "maintenance"]

/* Luồng onboarding PRD mẹ (S04–S12), kênh VinClub, cần Lv3; xong → /insurance, thoát → về điểm vào (CR09). */
const ACTIVATE = (step: "" | "/verification" | "/banks") =>
  `/driver-care/activate${step}?channel=vinclub&hostCanvas=sumeria&needLevel=3&returnTo=${encodeURIComponent("/insurance")}&entry=${encodeURIComponent("/insurance/entry")}`

const HOME = "/ui-templates/sumeria/vsp?host=vinclub&header=glass&walletLook=whiteglass&homeUI=v15&walletDesign=noir&reminders=0&embedded=1&hostBack=1&hostTab=1&mode=light&tier=V%C3%A0ng"
/* Như host thật (visual-10): status bar do trang ngoài vẽ đè, Home chừa đúng 54px. */
const HOME_STATUS_CSS = ".vh-page .vh-phone .vh-status{height:var(--vp-layout-status-bar)!important;visibility:hidden}"

function EntryPreview() {
  const host = useInsuranceHost()
  const params = useSearchParams()
  const raw = params.get("state") as Level | null
  const level: Level = raw && LEVELS.includes(raw) ? raw : "lv3"
  const [locked, setLocked] = useState(level === "locked")
  const [loadError,setLoadError]=useState(level === "load-error")
  const frame = useRef<HTMLIFrameElement>(null)
  /* Chèn khi Home tải xong; iframe SSR có thể tải xong trước khi React gắn onLoad nên kiểm cả lúc mount. */
  const fitStatus = () => {
    const doc = frame.current?.contentDocument
    if (!host.statusBar || !doc?.head || doc.getElementById("insurance-entry-status")) return
    const style = doc.createElement("style"); style.id = "insurance-entry-status"; style.textContent = HOME_STATUS_CSS; doc.head.appendChild(style)
  }
  useEffect(() => { if (frame.current?.contentDocument?.readyState === "complete") fitStatus() })

  const explore = () => {
    if (level === "locked") { setLocked(true); return }
    if (level === "no-wallet") { host.go(ACTIVATE("")); return }
    if (level === "lv0" || level === "lv4") { host.go(ACTIVATE("/verification")); return }
    if (level === "lv2") { host.go(ACTIVATE("/banks")); return }
    host.go("/insurance")
  }

  useEffect(() => {
    const on = (event: MessageEvent) => { if (event.origin === window.location.origin && event.data?.type === INSURANCE_ENTRY_MESSAGE) explore() }
    window.addEventListener("message", on)
    return () => window.removeEventListener("message", on)
  })

  // The insurance start is its own Home; the retired wallet banner is not an entry step.
  useEffect(() => { if (!["locked","load-error","maintenance"].includes(level)) explore() }, [level])

  /* PRD FAC05 / Q flag: tắt tính năng → ẩn điểm vào (mặc định, chờ PO). PRD 8.3: đọc ví lỗi → báo tại khu vực + Thử lại. */
  return <PhoneShell className="bg-foreground">
    {host.statusBar && <StatusBar transparent className="absolute top-0 inset-x-0 z-10 h-[var(--vp-layout-status-bar)] pt-0 pb-0 text-foreground-white pointer-events-none" />}
    <iframe ref={frame} title="Tiện ích" src={HOME} className="flex-1 w-full border-0" onLoad={fitStatus} />
    <Dialog open={loadError} onClose={()=>setLoadError(false)} type="icon" iconType="error" title="Chưa tải được thông tin ví" primaryLabel="Thử lại" intent="action" footerProps={{showSecondary:false,primaryProps:{onClick:()=>{setLoadError(false);host.go("/insurance?tab=products")}}}}/>
    {/* S16 PRD mẹ: "Ví VinPay đang tạm khóa. Vui lòng liên hệ hotline … để được hỗ trợ." Không mở Bảo hiểm, không có hành động. */}
    <Dialog open={locked} onClose={() => setLocked(false)} type="icon" iconType="warning" title="Ví VinPay đang tạm khóa" description="Vui lòng liên hệ hotline CSKH để được hỗ trợ." primaryLabel="Đã hiểu" intent="action"
      footerProps={{ showSecondary: false, primaryProps: { onClick: () => setLocked(false) } }} />
  </PhoneShell>
}

export default function Page() {
  return <Suspense><EntryPreview /></Suspense>
}

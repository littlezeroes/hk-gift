"use client"

/*
 * [Screen] Quét QR — Figma Handoff QR 0NxSeYksapHlLBxrr69ZgU · node 6050:52062
 * Change vs Figma: the payment-logo row (V-Smart Pay · VietQR Pay · VietQR) is
 * replaced by a button "Quét QR từ mọi tài khoản ngân hàng (i)" that opens a sheet
 * listing the supported standards: VinPay, VietQR Pay, VietQR, Napas.
 */
import { useEffect, useState } from "react"
import { ChevronLeft, Image as ImageIcon, Info } from "lucide-react"
import { PaymentHeader as Header } from "@vsp/design-system/components/composite/header/surface-header"
import { BottomSheet } from "@vinpay/components/ui/bottom-sheet"
import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { SegmentTab } from "@vsp/design-system/components/base/segment-tab/segment-tab"
import { ScannerFinder, ScannerControls } from "@vsp/design-system/components/composite/qr-graphic/scanner"
import { DevicePreview } from "@vsp/design-system/components/composite/screen/device-preview"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


const A = "/qr-scan"
const TABS = ["Quét QR", "Thanh toán", "Nhận tiền"].map(label => ({ value: label, label }))
const NETWORKS = [
  { id: "vinpay", name: "VinPay", desc: "Mã QR của ví VinPay" },
  { id: "vietqr-pay", name: "VietQR Pay", desc: "Thanh toán tại cửa hàng", logo: `${A}/vietqr-pay-color.svg`, w: 98, h: 24 },
  { id: "vietqr", name: "VietQR", desc: "Chuyển khoản liên ngân hàng", logo: `${A}/vietqr-color.svg`, w: 84, h: 24 },
  { id: "napas", name: "Napas", desc: "Chuyển tiền nhanh Napas 247", logo: `${A}/napas.png`, w: 90, h: 24 },
]

export function QrScan() {
  const [tab, setTab] = useState(TABS[0].value)
  const [info, setInfo] = useState(false)

  return (
    <main className="qs-screen">
      {/* Camera feed (static frame in prototype) */}
      <img className="qs-camera" src={`${A}/bg.jpg`} alt="" />
      {/* Exclude scrim — Background/Contextual/Overlay with 276px scan cut-out */}
      <ScannerFinder corners={`${A}/corners.svg`} />

      {/* [VSP] Header — dark context so status bar + title read on camera */}
      <div className="dark qs-header">
        <Header
          className="bg-transparent [&_[data-status-bar]]:h-[44px] [&_.typo-title-m]:text-[20px] [&_.typo-title-m]:leading-[24px]"
          title="Quét QR"
          leading={<SurfaceIconButton type="button" appearance="round" glyphSize="large" aria-label="Quay lại" onClick={() => history.back()}><ChevronLeft size={24} /></SurfaceIconButton>}
          trailing={<SurfaceIconButton type="button" appearance="round" aria-label="Bật đèn flash"><img src={`${A}/flash-off.svg`} width={21.5} height={21.5} alt="" /></SurfaceIconButton>}
        />
      </div>

      {/* Section content — [Component] QR scanner */}
      <section className="qs-content px-[var(--vp-space-screen-inset)]">
        <ScannerControls
          infoLabel="Quét được mọi mã QR" infoGlyph={<Info size={18} strokeWidth={2} aria-hidden />}
          description="Di chuyển camera đến mã QR để quét hoặc" uploadLabel="Tải ảnh QR"
          uploadGlyph={<ImageIcon size={22} strokeWidth={1.75} aria-hidden />}
          onShowInfo={() => setInfo(true)}
        />
      </section>

      {/* [Component] QR_fixedBottom */}
      <div className="qs-bottom">
        <SegmentTab appearance="camera" items={TABS} value={tab} onChange={setTab} aria-label="Chế độ QR" />
        <div className="h-[21px] w-full flex items-center justify-center" aria-hidden><HomeIndicatorBar /></div>
      </div>

      <BottomSheet open={info} onClose={() => setInfo(false)} title="Mã QR được hỗ trợ" onBack={() => setInfo(false)} closeIcon="x">
        <ul className="qs-networks w-full px-[var(--vp-space-inline-sm)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-sm)]">
          {NETWORKS.map(n => <li key={n.id} className="qs-logo">{n.logo ? <img src={n.logo} width={n.w} height={n.h} alt={n.name} /> : <span className="qs-vinpay">VinPay</span>}</li>)}
        </ul>
      </BottomSheet>
    </main>
  )
}

/* Desktop: show the screen inside an iPhone frame (iframe 390×844). Phone / ?embed=1: render directly. */
export default function QrScanPage() {
  const [mode, setMode] = useState<"" | "screen" | "frame">("")
  useEffect(() => { setMode(new URLSearchParams(location.search).has("embed") || innerWidth < 600 ? "screen" : "frame") }, [])
  if (mode === "screen") return <QrScan />
  if (mode === "frame") return <div className="qs-stage"><DevicePreview className="qs-iphone" src="/qr-scan?embed=1" title="Quét QR" /></div>
  return null
}

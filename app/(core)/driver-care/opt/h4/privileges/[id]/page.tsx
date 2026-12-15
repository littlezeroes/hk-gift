"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { useMemo, useState } from "react"
import QRCode from "qrcode"
import { useParams } from "next/navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { ChevronLeft, ChevronDown, MapPin, Check } from "../../../../_icons"
import { QrCode } from "lucide-react"
import { useDC } from "../../../../_ui"
import { cn } from "@core/lib/utils"
import styles from "../../home.module.css"
import { DetailHero, useBack } from "../../detail-kit"
import { offlinePrivilege, OFFLINE_PRIVILEGES, privilegeScene } from "../data"

/* Chi tiết đặc quyền offline (20/10, Mobbin: Subway "Scan at register" · Taco Bell "Scan the code"):
 * hero icon lớn ở giữa trên nền màu → vé răng cưa (tên · mức giảm · loại xe · HSD) → cách dùng · điểm áp dụng · lưu ý
 * → nút "Xuất trình mã" mở sheet QR (Confluence 15/10: chi tiết có mã code/QR code). Mã là mã minh hoạ (giống voucher DEMO). */

export default function OfflinePrivilegeDetail() {
  const { id } = useParams<{ id: string }>()
  const { seg } = useDC()
  const privilege = offlinePrivilege(id)
  const vehicle: "2W" | "4W" = seg.startsWith("4w") ? "4W" : "2W"
  const benefit = privilege?.benefits.find(b => b.vehicle === vehicle)
  const [openPlace, setOpenPlace] = useState<string | null>(null)
  const [qrOpen, setQrOpen] = useState(false)
  const goHome = useBack()
  const code = `DEMO-DC-OFF-${String(OFFLINE_PRIVILEGES.findIndex(p => p.id === id) + 1).padStart(2, "0")}-2026`
  const qr = useMemo(() => {
    const { modules } = QRCode.create(code, { errorCorrectionLevel: "M" })
    let path = ""
    for (let y = 0; y < modules.size; y++) for (let x = 0; x < modules.size; x++) if (modules.get(y, x)) path += `M${x + 4},${y + 4}h1v1h-1z`
    return { path, size: modules.size + 8 }
  }, [code])

  return <main data-offline-detail={id} className={cn("relative mx-auto w-full max-w-[390px] min-h-screen bg-sub-primary text-foreground pb-[var(--vp-layout-clearance-glass-navigation-content)]", styles.ticketList, styles.dcRadius)}>
    {privilege ? <>
      {/* Hero 2 lớp: ảnh nền cảnh không người + icon 3D ở giữa */}
      <DetailHero bg={privilegeScene(privilege.id)} alt={privilege.title} />

      {/* Vé răng cưa: phần trên tên + mức giảm · đường xé · phần dưới loại xe + HSD */}
      <section aria-labelledby="privilege-title" className="relative -mt-[var(--vp-space-section-group-gap)] mx-[var(--vp-space-item-gap)] rounded-28 bg-background shadow-card">
        <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xl)] pb-[var(--vp-space-stack-md)] flex flex-col gap-[var(--vp-space-stack-xs)]">
          <h1 id="privilege-title" className="typo-title-m">{privilege.title}</h1>
          {benefit?.value && <p className="typo-heading-m text-foreground-brand">{benefit.value}</p>}
          <p className="typo-body-s text-foreground-secondary">{privilege.summary}</p>
        </div>
        <span aria-hidden="true" className={styles.ticketTearH} />
        <dl className="grid grid-cols-2 px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-xs)]">
          <div><dt className="typo-caption-s text-foreground-secondary">Loại xe</dt><dd className="typo-title-xs">{vehicle === "4W" ? "Ô tô (4W)" : "Xe máy (2W)"}</dd></div>
          <div><dt className="typo-caption-s text-foreground-secondary">Hạn sử dụng</dt><dd className="typo-title-xs tabular-nums">{privilege.expires ?? "Đang cập nhật"}</dd></div>
        </dl>
      </section>

      <section aria-labelledby="steps-title" className="mx-[var(--vp-space-item-gap)] mt-[var(--vp-space-stack-md)] rounded-28 bg-background p-[var(--vp-space-card-padding)]">
        <h2 id="steps-title" className="typo-title-s pb-[var(--vp-space-stack-md)]">Cách sử dụng</h2>
        <ol className="flex flex-col gap-[var(--vp-space-stack-md)]">
          {privilege.steps.map((step, index) => <li key={step.title} className="flex items-start gap-[var(--vp-space-inline-lg)]">
            <span className="size-[24px] shrink-0 flex items-center justify-center rounded-full bg-brand-subtle text-foreground-brand typo-caption-m">{index + 1}</span>
            <div className="flex flex-col gap-[var(--vp-space-detail-gap)]"><h3 className="typo-title-xs">{step.title}</h3><p className="typo-body-s text-foreground-secondary">{step.description}</p></div>
          </li>)}
        </ol>
      </section>

      <section aria-labelledby="offline-places-title" className="mx-[var(--vp-space-item-gap)] mt-[var(--vp-space-stack-md)] rounded-28 bg-background px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-xs)]">
        <h2 id="offline-places-title" className="typo-title-s pb-[var(--vp-space-stack-xs)]">Điểm áp dụng</h2>
        <ul>
          {privilege.places.map((place, index) => {
            const open = openPlace === place.name
            return <li key={place.name} className={cn(index < privilege.places.length - 1 && "border-b border-border")}>
              <button type="button" aria-expanded={open} aria-controls={`place-${index}`} onClick={() => setOpenPlace(open ? null : place.name)}
                className="w-full py-[var(--vp-space-stack-md)] flex items-start gap-[var(--vp-space-inline-lg)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-8">
                <MapPin size={20} className="mt-[var(--vp-space-detail-gap)] shrink-0 text-foreground-brand" />
                <span className="min-w-0 flex-1">
                  <span className="block typo-title-xs">{place.name}</span>
                  <span className="block typo-body-s text-foreground-secondary">{place.address}</span>
                </span>
                <ChevronDown size={20} className={cn("mt-[var(--vp-space-detail-gap)] shrink-0 text-foreground-tertiary transition-transform motion-reduce:transition-none", open && "rotate-180")} />
              </button>
              <p id={`place-${index}`} hidden={!open} className="pl-[var(--vp-space-section-group-gap)] pb-[var(--vp-space-stack-md)] typo-body-s text-foreground-secondary">{place.instruction}</p>
            </li>
          })}
        </ul>
      </section>

      <section aria-labelledby="notes-title" className="mx-[var(--vp-space-item-gap)] mt-[var(--vp-space-stack-md)] rounded-28 bg-background p-[var(--vp-space-card-padding)]">
        <h2 id="notes-title" className="typo-title-s pb-[var(--vp-space-stack-md)]">Lưu ý</h2>
        <ul className="flex flex-col gap-[var(--vp-space-stack-md)]">{privilege.conditions.map(condition => <li key={condition} className="flex items-start gap-[var(--vp-space-inline-md)] typo-body-s text-foreground-secondary"><Check size={16} className="mt-[var(--vp-space-detail-gap)] shrink-0 text-foreground-brand" /><span>{condition}</span></li>)}</ul>
      </section>

      <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">
        <Button variant="primary" className="w-full" onClick={() => setQrOpen(true)}><QrCode size={20} />Xuất trình mã</Button>
      </FixedBottom>
      <BottomSheet open={qrOpen} onClose={() => setQrOpen(false)} title="Xuất trình mã">
        <div className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-gap)] flex flex-col items-center gap-[var(--vp-space-stack-md)]">
          <svg role="img" aria-label={`Mã QR ${privilege.title}`} viewBox={`0 0 ${qr.size} ${qr.size}`} width={220} height={220} shapeRendering="crispEdges" className="rounded-14 text-grey-1000">
            <rect width={qr.size} height={qr.size} fill="var(--color-grey-00)" /><path d={qr.path} fill="currentColor" />
          </svg>
          <p className="typo-title-s tabular-nums">{code}</p>
          <p className="typo-body-s text-foreground-secondary">Đưa mã cho nhân viên tại điểm đối tác quét trước khi thanh toán.</p>
        </div>
      </BottomSheet>
    </> : <>
      <Header hostTypography leading={<Button variant="secondary" size="32" aria-label="Quay lại" onClick={goHome} className="size-[36px] rounded-full p-0 bg-background shadow-card [&>span:first-child]:hidden"><ChevronLeft size={20} /></Button>} />
      <Section variant="page" contentClassName="gap-[var(--vp-space-inline-md)]"><h1 className="typo-title-l">Không tìm thấy đặc quyền</h1><p className="typo-body-m text-foreground-secondary">Quay về trang chủ để xem các đặc quyền hiện có.</p></Section>
      <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto" />
    </>}
  </main>
}

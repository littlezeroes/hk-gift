"use client"

import * as React from "react"
import QRCode from "qrcode"
import { useRouter } from "next/navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { X } from "../../_icons"
import { useDC } from "../../_ui"
import { cn } from "@core/lib/utils"
import styles from "./home.module.css"

/* Khuôn trang chi tiết Driver Care (20/10) — dùng chung cho đặc quyền offline, voucher, chương trình thưởng, phúc lợi:
 *  DetailPage   nền sub-primary + nút X (đóng = quay lại màn trước; không có lịch sử → Trang chủ)
 *  DetailHero   ảnh cảnh graphic GSM tràn viền 16:9 (không để icon đứng trơ trọi)
 *  TicketCard   vé răng cưa đè lên hero: tên · giá trị lớn · mô tả | đường xé | 2 ô thông tin
 *  DetailBlock  khối trắng bo 28 cho từng section
 *  QrSheet      sheet mã QR + mã code để nhân viên quét */

export function useBack() {
  const router = useRouter()
  const { href } = useDC()
  return React.useCallback(() => { if (window.history.length > 1) router.back(); else router.push(href("/driver-care/opt/h4")) }, [router, href])
}

export function BackButton({ className }: { className?: string }) {
  const back = useBack()
  return <Button variant="secondary" size="32" aria-label="Đóng" onClick={back} className={cn("size-[36px] rounded-full p-0 bg-background shadow-card [&>span:first-child]:hidden", className)}><X size={20} /></Button>
}

export function DetailPage({ children, id, className }: { children: React.ReactNode; id?: string; className?: string }) {
  return <main data-detail={id} className={cn("relative mx-auto w-full max-w-[390px] min-h-screen bg-sub-primary text-foreground pb-[var(--vp-layout-clearance-glass-navigation-content)]", styles.ticketList, styles.dcRadius, className)}>{children}</main>
}

/** Đầu trang 16:9 tràn viền, 2 lớp: ảnh nền (cảnh không người, mờ nhẹ) + icon 3D ở giữa. Không có icon → ảnh cảnh dùng nguyên. */
export function DetailHero({ bg, icon, alt = "", leading }: { bg: string; icon?: string; alt?: string; leading?: React.ReactNode }) {
  return <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-subtle">
    <Header hostTypography className="absolute inset-x-0 top-0 z-10 bg-transparent" leading={leading ?? <BackButton />} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img decoding="async" src={bg} alt={icon ? "" : alt} className="absolute inset-0 size-full object-cover" />
    {icon && <div className="absolute inset-0 flex items-center justify-center pb-[var(--vp-space-stack-md)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img decoding="async" src={icon} alt={alt} className="size-[132px] object-contain drop-shadow-xl" />
    </div>}
  </div>
}

/** Vé răng cưa: phần trên (tên, giá trị, mô tả) · đường xé · phần dưới (ô thông tin) */
/** Ô thông tin của vé; danger = chữ đỏ (vd HSD "Còn N ngày" khi sắp hết hạn) */
export type TicketInfo = [string, React.ReactNode] | [string, React.ReactNode, "danger"]

/** Vé (Figma [DC] Detail · Vé, 22/10): không shadow, padding gọn. status = dòng trạng thái nền xám trong vé
 *  (Đang chuẩn bị · Đã dùng · Hết hạn · Hạng kế tiếp) — thay cho khối trạng thái riêng */
export function TicketCard({ title, value, desc, info, status, tag, tagMuted, children, titleId = "detail-title" }: {
  title: string; value?: React.ReactNode; desc?: React.ReactNode; info?: TicketInfo[]; status?: React.ReactNode
  /** Pill trên tên (vd lượt còn lại "Còn 4 lượt"); tagMuted = xám ("Hết lượt") */
  tag?: React.ReactNode; tagMuted?: boolean; children?: React.ReactNode; titleId?: string
}) {
  return <section aria-labelledby={titleId} className="relative -mt-[var(--vp-space-section-heading-inset)] mx-[var(--vp-space-item-gap)] rounded-28 bg-background">
    <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-sm)] flex flex-col gap-[var(--vp-space-stack-xs)]">
      {tag && <span className={cn("self-start rounded-full px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-detail-gap)] typo-title-xs", tagMuted ? "bg-secondary text-foreground-secondary" : "bg-brand-subtle text-foreground-brand")}>{tag}</span>}
      <h1 id={titleId} className="typo-title-m">{title}</h1>
      {value && <p className="typo-heading-m text-foreground-brand">{value}</p>}
      {desc && <p className="typo-body-s text-foreground-secondary">{desc}</p>}
      {status && <p role="status" className="mt-[var(--vp-space-stack-xs)] rounded-14 bg-secondary px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">{status}</p>}
      {children}
    </div>
    {info && info.length > 0 && <>
      <span aria-hidden="true" className={styles.ticketTearH} />
      <dl className={cn("grid gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-card-padding)] pb-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-stack-xs)]", info.length > 2 ? "grid-cols-3" : "grid-cols-2")}>
        {info.map(([label, val, tone]) => <div key={label} className="min-w-0"><dt className="typo-caption-s text-foreground-secondary">{label}</dt><dd className={cn("typo-title-xs tabular-nums", tone === "danger" && "text-foreground-danger")}>{val}</dd></div>)}
      </dl>
    </>}
  </section>
}

/** Khối trắng (Figma [DC] Detail · …, 22/10): cách nhau 8, py 12, tiêu đề pb 8 */
export function DetailBlock({ title, children, id, className }: { title: string; children: React.ReactNode; id: string; className?: string }) {
  return <section aria-labelledby={id} className={cn("mx-[var(--vp-space-item-gap)] mt-[var(--vp-space-stack-sm)] rounded-28 bg-background px-[var(--vp-space-card-padding)] py-[var(--vp-space-card-padding-compact)]", className)}>
    <h2 id={id} className="typo-title-s pb-[var(--vp-space-stack-sm)]">{title}</h2>
    {children}
  </section>
}

/** Danh sách bước đánh số */
export function Steps({ items }: { items: { title?: string; description: string }[] }) {
  return <ol className="flex flex-col gap-[var(--vp-space-stack-md)]">
    {items.map((s, i) => <li key={i} className="flex items-start gap-[var(--vp-space-inline-lg)]">
      <span className="size-[24px] shrink-0 flex items-center justify-center rounded-full bg-brand-subtle text-foreground-brand typo-caption-m">{i + 1}</span>
      <div className="flex flex-col gap-[var(--vp-space-detail-gap)]">{s.title && <h3 className="typo-title-xs">{s.title}</h3>}<p className="typo-body-s text-foreground-secondary">{s.description}</p></div>
    </li>)}
  </ol>
}

export function QrSheet({ open, onClose, code, label, note }: { open: boolean; onClose: () => void; code: string; label: string; note: string }) {
  const qr = React.useMemo(() => {
    const { modules } = QRCode.create(code, { errorCorrectionLevel: "M" })
    let path = ""
    for (let y = 0; y < modules.size; y++) for (let x = 0; x < modules.size; x++) if (modules.get(y, x)) path += `M${x + 4},${y + 4}h1v1h-1z`
    return { path, size: modules.size + 8 }
  }, [code])
  return <BottomSheet open={open} onClose={onClose} title="Xuất trình mã">
    <div className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-gap)] flex flex-col items-center gap-[var(--vp-space-stack-md)]">
      <svg role="img" aria-label={`Mã QR ${label}`} viewBox={`0 0 ${qr.size} ${qr.size}`} width={220} height={220} shapeRendering="crispEdges" className="rounded-14 text-grey-1000">
        <rect width={qr.size} height={qr.size} fill="var(--color-grey-00)" /><path d={qr.path} fill="currentColor" />
      </svg>
      <p className="typo-title-s tabular-nums">{code}</p>
      <p className="typo-body-s text-foreground-secondary">{note}</p>
    </div>
  </BottomSheet>
}

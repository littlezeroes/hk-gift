"use client"

import Link from "next/link"
import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { optimizedAsset } from "../../../optimized-asset"
import { cn } from "@core/lib/utils"
import styles from "../home.module.css"
import { SafeImg } from "../home-states"
import { MediaCard, Rail } from "../home-kit"
import { offlinePrivilegePath, privilegeScene, type OFFLINE_PRIVILEGES } from "./data"

type Privilege = (typeof OFFLINE_PRIVILEGES)[number]

/** Danh sách vé Ưu đãi đối tác (dùng chung Home + màn "Ưu đãi đối tác"): cuống icon · đường xé · tên · mức giảm · HSD · "Dùng" */
export function PrivilegeTickets({ items, vehicle, href }: { items: readonly Privilege[]; vehicle: "2W" | "4W"; href: (path: string, extra?: Record<string, string>) => string }) {
  return <ul className={cn("px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-sm)]", styles.ticketList)}>
    {items.map(r => { const benefit = r.benefits.find(b => b.vehicle === vehicle); const value = benefit?.value?.replace(/\/lượt$/, ""); const path = href(offlinePrivilegePath(r.id), { from: "h4" })
      return <li key={r.id} className={cn("relative flex h-[100px] items-stretch rounded-14 bg-background", styles.ticketEdge)}>
        <Link prefetch={false} href={path} aria-label={[r.title, value].filter(Boolean).join(": ")} className="absolute inset-0 z-10 rounded-14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        <span aria-hidden="true" className="w-[72px] shrink-0 flex items-center justify-center">
          <SafeImg loading="lazy" decoding="async" src={driverAsset(optimizedAsset(`/driver-care/visuals/privileges-v3/${r.icon}.webp`))} fallbackClassName="rounded-8" className="size-[48px] rounded-8 object-cover" />
        </span>
        <span aria-hidden="true" className={styles.ticketTearV} />
        <span aria-hidden="true" className="min-w-0 flex-1 flex items-center gap-[var(--vp-space-inline-lg)] pl-[var(--vp-space-inline-md)] pr-[var(--vp-space-card-padding-compact)]">
          <span className="min-w-0 flex-1 flex flex-col">
            <span className="typo-body-s truncate">{r.title}</span>
            {value && <span className="typo-title-s whitespace-nowrap">{value}</span>}
            {r.expires && <span className="mt-[var(--vp-space-detail-stack)] typo-caption-m text-foreground-secondary">HSD {r.expires}</span>}
          </span>
          <span className="shrink-0 rounded-full bg-secondary px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-detail-stack)] typo-caption-m">Dùng</span>
        </span>
      </li> })}
  </ul>
}

/** Thẻ Ưu đãi đối tác — đồng bộ thẻ voucher (MediaCard s + đường xé · tên · mức giảm · HSD · tab "Tại cửa hàng") */
export function PartnerCard({ r, vehicle, href, full }: { r: Privilege; vehicle: "2W" | "4W"; href: (path: string, extra?: Record<string, string>) => string; full?: boolean }) {
  const value = r.benefits.find(b => b.vehicle === vehicle)?.value?.replace(/\/lượt$/, "")
  return <div className={cn("relative", full ? "min-w-0" : "shrink-0 snap-start")}>
    <MediaCard tear full={full} size="s" href={href(offlinePrivilegePath(r.id), { from: "h4" })} title={r.title} sub={value}
      art={<SafeImg loading="lazy" decoding="async" src={privilegeScene(r.id)} className="absolute inset-0 h-full w-full object-cover" />}
      meta={r.expires ? <span>HSD {r.expires}</span> : undefined} />
    <span className="pointer-events-none absolute left-0 top-0 z-10 inline-flex h-[24px] items-center rounded-[var(--vp-radius-control-option)] rounded-tl-14 rounded-br-[var(--vp-radius-list-group)] bg-background px-[var(--vp-space-surface-block-inset)] typo-caption-m text-foreground shadow-subtle">Tại cửa hàng</span>
  </div>
}

/** Dải thẻ đối tác (dùng khi cần cuộn ngang) */
export function PartnerRail({ items, vehicle, href }: { items: readonly Privilege[]; vehicle: "2W" | "4W"; href: (path: string, extra?: Record<string, string>) => string }) {
  return <Rail label="Ưu đãi đối tác">{items.map(r => <PartnerCard key={r.id} r={r} vehicle={vehicle} href={href} />)}</Rail>
}

/** Nền "Ưu đãi đối tác" (20/10): bản đồ thành phố 3D xám kiểu nền app Green SM, mờ dần về nền trang ở đáy */
export function PartnerMapBg() {
  return <img aria-hidden="true" alt="" src="/driver-care/visuals/decor/partner-map.webp" loading="lazy" decoding="async"
    className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[200px] w-full object-cover object-[left_top] [mask-image:linear-gradient(180deg,var(--vp-color-component-mask-opaque)_50%,transparent)]" />
}

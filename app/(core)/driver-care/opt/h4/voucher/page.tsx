"use client"


import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { NAV_H4 } from "../../../_v2"
import { Lock } from "lucide-react"
import { MediaCard } from "../home-kit"
import { SafeImg, ZoneEmpty } from "../home-states"
import { useDC } from "../../../_ui"
import { personaOf, rankTier } from "../../../_persona"
import { rankVisual } from "../../../rank-config"
import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { optimizedAsset } from "../../../optimized-asset"
import { reached, PHASE_LABEL, CATS, CAT_SHORT, SUBS } from "../../../_content"
import { VOUCHER_DETAILS, voucherScene } from "./details"
import { PartnerCard } from "../privileges/ticket"
import { OFFLINE_PRIVILEGES } from "../privileges/data"
import { cn } from "@core/lib/utils"
import styles from "../home.module.css"

/* Tab Ưu đãi (20/10): cùng ngôn ngữ thẻ với Trang chủ (MediaCard s: ảnh cảnh GSM 4:3 · đường xé · tên 2 dòng · mô tả 1 dòng · meta ghim đáy).
 * Màn gốc của tab → không có nút X. 1 lưới duy nhất: ưu đãi dùng được xếp trước, chưa mở xếp sau (khoá + "Mở từ …" ở meta). */
export default function AllVouchers() {
  const router = useRouter()
  const { href, phase, tier, seg } = useDC()
  const vehicle: "2W" | "4W" = seg.startsWith("4w") ? "4W" : "2W"
  const searchParams = useSearchParams()
  const [retried, setRetried] = React.useState(false)
  const listState = retried ? null : searchParams.get("state")
  const member = personaOf(tier, searchParams.get("persona"))
  const visual = rankVisual(rankTier(member.rank), member.rank)
  const initialSub = SUBS.find(sub => sub.key === searchParams.get("sub"))
  const [segment, setSegment] = React.useState(initialSub?.parent ?? "all")
  const tabs = [{ value: "all", label: "Tất cả" }, ...CATS.filter(cat => VOUCHER_DETAILS.some(v => v.cat === cat)).map(cat => ({ value: cat, label: CAT_SHORT[cat] })), { value: "partner", label: "Đối tác" }]
  const vouchers = listState === "empty" || listState === "error" ? [] : segment === "partner" ? [] : VOUCHER_DETAILS.filter(voucher => segment === "all" || voucher.cat === segment)
  const partners = listState ? [] : segment === "all" || segment === "partner" ? OFFLINE_PRIVILEGES : []
  const sorted = [...vouchers.filter(v => reached(phase, v.from)), ...vouchers.filter(v => !reached(phase, v.from))]
  /* Thẻ giống Home (20/10): viền + badge tuỳ trường hợp — còn N lượt (tab vàng "xN") · dùng hết ("Hết lượt", mờ) · chưa mở (khoá + "Mở từ …" ở meta) */
  const brokenImg = searchParams.get("item") === "img" // xem thử ảnh lỗi → thẻ đầu hiện ảnh voucher mặc định
  const card = (v: (typeof VOUCHER_DETAILS)[number], open: boolean, i: number) => { const used = v.uses === 0
    return <div key={v.id} className="relative min-w-0">
      <MediaCard full size="s" tear href={href(`/driver-care/opt/h4/voucher/${v.id}`)} disabled={used}
        title={v.label} sub={v.sub}
        art={<SafeImg broken={brokenImg && i === 0} fallbackSrc="/driver-care/visuals/voucher-default.webp" loading="lazy" decoding="async" src={voucherScene(v)} alt="" className={cn("absolute inset-0 h-full w-full object-cover", (!open || used) && "opacity-60 grayscale-[40%]")} />}
        meta={open ? <span>{v.expires && `HSD ${v.expires}`}</span> : <span className="flex items-center gap-[var(--vp-space-inline-xs)]"><Lock size={12} />Mở từ {PHASE_LABEL[v.from].replace("+", "")}</span>} />
      {used && <span className="pointer-events-none absolute left-0 top-0 z-10 inline-flex h-[20px] items-center rounded-14 bg-secondary px-[var(--vp-space-inline-sm)] typo-caption-m text-foreground-secondary">Hết lượt</span>}
      {open && !used && v.uses ? <span aria-label={`Còn ${v.uses} lượt`} className="pointer-events-none absolute left-0 top-0 z-10 inline-flex h-[24px] min-w-[40px] items-center justify-center rounded-14 bg-brand-subtle px-[var(--vp-space-surface-block-inset)] typo-title-xs text-foreground-brand">x{v.uses}</span> : null}
    </div> }
  return <main className={cn("mx-auto max-w-[390px] min-h-screen bg-sub-primary text-foreground pb-[var(--vp-layout-clearance-action-spacious)]", styles.ticketList, styles.dcRadius)}>
    {/* Phần đầu NGOÀI sheet (giống Trang chủ): tiêu đề bên trái · graphic chồng thẻ voucher bên phải */}
    <div className="relative isolate overflow-visible">
      {/* Nền theo hạng — cùng ảnh nền hero Trang chủ (rank-glass) */}
      <div aria-hidden="true" className="absolute inset-0 -bottom-[32px] -z-10 overflow-hidden bg-brand-subtle"><img decoding="async" src={driverAsset(optimizedAsset(visual.background))} alt="" className="h-full w-full object-cover object-top dark:opacity-20" /></div>
      <Header hostTypography variant="large-title" largeTitle="Ưu đãi" className="bg-transparent [&>div:nth-child(2)]:h-[8px]" />
      <div aria-hidden="true" className="h-[92px]" />
      {/* Ảnh 3D chồng voucher (gen 20/10) — trang trí, cài sau mép sheet */}
      <img aria-hidden="true" decoding="async" src="/driver-care/visuals/gsm-voucher-icons/voucher-stack.webp" alt="" className="pointer-events-none absolute right-[12px] -bottom-[22px] w-[168px] object-contain" />
    </div>
    <div className="relative z-10 -mt-[var(--vp-space-section-group-gap)] rounded-t-28 bg-sub-primary pt-[var(--vp-space-stack-xs)]">
    {/* Danh mục: chip bo tròn có số lượng (Mobbin: Revolut Rewards), cuộn ngang như Trang chủ */}
    <div role="group" aria-label="Nhóm ưu đãi" className="flex gap-[var(--vp-space-inline-md)] overflow-x-auto px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] [scrollbar-width:none]">
      {tabs.map(t => <Chip key={t.value} size="sm" selected={segment === t.value} aria-pressed={segment === t.value} onClick={() => setSegment(t.value)}>
        {t.label}{!listState && <span className="ml-[var(--vp-space-inline-xs)] tabular-nums opacity-60">{t.value === "all" ? VOUCHER_DETAILS.length + OFFLINE_PRIVILEGES.length : t.value === "partner" ? OFFLINE_PRIVILEGES.length : VOUCHER_DETAILS.filter(v => v.cat === t.value).length}</span>}
      </Chip>)}
    </div>
    {listState === "error" && <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]"><div role="alert" className="rounded-28 bg-background p-[var(--vp-space-card-padding)]"><h2 className="typo-title-s">Có lỗi xảy ra</h2><p className="pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-md)] typo-body-s text-foreground-secondary">Vui lòng thử lại sau.</p><Button variant="primary" onClick={() => setRetried(true)}>Thử lại</Button></div></section>}
    {sorted.length > 0 && <section aria-label="Danh sách ưu đãi">
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">{sorted.map((v, i) => card(v, reached(phase, v.from), i))}</div>
    </section>}
    {/* Ưu đãi đối tác (20/10): bản sao của section Home, thành 1 tab "Đối tác" — cùng thẻ voucher */}
    {partners.length > 0 && <section aria-labelledby="partner-title">
      <h2 id="partner-title" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">Ưu đãi đối tác</h2>
      <div className="px-[var(--vp-space-card-padding)] grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">{partners.map(r => <PartnerCard key={r.id} r={r} vehicle={vehicle} href={href} full />)}</div>
    </section>}
    {/* Danh mục trống (Figma [DC] Zone states · Empty, 23/10): minh hoạ riêng của Zone states, không dùng lại voucher-stack của hero */}
    {listState !== "error" && vouchers.length === 0 && partners.length === 0 && <div className="pt-[var(--vp-space-section-break)]"><ZoneEmpty title="Chưa có ưu đãi trong danh mục này" description="Ưu đãi mới sẽ được cập nhật theo hạng của bạn." /></div>}
    </div>
    <FixedBottom showHomeIndicator className="pointer-events-none max-w-[390px] mx-auto bg-transparent z-40 pt-0">
      <GlassBar className="pointer-events-auto" items={NAV_H4} activeItem="uu-dai" onItemChange={value => router.push(href(NAV_H4.find(item => item.value === value)!.path))} />
    </FixedBottom>
  </main>
}

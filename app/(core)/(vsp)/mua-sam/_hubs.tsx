"use client"
/* Ba hướng hub Mua sắm (user 2026-11-19: redesign toàn bộ, chọn 1 trong 3 trước khi làm hết luồng).
 * Cùng nội dung PRD-MKP-01 (thứ tự section EP_MHUB.US01 AC 02), chỉ khác cách trình bày. Chỉ ghép DS + token. */
import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Notification03Icon, Location01Icon, Calendar03Icon, CubeIcon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Section } from "@vsp/design-system/components/composite/section/section"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { cn } from "@core/lib/utils"
import { HUB, SECTION_TITLES as T, POSTERS, STORE_GROUPS, tileIcon, PICKS, EXPERIENCE, OFFERS, offersOf, visibleCategories, vpoint, railShows, railStatus, showWhen, showPrice, HERO_SHOW_ID, type OfferCategory, type Poster, type StoreTile } from "./_data"

export type Direction = "a" | "b" | "c"

/* ── Phần dùng chung ───────────────────────────────────────────────── */
function Bell() {
  /* EP_MNTF.US01 AC 01: chấm (không phải số), nhãn trợ năng có/không. */
  return <IconButton icon={Notification03Icon} label="Thông báo, có thông báo chưa đọc" className="relative">
    <span aria-hidden="true" className="absolute right-[var(--vp-space-item-gap-compact)] top-[var(--vp-space-item-gap-compact)] size-[8px] rounded-full bg-danger ring-2 ring-background" />
  </IconButton>
}
function HubHeader() {
  return <Header variant="large-title" largeTitle={HUB.title} description={HUB.description} trailing={<Bell />} />
}
const posterBadge = (p: Poster) => (p.kind === "flash" ? "FLASH SALE" : p.kind === "hot" ? (p.presale ? "HOT · presale hội viên" : "HOT") : "Sa bàn 3D")
const posterTitle = (p: Poster) => (p.kind === "flash" ? p.title : p.kind === "hot" ? p.title : p.zone)
const posterLine = (p: Poster) => (p.kind === "hot" ? `${p.when} · ${p.price}` : p.line)
const posterBrand = (p: Poster) => (p.kind === "flash" ? p.brand : p.kind === "map" ? p.project : "Sự kiện")

/** Ô gian hàng (EP_MSTO.US01 AC 01 + US02 AC 01): icon + nhãn tối đa 2 dòng; Sắp có = icon mờ, chữ phụ, nhãn góc phải. */
function Tile({ t, size = 56, plate = "bg-secondary" }: { t: StoreTile; size?: number; plate?: string }) {
  return <Button variant="surface" size="40" disabled={t.soon} aria-label={t.soon ? `${t.label}, Sắp có` : t.label}
    className="!h-auto !w-full !flex-col !gap-[var(--vp-space-stack-sm)] !bg-transparent !p-0 !shadow-none disabled:!opacity-100">
    <span className={cn("relative grid place-items-center rounded-14", plate)} style={{ width: size, height: size }}>
      <img src={tileIcon(t.icon)} alt="" width={size - 12} height={size - 12} className={cn(t.soon && "opacity-40")} />
      {t.soon && <Badge aria-hidden="true" className="absolute -right-[var(--vp-space-item-gap-compact)] -top-[var(--vp-space-stack-sm)] !h-[18px] !px-[var(--vp-space-inline-sm)] typo-caption-2xs ring-2 ring-background">Sắp có</Badge>}
    </span>
    <span className={cn("typo-body-xs text-center [text-wrap:pretty] line-clamp-2", t.soon ? "text-foreground-tertiary" : "text-foreground")}>{t.label}</span>
  </Button>
}
function StoreGrid({ plate }: { plate?: string }) {
  return <div className="flex flex-col gap-[var(--vp-space-stack-xl)]">{STORE_GROUPS.map(g => <div key={g.id} className="flex flex-col gap-[var(--vp-space-stack-md)]">
    <p className="typo-body-s text-foreground-secondary">{g.name}</p>
    <div className="grid grid-cols-4 gap-x-[var(--vp-space-inline-md)] gap-y-[var(--vp-space-stack-lg)]">{g.items.map(t => <Tile key={t.id} t={t} plate={plate} />)}</div>
  </div>)}</div>
}
function OfferChips({ value, onChange }: { value: OfferCategory | "Tất cả"; onChange: (c: OfferCategory | "Tất cả") => void }) {
  return <div className="-mx-[var(--vp-space-screen-inset)] flex gap-[var(--vp-space-inline-md)] overflow-x-auto px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-xs)] [scrollbar-width:none]" role="tablist" aria-label="Loại ưu đãi">
    {(["Tất cả", ...visibleCategories()] as const).map(c => <Chip key={c} size="md" variant="filled" selected={value === c} onPress={() => onChange(c)}>{c}</Chip>)}
  </div>
}
const Rail = ({ children, gap = 12 }: { children: React.ReactNode; gap?: number }) =>
  <div className="-mx-[var(--vp-space-screen-inset)] flex snap-x snap-mandatory overflow-x-auto px-[var(--vp-space-screen-inset)] [scroll-padding-inline:22px] [scrollbar-width:none]" style={{ gap }}>{children}</div>
const Bottom = () => <div aria-hidden="true" className="h-[96px]" />

/* ── A · Biên tập: nền tối, poster lớn, thẻ ảnh chữ phủ ───────────────────── */
function HubA() {
  const [cat, setCat] = React.useState<OfferCategory | "Tất cả">("Tất cả")
  return <div className="dark min-h-full bg-background text-foreground">
    <HubHeader />
    <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]">
      <Rail>{POSTERS.map(p => <a key={p.id} href="#" className="relative block aspect-[4/5] w-[300px] shrink-0 snap-start overflow-hidden rounded-28 bg-secondary">
        <img src={p.image} alt="" className="absolute inset-0 size-full object-cover" />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--surface-black)] via-transparent to-transparent" />
        <span className="absolute left-[var(--vp-space-card-padding)] top-[var(--vp-space-stack-lg)]"><Badge variant={p.kind === "hot" ? "danger" : p.kind === "flash" ? "warning" : "default"}>{posterBadge(p)}</Badge></span>
        <span className="absolute inset-x-[var(--vp-space-card-padding)] bottom-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-xs)] text-foreground-white">
          <span className="typo-caption-m opacity-80">{posterBrand(p)}</span>
          <span className="typo-title-l [text-wrap:pretty]">{posterTitle(p)}</span>
          <span className="typo-body-s opacity-80">{posterLine(p)}</span>
        </span>
      </a>)}</Rail>
    </div>
    <Section title={T.stores} className="px-[var(--vp-space-screen-inset)]"><StoreGrid /></Section>
    <Section title={T.picks} className="px-[var(--vp-space-screen-inset)]">
      <Rail>{PICKS.map(k => <a key={k.id} href="#" className="relative block aspect-[3/4] w-[220px] shrink-0 snap-start overflow-hidden rounded-28 bg-secondary">
        <img src={k.image} alt="" className="absolute inset-0 size-full object-cover" />
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--surface-black)] via-[var(--surface-black)]/30 to-transparent" />
        <span className="absolute inset-x-[var(--vp-space-item-content-gap)] bottom-[var(--vp-space-item-content-gap)] flex flex-col gap-[var(--vp-space-detail-gap)] text-foreground-white">
          <span className="typo-caption-m opacity-80">{k.brand}</span>
          <span className="typo-title-s line-clamp-2">{k.title}</span>
          <span className="typo-body-s font-semibold">{k.price}</span>
          <span className="mt-[var(--vp-space-stack-sm)] flex items-center gap-[var(--vp-space-inline-sm)] typo-caption-m opacity-80">{k.logo && <img src={k.logo} alt="" className="h-[14px] w-auto" />}{k.why}</span>
        </span>
      </a>)}</Rail>
    </Section>
    <Section title={T.experience} className="px-[var(--vp-space-screen-inset)]">
      <div className="overflow-hidden rounded-28 bg-secondary">
        <div className="relative aspect-[16/10]"><img src={EXPERIENCE.poster.image} alt="" className="absolute inset-0 size-full object-cover" />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--surface-black)] to-transparent" />
          <span className="absolute inset-x-[var(--vp-space-card-padding)] bottom-[var(--vp-space-item-content-gap)] flex flex-col text-foreground-white"><span className="typo-caption-m opacity-80">{EXPERIENCE.poster.project}</span><span className="typo-title-m">{EXPERIENCE.poster.zone}</span><span className="typo-body-s opacity-80">{EXPERIENCE.poster.line}</span></span></div>
        <a href="#" className="flex items-center justify-between px-[var(--vp-space-card-padding)] py-[var(--vp-space-surface-inline-inset)] typo-body-m font-semibold">{EXPERIENCE.poster.cta}<HugeiconsIcon icon={ArrowRight01Icon} size={20} /></a>
      </div>
      <div className="mt-[var(--vp-space-stack-md)] grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">{EXPERIENCE.rows.map(r => <a key={r.id} href="#" className="flex flex-col gap-[var(--vp-space-item-gap-compact)] rounded-28 bg-secondary p-[var(--vp-space-card-padding)]"><img src={tileIcon(r.icon)} alt="" width={36} height={36} /><span className="typo-body-m font-semibold">{r.label}</span></a>)}</div>
    </Section>
    <Section title={T.events} actionLabel="Xem tất cả" className="px-[var(--vp-space-screen-inset)]">
      <Rail>{railShows().map(s => <a key={s.id} href="#" className="block w-[180px] shrink-0 snap-start">
        <span className="relative block aspect-square overflow-hidden rounded-28 bg-secondary"><img src={s.image} alt="" className="size-full object-cover" />
          {(s.id === HERO_SHOW_ID || s.detailsPending) && <span className="absolute left-[var(--vp-space-item-gap-compact)] top-[var(--vp-space-item-gap-compact)]"><Badge variant={s.id === HERO_SHOW_ID ? "danger" : "default"}>{s.id === HERO_SHOW_ID ? "HOT" : "Chưa cập nhật"}</Badge></span>}</span>
        <span className="mt-[var(--vp-space-item-gap-compact)] block typo-caption-s text-foreground-brand-secondary">{railStatus(s)}</span>
        <span className="mt-[var(--vp-space-detail-gap)] block typo-body-m font-semibold line-clamp-2">{s.title}</span>
        <span className="block typo-body-s text-foreground-secondary">{showWhen(s)} · {showPrice(s)}</span>
      </a>)}</Rail>
    </Section>
    <Section title={T.offers} actionLabel="Xem tất cả" className="px-[var(--vp-space-screen-inset)]">
      <OfferChips value={cat} onChange={setCat} />
      <div className="mt-[var(--vp-space-stack-md)] grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">{offersOf(cat).map(o => <a key={o.id} href="#" className="overflow-hidden rounded-28 bg-secondary">
        <span className="block aspect-[4/3] bg-tertiary"><img src={o.art} alt="" className="size-full object-cover" /></span>
        <span className="flex flex-col gap-[var(--vp-space-detail-gap)] p-[var(--vp-space-card-padding-compact)]"><span className="flex items-center gap-[var(--vp-space-inline-sm)] typo-caption-m text-foreground-secondary"><img src={o.logo} alt="" className="h-[14px] w-auto" />{o.brand}</span><span className="typo-body-s font-semibold line-clamp-2">{o.title}</span><span className="typo-body-s text-foreground-brand-secondary font-semibold">{vpoint(o.cost)}</span></span>
      </a>)}</div>
    </Section>
    <Bottom />
  </div>
}

/* ── B · Danh mục: nền sáng, rail thẻ ảnh có meta bên dưới ───────────────── */
function HubB() {
  const [cat, setCat] = React.useState<OfferCategory | "Tất cả">("Tất cả")
  return <div className="min-h-full bg-background text-foreground">
    <HubHeader />
    <div className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]">
      <Rail>{POSTERS.map(p => <a key={p.id} href="#" className="block w-[318px] shrink-0 snap-start overflow-hidden rounded-28 bg-secondary">
        <span className="relative block aspect-[16/9]"><img src={p.image} alt="" className="size-full object-cover" /><span className="absolute left-[var(--vp-space-inline-lg)] top-[var(--vp-space-stack-md)]"><Badge variant={p.kind === "hot" ? "danger" : p.kind === "flash" ? "warning" : "default"}>{posterBadge(p)}</Badge></span></span>
        <span className="flex flex-col gap-[var(--vp-space-detail-gap)] p-[var(--vp-space-surface-inline-inset)]"><span className="typo-caption-m text-foreground-secondary">{posterBrand(p)}</span><span className="typo-title-s line-clamp-1">{posterTitle(p)}</span><span className="typo-body-s text-foreground-secondary line-clamp-1">{posterLine(p)}</span></span>
      </a>)}</Rail>
    </div>
    <Section title={T.stores} actionLabel="Xem tất cả" className="px-[var(--vp-space-screen-inset)]"><StoreGrid /></Section>
    <Section title={T.picks} className="px-[var(--vp-space-screen-inset)]">
      <Rail>{PICKS.map(k => <a key={k.id} href="#" className="flex w-[200px] shrink-0 snap-start flex-col overflow-hidden rounded-28 bg-secondary">
        <span className="block aspect-square bg-tertiary"><img src={k.image} alt="" className="size-full object-cover" /></span>
        <span className="flex flex-1 flex-col gap-[var(--vp-space-detail-gap)] p-[var(--vp-space-card-padding-compact)]"><span className="typo-caption-m text-foreground-secondary">{k.brand}</span><span className="typo-body-m font-semibold line-clamp-2">{k.title}</span><span className="typo-body-s font-semibold">{k.price}</span></span>
        <span className="flex items-center gap-[var(--vp-space-inline-sm)] border-t border-border px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-surface-block-inset)] typo-caption-m text-foreground-secondary">{k.logo && <img src={k.logo} alt="" className="h-[14px] w-auto" />}<span className="line-clamp-1">{k.why}</span></span>
      </a>)}</Rail>
    </Section>
    <Section title={T.experience} className="px-[var(--vp-space-screen-inset)]">
      <a href="#" className="flex overflow-hidden rounded-28 bg-secondary">
        <span className="w-[132px] shrink-0"><img src={EXPERIENCE.poster.image} alt="" className="size-full object-cover" /></span>
        <span className="flex flex-col justify-center gap-[var(--vp-space-detail-gap)] p-[var(--vp-space-surface-inline-inset)]"><span className="typo-caption-m text-foreground-secondary">{EXPERIENCE.poster.project}</span><span className="typo-body-m font-semibold">{EXPERIENCE.poster.zone}</span><span className="typo-body-s text-foreground-secondary">{EXPERIENCE.poster.line}</span><span className="mt-[var(--vp-space-detail-stack)] flex items-center gap-[var(--vp-space-inline-xs)] typo-body-s font-semibold">{EXPERIENCE.poster.cta}<HugeiconsIcon icon={ArrowRight01Icon} size={16} /></span></span>
      </a>
      <div className="mt-[var(--vp-space-stack-sm)] flex flex-col">{EXPERIENCE.rows.map(r => <a key={r.id} href="#" className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)]"><span className="grid size-[44px] place-items-center rounded-14 bg-secondary"><img src={tileIcon(r.icon)} alt="" width={32} height={32} /></span><span className="flex-1 typo-body-m">{r.label}</span><HugeiconsIcon icon={ArrowRight01Icon} size={20} className="text-foreground-tertiary" /></a>)}</div>
    </Section>
    <Section title={T.events} actionLabel="Xem tất cả" className="px-[var(--vp-space-screen-inset)]">
      <Rail>{railShows().map(s => <a key={s.id} href="#" className="flex w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-28 bg-secondary">
        <span className="relative block aspect-[16/9]"><img src={s.image} alt="" className="size-full object-cover" />{(s.id === HERO_SHOW_ID || s.detailsPending) && <span className="absolute left-[var(--vp-space-inline-lg)] top-[var(--vp-space-stack-md)]"><Badge variant={s.id === HERO_SHOW_ID ? "danger" : "default"}>{s.id === HERO_SHOW_ID ? "HOT" : "Chưa cập nhật"}</Badge></span>}</span>
        <span className="flex flex-col gap-[var(--vp-space-stack-xs)] p-[var(--vp-space-surface-inline-inset)]"><Badge variant={railStatus(s).startsWith("ĐANG") ? "success" : "default"} className="self-start">{railStatus(s)}</Badge><span className="typo-body-m font-semibold line-clamp-1">{s.title}</span><span className="flex items-center gap-[var(--vp-space-inline-sm)] typo-body-s text-foreground-secondary"><HugeiconsIcon icon={Calendar03Icon} size={14} />{showWhen(s)} · {showPrice(s)}</span></span>
      </a>)}</Rail>
    </Section>
    <Section title={T.offers} actionLabel="Xem tất cả" className="px-[var(--vp-space-screen-inset)]">
      <OfferChips value={cat} onChange={setCat} />
      <div className="mt-[var(--vp-space-stack-md)]"><Rail>{offersOf(cat).map(o => <a key={o.id} href="#" className="flex w-[160px] shrink-0 snap-start flex-col overflow-hidden rounded-28 bg-secondary">
        <span className="block aspect-square bg-tertiary"><img src={o.art} alt="" className="size-full object-cover" /></span>
        <span className="flex flex-col gap-[var(--vp-space-detail-gap)] p-[var(--vp-space-card-padding-compact)]"><span className="flex items-center gap-[var(--vp-space-inline-sm)] typo-caption-m text-foreground-secondary"><img src={o.logo} alt="" className="h-[14px] w-auto" />{o.brand}</span><span className="typo-body-s font-semibold line-clamp-2">{o.title}</span><span className="typo-body-s font-semibold">{vpoint(o.cost)}</span></span>
      </a>)}</Rail></div>
    </Section>
    <Bottom />
  </div>
}

/* ── C · Tiện ích: nền xám, mỗi section một card trắng, nội dung dạng list ── */
const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => <div className={cn("rounded-28 bg-background p-[var(--vp-space-card-padding-compact)]", className)}>{children}</div>
function Row({ image, eyebrow, title, line, meta, round = false }: { image: string; eyebrow?: React.ReactNode; title: string; line?: React.ReactNode; meta?: React.ReactNode; round?: boolean }) {
  return <a href="#" className="flex items-center gap-[var(--vp-space-inline-lg)] rounded-14 p-[var(--vp-space-surface-block-inset)]">
    <span className={cn("size-[64px] shrink-0 overflow-hidden bg-secondary", round ? "rounded-full" : "rounded-14")}><img src={image} alt="" className="size-full object-cover" /></span>
    <span className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-detail-gap)]">{eyebrow && <span className="typo-caption-m text-foreground-secondary">{eyebrow}</span>}<span className="typo-body-m font-semibold line-clamp-1">{title}</span>{line && <span className="typo-body-s text-foreground-secondary line-clamp-1">{line}</span>}{meta}</span>
    <HugeiconsIcon icon={ArrowRight01Icon} size={20} className="shrink-0 text-foreground-tertiary" />
  </a>
}
function HubC() {
  const [cat, setCat] = React.useState<OfferCategory | "Tất cả">("Tất cả")
  const [i, setI] = React.useState(0)
  const p = POSTERS[i]
  return <div className="min-h-full bg-secondary text-foreground">
    <div className="bg-secondary"><HubHeader /></div>
    <div className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]">
      <Card className="!p-0 overflow-hidden">
        <a href="#" className="relative block aspect-[16/9]"><img src={p.image} alt="" className="size-full object-cover" /><span className="absolute left-[var(--vp-space-inline-lg)] top-[var(--vp-space-stack-md)]"><Badge variant={p.kind === "hot" ? "danger" : p.kind === "flash" ? "warning" : "default"}>{posterBadge(p)}</Badge></span></a>
        <div className="flex items-end justify-between gap-[var(--vp-space-inline-lg)] p-[var(--vp-space-card-padding)]"><div className="flex min-w-0 flex-col gap-[var(--vp-space-detail-gap)]"><span className="typo-caption-m text-foreground-secondary">{posterBrand(p)}</span><span className="typo-title-s line-clamp-1">{posterTitle(p)}</span><span className="typo-body-s text-foreground-secondary line-clamp-1">{posterLine(p)}</span></div>
          <div className="flex shrink-0 gap-[var(--vp-space-inline-sm)] pb-[var(--vp-space-detail-stack)]" role="tablist" aria-label="Nổi bật">{POSTERS.map((_, k) => <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={`Nổi bật ${k + 1}`} onClick={() => setI(k)} className={cn("h-[6px] rounded-full transition-all", k === i ? "w-[18px] bg-foreground" : "w-[6px] bg-tertiary")} />)}</div></div>
      </Card>
      <Card><p className="px-[var(--vp-space-surface-block-inset)] pb-[var(--vp-space-stack-md)] pt-[var(--vp-space-stack-xs)] typo-title-s">{T.stores}</p><div className="px-[var(--vp-space-surface-block-inset)] pb-[var(--vp-space-stack-sm)]"><StoreGrid /></div></Card>
      <Card><p className="px-[var(--vp-space-surface-block-inset)] pb-[var(--vp-space-stack-xs)] pt-[var(--vp-space-stack-xs)] typo-title-s">{T.picks}</p>{PICKS.map(k => <Row key={k.id} image={k.image} eyebrow={k.brand} title={k.title} line={k.price} meta={<span className="mt-[var(--vp-space-detail-gap)] flex items-center gap-[var(--vp-space-inline-sm)] typo-caption-m text-foreground-tertiary">{k.logo && <img src={k.logo} alt="" className="h-[12px] w-auto" />}{k.why}</span>} />)}</Card>
      <Card><p className="px-[var(--vp-space-surface-block-inset)] pb-[var(--vp-space-stack-xs)] pt-[var(--vp-space-stack-xs)] typo-title-s">{T.experience}</p>
        <Row image={EXPERIENCE.poster.image} eyebrow={EXPERIENCE.poster.project} title={EXPERIENCE.poster.zone} line={EXPERIENCE.poster.cta} />
        {EXPERIENCE.rows.map(r => <Row key={r.id} image={tileIcon(r.icon)} title={r.label} />)}
      </Card>
      <Card><div className="flex items-center justify-between px-[var(--vp-space-surface-block-inset)] pb-[var(--vp-space-stack-xs)] pt-[var(--vp-space-stack-xs)]"><p className="typo-title-s">{T.events}</p><Button variant="secondary" size="32">Xem tất cả</Button></div>
        {railShows().slice(0, 4).map(s => <Row key={s.id} image={s.image} eyebrow={<span className={railStatus(s).startsWith("ĐANG") ? "text-foreground-success" : undefined}>{railStatus(s)}</span>} title={s.title} line={`${showWhen(s)} · ${showPrice(s)}`} />)}
      </Card>
      <Card><div className="flex items-center justify-between px-[var(--vp-space-surface-block-inset)] pb-[var(--vp-space-stack-md)] pt-[var(--vp-space-stack-xs)]"><p className="typo-title-s">{T.offers}</p><Button variant="secondary" size="32">Xem tất cả</Button></div>
        <div className="px-[var(--vp-space-surface-block-inset)]"><OfferChips value={cat} onChange={setCat} /></div>
        {offersOf(cat).map(o => <Row key={o.id} image={o.art} eyebrow={o.brand} title={o.title} line={vpoint(o.cost)} />)}
      </Card>
    </div>
    <Bottom />
  </div>
}

export const DIRECTIONS: Record<Direction, { name: string; note: string; View: () => React.ReactElement }> = {
  a: { name: "A · Biên tập", note: "Nền tối, poster lớn 4:5, thẻ ảnh chữ phủ — cảm giác tạp chí/sự kiện (tham khảo Luma, Swiggy Scenes).", View: HubA },
  b: { name: "B · Danh mục", note: "Nền sáng, rail thẻ ảnh có meta bên dưới — lướt nhiều, đọc rõ giá/trạng thái (tham khảo Qantas Shop, GoHenry Offers).", View: HubB },
  c: { name: "C · Tiện ích", note: "Nền xám, mỗi section một card trắng, nội dung dạng list — cùng pattern với các module Done ở hub Tiện ích.", View: HubC },
}
export { OFFERS }

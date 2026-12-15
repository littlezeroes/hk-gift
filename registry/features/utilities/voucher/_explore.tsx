"use client"
/* Khám phá: Đổi ưu đãi (v1 12-01) · Thương hiệu (12-05) · voucher theo thương hiệu / danh mục (12-04, 12-07) · Tìm kiếm (12-09…12-13). */
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Search01Icon } from "@hugeicons/core-free-icons"
import * as React from "react"
import { WalletFeedbackState as FeedbackState, WalletEmptyState as EmptyState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { CoreSearchBar as SearchBar } from "@vsp/design-system/components/composite/search-bar/search-bar"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Phone } from "@core-app/(vsp)/core-wallet/flows/_ui"
import { BRANDS, CATEGORIES, STATE_ART, VOUCHERS, brandOf, fold, formatPoints, inArea, type Voucher } from "./_data"
import { Coin, useVoucher } from "./_shared"
import { AreaEmpty, BrandLogo, ListHead, LogoTile, Price, SectionHead, VoucherGrid, VoucherRow } from "./_parts"
import css from "./voucher.module.css"

function StateArt({ src }: { src: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" width={72} height={72} className={css.statusArt} />
}

/* The balance docks under the page title once its value scrolls under the sheet edge (the scroller's top).
   The subtitle is always rendered and only revealed here, so the title glides up instead of jumping; hidden = visibility:hidden,
   so screen readers don't hear the balance twice. AAA: full-strength ink, 13px (the shared header dims <p> to .7). */
const DOCK_CSS = `
[data-scenario="voucher-explore"] [data-wallet-header] p{max-height:0;opacity:0;visibility:hidden;overflow:hidden;transition:max-height .22s cubic-bezier(.2,.7,.2,1),opacity .16s ease,visibility 0s linear .22s}
[data-scenario="voucher-explore"][data-balance-docked] [data-wallet-header] p{display:flex;align-items:center;gap:var(--vp-space-stack-xs);max-height:20px;opacity:1;visibility:visible;font-family:var(--vp-type-title-xs-family);font-size:var(--vp-type-title-xs-size);line-height:var(--vp-type-title-xs-line-height);font-weight:var(--vp-type-title-xs-weight);letter-spacing:var(--vp-type-title-xs-letter-spacing);font-variant-numeric:tabular-nums;transition-delay:0s}
[data-scenario="voucher-explore"][data-balance-docked] [data-wallet-header] p::before{content:"";flex:none;width:16px;height:16px;background:url(/vinclub/dls/vpoint.png) center/contain no-repeat}
@media (prefers-reduced-motion:reduce){[data-scenario="voucher-explore"] [data-wallet-header] p{transition:none}}
`

export function Explore() {
  const { available, owned, area, push, exit, presentation } = useVoucher()
  const list = VOUCHERS.filter(v => inArea(v, area))
  const active = owned.filter(o => o.status === "active").length
  const balanceRef = React.useRef<HTMLElement>(null)
  const [docked, setDocked] = React.useState(false)
  React.useEffect(() => {
    const node = balanceRef.current
    const root = node?.closest<HTMLElement>("[data-core-scroll]")
    if (!node || !root) return
    const watch = new IntersectionObserver(([entry]) => setDocked(!entry.isIntersecting && entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0)), { root, threshold: 0 })
    watch.observe(node)
    return () => watch.disconnect()
  }, [])
  React.useEffect(() => {
    const phone = balanceRef.current?.closest<HTMLElement>("[data-core-phone]")
    if (!phone) return
    phone.toggleAttribute("data-balance-docked", docked)
    return () => phone.removeAttribute("data-balance-docked")
  }, [docked])
  return <Phone headerTone={presentation==="shopping"?"home-light":"white"} title="Đổi ưu đãi" subtitle={`${formatPoints(available)} VPoint`} onBack={exit} scenarioId="voucher-explore"
    trailing={<IconButton icon={Search01Icon} iconSize={22} strokeWidth={1.5} label="Tìm kiếm ưu đãi" onClick={() => push({ screen: "search" })} />}>
    {/* Two equal stat tiles (2026-11-11): label, then icon + value at one size, so neither side outweighs the other.
       No "khả dụng" / "còn hạn": a shown balance is the usable one. Voucher của tôi opens the list (the chevron marks it). */}
    <style>{DOCK_CSS}</style>
    <div className={`${css.pad} pt-[var(--vp-space-card-padding)]`}>
      <div className={css.summary}>
        <div className={css.stat} role="group" aria-label={`VPoint: ${formatPoints(available)}`}>
          <span className={css.statLabel}>VPoint</span>
          <strong ref={balanceRef} className={css.statValue}><Coin size={22} />{formatPoints(available)}</strong>
        </div>
        {/* dls-allow: raw-button — "Voucher của tôi" stat card (label + value, v1 12-01) paired with the balance card; no DLS stat card */}
        <button type="button" className={css.stat} aria-label={`Voucher của tôi: ${active}`} onClick={() => push({ screen: "mine" })}>
          <span className={css.statLabel}>Voucher của tôi<HugeiconsIcon icon={ArrowRight01Icon} size={16} className={css.statChevron} aria-hidden /></span>
          <span className={css.statValue}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={STATE_ART.voucher} alt="" width={22} height={22} className={css.statIcon} />{active}
          </span>
        </button>
      </div>
    </div>

    <SectionHead title="Thương hiệu"><TextButton size="24" onClick={() => push({ screen: "brands" })}>Xem tất cả</TextButton></SectionHead>
    <div className={css.rail} role="list" aria-label="Thương hiệu">
      {BRANDS.map(b => <LogoTile key={b.id} rail art={<BrandLogo brand={b} size={56} />} label={b.name} onPress={() => push({ screen: "brand", id: b.id })} />)}
    </div>

    <ListHead title="Tất cả voucher" />
    {list.length ? <VoucherGrid list={list} onOpen={id => push({ screen: "detail", id })} /> : <AreaEmpty />}
  </Phone>
}

/** v1 12-05 ListBrand: Thương hiệu Vingroup + Thương hiệu đối tác (by category). */
export function Brands() {
  const { back, push } = useVoucher()
  const [query, setQuery] = React.useState("")
  const q = fold(query.trim())
  const brands = BRANDS.filter(b => fold(b.name).includes(q))
  const cats = CATEGORIES.filter(c => fold(c.name).includes(q))
  return <Phone title="Thương hiệu" onBack={back} scenarioId="voucher-brands">
    <div className={css.searchBar}><SearchBar value={query} onChange={setQuery} placeholder="Tìm thương hiệu" aria-label="Tìm thương hiệu" /></div>
    {!!brands.length && <><SectionHead title="Thương hiệu Vingroup" />
      <div className={css.tiles}>{brands.map(b => <LogoTile key={b.id} art={<BrandLogo brand={b} size={56} />} label={b.name} onPress={() => push({ screen: "brand", id: b.id })} />)}</div></>}
    {!!cats.length && <><SectionHead title="Thương hiệu đối tác" />
      <div className={`${css.tiles} pb-[var(--vp-space-section-gap)]`}>{cats.map(c => <LogoTile key={c.id} label={c.name} onPress={() => push({ screen: "category", id: c.id })}
        /* eslint-disable-next-line @next/next/no-img-element */
        art={<span className={css.tileArt}><img src={c.art} alt="" /></span>} />)}</div></>}
    {!brands.length && !cats.length && <div className={css.empty}><EmptyState emptyKind="search" title="Không tìm thấy thương hiệu" description={`Không có thương hiệu nào khớp với “${query.trim()}”.`} /></div>}
  </Phone>
}

/** Vouchers of one brand (v1 VoucherOfBrand) or one partner category (v1 VoucherOfCategory). */
export function VoucherList({ kind, id }: { kind: "brand" | "category"; id: string }) {
  const { back, push, area } = useVoucher()
  const title = kind === "brand" ? brandOf(id).name : CATEGORIES.find(c => c.id === id)?.name ?? "Ưu đãi"
  const all = VOUCHERS.filter(v => kind === "brand" ? v.brandId === id : v.categoryId === id)
  const list = all.filter(v => inArea(v, area))
  return <Phone title={title} onBack={back} scenarioId={`voucher-${kind}`}>
    {all.length ? <><ListHead title={`${list.length} ưu đãi`} />
      {list.length ? <VoucherGrid list={list} onOpen={vid => push({ screen: "detail", id: vid })} /> : <AreaEmpty title={`Chưa có ưu đãi ${title} tại ${area}`} description={`${title} có ${all.length} ưu đãi ở địa điểm khác.`} />}</>
      /* v1 12-04: "VinClub đang cập nhật…" */
      : <div className={css.empty}><EmptyState emptyKind="vouchers-empty" title="VinClub đang cập nhật ưu đãi" description={`Ưu đãi của ${title} sẽ sớm có mặt. Bạn xem các ưu đãi khác trong lúc chờ nhé.`} actionLabel="Xem ưu đãi khác" actionProps={{ onClick: back }} /></div>}
  </Phone>
}

/** v1 SearchVoucher: recent searches → brand suggestions + vouchers while typing → no result. */
export function SearchScreen() {
  const { back, push, recent, remember, clearRecent, area } = useVoucher()
  const [query, setQuery] = React.useState("")
  const input = React.useRef<HTMLInputElement>(null)
  React.useEffect(() => { input.current?.focus({ preventScroll: true }) }, [])
  const q = fold(query.trim())
  const brands = q ? BRANDS.filter(b => fold(b.name).includes(q)) : []
  const matches: Voucher[] = q ? VOUCHERS.filter(v => fold(`${v.title} ${brandOf(v.brandId).name}`).includes(q)) : []
  const vouchers = matches.filter(v => inArea(v, area))
  const open = (route: Parameters<typeof push>[0]) => { if (query.trim()) remember(query.trim()); push(route) }
  return <Phone title="Tìm kiếm ưu đãi" onBack={back} scenarioId="voucher-search">
    <form className={css.searchBar} role="search" onSubmit={e => { e.preventDefault(); if (query.trim()) remember(query.trim()); input.current?.blur() }}>
      <SearchBar ref={input} value={query} onChange={setQuery} placeholder="Tìm voucher, thương hiệu" aria-label="Tìm voucher, thương hiệu" enterKeyHint="search" />
    </form>
    {!q && (recent.length ? <>
      <SectionHead title="Tìm kiếm gần đây"><TextButton size="24" onClick={clearRecent}>Xóa</TextButton></SectionHead>
      <div className={css.chips}>{recent.map(r => <Chip key={r} size="sm" onPress={() => setQuery(r)}>{r}</Chip>)}</div>
    </> : <p className={`${css.pad} pt-[var(--vp-space-card-padding)] vp-type-body-m text-foreground-secondary`}>Nhập tên voucher hoặc thương hiệu để tìm ưu đãi.</p>)}
    {/* v1 12-10: brand suggestions first — same logo rail as Đổi ưu đãi. */}
    {q && !!brands.length && <><SectionHead title="Thương hiệu" />
      <div className={css.rail} role="list" aria-label="Thương hiệu phù hợp">{brands.map(b => <LogoTile key={b.id} rail art={<BrandLogo brand={b} size={56} />} label={b.name} onPress={() => open({ screen: "brand", id: b.id })} />)}</div></>}
    {q && !!matches.length && <><ListHead title={`Voucher (${vouchers.length})`} />
      {vouchers.length ? <div className={`${css.pad} ${css.stack} pb-[var(--vp-space-section-gap)]`}>{vouchers.map(v => <VoucherRow key={v.id} voucher={v} dim={v.soldOut} onPress={() => open({ screen: "detail", id: v.id })} meta={v.soldOut ? <span>Hết lượt đổi</span> : <Price voucher={v} />} />)}</div>
        : <AreaEmpty title={`Không có kết quả tại ${area}`} description={`Có ${matches.length} voucher khớp “${query.trim()}” ở địa điểm khác.`} />}</>}
    {q && !brands.length && !matches.length && <div className={css.empty}><EmptyState emptyKind="search" title="Không tìm thấy kết quả" description={`Không có ưu đãi nào khớp với “${query.trim()}”. Thử tên thương hiệu như WinMart, Vinpearl.`} /></div>}
  </Phone>
}

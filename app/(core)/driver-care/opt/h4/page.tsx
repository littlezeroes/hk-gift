"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import Link from "next/link"
import { optimizedAsset } from "../../optimized-asset"
import { useEffect, useState } from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { ChevronLeft, ChevronRight, Eye, EyeOff } from "../../_icons"
import { useDC } from "../../_ui"
import { NAV_H4, V2Title } from "../../_v2"
import { DEALS, reached, PHASE_LABEL, CATS, CAT_SHORT, type Cat } from "../../_content"
import { personaOf, rankTier, avgScore } from "../../_persona"
import { rankVisual } from "../../rank-config"
import { cn } from "@core/lib/utils"
import styles from "./home.module.css"
import { voucherPath, voucherArt, voucherScene } from "./voucher/details"
import { RankTitle, RankGem } from "./home-rank"
import { homeFinance, previewFinance } from "../../home-release"
import { HomeFinance } from "./home-finance"
import { HomeBanners } from "./home-banners"


import { PROGRAMS } from "./programs/data"
import { useHomeStates, ZoneBody, ZoneEmpty, byZone, SafeImg, ExpiredTag, HomeSkeleton, HomeFailure, OfflineBanner, SkFinance, SkCarousel, SkRow } from "./home-states"
import { KHAM } from "./home-ecosystem"
import { OFFLINE_PRIVILEGES, offlinePrivilegePath } from "./privileges/data"
import { MediaCard, Rail } from "./home-kit"
import { useVinClubConsent } from "./voucher/consent"
import { WELFARE, welfareArt, welfarePath } from "./welfare/data"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


export default function Home4() {
  const { tier, lv, seg, phase, href } = useDC()
  const router = useRouter()
  const sp = useSearchParams()
  const offerLocked = sp.get("vc") === "locked"
  const missing = sp.get("missing")
  const unlockPath = lv === "l0" ? "/driver-care/activate" : missing === "bank" ? "/driver-care/activate/banks" : "/driver-care/activate/verification"
  const unlockLabel = lv === "l0" ? "Kích hoạt ví" : missing === "bank" ? "Liên kết ngân hàng" : "Xác thực tài khoản"
  const vc = useVinClubConsent() // vào Ưu đãi lần đầu → sheet consent VinClub
  const member = personaOf(tier, sp.get("persona"))
  const rank = rankTier(member.rank)
  const visual = rankVisual(rank, member.rank)
  const [shown, setShown] = useState(false) // số dư ví mặc định ẩn; bấm "Hiện số dư" ở góc phải tiêu đề Đặc quyền tài chính
  const [offerCategory, setOfferCategory] = useState<Cat | "all">("all")
  // Cuộn qua hero → hiện Header mặc định ghim trên cùng (nút back + "Driver Care"), như Figma flow Home 1.2/1.3
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120)
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  const st = useHomeStates()
  const vehicle: "2W" | "4W" = seg.startsWith("4w") ? "4W" : "2W"
  const privileges = byZone(st.zone("offline"), OFFLINE_PRIVILEGES)
  const offers = byZone(st.zone("offers"), offerCategory === "all" ? DEALS : DEALS.filter(deal => deal.cat === offerCategory))
  const rewards = byZone(st.zone("rewards"), [...PROGRAMS.map(p => ({ id: p.id, title: p.title, sub: p.sub, path: `/driver-care/opt/h4/programs/${p.id}`, art: optimizedAsset(`/driver-care/visuals/gsm-reward-emotion/${p.id}.webp`) })),
    ...WELFARE.map(w => ({ id: w.id, title: w.title, sub: w.sub, path: welfarePath(w.id), art: welfareArt(w.id) }))])
  const rankState = st.zone("rank")
  const brokenImg = st.item === "img", expired = st.item === "expired"


  if (st.page === "loading" || st.page === "slow") return <HomeSkeleton slow={st.page === "slow"} bg={driverAsset(optimizedAsset(visual.background))} />
  if (st.page === "error" || st.page === "retry-fail" || st.page === "offline")
    return <HomeFailure kind={st.page === "offline" ? "offline" : "error"} onRetry={st.retryPage} backHref="/driver-care" retried={st.failedOnce || st.page === "retry-fail"} bg={driverAsset(optimizedAsset(visual.background))} />

  // Home bo góc vừa: card/sheet 20px (token radius-28 chỉ override trong Home)
  return (
    <main data-driver-home onClickCapture={vc.onClickCapture} className={`relative isolate w-full max-w-[390px] mx-auto min-h-screen bg-sub-primary text-foreground ${styles.dcRadius}`}>
      {/* Nền hero tràn xuống dưới sheet 28px để lộ góc bo của sheet; ngọc hạng nằm dưới sheet (sheet che phần đáy ngọc) */}
      <div data-home-hero className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -bottom-[var(--vp-space-section-heading-inset)] -z-10 overflow-hidden bg-brand-subtle">
          <img fetchPriority="high" decoding="async" src={driverAsset(optimizedAsset(visual.background))} alt="" className="h-full w-full object-cover object-top dark:opacity-20" />
        </div>
        <header data-rank={rank}>
          <Header hostTypography
            /* Figma Home: Header 100 = status bar 44 + nav 56 (DS StatusBar mặc định 54 → ép 44 qua class) */
            className="bg-transparent [&_[data-status-bar]]:h-[44px]"
            leading={<div className="flex items-center">
              {/* Figma: nét chevron 10×18 (icon 32), tâm nét x26 (lệch trái 4px trong vùng chạm 44) · tiêu đề hạng sát vùng chạm (x52) */}
              <Link prefetch={false} href="/driver-care" aria-label="Quay lại" className="size-[44px] shrink-0 flex items-center justify-center pr-[var(--vp-space-inline-sm)]"><ChevronLeft size={32} /></Link>
              <RankTitle key={member.rank} rank={member.rank} state={rankState} onRetry={() => st.retryZone("rank")} href={href("/driver-care/opt/h4/hang", { from: "h4" })} />
            </div>}
          />
        </header>
        {/* Header v2 (21/10): "Hạng hiện tại" + tên hạng trên NavBar, ngọc hạng + điểm góc phải; khoảng trống để ngọc không đè sheet */}
        {rankState === "default" && <RankGem visual={visual} rank={member.rank} score={avgScore(member)} href={href("/driver-care/opt/h4/hang", { from: "h4" })} />}
        {/* Nút "Xem chi tiết" dưới tên hạng, thẳng mép chữ "Hạng hiện tại" (x=52: Header pad 8 + nút ‹ 44) · Figma y98–118, sheet y145 */}
        <div className="h-[69px] pl-[var(--vp-space-section-break-spacious)]">
          {rankState !== "loading" && rankState !== "error" && <Link prefetch={false} href={href("/driver-care/opt/h4/hang", { from: "h4" })} className="relative -top-[var(--vp-space-detail-gap)] flex w-fit h-[20px] items-center gap-[var(--vp-space-detail-gap)] typo-body-s text-foreground-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Xem đặc quyền của bạn<ChevronRight size={16} /></Link>}
        </div>
      </div>
      <div data-home-sheet className="relative -mt-[var(--vp-space-section-gap)] rounded-t-28 bg-sub-primary pb-[calc(var(--vp-layout-clearance-action)_+_var(--vp-space-section-gap))]">
        {st.page === "offline-cached" && <div className="pt-[var(--vp-space-stack-lg)]"><OfflineBanner /></div>}
        <section data-group="finance" aria-label="Đặc quyền tài chính">
          <V2Title size="s" title="Đặc quyền tài chính" suffix={lv === "l2" && <button type="button" aria-label={shown ? "Ẩn số dư" : "Hiện số dư"} aria-pressed={!shown} onClick={() => setShown(v => !v)}
            className="flex h-[24px] items-center gap-[var(--vp-space-inline-xs)] rounded-8 typo-title-xs text-foreground-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{shown ? <Eye size={16} /> : <EyeOff size={16} />}{shown ? "Ẩn số dư" : "Hiện số dư"}</button>} />
          <ZoneBody state={st.zone("finance")} onRetry={() => st.retryZone("finance")} skeleton={<SkFinance />}>
          {/* Ví VinPay · Smart Earn (thẻ số dư) + dịch vụ theo mốc — cấu hình HOME_FINANCE (home-release.ts). ?svc=all: xem thử mọi dịch vụ · ?svc=1…12: xem thử theo số dịch vụ */}
          {/* ?earn=off: ẩn Sinh lời · ?z=finance:maintenance: mọi dịch vụ bảo trì */}
          <HomeFinance items={(/^([1-9]|1[0-2])$/.test(sp.get("svc") ?? "") ? previewFinance(Number(sp.get("svc"))) : homeFinance(phase, sp.get("svc") === "all", rank)).filter(item => sp.get("earn") !== "off" || item.key !== "earn")} icons={visual.financeIcons} href={href} lv={lv} shown={shown} phase={phase} maintenance={st.zone("finance") === "maintenance"} />
          </ZoneBody>
          {/* Banner vuốt ngang ngay dưới dịch vụ tài chính (Vay nhanh…) */}
          {/* GĐ1 30/11: không có slide banner */}
          {phase !== "t11" && <HomeBanners href={href} rank={rank} />}
        </section>
        <section id="offers" data-group="offers" className={cn("relative isolate mt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-sm)] pt-[var(--vp-space-stack-sm)]", styles.offersSurface)}>
          {offerLocked ? <><V2Title size="s" title="Ưu đãi độc quyền Vingroup" /><div className="mx-[var(--vp-space-item-gap)] rounded-14 bg-secondary p-[var(--vp-space-card-padding)] flex items-center gap-[var(--vp-space-inline-lg)]"><span className="min-w-0 flex-1 flex flex-col"><h3 className="typo-title-xs">Hoàn tất kích hoạt ví để nhận ưu đãi</h3><p className="typo-body-s text-foreground-secondary">{lv === "l0" ? "Bạn chưa kích hoạt ví VinPay." : missing === "bank" ? "Bạn cần liên kết ngân hàng để hoàn tất kích hoạt ví." : "Bạn cần xác thực tài khoản để tiếp tục kích hoạt ví."}</p></span><Button variant="secondary" size="32" onClick={() => router.push(href(unlockPath, { from: "h4", vc: "ask" }))}>{unlockLabel}</Button></div></> : <>
          <V2Title size="s" title="Ưu đãi độc quyền Vingroup" action="Xem thêm" to={href("/driver-care/opt/h4/voucher")} />
          <div role="group" aria-label="Danh mục ưu đãi" className="flex gap-[var(--vp-space-inline-md)] overflow-x-auto px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-md)] [scrollbar-width:none]">
            <Chip size="sm" selected={offerCategory === "all"} aria-pressed={offerCategory === "all"} onClick={() => setOfferCategory("all")}>Tất cả</Chip>
            {CATS.map(category => <Chip key={category} size="sm" selected={offerCategory === category} aria-pressed={offerCategory === category} onClick={() => setOfferCategory(category)}>{CAT_SHORT[category]}</Chip>)}
          </div>
          <ZoneBody state={st.zone("offers")} onRetry={() => st.retryZone("offers")} skeleton={<SkCarousel w={240} h={206} />}>
          {offers.length === 0 ? <ZoneEmpty title="Chưa có ưu đãi phù hợp" description="Ưu đãi mới sẽ hiển thị tại đây." />
          : <Rail key={offerCategory} label="Voucher dành cho bạn">
            {offers.map((d, i) => { /* Số lượt (PO 20/10): không giới hạn (uses undefined) → không gắn nhãn · có giới hạn → "×N lượt" · dùng hết (0) → "Hết lượt", thẻ mờ, không bấm */
              const used = d.uses === 0, off = (expired && i === 0) || used, open = reached(phase, d.from), uses = !off && open && d.uses
              return <div key={d.label} className="relative shrink-0 snap-start">
                <MediaCard tear size="s" href={href(voucherPath(d))} disabled={off}
                  title={d.label} sub={d.sub}
                  art={<SafeImg data-art-id={voucherArt(d.image).id} broken={brokenImg && i === 0} fallbackSrc="/driver-care/visuals/voucher-default.webp" loading="lazy" decoding="async" src={voucherScene(d)}className={cn("absolute inset-0 h-full w-full object-cover", off && "grayscale opacity-60")} />}
                  meta={expired && i === 0 ? <ExpiredTag /> : open ? <span>{d.expires && `HSD ${d.expires}`}</span> : <span>Từ {PHASE_LABEL[d.from]}</span>} />
                {/* Số lượt: tab vàng dính góc trên trái của thẻ trắng (bo theo góc thẻ), nằm gọn trong thẻ */}
                {used && <span className="pointer-events-none absolute left-0 top-0 z-10 inline-flex h-[20px] items-center rounded-[var(--vp-radius-control-option)] rounded-tl-14 rounded-br-[var(--vp-radius-list-group)] bg-secondary px-[var(--vp-space-inline-sm)] typo-caption-m text-foreground-secondary">Hết lượt</span>}
                {uses ? <span aria-label={`Còn ${d.uses} lượt`} className="pointer-events-none absolute left-0 top-0 z-10 inline-flex h-[24px] min-w-[40px] justify-center items-center rounded-[var(--vp-radius-control-option)] rounded-tl-14 rounded-br-[var(--vp-radius-list-group)] bg-yellow-400 px-[var(--vp-space-surface-block-inset)] typo-title-xs text-grey-1000">
                  x{d.uses}
                </span> : null}
              </div> })}
            {(offerCategory === "all" || offerCategory === KHAM.cat) && <div data-todo="chưa có màn đăng ký khám" className="relative shrink-0 snap-start">
              <MediaCard tear size="s" title={KHAM.label} sub={KHAM.sub}
                art={<SafeImg loading="lazy" decoding="async" src={KHAM.art} className="absolute inset-0 h-full w-full object-cover" />} meta={<span className="truncate">Theo lịch Depot</span>} />
            </div>}
          </Rail>}
          </ZoneBody></>}
        </section>

        <section data-group="privileges" className="pt-[var(--vp-space-stack-sm)]">
          {/* List dọc, mỗi thẻ ngang dạng vé: ảnh 80×60 · đường xé dọc có khuyết trên/dưới · tên + quyền lợi theo loại xe (không chevron). Tối đa 3 + "Xem thêm" */}
          {/* 1 đối tác → không có "Xem thêm" */}
          <V2Title size="s" title="Ưu đãi đối tác" action={privileges.length > 1 ? "Xem thêm" : undefined} to={href("/driver-care/opt/h4/privileges")} />
          <ZoneBody state={st.zone("offline")} onRetry={() => st.retryZone("offline")} skeleton={<SkRow />}
            empty={<ZoneEmpty title="Chưa có ưu đãi đối tác" description="Ưu đãi mới sẽ hiển thị tại đây." />}>
          <div className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-sm)]">
            {privileges.slice(0, 3).map((r, i) => <Link prefetch={false} key={r.id} href={href(offlinePrivilegePath(r.id), { from: "h4" })} className={cn("rounded-14 bg-background p-[var(--vp-space-inline-md)] pr-[var(--vp-space-card-padding-compact)] flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", styles.tearCutV)}>
              <span className="relative w-[80px] aspect-[4/3] shrink-0 overflow-hidden rounded-8 bg-brand-subtle">
                <SafeImg broken={brokenImg && i === 0} loading="lazy" decoding="async" src={driverAsset(optimizedAsset(`/driver-care/visuals/privileges-v3/${r.icon}.webp`))} className="absolute inset-0 h-full w-full object-cover" />
              </span>
              <span aria-hidden="true" className={styles.ticketTear} />
              <span className="min-w-0 flex-1 flex flex-col gap-[var(--vp-space-detail-gap)] pr-[var(--vp-space-inline-md)]">
                <span className="typo-title-xs line-clamp-2">{r.title}</span>
                <span className="typo-caption-m text-foreground-tertiary truncate">{r.benefits.find(b => b.vehicle === vehicle)?.text}</span>
              </span>
            </Link>)}
          </div>
          </ZoneBody>
        </section>
        <section data-group="programs" className="pt-[var(--vp-space-stack-sm)]">
          <V2Title size="s" title="Thưởng & phúc lợi" />
          <ZoneBody state={st.zone("rewards")} onRetry={() => st.retryZone("rewards")} skeleton={<SkCarousel w={240} h={186} />}
            empty={<ZoneEmpty title="Chưa có chương trình thưởng" description="Chương trình mới sẽ hiển thị tại đây." />}>
          <Rail label="Thưởng và phúc lợi">
            {/* Thưởng theo hạng + Bảo hiểm & phúc lợi (HR). 1 item vẫn giữ cỡ thẻ thường (22/10) */}
            {rewards.map((w, i) => { const off = expired && i === 0; return <MediaCard key={w.id} href={href(w.path, { from: "h4" })} disabled={off}
              title={w.title} sub={off ? undefined : w.sub} meta={off ? <ExpiredTag /> : undefined}
              art={<SafeImg broken={brokenImg && i === 0} loading="lazy" decoding="async" src={driverAsset(w.art)} className={cn("absolute inset-0 h-full w-full object-cover object-center", off && "grayscale opacity-60")} />} /> })}
          </Rail>
          </ZoneBody>
        </section>
      </div>
      {scrolled && <div data-sticky-header className="fixed inset-x-0 top-0 z-30 mx-auto max-w-[390px] bg-sub-primary">
        <Header hostTypography title="Driver Care" leading={<Link prefetch={false} href="/driver-care" aria-label="Quay lại" className="size-[44px] shrink-0 flex items-center justify-center"><ChevronLeft size={22} /></Link>} />
      </div>}
      {/* Figma Bottom navigation bar (725–844): pill 737–804 · dải mờ nền dưới pill · home indicator y828, cách đáy 11 */}
      <footer className="fixed inset-x-0 bottom-0 max-w-[390px] mx-auto px-[var(--vp-space-card-padding)] z-20 pointer-events-none">
        <GlassBar className="pointer-events-auto bottom-[var(--vp-space-section-break)]" items={NAV_H4} activeItem="home" onItemChange={v => vc.go(href(NAV_H4.find(n => n.value === v)!.path))} />
        <div className="-mx-[var(--vp-space-item-gap)] pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-surface-block-inset)] bg-background/95">
          <HomeIndicatorBar className="mx-auto" />
        </div>
      </footer>
      {vc.sheet}
    </main>
  )
}

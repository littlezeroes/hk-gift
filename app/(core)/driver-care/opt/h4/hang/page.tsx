"use client"

import * as React from "react"
import { CircleCheck } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { ChevronLeft, ChevronRight, X, Lock, ShieldCheck, CalendarClock } from "../../../_icons"
import { useDC } from "../../../_ui"
import { NAV_H4 } from "../../../_v2"
import { TIERS, personaOf, rankTier } from "../../../_persona"
import { BENEFITS, benefitAt, benefitState, headNow, valueNow, launchLabel, type Benefit } from "../../../_content"
import { TIER_BADGE_3D } from "../../../_dc"
import { cn } from "@core/lib/utils"
import { VinClubBenefits } from "./vinclub-benefits"
import { JourneyBadge } from "./journey-badge"
import { useVinClubConsent } from "../voucher/consent"
import styles from "./member-background.module.css"

const RANKS_ASC = [...TIERS].reverse()
const BENEFIT_ORDER = ["van-hanh", "ung-luong", "mua-sam", "bac-tai-xanh"]
const DESTINATIONS: Record<string, string | undefined> = {
  "ung-luong": "/driver-care/home/ung-luong",
  vay: "/driver-care/home/tai-chinh",
  "tra-sau": "/driver-care/home/tai-chinh",
  sltd: "/driver-care/home/tai-chinh",
  "tc-dac-biet": "/driver-care/home/tai-chinh",
  "bao-hiem": "/driver-care/home/tai-chinh",
  "van-hanh": "/driver-care/home/uu-dai?sub=sac-pin",
  "mua-sam": "/driver-care/home/uu-dai?sub=mua-sam",
  "an-uong": "/driver-care/home/uu-dai?sub=an-uong",
  "suc-khoe": "/driver-care/home/uu-dai?sub=suc-khoe",
  "giai-tri": "/driver-care/home/uu-dai?sub=vui-choi",
}
type Detail = { kind: "benefit"; benefit: Benefit } | null

export default function MemberTier() {
  const { tier, phase, href } = useDC()
  const router = useRouter()
  const sp = useSearchParams()
  const vc = useVinClubConsent() // tab Ưu đãi lần đầu → sheet consent VinClub
  const me = personaOf(tier, sp.get("persona"))
  const level = rankTier(me.rank)
  const [selectedTier, setSelectedTier] = React.useState<number | null>(null)
  const bt = selectedTier ?? level
  const benefitTabs = level < 1 ? [{ tier: level, rank: me.rank }, ...RANKS_ASC] : RANKS_ASC
  const [expanded, setExpanded] = React.useState(false)
  const [detail, setDetail] = React.useState<Detail>(null)
  const suppressBadgeClick = React.useRef(false)
  const swipeStart = React.useRef<{ x: number; y: number } | null>(null)
  const [slide, setSlide] = React.useState<{ tier: number; direction: number } | null>(null)
  const pendingTier = React.useRef<number | null>(null)
  const viewedIndex = benefitTabs.findIndex(r => r.tier === bt)
  const finishSlide = React.useCallback(() => {
    if (pendingTier.current === null) return
    setSelectedTier(pendingTier.current)
    pendingTier.current = null
    setSlide(null)
    setExpanded(false)
  }, [setExpanded, setSelectedTier, setSlide])
  React.useEffect(() => {
    if (!slide) return
    const timer = window.setTimeout(finishSlide, 360)
    return () => window.clearTimeout(timer)
  }, [slide, finishSlide])
  const showRank = (index: number) => {
    if (pendingTier.current !== null) return
    const next = benefitTabs[(index + benefitTabs.length) % benefitTabs.length]
    if (next.tier === bt) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSelectedTier(next.tier)
      setExpanded(false)
      return
    }
    let distance = index - viewedIndex
    if (Math.abs(distance) > benefitTabs.length / 2) distance -= Math.sign(distance) * benefitTabs.length
    pendingTier.current = next.tier
    setSlide({ tier: next.tier, direction: Math.sign(distance) })
  }
  const visibleRanks = [-1, 0, 1].map(offset => ({
    ...(slide && offset === slide.direction ? benefitTabs.find(rank => rank.tier === slide.tier)! : benefitTabs[(viewedIndex + offset + benefitTabs.length) % benefitTabs.length]), offset,
  }))
  const trigger = React.useRef<HTMLElement | null>(null)
  const closeButton = React.useRef<HTMLButtonElement>(null)
  const dialogContent = React.useRef<HTMLDivElement>(null)
  const close = React.useCallback(() => {
    setDetail(null)
    trigger.current?.focus()
  }, [])
  const open = (value: NonNullable<Detail>) => {
    trigger.current = document.activeElement as HTMLElement
    setDetail(value)
  }

  React.useEffect(() => {
    if (!detail) return
    closeButton.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key !== "Tab") return
      const panel = dialogContent.current?.closest('[role="dialog"]')
      const nodes = Array.from(panel?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex="0"]') ?? []).filter(node => node.getClientRects().length > 0)
      const first = nodes[0], last = nodes[nodes.length - 1]
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus() }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [detail, close])

  const benefits = BENEFITS.filter(b => benefitAt(b, bt)).sort((a, b) => {
    const order = (id: string) => BENEFIT_ORDER.includes(id) ? BENEFIT_ORDER.indexOf(id) : BENEFIT_ORDER.length
    return order(a.id) - order(b.id)
  })
  const locked = bt > level
  const selectedRank = benefitTabs.find(r => r.tier === bt)?.rank
  const benefitStatus = (b: Benefit) => locked ? `Ở hạng ${selectedRank}` : benefitState(b, bt, phase) === "on" ? "Theo hạng hiện tại" : launchLabel(b) ?? "Sắp ra mắt"
  const selectedBenefit = detail?.kind === "benefit" ? detail.benefit : null
  const sheetTitle = "Chi tiết quyền lợi"
  const goToBenefit = (b: Benefit) => {
    const dest = DESTINATIONS[b.id]
    if (!dest) return
    const [path, query] = dest.split("?")
    router.push(href(path, Object.fromEntries(new URLSearchParams(query))))
  }

  if (sp.get("vinclub") === "benefits" && me.rank !== "Không đủ điều kiện xếp hạng") return <main className="mx-auto max-w-[390px] min-h-screen bg-background text-foreground pb-[var(--vp-layout-clearance-action-spacious)]">
    <Header hostTypography title="Quyền lợi hạng" leading={<Button variant="secondary" size="32" aria-label="Quay lại" onClick={() => router.push(href("/driver-care/opt/h4", { vinclub: "", sheet: "" }))}><ChevronLeft size={22} /></Button>} />
    <VinClubBenefits />
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto" />
  </main>

  // Không đủ điều kiện xếp hạng: chưa có hạng/quyền lợi → feedback state thay cho carousel hạng
  if (me.rank === "Không đủ điều kiện xếp hạng") return (
    <main data-member-page="ineligible" className="relative mx-auto w-full max-w-[390px] min-h-screen bg-background text-foreground pb-[var(--vp-layout-clearance-action-spacious)]">
      <Header hostTypography title="Hạng thành viên" leading={
        <Button variant="secondary" size="32" aria-label="Đóng Driver Care" onClick={() => router.push("/driver-care")} className="size-[44px] p-0 text-foreground [&>span:first-child]:bg-transparent"><X size={22} /></Button>
      } />
      <FeedbackState variant="status" className="pt-[var(--vp-space-section-display-gap)]"
        icon={<img src="/driver-care/vay-nhanh/trang-thai/pending.webp" alt="" width={200} height={200} className="size-[200px] object-contain" />}
        title="Chưa đủ điều kiện xếp hạng"
        description="Chạy thêm chuyến để có đủ dữ liệu xếp hạng. Khi đủ điều kiện, hạng và quyền lợi của bạn sẽ hiển thị tại đây."
        actionLabel="Về trang chủ"
        actionProps={{ onClick: () => router.push(href("/driver-care/opt/h4")) }} />
      <FixedBottom showHomeIndicator className="pointer-events-none max-w-[390px] mx-auto bg-transparent z-40 pt-0">
        <GlassBar className="pointer-events-auto" items={NAV_H4} activeItem="quyen-loi" onItemChange={value => vc.go(href(NAV_H4.find(n => n.value === value)!.path))} />
      </FixedBottom>
      {vc.sheet}
    </main>
  )

  return (
    <main data-member-page className={cn(styles.page, "relative mx-auto w-full max-w-[390px] min-h-screen bg-background text-foreground pb-[var(--vp-layout-clearance-action-spacious)]")}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <Header hostTypography title="Hạng thành viên" className={cn(styles.stage, "bg-transparent")} leading={
        <Button variant="secondary" size="32" aria-label="Đóng Driver Care" onClick={() => router.push("/driver-care")} className="size-[44px] p-0 text-foreground [&>span:first-child]:bg-transparent"><X size={22} /></Button>
      } />

      <section data-rank-sheet aria-label="Hạng và điểm hoạt động của bạn" className="relative">
        <div className={cn(styles.stage, styles.rankStage, "relative text-foreground pb-[var(--vp-space-card-padding)]")} data-rank-glow={slide?.tier ?? bt}>
          <div data-rank-carousel role="region" aria-roledescription="carousel" aria-label="Xem các hạng thành viên" tabIndex={0}
            onPointerDown={event => {
              suppressBadgeClick.current = false
              swipeStart.current = { x: event.clientX, y: event.clientY }
              ;(event.target as Element).setPointerCapture(event.pointerId)
            }}
            onPointerUp={event => {
              const start = swipeStart.current
              swipeStart.current = null
              if (!start) return
              const dx = event.clientX - start.x, dy = event.clientY - start.y
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
                suppressBadgeClick.current = true
                showRank(viewedIndex + (dx < 0 ? 1 : -1))
              }
            }}
            onClickCapture={event => { if (suppressBadgeClick.current) { event.preventDefault(); event.stopPropagation(); suppressBadgeClick.current = false } }}
            onPointerCancel={() => { swipeStart.current = null }}
            onKeyDown={event => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault()
                showRank(viewedIndex + (event.key === "ArrowRight" ? 1 : -1))
              }
            }}
            className="relative overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
            <div data-rank-track data-sliding={!!slide}
              onTransitionEnd={event => { if (event.target === event.currentTarget && event.propertyName === "transform") finishSlide() }}
              style={{ transform: `translateX(${slide ? -slide.direction * 56 : 0}%)` }}
              className={cn("relative -left-[34%] grid grid-cols-[56%_56%_56%]", slide ? "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" : "transition-none")}>
            {visibleRanks.map((rank, index) => {
              const image = rank.tier >= 1 && rank.tier <= 4 ? TIER_BADGE_3D[rank.tier as 1 | 2 | 3 | 4] : null
              return <div key={index} data-tier={rank.tier} role="group" aria-roledescription="slide" aria-label={rank.rank} aria-hidden={rank.offset !== 0}
                className={cn("py-[var(--vp-space-card-padding-compact)] flex flex-col items-center gap-[var(--vp-space-stack-xs)]", slide && "transition-[opacity,filter,transform] duration-300", rank.offset === (slide?.direction ?? 0) ? "opacity-100 scale-100" : slide && rank.offset === 0 ? "opacity-50 scale-90" : "opacity-30 scale-90 blur-[1px]")}>
                {image ? <JourneyBadge key={rank.tier} tier={rank.tier} rank={rank.rank} active={rank.offset === 0} poster={image} /> : <span className="size-[128px] flex items-center justify-center"><ShieldCheck size={40} className="text-foreground-brand" /></span>}
                <h1 className={rank.tier >= 1 ? "typo-title-l" : "typo-title-s"}>{rank.rank}</h1>
                <div className="h-[22px]">{rank.tier === level && <Badge data-current-rank className="bg-grey-00 text-grey-1000 typo-caption-m">Hạng hiện tại</Badge>}</div>
              </div>
            })}
            </div>
          </div>
          <div className="flex items-center justify-between px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-xs)]">
          <Button variant="secondary" size="32" aria-label="Hạng trước" onClick={() => showRank(viewedIndex - 1)} className="size-[32px] p-0 text-foreground [&>span:first-child]:hidden disabled:opacity-30"><ChevronLeft size={20} /></Button>
          {/* 22/10: dots gọn trong 1 viên nhộng (cách 6px) — bản 32px/dot trước bị xa */}
          <div className="flex items-center rounded-full bg-foreground/10 px-[var(--vp-space-inline-xs)]" role="group" aria-label="Chọn hạng">
            {benefitTabs.map((rank, index) => <Button key={rank.tier} variant="secondary" size="32" aria-label={`Xem hạng ${rank.rank}`} aria-pressed={bt === rank.tier} onClick={() => showRank(index)} className="h-[24px] w-auto min-w-0 bg-transparent px-[var(--vp-space-detail-gap)] py-0 [&>span:first-child]:hidden">
              <span className={cn("block h-[6px] rounded-full transition-all motion-reduce:transition-none", bt === rank.tier ? "w-[16px] bg-foreground" : "w-[6px] bg-foreground/30")} />
            </Button>)}
          </div>
          <Button variant="secondary" size="32" aria-label="Hạng tiếp theo" onClick={() => showRank(viewedIndex + 1)} className="size-[32px] p-0 text-foreground [&>span:first-child]:hidden disabled:opacity-30"><ChevronRight size={20} /></Button>
          </div>
        </div>

        <div className={cn(styles.rankDetails, "relative w-full rounded-t-28 bg-background px-[var(--vp-space-card-padding)] pb-[var(--vp-space-card-padding)]")} data-member-details data-score-tier={bt}>
      <Section variant="page" title={bt === 0 ? "Quyền lợi thành viên" : bt === 1 ? "Quyền lợi cơ bản" : `Quyền lợi của hạng ${selectedRank}`} paddingBottom={false} className="[&>div]:px-0" contentClassName="gap-[var(--vp-space-inline-md)]" aria-live="polite" data-rank-benefits={bt}>
        {bt === 0 && <p className="typo-body-xs text-foreground-secondary">Vuốt sang các hạng để khám phá quyền lợi.</p>}
        <div id="tier-benefits" data-benefits>
          {(expanded ? benefits : benefits.slice(0, 4)).map(b => <ItemListItem key={b.id} label={b.label} subtitle={[headNow(b, bt, phase), benefitState(b, bt, phase) === "soon" ? launchLabel(b) ?? "Sắp ra mắt" : null].filter(Boolean).join(" · ")}
            prefix={locked ? <Lock size={20} /> : benefitState(b, bt, phase) === "on" ? <CircleCheck size={24} strokeWidth={2.25} className="text-foreground-brand fill-brand-subtle" /> : <CalendarClock size={20} />}
            prefixType="icon" suffix={<ChevronRight size={18} className="text-foreground-tertiary" />}
            onPress={() => open({ kind: "benefit", benefit: b })}
            className="py-[var(--vp-space-surface-block-inset)] [&_p]:whitespace-normal [&_p]:overflow-visible [&_p]:text-clip [&_p:first-child]:typo-title-xs" />)}
        </div>
        {benefits.length > 4 && <TextButton size="20" aria-expanded={expanded} aria-controls="tier-benefits" className="min-h-[44px] self-center text-foreground-brand" onClick={() => setExpanded(v => !v)}>{expanded ? "Thu gọn quyền lợi" : `Xem tất cả ${benefits.length} quyền lợi`}</TextButton>}
      </Section>
        </div>
      </section>

      <FixedBottom showHomeIndicator className="pointer-events-none max-w-[390px] mx-auto bg-transparent z-40 pt-0">
        <GlassBar className="pointer-events-auto" items={NAV_H4} activeItem="quyen-loi" onItemChange={value => vc.go(href(NAV_H4.find(n => n.value === value)!.path))} />
      </FixedBottom>

      <BottomSheet open={!!detail} onClose={close} title={sheetTitle} className="max-w-[390px]" headerRight={<Button ref={closeButton} variant="secondary" size="32" aria-label="Đóng" onClick={close} className="size-[40px] p-0 [&>span:first-child]:hidden"><X size={22} /></Button>}>
        <div ref={dialogContent} className="pt-[var(--vp-space-stack-md)] pb-[var(--vp-space-section-gap)]">
          {selectedBenefit && <>
            <span className="inline-flex rounded-full bg-brand/10 px-[var(--vp-space-surface-block-inset)] py-[var(--vp-space-stack-xs)] typo-caption-m text-foreground-brand">{benefitStatus(selectedBenefit)}</span>
            <h3 className="mt-[var(--vp-space-stack-lg)] typo-title-l">{selectedBenefit.label}</h3>
            <p className="mt-[var(--vp-space-stack-md)] typo-body-m">{selectedBenefit.id === "sltd" ? headNow(selectedBenefit, bt, phase) : valueNow(selectedBenefit, bt, phase)}</p>
            {selectedBenefit.credit && <p className="mt-[var(--vp-space-stack-lg)] typo-body-s text-foreground-secondary">Hạn mức và điều kiện thực tế phụ thuộc kết quả thẩm định của đối tác.</p>}
            {benefitState(selectedBenefit, bt, phase) === "soon" && <p className="mt-[var(--vp-space-stack-lg)] typo-body-s text-foreground-secondary">{launchLabel(selectedBenefit) ?? "Thời gian triển khai sẽ được cập nhật."}</p>}
            {locked ? <p className="mt-[var(--vp-space-stack-lg)] typo-body-s text-foreground-secondary">Bạn đang xem trước quyền lợi hạng {selectedRank}. Quyền lợi được áp dụng khi đáp ứng điều kiện hạng và thời gian triển khai.</p>
              : benefitState(selectedBenefit, bt, phase) === "on" && DESTINATIONS[selectedBenefit.id] && <Button variant="secondary" size="48" className="w-full mt-[var(--vp-space-section-gap)]" onClick={() => goToBenefit(selectedBenefit)}>Xem {selectedBenefit.group === "Tài chính" ? "dịch vụ" : "ưu đãi"}<ChevronRight size={18} /></Button>}
          </>}
        </div>
      </BottomSheet>
      {vc.sheet}
    </main>
  )
}

"use client"

/*
 * Offering — chọn số tiền & kế hoạch trả
 * Figma mVajVpHwBLc8e54qVQQFkD
 *   206:75804  Không có gói vay 0%                  → ?state=no-zero
 *   206:76452  Có gói 0% · kéo đến offer 0% (vàng)  → default (?state=zero)
 *   206:76852  Có gói 0% · kéo đến offer thường     → ?state=regular
 * Interaction spec "UI spec" 64:215418 (Offering/Option3 64:215419 · 64:215431 · 64:215432):
 *   - flip animation khi đổi số tiền · tooltip "Kéo để chọn số tiền" lần đầu, chạm bất kỳ để tắt
 *   - kéo / chạm vạch hoặc nhãn để chọn · haptic medium · step linh hoạt (500k → 1tr → 5tr)
 *   - ngoài khoảng 0%: chip min = max offer 0% + nhãn "lãi suất 0%"
 *   - default: không có 0% → max offer · có 0% → max của offer 0%
 *   - kế hoạch trả: sort tăng dần theo số kỳ, min-width 150px, scroll ngang + lớp phủ mũi tên » / « nhảy cuối/đầu
 *   - "Tổng dự kiến phải trả" mở rộng xem chi tiết (Lãi suất 0% / Có lãi)
 */

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, ChevronUp, Check } from "lucide-react"
import { HelpCircleIcon, MoneyBag01Icon, Calendar03Icon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { cn } from "@core/lib/utils"
import { useDC } from "../../../_ui"
import { ART, BASE, EKYC_START, Hi, MaskIcon, money } from "../_shared"
import s from "./offering.module.css"

/* ── Offer config ─────────────────────────────────────────────────────── */
const VALUES = [
  500_000,
  ...Array.from({ length: 20 }, (_, i) => (i + 1) * 1_000_000), // 1tr → 20tr, step 1tr
  ...Array.from({ length: 12 }, (_, i) => 25_000_000 + i * 5_000_000), // 25tr → 80tr, step 5tr
]
const MIN = VALUES[0]
const MAX = VALUES[VALUES.length - 1]
const RATE = 3.2 // %/tháng (hiển thị)
const FLAT = 0.0183 // hệ số tổng lãi/tháng — khớp số liệu Figma (3tr × 12 kỳ = 305.000đ, tổng 3.660.000đ)
const TENORS = [12, 15, 18, 24, 30, 36, 48]
const ZERO_TENORS = [1, 2, 3]
const TOOLTIP_KEY = "vn-offer-tooltip-seen"

const label = (v: number) => (v < 1_000_000 ? `${v / 1000}k` : `${v / 1_000_000}tr`)
const idxOf = (v: number) => Math.max(0, VALUES.indexOf(v))
const k = (n: number) => Math.round(n / 1000) * 1000

type Plan = { months: number; monthly: number; total: number; rate: number }
function plans(amount: number, zero: boolean): Plan[] {
  if (zero) return ZERO_TENORS.map(m => ({ months: m, monthly: k(amount / m), total: amount, rate: 0 }))
  return TENORS.map(m => {
    const monthly = k((amount * (1 + FLAT * m)) / m)
    return { months: m, monthly, total: monthly * m, rate: RATE }
  })
}

/* ── Small pieces ─────────────────────────────────────────────────────── */
const GOLD = "bg-[url(/driver-care/vay-nhanh/gioi-thieu/gold-texture.webp)] bg-cover bg-center"

function GoldText({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn(GOLD, "bg-clip-text text-transparent", className)}>{children}</span>
}

/** Flip counter — each changed character re-mounts and animates in. */
function FlipAmount({ value }: { value: number }) {
  const text = money(value)
  return (
    <p className="typo-heading-l text-center h-[48px] overflow-hidden" aria-live="polite">
      {text.split("").map((ch, i) => (
        <span key={`${text.length - i}-${ch}`} className={s.digit}>{ch}</span>
      ))}
    </p>
  )
}

/* Bar geometry from Figma "Divider": 19 bars, centre 36px, then 32/28/24/20… opacity steps */
const BAR_H = [36, 32, 28, 24, 20, 20, 20, 20, 20, 20]
const BAR_O = [1, 1, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1]
const OFFSETS = Array.from({ length: 19 }, (_, i) => i - 9)

export default function OfferingPage() {
  const router = useRouter()
  const { href, state } = useDC()

  const zeroMax = state === "no-zero" ? 0 : 3_000_000
  const initial = state === "regular" ? 45_000_000 : 3_000_000
  const [idx, setIdx] = useState(idxOf(initial))
  const amount = VALUES[idx]
  const zero = zeroMax > 0 && amount <= zeroMax
  const list = useMemo(() => plans(amount, zero), [amount, zero])
  const [months, setMonths] = useState(list[0].months)
  const plan = list.find(p => p.months === months) ?? list[0]
  useEffect(() => { setMonths(plans(amount, zero)[0].months) }, [zero]) // eslint-disable-line react-hooks/exhaustive-deps

  const [tooltip, setTooltip] = useState(false)
  useEffect(() => {
    try { setTooltip(sessionStorage.getItem(TOOLTIP_KEY) !== "1") } catch { setTooltip(true) }
  }, [])
  const dismissTooltip = () => {
    if (!tooltip) return
    setTooltip(false)
    try { sessionStorage.setItem(TOOLTIP_KEY, "1") } catch { /* preview only */ }
  }

  const [expanded, setExpanded] = useState(false)
  const [schedule, setSchedule] = useState(false)

  /* ── Slider interaction ── */
  const select = (next: number) => {
    const clamped = Math.max(0, Math.min(VALUES.length - 1, next))
    if (clamped !== idx) {
      setIdx(clamped)
      try { navigator.vibrate?.(10) } catch { /* haptic = medium on device */ }
    }
  }
  const barsRef = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; idx: number; moved: boolean } | null>(null)
  const step = () => {
    const w = barsRef.current?.clientWidth ?? 358
    return (w - 6) / 18
  }
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, idx, moved: false }
  }
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    if (Math.abs(dx) > 4) drag.current.moved = true
    if (drag.current.moved) select(drag.current.idx - Math.round(dx / step()))
  }
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current && !drag.current.moved) {
      const r = e.currentTarget.getBoundingClientRect()
      select(idx + Math.round((e.clientX - (r.left + r.width / 2)) / step()))
    }
    drag.current = null
  }

  /* ── Plan scroller overlays ── */
  const scroller = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const onScroll = () => {
    const el = scroller.current
    if (!el) return
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }
  useEffect(onScroll, [list.length])

  const interest = plan.total - amount
  const regularInterest = plans(amount, false)[0].total - amount

  return (
    <main className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground pb-[var(--vp-layout-clearance-action-spacious)]" onPointerDownCapture={dismissTooltip}>
      {/* ── Hero offering ── */}
      <section className="relative overflow-hidden bg-background shadow-soft pb-[var(--vp-space-stack-lg)]">
        <img src={ART + "offer-bg.webp"} alt="" className={cn("absolute left-0 top-0 h-[300px] w-full object-cover transition-opacity duration-300", zero && "opacity-0")} />
        <img src={ART + "offer-bg-gold.webp"} alt="" className={cn("absolute left-0 top-0 h-[300px] w-full object-cover transition-opacity duration-300", !zero && "opacity-0")} />

        <Header hostTypography
          title="Vay nhanh"
          className="relative bg-transparent [&_p]:flex-1 [&_p]:text-center"
          leading={
            <SurfaceIconButton type="button" aria-label="Quay lại" onClick={() => router.push(href(BASE + "/onboarding"))} glyphSize="large">
              <ChevronLeft />
            </SurfaceIconButton>
          }
          trailing={
            <button type="button" aria-label="Trợ giúp" className="size-[44px] flex items-center justify-center opacity-80">
              <Hi icon={HelpCircleIcon} />
            </button>
          }
        />

        {/* Amount — Section v2, fixed 132px band like Figma (116 → 248) */}
        <div className="relative h-[122px] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-detail-stack)] flex flex-col items-center text-center">
          {zero ? (
            <>
              <GoldText className="typo-title-m-subtle">Gói vay ưu đãi 0% lãi suất</GoldText>
              <FlipAmount value={amount} />
              <GoldText className="typo-title-s">Dành riêng cho bạn</GoldText>
            </>
          ) : (
            <div className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
              <p className="typo-title-m">Bạn muốn vay</p>
              <FlipAmount value={amount} />
            </div>
          )}
        </div>

        {/* Slider */}
        <div className="relative flex flex-col gap-[var(--vp-space-stack-md)] pt-[var(--vp-space-stack-md)]">
          {/* Pointer (Polygon 3) */}
          {zero
            ? <img src={ART + "pointer-gold.webp"} alt="" className="absolute left-1/2 top-[-9.5px] h-[18.66px] w-[39.25px] -translate-x-1/2 -scale-y-100 z-[1]" />
            : <MaskIcon file="pointer.svg" width={39.25} height={18.66} className="absolute left-1/2 top-[-9.5px] -translate-x-1/2 -scale-y-100 text-foreground-brand z-[1]" />}

          {/* Tooltip — first visit only */}
          {tooltip && !zero && (
            <div role="tooltip" className="absolute left-1/2 -top-[calc(var(--vp-space-section-group-gap)_+_var(--vp-space-detail-gap))] -translate-x-1/2 z-[2] rounded-6 bg-toast px-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-xs)] shadow-card">
              <p className="typo-body-xs text-inverse-foreground whitespace-nowrap">Kéo để chọn số tiền</p>
              <span aria-hidden="true" className="absolute left-1/2 -bottom-[var(--vp-space-stack-xs)] size-[8px] -translate-x-1/2 rotate-45 bg-toast" />
            </div>
          )}

          <div className="flex flex-col gap-[var(--vp-space-stack-xs)] px-[var(--vp-space-card-padding)]">
            <div
              ref={barsRef}
              role="slider"
              tabIndex={0}
              aria-label="Số tiền muốn vay"
              aria-valuemin={MIN}
              aria-valuemax={MAX}
              aria-valuenow={amount}
              aria-valuetext={money(amount)}
              onKeyDown={e => { if (e.key === "ArrowRight") select(idx + 1); if (e.key === "ArrowLeft") select(idx - 1) }}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={() => { drag.current = null }}
              className="h-[36px] flex items-center justify-between touch-none select-none cursor-grab active:cursor-grabbing outline-none"
            >
              {OFFSETS.map(o => {
                const v = VALUES[idx + o]
                const d = Math.abs(o)
                const gold = v !== undefined && zeroMax > 0 && v <= zeroMax
                return (
                  <span
                    key={o}
                    aria-hidden="true"
                    style={{ height: BAR_H[d], opacity: v === undefined ? 0 : gold ? Math.min(BAR_O[d], 0.9) : BAR_O[d] }}
                    className={cn(
                      "w-[6px] rounded-full shrink-0 transition-[height,opacity] duration-150",
                      "shadow-[inset_var(--vp-elevation-offer-step-shade),inset_var(--vp-elevation-offer-step-glint),var(--vp-elevation-offer-step-cast)]",
                      gold ? GOLD : "bg-brand",
                    )}
                  />
                )
              })}
            </div>

            {/* Labels — ±2 steps, tap to jump */}
            <div className="flex items-center justify-between h-[34px]">
              {[-2, -1, 0, 1, 2].map(o => {
                const v = VALUES[idx + o]
                if (o === 0) {
                  return (
                    <span key={o} className="w-[64px] flex items-center justify-center px-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-xs)] rounded-full border border-border-bold bg-overlay-evaluated shadow-card">
                      <span className="typo-title-m whitespace-nowrap">{label(amount)}</span>
                    </span>
                  )
                }
                return (
                  <button
                    key={o}
                    type="button"
                    disabled={v === undefined}
                    onClick={() => select(idx + o)}
                    className={cn("w-[40px] text-center text-foreground", Math.abs(o) === 1 ? "typo-title-s opacity-60" : "typo-title-xs opacity-30", v === undefined && "invisible")}
                  >
                    {v !== undefined ? label(v) : "–"}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Min / Max */}
          <div className="flex items-center justify-between px-[var(--vp-space-card-padding)]">
            {zeroMax > 0 && amount > zeroMax ? (
              <button type="button" onClick={() => select(idxOf(zeroMax))} className="flex items-center gap-[var(--vp-space-inline-xs)] rounded-full border border-border px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-xs)]">
                <MaskIcon file="ic-circle-arrow.svg" size={16} className="text-foreground" />
                <span className="typo-title-s">{label(zeroMax)}</span>
                <GoldText className="typo-title-xs">lãi suất 0%</GoldText>
              </button>
            ) : (
              <button type="button" onClick={() => select(0)} className="flex items-center gap-[var(--vp-space-inline-xs)] rounded-full border border-border px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-xs)]">
                <MaskIcon file="ic-circle-arrow.svg" size={16} className="text-foreground" />
                <span className="typo-title-s">{label(MIN)}</span>
              </button>
            )}
            <button type="button" onClick={() => select(VALUES.length - 1)} className="flex items-center gap-[var(--vp-space-inline-xs)] rounded-full border border-border px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-xs)]">
              <span className="typo-title-s">{label(MAX)}</span>
              <MaskIcon file="ic-circle-arrow.svg" size={16} className="text-foreground rotate-180" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Kế hoạch trả hằng tháng ── */}
      <section className="flex flex-col gap-[var(--vp-space-stack-lg)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-lg)]">
        <h2 className="typo-title-s px-[var(--vp-space-card-padding)]">Kế hoạch trả hằng tháng</h2>
        <div className="relative">
          <div ref={scroller} onScroll={onScroll} className={cn(s.scroller, "flex gap-[var(--vp-space-item-gap-compact)] overflow-x-auto px-[var(--vp-space-card-padding)] py-[var(--vp-space-detail-gap)] scroll-smooth")}>
            {list.map(p => {
              const active = p.months === plan.months
              return (
                <button
                  key={p.months}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMonths(p.months)}
                  className={cn(
                    "relative shrink-0 min-w-[150px] w-[150px] flex flex-col items-center gap-[var(--vp-space-stack-xs)] px-[var(--vp-space-section-gap)] py-[var(--vp-space-card-padding-compact)] rounded-14 overflow-hidden text-center",
                    active ? "bg-background ring-[1.5px] ring-inset ring-brand shadow-card" : "bg-sub-primary ring-1 ring-inset ring-border",
                  )}
                >
                  {active && (
                    <span aria-hidden="true" className="absolute right-0 top-0 h-[16px] w-[20px] bg-brand rounded-bl-8 flex items-center justify-center">
                      <Check size={10} strokeWidth={3} className="text-brand-foreground" />
                    </span>
                  )}
                  <span className="flex flex-col items-center">
                    <span className="typo-title-m whitespace-nowrap">{money(p.monthly)}</span>
                    <span className="typo-caption-m">x{p.months} kỳ</span>
                  </span>
                  {p.rate === 0
                    ? <GoldText className="typo-caption-m">Lãi 0%</GoldText>
                    : <span className="typo-caption-m text-foreground-tertiary whitespace-nowrap">Lãi {p.rate}%/tháng</span>}
                </button>
              )
            })}
          </div>
          {/* Overlay: biết còn scroll — bấm » về cuối, « về đầu */}
          {!edge.end && (
            <div className="absolute right-0 top-0 bottom-0 w-[44px] flex items-center justify-end pr-[var(--vp-space-inline-md)] bg-gradient-to-l from-background via-background/80 to-transparent">
              <button type="button" aria-label="Xem kế hoạch cuối" onClick={() => scroller.current?.scrollTo({ left: scroller.current.scrollWidth })} className="size-[24px] flex items-center justify-center">
                <MaskIcon file="ic-circle-arrow.svg" size={16} className="rotate-180 text-foreground-brand" />
              </button>
            </div>
          )}
          {!edge.start && edge.end && (
            <div className="absolute left-0 top-0 bottom-0 w-[44px] flex items-center pl-[var(--vp-space-inline-md)] bg-gradient-to-r from-background via-background/80 to-transparent">
              <button type="button" aria-label="Về kế hoạch đầu" onClick={() => scroller.current?.scrollTo({ left: 0 })} className="size-[24px] flex items-center justify-center">
                <MaskIcon file="ic-circle-arrow.svg" size={16} className="text-foreground-brand" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Tổng dự kiến / Lịch thanh toán ── */}
      <section className="flex flex-col gap-[var(--vp-space-stack-md)] px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-lg)]">
        <div className="rounded-14 bg-background px-[var(--vp-space-card-padding-compact)] shadow-subtle">
          <button type="button" aria-expanded={expanded} onClick={() => setExpanded(v => !v)} className="w-full flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-lg)] text-left">
            <Hi icon={MoneyBag01Icon} />
            <span className="typo-title-s-subtle text-foreground-secondary whitespace-nowrap">Tổng dự kiến phải trả</span>
            <span className="flex-1 typo-title-s text-right whitespace-nowrap">{money(plan.total)}</span>
            {expanded ? <ChevronUp size={20} strokeWidth={1.5} className="text-foreground-tertiary" /> : <ChevronRight size={20} strokeWidth={1.5} className="text-foreground-tertiary" />}
          </button>
          {expanded && (
            <dl className="flex flex-col gap-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-lg)]">
              <div className="flex justify-between gap-[var(--vp-space-inline-lg)]"><dt className="typo-body-s text-foreground-secondary">Số tiền vay</dt><dd className="typo-title-xs">{money(amount)}</dd></div>
              <div className="flex justify-between gap-[var(--vp-space-inline-lg)]">
                <dt className="typo-body-s text-foreground-secondary">Tổng lãi dự kiến ({zero ? 0 : RATE}%/tháng)</dt>
                <dd className="typo-title-xs flex gap-[var(--vp-space-inline-xs)]">
                  {zero && <s className="typo-body-s text-foreground-tertiary">{regularInterest.toLocaleString("vi-VN")}</s>}
                  {money(interest)}
                </dd>
              </div>
              <p className="typo-caption-m-subtle text-foreground-tertiary">*Số tiền chưa bao gồm phí thu hộ</p>
            </dl>
          )}
        </div>
        <button type="button" onClick={() => setSchedule(true)} className="w-full flex items-center gap-[var(--vp-space-inline-lg)] rounded-14 bg-background px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-lg)] text-left shadow-subtle">
          <Hi icon={Calendar03Icon} />
          <span className="flex-1 typo-title-s-subtle text-foreground-secondary">Lịch thanh toán dự kiến</span>
          <ChevronRight size={20} strokeWidth={1.5} className="text-foreground-tertiary" />
        </button>
      </section>

      <FixedBottom showHomeIndicator className="mx-auto max-w-[390px]">
        <Button variant="primary" className="w-full" onClick={() => router.push(href(EKYC_START))}>Mở khoản vay</Button>
      </FixedBottom>

      <BottomSheet open={schedule} onClose={() => setSchedule(false)} title="Lịch thanh toán dự kiến" className="mx-auto max-w-[390px]">
        <dl className="flex flex-col">
          {Array.from({ length: plan.months }, (_, i) => (
            <div key={i} className="flex justify-between gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-md)]">
              <dt className="typo-body-m text-foreground-secondary">Kỳ {i + 1} · {new Date(2026, 10 + i, 12).toLocaleDateString("vi-VN")}</dt>
              <dd className="typo-title-s">{money(plan.monthly)}</dd>
            </div>
          ))}
        </dl>
        <Button variant="primary" className="w-full mt-[var(--vp-space-stack-lg)]" onClick={() => setSchedule(false)}>Đã hiểu</Button>
      </BottomSheet>
    </main>
  )
}

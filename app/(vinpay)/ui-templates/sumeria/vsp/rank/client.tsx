/* eslint-disable @next/next/no-img-element -- Local badge and brand artwork has explicit CSS sizing. */
"use client"

import { ImageArtwork } from "@vsp/design-system/components/composite/image-frame/artwork-shape";
import type * as React from "react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";
import { useState } from "react"
import { ChevronLeft, ChevronRight, Lock, X } from "lucide-react"
import { TierBadge, TIERS, type Tier, BADGE_OPTIONS, type BadgeStyle } from "./badge"

/* VinPay · VinClub membership.
   Content sources, all already in the repos: tier names and per-tier benefits from app/vinclub/layout-study/study.tsx,
   brand logos from public/vinclub/dls, unlock icons from vinclub-assets/membership, service badges from vinclub-assets/badges-v1.
   Point thresholds and qualifying rules are not in any source yet, so they read {chờ data}. Earned badges are sample state. */

const BENEFITS = (tier: Tier) => [
  { title: "Nghỉ dưỡng xứng tầm", sub: `Ưu đãi đến ${tier === "platinum" ? "30" : tier === "gold" ? "20" : "10"}% tại Vinpearl`, logo: "vinpearl" },
  { title: "Đặc quyền chăm sóc", sub: tier === "silver" ? "Ưu đãi gói khám sức khỏe Vinmec" : "Ưu tiên đặt lịch và ưu đãi gói khám", logo: "vinmec" },
  { title: "Mua sắm mỗi ngày", sub: "Ưu đãi riêng tại hệ thống Vincom", logo: "vincom" },
  { title: "Đi xanh, sống trọn", sub: "Tích VPoint trên mỗi hành trình Xanh SM", logo: "xanh-sm" },
]
const MARK: Record<Tier, string> = { silver: "silver", gold: "gold", platinum: "black" }
const BADGES = [
  { id: "vinpay", title: "Cao thủ VinPay", earned: true },
  { id: "vincom", title: "Trùm săn deal Vincom", earned: true },
  { id: "vinfast", title: "Tay lái vàng VinFast", earned: false },
  { id: "vinpearl", title: "Chill guy Vinpearl", earned: false },
  { id: "vinwonders", title: "Phá đảo VinWonders", earned: false },
  { id: "greenfood", title: "Chiến thần Greenfood", earned: false },
]
const tierName = (id: Tier) => TIERS.find(t => t.id === id)!.name

/* Membership page: current tier, its benefits, the next tiers, and the badge library. */
export function MembershipScreen({ current, variant = "hex", onBack, onAward }: { current: Tier; variant?: BadgeStyle; onBack?: () => void; onAward?: () => void }) {
  const index = TIERS.findIndex(t => t.id === current)
  const next = TIERS[index + 1]
  return <div className="rk-phone">
    <div className="rk-scroll">
      <div className="rk-status">9:41</div>
      <header className="rk-nav"><button type="button" aria-label="Quay lại" onClick={onBack}><ChevronLeft size={24} strokeWidth={2.2} /></button><h1>Hạng thành viên</h1><span /></header>
      <section className="rk-hero">
        <TierBadge variant={variant} tier={current} size={148} className="rk-hero-badge" />
        <p className="rk-eyebrow">Hạng hiện tại</p>
        <h2>{tierName(current)}</h2>{onAward && <button type="button" className="rk-celebrate" onClick={onAward}>Khoảnh khắc lên hạng<ChevronRight size={16} /></button>}
        {next ? <div className="rk-progress" aria-label={`Tiến độ lên hạng ${next.name}`}>
          <div className="rk-progress-row"><span>Lên {next.name}</span><b>{"{chờ data}"}</b></div>
          <i><b style={{ width: "0%" }} /></i>
          <small>Ngưỡng VPoint và thời hạn xét hạng: {"{chờ data}"}</small>
        </div> : <p className="rk-top">Bạn đang ở hạng cao nhất</p>}
      </section>

      <section className="rk-section" aria-label="Đặc quyền của bạn">
        <h3>Đặc quyền hạng {tierName(current)}</h3>
        <div className="rk-list">{BENEFITS(current).map(b => <div key={b.title} className="rk-benefit">
          
          <img className="rk-brand" src={`/vinclub/dls/brand-${b.logo}.png`} alt="" />
          <span><strong>{b.title}</strong><small>{b.sub}</small></span>
          
          <img className="rk-mark" src={`/vinclub/membership/${MARK[current]}-check.webp`} alt="Đang có" />
        </div>)}</div>
      </section>

      <section className="rk-section" aria-label="Các hạng">
        <h3>Các hạng</h3>
        <div className="rk-tier-scroll">{TIERS.map((tier, i) => {
          const state = i < index ? "past" : i === index ? "current" : "locked"
          return <article key={tier.id} className="rk-tier-card" data-state={state}>
            <div className="rk-tier-head"><span className="rk-tier-badge"><TierBadge variant={variant} tier={tier.id} size={64} locked={state === "locked"} />{state === "locked" && <Lock size={14} strokeWidth={2.6} aria-hidden />}</span>
              <span><strong>{tier.name}</strong><small>{state === "current" ? "Hạng của bạn" : state === "past" ? "Đã đạt" : "Điều kiện: {chờ data}"}</small></span></div>
            <ul>{BENEFITS(tier.id).slice(0, 2).map(b => <li key={b.title}><img src={`/vinclub/membership/${MARK[tier.id]}-${state === "locked" ? "lock" : "check"}.webp`} alt="" />{b.sub}</li>)}</ul>
          </article>
        })}</div>
      </section>

      <section className="rk-section" aria-label="Thư viện huy hiệu">
        <div className="rk-section-head"><h3>Thư viện huy hiệu</h3><button type="button">{BADGES.filter(b => b.earned).length}/{BADGES.length}<ChevronRight size={16} /></button></div>
        <div className="rk-badges">{BADGES.map(b => <figure key={b.id} data-earned={b.earned || undefined}>
          
          <img src={`/vinclub/badges-v1/${b.id}.webp`} alt="" />
          <figcaption>{b.title}</figcaption>
          <small>{b.earned ? "Đã đạt" : "Chưa đạt"}</small>
        </figure>)}</div>
      </section>
    </div>
    <div className="rk-indicator" />
  </div>
}

/* Award screen, cloned from the reference (Pinterest 5c0e88bf…, 736×1472) at scale 0.53: left-set eyebrow, two-line bold title
   and date, stage spotlights with confetti, the badge centred over a floor glow, a centred "earned by" line, then a white primary
   and a grey secondary pill. The stage takes the badge's own colour, as the reference's blue matches its blue badge. */
const EARNED_ON = "01/11/2026"
/* Faint star dust in the upper haze (positions fixed so renders are stable). */
const DUST = Array.from({ length: 22 }, (_, i) => [(i * 37 + 11) % 97, (i * 23 + 5) % 44, .25 + (i % 4) * .12])
/* Short labels of the same per-tier benefits (study.tsx), for the unlocked row. */
const PERK_SHORT = (tier: Tier) => [
  { logo: "vinpearl", label: `Vinpearl đến ${tier === "platinum" ? "30" : tier === "gold" ? "20" : "10"}%` },
  { logo: "vinmec", label: tier === "silver" ? "Ưu đãi Vinmec" : "Ưu tiên Vinmec" },
  { logo: "vincom", label: "Ưu đãi Vincom" },
  { logo: "xanh-sm", label: "VPoint Xanh SM" },
]
export function AwardScreen({ eyebrow, title, art, tint, earnedBy, primary, perks, onClose }: { eyebrow: string; title: [string, string]; art: React.ReactNode; tint: string; earnedBy: string; primary: string; perks?: Tier; onClose: () => void }) {
  return <div className="rk-phone aw" data-perks={perks ? "" : undefined} style={{ "--tint": tint } as React.CSSProperties}>
    <div className="aw-stage" aria-hidden>
      {/* Three spotlights on the top edge, as in the reference: left aims down-right, centre straight down, right down-left. */}
      {[["6%", "24deg"], ["50%", "0deg"], ["94%", "-24deg"]].map(([x, a]) => <i key={x} className="aw-spot" style={{ left: x, "--a": a } as React.CSSProperties}><b /></i>)}
      {DUST.map(([x, y, o], k) => <i key={k} className="aw-dust" style={{ left: `${x}%`, top: `${y}%`, opacity: o } as React.CSSProperties} />)}
      {[[22.6, 22.6, "var(--vp-color-component-vinclub-award-confetti-gold)", "pill"], [82.4, 21.4, "var(--vp-color-component-vinclub-award-confetti-pink)", "diamond"], [18.8, 65.7, "var(--vp-color-component-vinclub-award-confetti-pink)", "pill"], [73.4, 77.7, "var(--vp-color-component-vinclub-award-confetti-mint)", "pill"], [30.4, 27.8, "var(--vp-color-component-vinclub-award-confetti-gold)", "pill"], [58, 74.5, "var(--vp-color-component-vinclub-award-confetti-blue)", "pill"]].map(([x, y, c, k], n) => <ImageArtwork as="b" kind="award-spark" key={n} className="aw-dot" data-k={k} style={{ left: `${x}%`, top: `${y}%`, background: c as string, color: c as string } as React.CSSProperties} />)} {/* dls-allow: hex-color — artwork: rank confetti, tier tints and award tint */}
      <i className="aw-floor" />
    </div>
    <div className="rk-status">9:41</div>
    <button type="button" className="aw-close" aria-label="Đóng" onClick={onClose}><X size={22} strokeWidth={1.8} /></button>
    <header className="aw-head"><p>{eyebrow}</p><h1><span>{title[0]}</span><strong>{title[1]}</strong></h1><time>{EARNED_ON}</time></header>
    <div className="aw-art">{art}</div>
    <p className="aw-earned">{earnedBy === "{chờ data}" ? "Một dấu mốc mới trên hành trình của bạn" : earnedBy}</p>
    {perks && <section className="aw-perks" aria-label="Đặc quyền vừa mở khoá">
      <h2>Đặc quyền vừa mở khoá</h2>
      <div>{PERK_SHORT(perks).map(k => <figure key={k.logo}>
        
        <span><img src={`/vinclub/dls/brand-${k.logo}.png`} alt="" /><img className="aw-perk-check" src={`/vinclub/membership/${MARK[perks]}-check.webp`} alt="" /></span>
        <figcaption>{k.label}</figcaption>
      </figure>)}</div>
    </section>}
    <footer className="aw-actions"><Button variant="primary" className="aw-primary" onClick={onClose}>{primary}</Button><Button variant="secondary" className="aw-secondary" onClick={() => { if (navigator.share) void navigator.share({ title: `${title[0]} ${title[1]}`, url: location.href }).catch(() => {}); else void navigator.clipboard?.writeText(location.href); }}>Chia sẻ</Button></footer>
    <div className="rk-indicator" />
  </div>
}

export const TIER_TINT: Record<Tier, string> = { silver: "var(--vp-color-component-vinclub-award-silver-tint)", gold: "var(--vp-color-component-vinclub-award-gold-tint)", platinum: "var(--vp-color-component-vinclub-award-platinum-tint)" }

export default function RankPage() {
  const [to, setTo] = useState<Tier>("gold")
  const [play, setPlay] = useState(0)
  const [variant, setVariant] = useState<BadgeStyle>("hex")
  const from = TIERS[Math.max(0, TIERS.findIndex(t => t.id === to) - 1)].id
  return <main className="rk-page">
    <aside className="rk-controls">
      <h1>Hạng VinClub</h1>
      <p>Lên hạng</p>
      <div role="group" aria-label="Lên hạng">{TIERS.slice(1).map(t => <button type="button" key={t.id} aria-pressed={to === t.id} onClick={() => { setTo(t.id); setPlay(n => n + 1) }}>{tierName(TIERS[TIERS.indexOf(t) - 1].id)} → {t.name}</button>)}</div>
      <p>Thiết kế badge</p><div role="group" aria-label="Thiết kế badge">{BADGE_OPTIONS.map(option => <button type="button" key={option.id} aria-pressed={variant === option.id} onClick={() => { setVariant(option.id); setPlay(n => n + 1) }}><TierBadge tier={to} variant={option.id} size={44} /><span>{option.name}<small>{option.note}</small></span></button>)}</div>
      <button type="button" className="rk-replay" onClick={() => setPlay(n => n + 1)}>Chạy lại</button>
    </aside>
    <figure><figcaption>Hạng thành viên</figcaption><MembershipScreen current={to} variant={variant} /></figure>
    <figure><figcaption>Nhận huy hiệu</figcaption><AwardScreen key={`b${play}`} eyebrow="Huy hiệu mới" title={["Cao thủ", "VinPay"]} art={ <img className="aw-badge-img" src="/vinclub/badges-v1/vinpay.webp" alt="Huy hiệu Cao thủ VinPay" />} tint="var(--vp-color-component-vinclub-award-wallet-tint)" earnedBy="{chờ data}" primary="Xem phần thưởng" onClose={() => setPlay(n => n + 1)} /></figure> {}
    <figure><figcaption>Lên hạng {tierName(from)} → {tierName(to)}</figcaption><AwardScreen key={`r${play}`} eyebrow="Lên hạng" title={["Chào mừng bạn đến với", tierName(to)]} art={<TierBadge variant={variant} tier={to} size={200} className="aw-badge-svg" />} tint={TIER_TINT[to]} earnedBy="{chờ data}" primary="Xem đặc quyền" perks={to} onClose={() => setPlay(n => n + 1)} /></figure>
  </main>
}

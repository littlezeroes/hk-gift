"use client"

/*
 * 5 màn dựng từ keyframe 60fps — Mobbin không có màn nào trong số này.
 * Cấu trúc + copy đọc từ keyframe (width 640, render máy trên nền trắng).
 * HÌNH HỌC suy từ token đã đo ở Mobbin, KHÔNG đo từ pixel ảnh 60fps.
 * Phần minh hoạ 3D trong ảnh gốc là art thương hiệu → thay bằng hình tự dựng.
 */

import * as React from "react"
import { ChevronLeft, ArrowLeftRight, Bitcoin, ChartNoAxesColumn, CreditCard, Gift, Home, Info, MoreHorizontal, Plus, Search, ShoppingBag, Sparkles, TrendingUp, Wallet } from "lucide-react"
import { Card, Frame, Indicator, Pill, Row, StatusBar } from "../kit"
import { GDollarCircle, GLayers } from "../glyphs"

/* ── mảnh dùng chung ──────────────────────────────────────────── */

function SearchRow({ right }: { right?: React.ReactNode }) {
  return <div className="rev-searchrow">
    <span className="round" style={{ background: "var(--rev-art-11)" }} />
    <span className="pill"><Search size={16} />Search</span>
    {right}
  </div>
}

function Quick({ items }: { items: { icon: React.ReactNode; label: string; dim?: boolean; pulse?: boolean }[] }) {
  return <div className="rev-quick">
    {items.map(({ icon, label, dim, pulse }) => <div key={label} className={dim ? "rev-quick-item rev-dim" : "rev-quick-item"}>
      <span className={pulse ? "rev-quick-circle rev-m-pulse" : "rev-quick-circle"}>{icon}</span>
      <span className="rev-quick-label">{label}</span>
    </div>)}
  </div>
}

function TabBar({ active, points }: { active: string; points?: boolean }) {
  const tabs = points
    ? [["Home", <Home key="h" size={20} />], ["Payments", <ArrowLeftRight key="p" size={20} />], ["RevPoints", <Sparkles key="r" size={20} />]]
    : [["Home", <Home key="h" size={20} />], ["Invest", <TrendingUp key="i" size={20} />], ["Payments", <ArrowLeftRight key="p" size={20} />], ["Crypto", <Bitcoin key="c" size={20} />], ["RevPoints", <Sparkles key="r" size={20} />]]
  return <div className="rev-tabbar">
    {tabs.map(([label, icon]) => <div key={label as string} data-on={String(active === label)}>{icon}<span>{label}</span></div>)}
  </div>
}

/* ── 1 · Select plan ──────────────────────────────────────────────
 * shot: revolut-select-plan-tab-scroll-interaction
 * tab chữ bọc pill · thẻ gói · 2 hàng quyền lợi · 2 nút chồng · footnote
 */
export function SelectPlan() {
  const [tab, setTab] = React.useState("Plus")
  return <Frame>
    <span className="rev-grad rev-grad-navy" />
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav">
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Select plan</span>
        <span style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <Pill sm style={{ background: "transparent", border: "1px solid color-mix(in srgb, var(--rev-fg) 28%, transparent)", height: 34 }}>Not now</Pill>
        </span>
      </div>
      <div className="rev-seg" style={{ paddingTop: "var(--uit-space-grid-16)", paddingBottom: "var(--uit-space-grid-20)" }}>
        {["Plus", "Premium", "Metal"].map(t =>
          <button key={t} type="button" data-on={String(tab === t)} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      <div className="rev-stack">
        <Card>
          {/* vùng đầu thẻ: tiêu đề trái, hình bên phải bị cắt trong vùng này
             nên không tràn xuống hàng quyền lợi. Ảnh gốc là render thẻ của app
             → dựng khối gradient riêng. */}
          <div style={{ position: "relative", overflow: "hidden", height: 128 }}>
            <span aria-hidden style={{ position: "absolute", right: "var(--uit-space-neg-30)", top: "var(--uit-space-14)", width: 142, height: 90, borderRadius: "var(--vp-radius-input)",
              background: "linear-gradient(135deg,var(--rev-art-44),var(--rev-art-45))", transform: "rotate(-14deg) skewY(5deg)", opacity: .92 }} />
            <span aria-hidden style={{ position: "absolute", right: "var(--uit-space-6)", top: "var(--uit-space-68)", width: 88, height: 48, borderRadius: "var(--uit-radius-10)",
              background: "linear-gradient(135deg,var(--rev-art-46),var(--rev-art-47))", transform: "rotate(-10deg) skewY(4deg)", opacity: .75 }} />
            <div style={{ padding: "var(--uit-space-grid-32) var(--uit-space-grid-16) 0", position: "relative" }}>
              <p style={{ fontSize: "var(--uit-type-size-30)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_5)" }}>{tab}</p>
              <p className="rev-sub" style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)", marginTop: "var(--uit-space-grid-4)" }}>₹499/year <Info size={13} /></p>
            </div>
          </div>
          <Row icon={<CreditCard size={22} strokeWidth={2} />} title="Up to 2 Revolut Kids & Teens accounts" />
          <Row icon={<Wallet size={22} strokeWidth={2} />} title="Complimentary Standard Card" />
        </Card>
      </div>
      <div style={{ flex: 1 }} />
      <div className="rev-bottom" style={{ display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-12)" }}>
        <Pill variant="secondary" style={{ width: "100%" }}>See all 4+ benefits</Pill>
        <Pill variant="primary" sweep style={{ width: "100%" }}>Join {tab}</Pill>
        <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-4) var(--uit-space-grid-8) 0", fontSize: "var(--uit-type-size-11)", lineHeight: "var(--uit-type-leading-16)" }}>
          This is a 12-month plan charged annually. By proceeding, you have read and agree to the <span className="rev-link">Terms and Conditions and related documents</span>
        </p>
      </div>
      <Indicator />
    </div>
  </Frame>
}

/* ── 2 · Spare Change — màn SÁNG duy nhất trong cả bộ ─────────────
 * shot: revolut-revpoints-circular-slider-interaction
 * slider tròn · bảng "How it works" · 2 nút ngang hàng
 */
export function SpareChangeSlider() {
  const [mult, setMult] = React.useState(8)
  const pct = (mult - 1) / 9
  const R = 70, C = 2 * Math.PI * R   // vành dày 34 theo code 60fps → bán kính tâm vành 70
  return <Frame>
    <div className="rev-layer" data-rev="light" style={{ background: "var(--rev-bg)", color: "var(--rev-fg)" }}>
      <StatusBar />
      <div className="rev-nav"><ChevronLeft size={22} strokeWidth={2.3} /><span style={{ flex: 1 }} /></div>
      <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-24)" }}>
        <h1 style={{ fontSize: "var(--uit-type-size-28)", lineHeight: "var(--uit-type-leading-36)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_5)" }}>Spare Change</h1>
        <p className="rev-sub" style={{ marginTop: "var(--uit-space-grid-4)" }}>Automatically buy RevPoints with Spare Change</p>
      </div>

      <div style={{ display: "flex", justifyContent: "center", paddingBottom: "var(--uit-space-grid-28)" }}>
        <svg width="196" height="196" viewBox="0 0 196 196" role="img" aria-label={`Hệ số x${mult}`}>
          <circle cx="98" cy="98" r={R} fill="none" stroke="var(--rev-track)" strokeWidth="34" strokeLinecap="round" />
          <circle cx="98" cy="98" r={R} fill="none" stroke="var(--rev-accent)" strokeWidth="34" strokeLinecap="round"
            strokeDasharray={C} strokeDashoffset={C * (1 - pct)} transform="rotate(-90 98 98)"
            style={{ transition: "stroke-dashoffset var(--rev-spring-snap-ms) var(--rev-spring-snap)" }} />
          {Array.from({ length: 9 }, (_, i) => {
            const a = (-90 + ((i + 1) / 10) * 360) * Math.PI / 180
            return <circle key={i} cx={98 + R * Math.cos(a)} cy={98 + R * Math.sin(a)} r="4" fill="var(--rev-fg)" opacity=".9" />
          })}
          <g style={{ transition: "transform var(--rev-spring-snap-ms) var(--rev-spring-snap)", transformOrigin: "98px 98px",
            transform: `rotate(${pct * 360}deg)` }}>
            <circle cx="98" cy={98 - R} r="16" fill="var(--rev-fg)" />
            <text x="98" y={98 - R} textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="700"
              fill="var(--rev-accent)" transform={`rotate(${-pct * 360} 98 ${98 - R})`}>{mult}</text>
          </g>
          <text x="98" y="98" textAnchor="middle" dominantBaseline="central" fontSize="46" fontWeight="700"
            fill="var(--rev-fg)" className="rev-m-numpop" key={mult}>x{mult}</text>
        </svg>
      </div>

      <h2 style={{ fontSize: "var(--uit-type-size-19)", fontWeight: "var(--uit-type-weight-700)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>How it works</h2>
      <div className="rev-stack">
        <Card>
          <div className="rev-row"><span className="rev-row-label" style={{ flex: 1 }}>If you spend</span><span className="rev-row-value">£1.10</span></div>
          <div className="rev-row"><span className="rev-row-label" style={{ flex: 1 }}>Round up</span><span className="rev-row-value">£0.90 × {mult}</span></div>
        </Card>
        <Card>
          <div className="rev-row"><span className="rev-row-label" style={{ flex: 1 }}>You buy</span>
            <span className="rev-row-value rev-link" style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}><Info size={15} />{45 * mult} points</span></div>
        </Card>
      </div>
      <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) 0", fontSize: "var(--uit-type-size-11)" }}>Points are valid for 3 years after their issuance</p>

      <div style={{ flex: 1 }} />
      <div className="rev-bottom" style={{ display: "flex", gap: "var(--uit-space-grid-12)" }}>
        <Pill variant="secondary" style={{ flex: 1 }}>Deactivate</Pill>
        <button type="button" className="rev-pill rev-pill-primary" style={{ flex: 1 }} onClick={() => setMult(m => (m % 10) + 1)}>Save</button>
      </div>
      <Indicator />
    </div>
  </Frame>
}

/* ── 3 · Home · Add money (bản vùng có UPI) ───────────────────────
 * shot: revolut-feature-buttons-coachmark-border-pulse-interaction
 * vòng sáng nhấp quanh nút đang được trỏ → rev-m-pulse
 */
export function HomeAddMoneyUpi() {
  return <Frame>
    <span className="rev-grad rev-grad-blue" />
    <div className="rev-layer">
      <StatusBar />
      <SearchRow right={<><span className="round"><ChartNoAxesColumn size={17} /></span><span className="round"><CreditCard size={17} /></span></>} />
      <div style={{ paddingTop: "var(--uit-space-grid-72)" }}>
        <h1 className="rev-hero-center">Add money to<br />account</h1>
        <div style={{ display: "flex", justifyContent: "center", paddingTop: "var(--uit-space-grid-16)" }}><Pill sm>Accounts</Pill></div>
      </div>
      <div style={{ paddingTop: "var(--uit-space-grid-64)" }}>
        <Quick items={[
          { icon: <Plus size={22} />, label: "Add money", pulse: true },
          { icon: <span style={{ fontSize: "var(--uit-type-size-13)", fontWeight: "var(--uit-type-weight-700)" }}>UPI</span>, label: "UPI", dim: true },
          { icon: <ArrowLeftRight size={20} />, label: "Move", dim: true },
          { icon: <MoreHorizontal size={20} />, label: "More", dim: true },
        ]} />
      </div>
      <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>
        <Card pad>
          <div style={{ display: "flex", gap: "var(--uit-space-grid-12)" }}>
            <span className="rev-quick-circle" style={{ width: 36, height: 36 }}><Search size={17} /></span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span className="rev-row-title" style={{ display: "block", fontSize: "var(--uit-type-size-15)" }}>Information needed</span>
              <span className="rev-sub" style={{ display: "block", fontSize: "var(--uit-type-size-13)" }}>We need some details from you to meet regulatory requirements</span>
            </span>
          </div>
          <Pill variant="secondary" style={{ width: "100%", marginTop: "var(--uit-space-grid-16)", height: 44 }}>Submit information</Pill>
        </Card>
      </div>
      <div style={{ flex: 1 }} />
      <TabBar active="Home" points />
      <Indicator />
    </div>
  </Frame>
}

/* ── 4 · RevPoints tab ────────────────────────────────────────────
 * shot: revolut-revpoints-feature-coachmark-border-pulse-interaction
 */
export function RevPointsTab() {
  return <Frame>
    <span className="rev-grad rev-grad-purple" />
    <div className="rev-layer">
      <StatusBar />
      <SearchRow right={<span className="round"><CreditCard size={17} /></span>} />
      <div style={{ paddingTop: "var(--uit-space-grid-84)" }}>
        <h1 className="rev-hero-center">Discover ways to<br />earn points</h1>
      </div>
      <div style={{ paddingTop: "var(--uit-space-grid-88)" }}>
        <Quick items={[
          { icon: <Plus size={22} />, label: "Earn", pulse: true },
          { icon: <Gift size={20} />, label: "Redeem", dim: true },
          { icon: <Sparkles size={20} />, label: "Plan perks", dim: true },
          { icon: <MoreHorizontal size={20} />, label: "More", dim: true },
        ]} />
      </div>
      <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>
        <Card pad>
          <p className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)", paddingBottom: "var(--uit-space-grid-12)" }}>Products</p>
          <div style={{ display: "flex", gap: "var(--uit-space-grid-12)" }}>
            {[["Shops", <ShoppingBag key="s" size={20} />], ["Gift cards", <Gift key="g" size={20} />]].map(([l, i]) =>
              <span key={l as string} style={{ flex: 1, borderRadius: "var(--vp-radius-input)", background: "color-mix(in srgb, var(--rev-fg) 7%, transparent)", padding: "var(--uit-space-grid-16) var(--uit-space-grid-12)", display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>
                <span className="rev-quick-circle" style={{ width: 36, height: 36 }}>{i}</span>
                <span className="rev-quick-label rev-dim">{l}</span>
              </span>)}
          </div>
        </Card>
      </div>
      <div style={{ flex: 1 }} />
      <TabBar active="RevPoints" points />
      <Indicator />
    </div>
  </Frame>
}

/* ── 5 · Invest tab · intro ───────────────────────────────────────
 * shot: revolut-feature-intro-value-prop-swipe-animation
 * nút "Start investing" có vệt sáng quét viền → rev-m-sweep
 */
export function InvestTabIntro() {
  return <Frame>
    <span className="rev-grad rev-grad-cyan" />
    <div className="rev-layer" data-rev="light" style={{ color: "var(--rev-fg)", background: "transparent" }}>
      <StatusBar />
      <SearchRow right={<><span className="round"><ChartNoAxesColumn size={17} /></span><span className="round"><GDollarCircle size={17} /></span></>} />
      {/* ảnh gốc là render 3D của app → dựng khối kim loại xếp bậc tự vẽ */}
      <div aria-hidden style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: "var(--uit-space-grid-8)", padding: "var(--uit-space-grid-36) 0 var(--uit-space-grid-28)", height: 150 }}>
        {[46, 70, 58, 86].map((h, i) => <span key={i} style={{ width: 26, height: h, borderRadius: "var(--vp-radius-surface-corner-small)",
          background: "linear-gradient(145deg,var(--rev-art-48) 4%,var(--rev-art-49) 42%,var(--rev-art-50) 72%,var(--rev-art-51) 100%)",
          boxShadow: "0 8px 18px var(--rev-art-52)", transform: `skewY(${i % 2 ? -5 : 5}deg)` }} />)}
      </div>
      <h1 className="rev-hero-caps">Build your<br />wealth</h1>
      <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-8)", color: "var(--rev-fg-2)" }}>Capital at risk</p>
      <div style={{ padding: "var(--uit-space-grid-28) var(--uit-space-grid-16) 0" }}>
        <Pill variant="secondary" sweep style={{ width: "100%", background: "var(--rev-pill)", color: "var(--rev-fg)" }}>Start investing</Pill>
      </div>
      <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-16)" }}>
        <Card>
          <Row icon={<TrendingUp size={22} strokeWidth={2} />} title="Stocks" sub="Start your trading journey by opening a Stocks account" chevron />
        </Card>
        <Card>
          <Row icon={<GLayers size={22} />} title="Commodities" sub="Trade gold, silver, and more. Not FCA regulated" chevron />
        </Card>
      </div>
      <div style={{ flex: 1 }} />
      <TabBar active="Invest" />
      <Indicator />
    </div>
  </Frame>
}

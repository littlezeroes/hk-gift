"use client"

/*
 * Nhóm "home" — 16 màn. Tất cả dùng chung HomeShell vì app dựng cùng một khung:
 *   search row → mảng gradient + số dư + pill Accounts + chấm trang → vành nút → chồng thẻ → tab bar
 * Hình học theo token đo ở Mobbin (lề 16 · thẻ bo 16 · khe 16 · hàng 56 · nav 44).
 *
 * Logo tiền mã hoá / mã cổ phiếu / mặt thẻ trong ảnh gốc là nhãn hiệu bên thứ ba
 * → thay bằng mark trung tính (chữ cái đầu trên nền xám), giữ đúng cỡ và vị trí.
 */

import * as React from "react"
import { Avatar as SharedAvatar } from "../kit"
const Mark = (props: React.ComponentProps<typeof SharedAvatar>) => <SharedAvatar size={38} {...props} />
import { ArrowDown, ArrowLeftRight, ArrowRight, Bell, Gamepad2, ChartNoAxesColumn, ChevronRight, CreditCard, Landmark, MoreHorizontal, Plus, Puzzle, Search, Settings, Shuffle, Trophy, Wallet, X } from "lucide-react"
import { Card, Frame, Indicator, Pill, Row, StatusBar } from "../kit"
import { GDollarCircle, GLayers, GPerson } from "../glyphs"

/* ── mảnh dùng chung ──────────────────────────────────────────── */

function TopRow({ extra = 2 }: { extra?: number }) {
  return <div className="rev-searchrow">
    <span className="round" style={{ background: "var(--rev-art-53)" }} />
    <span className="pill"><Search size={16} />Search</span>
    <span className="round"><ChartNoAxesColumn size={17} /></span>
    {extra > 1 && <span className="round"><CreditCard size={17} /></span>}
  </div>
}

function Amount({ value, cents }: { value: string; cents?: string }) {
  return <p className="rev-amt">{value}{cents && <small>.{cents}</small>}</p>
}

function Dots({ n, at }: { n: number; at: number }) {
  return <div className="rev-dots">{Array.from({ length: n }, (_, i) => <i key={i} data-on={String(i === at)} />)}</div>
}

function Actions({ items }: { items: { icon: React.ReactNode; label: string; dim?: boolean }[] }) {
  return <div className="rev-act">
    {items.map(({ icon, label, dim }) => <div key={label} className={dim ? "rev-act-item rev-dim" : "rev-act-item"}>
      <span className="rev-act-circle">{icon}</span><span className="rev-act-label">{label}</span>
    </div>)}
  </div>
}

export function BottomTabs({ active = "Home" }: { active?: string }) {
  const tabs: [string, React.ReactNode][] = [
    ["Home", <span key="h" style={{ fontWeight: "var(--uit-type-weight-800)", fontSize: "var(--uit-type-size-15)" }}>◆</span>],
    ["Invest", <ChartNoAxesColumn key="i" size={19} />],
    ["Payments", <ArrowLeftRight key="p" size={19} />],
    ["Crypto", <span key="c" style={{ fontWeight: "var(--uit-type-weight-700)", fontSize: "var(--uit-type-size-15)" }}>₿</span>],
    ["Lifestyle", <GLayers key="l" size={19} />],
  ]
  return <div className="rev-tabbar">
    {tabs.map(([l, i]) => <div key={l} data-on={String(active === l)}>{i}<span>{l}</span></div>)}
  </div>
}

/** mark trung tính thay cho logo token / mã cổ phiếu */

/** khung chung của mọi màn home */
function HomeShell({ grad, aurora, children, tab = "Home", topExtra }: {
  grad: string; aurora?: boolean; children: React.ReactNode; tab?: string; topExtra?: number
}) {
  return <Frame>
    <span className={`rev-grad ${grad}${aurora ? " rev-aurora" : ""}`}>{aurora && <i />}</span>
    <div className="rev-layer">
      <StatusBar />
      <TopRow extra={topExtra} />
      {children}
      <div style={{ flex: 1 }} />
      <BottomTabs active={tab} />
      <Indicator />
    </div>
  </Frame>
}

function Hero({ eyebrow, value, cents, sub, dots, at = 0, pill = "Accounts" }: {
  eyebrow?: string; value: string; cents?: string; sub?: string; dots?: number; at?: number; pill?: string | null
}) {
  return <div className="rev-home-hero" style={{ paddingTop: "var(--uit-space-grid-56)" }}>
    {eyebrow && <p className="rev-meta" style={{ textAlign: "center", paddingBottom: "var(--uit-space-grid-4)" }}>{eyebrow}</p>}
    <Amount value={value} cents={cents} />
    {sub && <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-4)" }}>{sub}</p>}
    {pill && <div style={{ display: "flex", justifyContent: "center", paddingTop: "var(--uit-space-grid-16)" }}><Pill sm>{pill}</Pill></div>}
    {dots && <Dots n={dots} at={at} />}
  </div>
}

const move4 = [
  { icon: <Plus size={22} />, label: "Add money" },
  { icon: <Shuffle size={20} />, label: "Move" },
  { icon: <Landmark size={20} />, label: "Details" },
  { icon: <MoreHorizontal size={20} />, label: "More" },
]
const send4 = [
  { icon: <ArrowRight size={21} />, label: "Send money" },
  { icon: <ArrowDown size={21} />, label: "Withdraw", dim: true },
  { icon: <Settings size={20} />, label: "Settings" },
  { icon: <MoreHorizontal size={20} />, label: "More" },
]

function TxRow({ mark, title, time, amount, sub }: { mark: string; title: string; time: string; amount: string; sub?: string }) {
  return <div className="rev-row" style={{ minHeight: 64 }}>
    <Mark t={mark} />
    <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
      <span className="rev-row-title">{title}</span><span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>{time}</span>
    </span>
    <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "var(--uit-space-grid-4)" }}>
      <span className="rev-row-value">{amount}</span>
      {sub && <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>{sub}</span>}
    </span>
  </div>
}

function SeeAll() {
  return <div className="rev-row" style={{ justifyContent: "center" }}><span className="rev-row-title">See all</span></div>
}

function Products({ items }: { items: { icon: React.ReactNode; title: string; sub: string; btn: string }[] }) {
  return <Card>
    <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-4)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>
      <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Products for you</span><ChevronRight size={15} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)" }} />
    </div>
    {items.map(({ icon, title, sub, btn }) => <div className="rev-prod" key={title}>
      <span className="rev-prod-icon">{icon}</span>
      <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
        <span className="rev-row-title" style={{ fontSize: "var(--uit-type-size-16)" }}>{title}</span>
        <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>{sub}</span>
      </span>
      <button type="button" className="rev-prod-btn">{btn}</button>
    </div>)}
  </Card>
}

const noTx = <Card><div className="rev-row"><span className="rev-act-circle" style={{ width: 38, height: 38 }}><Puzzle size={18} /></span>
  <span className="rev-row-title" style={{ marginLeft: "var(--uit-space-grid-12)" }}>No transactions yet</span></div></Card>

/* ── 1–4 · nền xanh dương ────────────────────────────────────── */

export function HomeBlueAccounts() {
  return <HomeShell grad="rev-grad-navy">
    <Hero eyebrow="Personal · SGD" value="$18" dots={3} at={0} />
    <div style={{ paddingTop: "var(--uit-space-grid-32)" }}><Actions items={move4} /></div>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>
      <Card>
        <TxRow mark="SG" title="SGD → USD" time="Today, 23:27" amount="-$2" sub="+US$1.49" />
        <TxRow mark="AP" title="Money added via Apple Pay" time="Today, 23:17" amount="+$20" />
        <SeeAll />
      </Card>
      <Card><div className="rev-row"><span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Products for you</span>
        <ChevronRight size={15} className="rev-chevron" /></div></Card>
    </div>
  </HomeShell>
}

export function HomeBlueZeroProducts() {
  return <HomeShell grad="rev-grad-navy">
    <Hero eyebrow="Personal · SGD" value="$0" dots={2} at={0} />
    <div style={{ paddingTop: "var(--uit-space-grid-32)" }}><Actions items={move4} /></div>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>
      {noTx}
      <Products items={[
        { icon: <GDollarCircle size={20} />, title: "Interest", sub: "Earn up to 4.24% APY", btn: "Open" },
        { icon: <Wallet size={19} />, title: "Currency account", sub: "30+ currencies", btn: "Open" },
      ]} />
    </div>
  </HomeShell>
}

export function HomeBlueUsd() {
  return <HomeShell grad="rev-grad-navy">
    <Hero eyebrow="Personal · USD" value="US$1" cents="49" dots={3} at={1} />
    <div style={{ paddingTop: "var(--uit-space-grid-32)" }}><Actions items={move4} /></div>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>
      <Card><TxRow mark="SG" title="SGD → USD" time="Today, 23:27" amount="+US$1.49" sub="-$2" /></Card>
      <Products items={[
        { icon: <GDollarCircle size={20} />, title: "Interest", sub: "Earn up to 4.24% APY", btn: "Open" },
        { icon: <GLayers size={19} />, title: "Linked account", sub: "Connect external banks", btn: "Link" },
      ]} />
    </div>
  </HomeShell>
}

export function HomeBlueAllAccounts() {
  return <HomeShell grad="rev-grad-navy">
    <Hero eyebrow="Personal · All accounts" value="$19" cents="98" dots={3} at={2} />
    <div style={{ paddingTop: "var(--uit-space-grid-32)" }}><Actions items={move4} /></div>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>
      <Card>
        <TxRow mark="SG" title="SGD → USD" time="Today, 23:27" amount="+US$1.49" sub="-$2" />
        <TxRow mark="SG" title="SGD → USD" time="Today, 23:27" amount="-$2" sub="+US$1.49" />
        <SeeAll />
      </Card>
      <Card><div className="rev-row"><span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Products for you</span>
        <ChevronRight size={15} className="rev-chevron" /></div></Card>
    </div>
  </HomeShell>
}

/* ── 5 · aurora (Shopping) ───────────────────────────────────── */

export function HomeAuroraShopping() {
  return <HomeShell grad="rev-grad-purple" aurora>
    <Hero eyebrow="Alex · Shopping" value="$0" dots={4} at={3} />
    <div style={{ paddingTop: "var(--uit-space-grid-32)" }}><Actions items={send4.map(a => a.label === "Send money" ? { ...a, icon: <Plus size={22} />, label: "Add money" } : a)} /></div>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>
      {noTx}
      <Card><Row icon={<Trophy size={20} strokeWidth={2} />} title="Goal" sub="Track progress" chevron /></Card>
    </div>
  </HomeShell>
}

/* ── 6–8 · nền tím ───────────────────────────────────────────── */

const allowance = <Card>
  <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-4)" }}><span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Automations</span></div>
  <Row icon={<Bell size={20} strokeWidth={2} />} title="Allowance" sub="Add money regularly" chevron />
</Card>

export function HomePurpleAvailable() {
  return <HomeShell grad="rev-grad-purple" topExtra={2}>
    <Hero eyebrow="Alex" value="$0" sub="Available to spend" dots={4} at={2} />
    <div style={{ paddingTop: "var(--uit-space-grid-32)" }}><Actions items={send4} /></div>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>{noTx}{allowance}</div>
  </HomeShell>
}

export function HomePurpleAutomations() {
  return <HomeShell grad="rev-grad-purple" topExtra={2}>
    <Hero eyebrow="Alex" value="$0" sub="Available to spend" dots={3} at={2} />
    <div style={{ paddingTop: "var(--uit-space-grid-32)" }}><Actions items={send4} /></div>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>
      {noTx}{allowance}
      <div style={{ display: "flex", gap: "var(--uit-space-grid-16)" }}><span className="rev-tile" /><span className="rev-tile" /></div>
    </div>
  </HomeShell>
}

export function HomePurpleKidPromo() {
  return <HomeShell grad="rev-grad-purple" topExtra={2}>
    <Hero eyebrow="Alex" value="$0" sub="Available to spend" dots={4} at={3} />
    <div style={{ paddingTop: "var(--uit-space-grid-32)" }}><Actions items={send4} /></div>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-24)" }}>
      <Card pad style={{ position: "relative" }}>
        <X size={15} className="rev-chevron" style={{ position: "absolute", right: "var(--uit-space-12)", top: "var(--uit-space-12)", margin: "var(--uit-space-grid-0)" }} />
        <div style={{ display: "flex", gap: "var(--uit-space-grid-12)" }}>
          <span className="rev-act-circle" style={{ width: 38, height: 38, fontSize: "var(--uit-type-size-11)", fontWeight: "var(--uit-type-weight-700)" }}>&lt;18</span>
          <span style={{ flex: 1, minWidth: 0, paddingRight: "var(--uit-space-grid-16)" }}>
            <span className="rev-row-title" style={{ display: "block", fontSize: "var(--uit-type-size-16)" }}>Set your kid up on &lt;18</span>
            <span className="rev-sub" style={{ display: "block", fontSize: "var(--uit-type-size-13)" }}>For the full experience, your kid needs the Revolut &lt;18 app</span>
          </span>
        </div>
        <Pill variant="primary" style={{ width: "100%", marginTop: "var(--uit-space-grid-16)", height: 44 }}>Share the app</Pill>
      </Card>
      {noTx}
    </div>
  </HomeShell>
}

/* ── 9–12 · trang widget ─────────────────────────────────────── */

function WealthCard({ name }: { name: string }) {
  return <Card>
    <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) 0" }}>
      <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>{name}&apos;s wealth</span>
      <p style={{ fontSize: "var(--uit-type-size-30)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_7)", paddingTop: "var(--uit-space-grid-4)" }}>$0</p>
    </div>
    <Row icon={<Shuffle size={18} />} title="Main" sub="SGD" value="$0" />
    <Row icon={<Wallet size={18} />} title="Pockets" chevron />
  </Card>
}

export function HomeWidgetsWealth() {
  return <HomeShell grad="rev-grad-purple" topExtra={2}>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-20)" }}>
      {allowance}
      <div style={{ display: "flex", gap: "var(--uit-space-grid-16)" }}>
        <span className="rev-tile rev-tile-dash"><Plus size={22} /><span className="rev-act-label">Get card</span></span>
        <span className="rev-tile" style={{ alignItems: "center", justifyContent: "center", gap: "var(--uit-space-grid-12)" }}>
          <span className="rev-act-circle" style={{ width: 40, height: 40 }}><Gamepad2 size={23} fill="currentColor" /></span>
          <span className="rev-act-label">Challenges</span><span className="rev-challenge-count">1 open</span></span>
      </div>
      <WealthCard name="Alex" />
    </div>
    <div className="rev-addw"><Pill sm><Plus size={15} />Add widgets</Pill></div>
  </HomeShell>
}

export function HomeWidgetsChallenges() {
  return <HomeShell grad="rev-grad-purple" topExtra={2}>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-20)" }}>
      {allowance}
      <div style={{ display: "flex", gap: "var(--uit-space-grid-16)" }}>
        <span className="rev-tile rev-tile-dash"><Plus size={22} /><span className="rev-act-label">Get card</span></span>
        <span className="rev-tile" style={{ alignItems: "center", justifyContent: "center", gap: "var(--uit-space-grid-12)" }}>
          <span className="rev-act-circle" style={{ width: 40, height: 40 }}><Trophy size={19} /></span>
          <span className="rev-act-label">Challenges</span>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-12)" }}>1 open</span></span>
      </div>
      <WealthCard name="Alex" />
    </div>
    <div className="rev-addw"><Pill sm><Plus size={15} />Add widgets</Pill></div>
  </HomeShell>
}

export function HomeWidgetsWatchlist() {
  return <HomeShell grad="rev-grad-navy" topExtra={2}>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-20)" }}>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Spent this month</span>
          <p style={{ fontSize: "var(--uit-type-size-30)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_7)", paddingTop: "var(--uit-space-grid-4)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>
            $0 <span style={{ fontSize: "var(--uit-type-size-14)", fontWeight: "var(--uit-type-weight-500)", color: "var(--rev-green)" }}>✓ On track</span></p>
        </div>
        {/* đường biểu đồ tự vẽ — shot: revolut-graph-trail-load-animation */}
        <svg viewBox="0 0 330 70" width="100%" height="70" className="rev-m-draw" style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }} aria-hidden>
          <path d="M2 64 H150 L180 20 H328" fill="none" stroke="var(--rev-green)" strokeWidth="2" strokeDasharray="4 5" opacity=".55" />
          <path d="M2 64 H92" fill="none" stroke="var(--rev-green)" strokeWidth="2.5" style={{ ["--rev-len" as string]: 120 }} />
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
          {[1, 6, 11, 16, 21, 26, 30].map(d => <span key={d} className="rev-meta" style={{ fontSize: "var(--uit-type-size-11)" }}>{d}</span>)}
        </div>
      </Card>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-4)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Watchlist</span><ChevronRight size={14} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)" }} /></div>
        <TxRow mark="B" title="Bitcoin" time="BTC to SGD" amount="$106,109" sub="▾ 0.92%" />
        <TxRow mark="SG" title="Singapore Dollar" time="SGD to EUR" amount="€0.6783" sub="▾ 0.02%" />
        <SeeAll />
      </Card>
    </div>
    <div className="rev-addw"><Pill sm><Plus size={15} />Add widgets</Pill></div>
  </HomeShell>
}

export function HomeCardsTotalWealth() {
  return <HomeShell grad="rev-grad-navy" topExtra={2}>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-20)" }}>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-4)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Cards</span><ChevronRight size={14} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)" }} /></div>
        <div style={{ display: "flex", gap: "var(--uit-space-grid-12)", padding: "var(--uit-space-grid-12) var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
          {/* mặt thẻ trong ảnh gốc là artwork của app → khối gradient tự dựng */}
          {[["Disposable", "Generate", "linear-gradient(145deg,var(--rev-art-54),var(--rev-art-55))"], ["Virtual", "··2270", "linear-gradient(145deg,var(--rev-art-56),var(--rev-art-57))"]].map(([l, s, bg]) =>
            <span key={l} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>
              <span style={{ width: "100%", aspectRatio: "1.58", borderRadius: "var(--uit-radius-7)", background: bg }} />
              <span className="rev-act-label">{l}</span><span className="rev-sub" style={{ fontSize: "var(--uit-type-size-12)" }}>{s}</span>
            </span>)}
          <span style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>
            <span style={{ width: "100%", aspectRatio: "1.58", borderRadius: "var(--uit-radius-7)", background: "color-mix(in srgb, var(--rev-fg) 12%, transparent)", display: "flex", alignItems: "center", justifyContent: "center" }}><Plus size={20} /></span>
            <span className="rev-act-label">Get card</span></span>
        </div>
      </Card>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) 0" }}>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Total wealth ›</span>
          <p style={{ fontSize: "var(--uit-type-size-30)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_7)", paddingTop: "var(--uit-space-grid-4)" }}>$20</p>
        </div>
        <Row icon={<GDollarCircle size={20} />} title="Cash" value="$20" />
        <Row icon={<GDollarCircle size={20} />} title="Interest" sub="Up to 4.24% APY" chevron />
        <Row icon={<ChartNoAxesColumn size={19} />} title="Invest" sub="Invest for as little as $1" chevron />
        <Row icon={<span style={{ fontWeight: "var(--uit-type-weight-700)" }}>₿</span>} title="Crypto" sub="Invest for as little as $1" chevron />
        <Row icon={<GLayers size={20} />} title="Linked" sub="Link external accounts" chevron />
      </Card>
    </div>
  </HomeShell>
}

/* ── 13–16 · tab Crypto / Invest / Robo ──────────────────────── */

export function CryptoTabFeatures() {
  return <HomeShell grad="rev-grad-navy" tab="Crypto" topExtra={2}>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-20)" }}>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-4)" }}><span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Features</span></div>
        <div style={{ padding: "var(--uit-space-grid-4) var(--uit-space-grid-16) var(--uit-space-grid-16)", display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-20)" }}>
          {[["Strategies", "Levelled-up trading", <GLayers key="a" size={19} />], ["Learn", "Get $8.25 in crypto", <Puzzle key="b" size={19} />]].map(([t, s, i]) =>
            <span key={t as string} style={{ display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-12)" }}>
              <span className="rev-act-circle" style={{ width: 40, height: 40 }}>{i}</span>
              <span><span className="rev-row-title" style={{ display: "block" }}>{t}</span>
                <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>{s}</span></span>
            </span>)}
        </div>
      </Card>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-4)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>All crypto</span><ChevronRight size={14} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)" }} /></div>
        <TxRow mark="B" title="Bitcoin" time="BTC" amount="$129,337" sub="▾ 0.36%" />
        <TxRow mark="E" title="Ether" time="ETH" amount="$3,622.63" sub="▾ 0.81%" />
        <TxRow mark="X" title="XRP" time="XRP" amount="$3.57" sub="▾ 0.79%" />
      </Card>
    </div>
  </HomeShell>
}

export function InvestTabPopular() {
  const picks = [["N", "NVDA", "▾ 0.95%"], ["T", "TSLA", "▾ 2.58%"], ["A", "AAPL", "▴ 0.09%"], ["G", "GRAB", "▾ 8.05%"],
                 ["G", "GOOGL", "▾ 1.21%"], ["I", "INTC", "▾ 2.80%"], ["A", "AMD", "▾ 0.23%"], ["N", "NFLX", "▾ 1.84%"]]
  return <HomeShell grad="rev-grad-navy" tab="Invest" topExtra={2}>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-20)" }}>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-12)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Popular first time buys</span><ChevronRight size={14} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)" }} /></div>
        <div className="rev-seg" style={{ paddingBottom: "var(--uit-space-grid-16)" }}>
          <button type="button" data-on="true">Stocks</button><button type="button">ETFs</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "var(--uit-space-grid-16) var(--uit-space-grid-8)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
          {picks.map(([m, t, d], i) => <span key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>
            <Mark t={m} /><span className="rev-act-label" style={{ fontSize: "var(--uit-type-size-12)" }}>{t}</span>
            <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-11)", color: d.startsWith("▴") ? "var(--rev-green)" : "var(--rev-red)" }}>{d}</span>
          </span>)}
        </div>
      </Card>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-12)" }}><span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Products</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "var(--uit-space-grid-8)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
          {[["Stocks", <ChartNoAxesColumn key="a" size={19} />], ["ETFs", <GLayers key="b" size={19} />],
            ["Commodities", <GDollarCircle key="c" size={19} />], ["Robo-Advisor", <GPerson key="d" size={19} />]].map(([l, i]) =>
            <span key={l as string} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>
              <span className="rev-act-circle" style={{ width: 44, height: 44 }}>{i}</span>
              <span className="rev-act-label" style={{ fontSize: "var(--uit-type-size-11)", textAlign: "center" }}>{l}</span></span>)}
        </div>
      </Card>
    </div>
  </HomeShell>
}

export function InvestCorporateEvents() {
  return <HomeShell grad="rev-grad-navy" tab="Invest" topExtra={2}>
    <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-20)" }}>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-8)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Corporate events</span><ChevronRight size={14} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)" }} /></div>
        {[["Nvidia", "Earnings call", "26 February", "var(--rev-art-58)"], ["Market closed", "Market holiday", "18 April", "var(--rev-art-59)"]].map(([t, s, d, c]) =>
          <div key={t} className="rev-row" style={{ minHeight: 72, alignItems: "flex-start", paddingTop: "var(--uit-space-grid-12)" }}>
            <span style={{ width: 3, alignSelf: "stretch", borderRadius: "var(--uit-radius-2)", background: c, marginRight: "var(--uit-space-grid-4)" }} />
            <span style={{ flex: 1, minWidth: 0 }}>
              <span className="rev-row-title" style={{ display: "block", fontSize: "var(--uit-type-size-16)" }}>{t}</span>
              <span className="rev-sub" style={{ display: "block", fontSize: "var(--uit-type-size-13)" }}>{s}</span>
              <span className="rev-sub" style={{ display: "block", fontSize: "var(--uit-type-size-13)" }}>{d}</span></span>
            <Mark t={(t as string)[0]} />
          </div>)}
        <SeeAll />
      </Card>
      <Card>
        <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-4)", display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>
          <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Learn</span><ChevronRight size={14} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)" }} /></div>
        <div style={{ padding: "var(--uit-space-grid-8) var(--uit-space-grid-16) var(--uit-space-grid-16)", display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-12)" }}>
          <span className="rev-act-circle" style={{ width: 40, height: 40 }}><Puzzle size={19} /></span>
          <span><span className="rev-row-title" style={{ display: "block" }}>Getting started with trading</span>
            <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>1 course</span></span>
        </div>
      </Card>
    </div>
    <div className="rev-addw"><Pill sm><Plus size={15} />Add widgets</Pill></div>
    <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-20) var(--uit-space-grid-24) 0", fontSize: "var(--uit-type-size-11)", lineHeight: "var(--uit-type-leading-16)" }}>
      Commodities trading services are provided by the licensed entity. View <span className="rev-link">Commodities Disclosures</span>.
    </p>
    <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-12) var(--uit-space-grid-24) 0", fontSize: "var(--uit-type-size-11)" }}>Past performance is not a reliable indicator of future results.</p>
  </HomeShell>
}

export function RoboAdvisorDetail() {
  return <Frame>
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav">
        <span style={{ flex: 1 }} /><span style={{ fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Robo-Advisor</span>
        <span style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}><ChartNoAxesColumn size={19} /></span>
      </div>
      <div style={{ paddingTop: "var(--uit-space-grid-44)", paddingBottom: "var(--uit-space-grid-40)" }}>
        <p className="rev-amt">$0</p>
        <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-4)" }}>$0  0.00%</p>
      </div>
      <Actions items={[
        { icon: <Plus size={22} />, label: "Add money" }, { icon: <ArrowDown size={21} />, label: "Withdraw" },
        { icon: <GLayers size={20} />, label: "Documents" }, { icon: <Settings size={20} />, label: "Settings" },
      ]} />
      <h2 className="rev-section">Investments</h2>
      <div className="rev-stack">
        <Card><Row icon={<GPerson size={20} />} title="Balanced Bundle" sub="Risk 3/5" value="$0" /></Card>
      </div>
      <h2 className="rev-section">Automated contributions</h2>
      <div className="rev-stack">
        <Card>
          <Row icon={<Bell size={20} strokeWidth={2} />} title="Recurring transfer" sub="Add money automatically" chevron />
          <Row icon={<GDollarCircle size={20} />} title="Spare change" sub="Invest your card round-ups" chevron />
        </Card>
      </div>
      <div style={{ flex: 1 }} />
      <Indicator />
    </div>
  </Frame>
}

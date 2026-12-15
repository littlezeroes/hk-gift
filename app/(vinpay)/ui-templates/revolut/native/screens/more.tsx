"use client"

/*
 * form 5 · list 3 · content 1 · analytics 1 — ghép từ kit sẵn có.
 * Mark mã tài sản là vòng tròn chữ tự vẽ, không dùng logo của bên nào.
 */

import * as React from "react"
import { Avatar as SharedAvatar } from "../kit"
const Mark = (props: React.ComponentProps<typeof SharedAvatar>) => <SharedAvatar size={38} {...props} />
import { ArrowUpDown, Check, ChevronDown, ChevronRight, Info, Search, Settings2, SlidersHorizontal } from "lucide-react"
import { BackControl, Body, Card, Frame, Indicator, KV, Pill, Row, StatusBar } from "../kit"
import { GDollarCircle, GLayers, GPerson } from "../glyphs"
import { NumPad, Qwerty } from "./keys"


function Drop({ label, value }: { label: string; value: string }) {
  return <div className="rev-drop">
    <span><span className="l">{label}</span><span className="v">{value}</span></span>
    <ChevronDown size={18} className="rev-chevron" style={{ margin: "var(--uit-space-grid-0)" }} />
  </div>
}

/* ══ FORM ════════════════════════════════════════════════════════ */

function StatementShell({ period, children }: { period: string; children?: React.ReactNode }) {
  const [format,setFormat]=React.useState("PDF")
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} /></div>
    <Body>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-16)" }}>Statement</h1>
      <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
        <Pill sm style={{ background: "var(--rev-card)", height: 34 }}><SlidersHorizontal size={14} />SGD account</Pill>
      </div>
      <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
        <span className="rev-seg" style={{ padding: "var(--uit-space-grid-4)", background: "var(--rev-card)", borderRadius: "var(--vp-radius-chip)", width: "100%" }}>
          <button type="button" data-on={String(format==="PDF")} aria-pressed={format==="PDF"} onClick={()=>setFormat("PDF")} style={{ flex: 1 }}>PDF</button>
          <button type="button" data-on={String(format==="Excel")} aria-pressed={format==="Excel"} onClick={()=>setFormat("Excel")} style={{ flex: 1 }}>Excel</button>
        </span>
      </div>
      <Drop label="Period" value={period} />
      {children}
      <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-20) var(--uit-space-grid-28) 0", fontSize: "var(--uit-type-size-12)", lineHeight: "var(--uit-type-leading-16)" }}>
        If you need a copy of this after your account is closed, you will need to download it while your account is still open
      </p>
    </Body>
    <div className="rev-bottom"><Pill variant="primary" style={{ width: "100%" }}>Generate</Pill></div>
    <Indicator />
  </Frame>
}

export function StatementCustom() {
  return <StatementShell period="Custom">
    <Drop label="From" value="20 Feb 2025" />
    <Drop label="To" value="20 Feb 2025" />
  </StatementShell>
}

export function StatementMonth() {
  return <StatementShell period="Month">
    <Card style={{ margin: "0 var(--uit-space-grid-16)" }}>
      <div style={{ display: "flex", padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) var(--uit-space-grid-8)" }}>
        <span className="rev-copy-l" style={{ flex: 1, textAlign: "center" }}>From</span>
        <span className="rev-copy-l" style={{ flex: 1, textAlign: "center" }}>To</span>
      </div>
      <div style={{ display: "flex", gap: "var(--uit-space-grid-12)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
        {["February 2025", "February 2025"].map((m, i) =>
          <span key={i} style={{ flex: 1, textAlign: "center", background: "color-mix(in srgb, var(--rev-fg) 8%, transparent)",
            borderRadius: "var(--vp-radius-surface-key)", padding: "var(--uit-space-grid-8) var(--uit-space-grid-4)", fontSize: "var(--uit-type-size-14)" }}>{m}</span>)}
      </div>
    </Card>
  </StatementShell>
}

function BuyShell({ amount, note, error, cta, pill }: {
  amount: string; note?: React.ReactNode; error?: string; cta: "off" | "on"; pill: string
}) {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl />
      <span style={{ flex: 1, textAlign: "center" }}>
        <span style={{ display: "block", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Buy AAPL</span>
        <span className="rev-meta" style={{ display: "block", fontSize: "var(--uit-type-size-12)" }}>US$246.47</span></span>
      <Mark t="A" size={26} bg="var(--rev-card)" /></div>
    <div style={{ paddingTop: "var(--uit-space-grid-76)" }}>
      <p className="rev-enter">{amount}<span className="rev-act-circle" style={{ width: 22, height: 22, marginLeft: "var(--uit-space-grid-8)" }}>
        <ArrowUpDown size={11} strokeWidth={2.6} /></span></p>
      {note && <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-8)" }}>{note}</p>}
      {error && <p style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-8)", fontSize: "var(--uit-type-size-13)", color: "var(--rev-red)" }}>{error}</p>}
      <div style={{ display: "flex", justifyContent: "center", paddingTop: "var(--uit-space-grid-16)" }}>
        <span className="rev-src"><Mark t="US" size={20} bg="var(--rev-art-68)" />{pill}<ChevronDown size={15} /></span>
      </div>
    </div>
    <div style={{ flex: 1 }} />
    <div style={{ display: "flex", gap: "var(--uit-space-grid-12)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-16)", alignItems: "center" }}>
      <span className="rev-act-circle" style={{ width: 46, height: 46, background: "var(--rev-fg)", color: "var(--rev-bg)" }}><Settings2 size={19} /></span>
      {cta === "on" ? <Pill variant="primary" style={{ flex: 1 }}>Review</Pill>
        : <Pill style={{ flex: 1, background: "var(--rev-key)", color: "var(--rev-fg-2)" }}>Review</Pill>}
    </div>
    <NumPad />
    <Indicator />
  </Frame>
}

export function BuyOrderZero() {
  return <BuyShell amount="US$0" note="0 shares" cta="off" pill="Investment account · US$5" />
}
export function BuyOrderFilled() {
  return <BuyShell amount="US$1.99" cta="on" pill="Investment account · US$5"
    note={<>0.0040586 shares · inc. US$0.99 fee <Info size={12} style={{ verticalAlign: "middle" }} /></>} />
}
export function BuyOrderMinError() {
  return <BuyShell amount="US$1" cta="off" pill="Investment account · US$5"
    note={<>0.00004056 shares · inc. US$0.99 fee <Info size={12} style={{ verticalAlign: "middle" }} /></>}
    error="minimum order value inc. fees is US$1.99" />
}

/* ══ LIST ════════════════════════════════════════════════════════ */

const CRYPTO: [string, string, string, string, string][] = [
  ["B", "Bitcoin", "BTC", "$129,370", "▾ 0.34%"],
  ["E", "Ether", "ETH", "$3,623.83", "▾ 0.77%"],
  ["X", "XRP", "XRP", "$3.57", "▾ 0.76%"],
  ["T", "Tether", "USDT", "$1.33", "▾ 0.16%"],
  ["B", "BNB", "BNB", "$865.18", "▾ 0.10%"],
  ["S", "Solana", "SOL", "", ""],
  ["U", "USDC", "USDC", "", ""],
  ["D", "DogeCoin", "", "", ""],
]

export function TradeCryptoList() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} /></div>
    <Body>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-16)" }}>Trade</h1>
      <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
        <span style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)", height: 40, borderRadius: "var(--vp-radius-input)",
          background: "var(--rev-card)", padding: "0 var(--uit-space-grid-12)", color: "var(--rev-fg-2)", fontSize: "var(--uit-type-size-15)" }}>
          <Search size={17} />Search</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
        <span style={{ flex: 1, fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-500)" }}>Crypto · 176</span>
        <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Market cap ↓</span>
      </div>
      <div className="rev-stack">
        <Card>
          {CRYPTO.map(([m, name, tk, price, d], i) => <div className="rev-row" key={i} style={{ minHeight: 64 }} data-press="">
            <Mark t={m} />
            <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
              <span className="rev-row-title">{name}</span>
              {tk && <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>{tk}</span>}</span>
            {price && <span style={{ textAlign: "right" }}>
              <span className="rev-row-value" style={{ display: "block" }}>{price}</span>
              <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)", color: "var(--rev-red)" }}>{d}</span></span>}
          </div>)}
        </Card>
      </div>
    </Body>
    <Indicator />
  </Frame>
}

const COMPARE: [string, string, string, string, string][] = [
  ["N", "Nvidia", "NVDA · GPU Developer", "US$137.89", "▾ 0.96%"],
  ["V", "S&P 500 Vanguard ETF", "VOO", "US$558.83", "▾ 0.86%"],
  ["T", "Tesla", "TSLA · Electric Vehicles", "US$350.85", "▾ 2.69%"],
]

function CompareShell({ checked }: { checked: number[] }) {
  return <Frame>
    <StatusBar />
    <div style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-12)", padding: "var(--uit-space-grid-8) var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
      <span style={{ flex: 1, display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)", height: 38, borderRadius: "var(--uit-radius-10)",
        background: "var(--rev-card)", padding: "0 var(--uit-space-grid-12)", color: "var(--rev-fg-2)", fontSize: "var(--uit-type-size-15)" }}>
        <Search size={16} />Search assets<i className="rev-caret" style={{ height: 16, marginLeft: "var(--uit-space-grid-4)" }} /></span>
      <span className="rev-link" style={{ fontSize: "var(--uit-type-size-16)" }}>Cancel</span>
    </div>
    <h2 style={{ fontSize: "var(--uit-type-size-19)", fontWeight: "var(--uit-type-weight-700)", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>Stocks</h2>
    <div className="rev-stack">
      <Card>
        {COMPARE.map(([m, name, sub, price, d], i) => <div className="rev-row" key={i} style={{ minHeight: 74, alignItems: "flex-start", paddingTop: "var(--uit-space-grid-12)" }}>
          <span className="rev-check" data-on={String(checked.includes(i))} style={{ marginTop: "var(--uit-space-grid-4)" }}>
            {checked.includes(i) && <Check size={15} strokeWidth={3.4} color="var(--rev-bg)" />}</span>
          <Mark t={m} />
          <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
            <span className="rev-row-title">{name}</span>
            <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>{sub}</span></span>
          <span style={{ textAlign: "right" }}>
            <span className="rev-row-value" style={{ display: "block" }}>{price}</span>
            <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)", color: "var(--rev-red)" }}>{d}</span></span>
        </div>)}
      </Card>
    </div>
    <div style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) 0" }}><Pill variant="primary" style={{ width: "100%" }}>Compare</Pill></div>
    <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-8)" }}>Macs</p>
    <div style={{ flex: 1 }} />
    <Qwerty />
    <Indicator />
  </Frame>
}

export function CompareAssetsSearch() { return <CompareShell checked={[]} /> }
export function CompareAssetsSelected() { return <CompareShell checked={[0, 2]} /> }

/* ══ CONTENT ═════════════════════════════════════════════════════ */

export function LearnLessonReader() {
  return <Frame raised>
    <StatusBar />
    <div className="rev-nav" style={{ gap: "var(--uit-space-grid-16)" }}>
      <BackControl close />
      <span className="rev-progress"><i style={{ width: "28.5%" }} /></span>
    </div>
    <Body>
      <div className="rev-stack" style={{ paddingTop: "var(--uit-space-grid-12)" }}>
        <Card pad>
          <div style={{ display: "flex", paddingBottom: "var(--uit-space-grid-12)" }}>
            <span className="rev-sub" style={{ flex: 1, fontSize: "var(--uit-type-size-13)" }}>Lesson 1</span>
            <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>1/2</span>
          </div>
          <h2 style={{ fontSize: "var(--uit-type-size-20)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_3)", paddingBottom: "var(--uit-space-grid-16)" }}>Introducing Ethena</h2>
          {[
            <>Ethena is a new platform in the decentralised finance (<span className="rev-link">DeFi</span>) space, offering a <span className="rev-link">stablecoin</span> named USDe. Their goal is to create a stable, crypto-native dollar, which is a solution for money that’s not reliant on traditional banking system infrastructure.</>,
            <>Unlike traditional stablecoins, USDe is primarily backed by staked Ethereum (stETH) and other digital assets instead of a fiat currency. But it still maintains a value similar to the US dollar. Ethena does this by using derivatives to <span className="rev-link">hedge</span> the value of the assets backing the token.</>,
            <>Ethena has also introduced the &quot;Internet Bond&quot;, a dollar based reward investment. This bond provides a globally accessible, on-chain rewards system, aiming to enhance the overall financial ecosystem by offering users a new form of crypto-</>,
          ].map((t, i) => <p key={i} className="rev-sub" style={{ fontSize: "var(--uit-type-size-15)", lineHeight: "var(--uit-type-leading-24)", paddingBottom: "var(--uit-space-grid-20)" }}>{t}</p>)}
        </Card>
      </div>
    </Body>
    <Indicator />
  </Frame>
}

/* ══ ANALYTICS ═══════════════════════════════════════════════════ */

export function RoboAdvisorOverview() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl />
      <span style={{ flex: 1, textAlign: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Robo-Advisor</span>
      <span style={{ fontSize: "var(--uit-type-size-17)" }}>▥</span></div>
    <div style={{ padding: "var(--uit-space-grid-56) 0 var(--uit-space-grid-48)" }}>
      <p className="rev-amt">$0</p>
      <p className="rev-meta" style={{ textAlign: "center", paddingTop: "var(--uit-space-grid-4)" }}>$0&nbsp;&nbsp;0.00%</p>
    </div>
    <div className="rev-hair" />
    <Body>
      <div style={{ paddingTop: "var(--uit-space-grid-24)" }}>
        <div className="rev-act">
          {[["Add money", "+"], ["Withdraw", "↓"], ["Documents", "▤"], ["Settings", "⚙"]].map(([l, g]) =>
            <div className="rev-act-item" key={l}>
              <span className="rev-act-circle" style={{ fontSize: "var(--uit-type-size-19)" }}>{g}</span>
              <span className="rev-act-label">{l}</span></div>)}
        </div>
      </div>
      <h2 className="rev-section" style={{ paddingBottom: "var(--uit-space-grid-12)" }}>Investments</h2>
      <div className="rev-stack">
        <Card><Row icon={<GPerson size={21} />} title="Balanced Bundle" sub="Risk 3/5" value="$0" /></Card>
      </div>
      <h2 className="rev-section" style={{ paddingBottom: "var(--uit-space-grid-12)" }}>Automated contributions</h2>
      <div className="rev-stack">
        <Card>
          <Row icon={<GLayers size={21} />} title="Recurring transfer" sub="Add money automatically" chevron />
          <Row icon={<GDollarCircle size={21} />} title="Spare change" sub="Invest your card round-ups" chevron />
        </Card>
      </div>
      <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-24) var(--uit-space-grid-24) 0", fontSize: "var(--uit-type-size-12)", lineHeight: "var(--uit-type-leading-16)" }}>
        Past performance is not a reliable indicator of future results.
      </p>
      <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-16) var(--uit-space-grid-24) 0", fontSize: "var(--uit-type-size-12)", lineHeight: "var(--uit-type-leading-16)" }}>
        Trading and advisory services are provided by the licensed entity. Your capital is at risk. View <span className="rev-link">Terms of Business</span> and <span className="rev-link">Trading Disclosures</span>.
      </p>
    </Body>
    <Indicator />
  </Frame>
}

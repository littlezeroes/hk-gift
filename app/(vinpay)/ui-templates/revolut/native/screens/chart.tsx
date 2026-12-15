"use client"

/*
 * T13 — 10 màn chi tiết tài sản + biểu đồ.
 * Khung chung: nav → đầu giá → biểu đồ → hàng kỳ hạn → thẻ chỉ số → CTA ghim.
 * Số liệu biểu đồ do hàm seed tự sinh. Mark mã tài sản là vòng tròn chữ tự vẽ.
 */

import * as React from "react"
import { SourceCandles } from "./source-candles"
import { Bell, ChevronDown, ChevronRight, Info, Pencil, Plus, Search, Settings, Star } from "lucide-react"
import { BackControl, Body, Card, Frame, Indicator, KV, Pill, Row, StatusBar } from "../kit"
import { AllocBar, BarPairs, Candles, LineChart, MultiLine, Periods } from "./charts"

const PERIODS = ["1D", "1W", "1M", "6M", "1Y", "5Y", "All"]

function Mark({ t, bg }: { t: string; bg: string }) {
  return <span style={{ width: 44, height: 44, borderRadius: "var(--vp-radius-chip)", background: bg, color: "var(--rev-fg)", flexShrink: 0,
    display: "flex", alignItems: "center", justifyContent: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-700)" }}>{t}</span>
}

function AssetNav({ title, sub, close }: { title: string; sub?: string; close?: boolean }) {
  const [favorite,setFavorite]=React.useState(true)
  const [alerts,setAlerts]=React.useState(false)
  return <div className="rev-nav">
    <BackControl close={close}/>
    <span style={{ flex: 1, textAlign: "center" }}>
      <span style={{ display: "block", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>{title}</span>
      {sub && <span className="rev-meta" style={{ display: "block", fontSize: "var(--uit-type-size-12)" }}>{sub}</span>}
    </span>
    <span style={{ display: "flex", gap: "var(--uit-space-grid-16)" }}><button className="rev-icon-action" type="button" aria-label="Price alerts" aria-pressed={alerts} onClick={()=>setAlerts(!alerts)}><Bell size={19}/></button><button className="rev-icon-action" type="button" aria-label="Favorite asset" aria-pressed={favorite} onClick={()=>setFavorite(!favorite)}><Star size={19} fill={favorite?"currentColor":"none"}/></button></span>
  </div>
}

function PriceHead({ tk, value, cents, delta, up, mark }: {
  tk: string; value: string; cents?: string; delta: string; up?: boolean; mark: React.ReactNode
}) {
  return <div className="rev-price" style={{ display: "flex", alignItems: "flex-start", gap: "var(--uit-space-grid-12)" }}>
    <span style={{ flex: 1, minWidth: 0 }}>
      <span className="rev-price-tk">{tk}</span>
      <p className="rev-price-v">{value}{cents && <small>.{cents}</small>}</p>
      <p className="rev-price-d" style={{ color: up ? "var(--rev-green)" : "var(--rev-red)" }}>{delta}</p>
    </span>
    {mark}
  </div>
}

/* ── 1 · Chi tiết tiền mã hoá, biểu đồ nến ──────────────────────── */
export function CryptoAssetDetailCandles() {
  return <Frame>
    <StatusBar />
    <AssetNav title="BTC" sub="$129,359.35" />
    <Body>
      <PriceHead tk="BTC · Bitcoin" value="$129,359" cents="35" delta="-$12,046 ▾ 8.52% · Past month" mark={<Mark t="₿" bg="var(--rev-art-35)" />} />
      <div style={{ position: "relative", padding: "0 var(--uit-space-grid-16)" }}>
        <div className="rev-generated-candles"><Candles seed={21} /></div><div className="rev-original-candles"><SourceCandles /></div>
        <span className="rev-meta rev-axis-label" style={{ position: "absolute", right: "var(--uit-space-18)", top: "var(--uit-space-6)", fontSize: "var(--uit-type-size-11)" }}>145,027.44</span>
        <span className="rev-meta rev-axis-label" style={{ position: "absolute", right: "var(--uit-space-18)", bottom: "var(--uit-space-22)", fontSize: "var(--uit-type-size-11)" }}>125,077.59</span>
      </div>
      <div style={{ paddingTop: "var(--uit-space-grid-12)" }}>
        <Periods items={PERIODS} at={2} trailing={<span className="rev-tool">◠</span>} />
      </div>
      <p className="rev-meta" style={{ padding: "var(--uit-space-grid-16) var(--uit-space-grid-16) 0", fontSize: "var(--uit-type-size-12)", lineHeight: "var(--uit-type-leading-16)" }}>
        This is the midpoint between buy and sell rates. Actual rate varies based on whether you buy or sell. Pricing data is provided by Revolut.
      </p>
      <h2 className="rev-section" style={{ paddingBottom: "var(--uit-space-grid-12)" }}>Stats <Info size={14} style={{ verticalAlign: "middle", opacity: .6 }} /></h2>
      <div className="rev-stack">
        <Card><KV label="Market cap" value="US$1.94T" /><KV label="Market cap rank" value="#1" /></Card>
      </div>
    </Body>
    <div className="rev-bottom" style={{ display: "flex", gap: "var(--uit-space-grid-12)" }}>
      <Pill variant="primary" style={{ flex: 1 }}>Buy</Pill>
      <Pill label="More asset actions" style={{ width: 54, padding: "var(--uit-space-grid-0)" }}>···</Pill>
    </div>
    <Indicator />
  </Frame>
}

/* ── 2 · Hàng hoá, đường giá xanh ───────────────────────────────── */
export function CommodityDetailGold() {
  return <Frame>
    <StatusBar />
    <AssetNav title="XAU" sub="$4,318.64" />
    <Body>
      <PriceHead tk="XAU · Gold" value="$4,318" cents="64" delta="+$78.19 ▴ 1.84% · Today" up mark={<Mark t="Au" bg="var(--rev-art-36)" />} />
      <div style={{ padding: "0 var(--uit-space-grid-16)" }}>
        <LineChart seed={5} drift={0.72} hi="4,240.44" lo="4,237.76" glow />
      </div>
      <div style={{ paddingTop: "var(--uit-space-grid-16)" }}>
        <Periods items={["1D", "1W", "1M", "6M", "1Y", "5Y", "Max"]} at={0} trailing={<span className="rev-tool">▥</span>} />
      </div>
      <h2 className="rev-section" style={{ paddingBottom: "var(--uit-space-grid-12)" }}>Investment</h2>
      <div className="rev-stack">
        <Card>
          <KV label="Total holdings" value="0.000116" />
          <KV label="Value" value="$0.49" />
          <KV label={<span style={{ display: "inline-flex", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>Unrealised return <Info size={13} /></span>}
            value={<span style={{ color: "var(--rev-red)" }}>-$0.0124 ▾ 2.46%</span>} />
        </Card>
      </div>
      <div style={{ display: "flex", alignItems: "center", padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) 0" }}>
        <h2 style={{ flex: 1, fontSize: "var(--uit-type-size-20)", fontWeight: "var(--uit-type-weight-600)" }}>Price targets <Info size={14} style={{ verticalAlign: "middle", opacity: .6 }} /></h2>
        <span className="rev-link" style={{ fontSize: "var(--uit-type-size-15)" }}>See all</span>
      </div>
    </Body>
    <div className="rev-bottom" style={{ display: "flex", gap: "var(--uit-space-grid-12)" }}>
      <Pill variant="primary" style={{ flex: 1 }}>Buy</Pill>
      <Pill style={{ flex: 1 }}>Sell</Pill>
    </div>
    <Indicator />
  </Frame>
}

/* ── 3 · Tổng danh mục tiền mã hoá ─────────────────────────────── */
export function CryptoPortfolioTotal() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl />
      <span style={{ flex: 1, textAlign: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Crypto</span><Settings size={20} /></div>
    <Body>
      <div style={{ padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-20)" }}>
        <span className="rev-seg" style={{ padding: "var(--uit-space-grid-4)", background: "var(--rev-card)", borderRadius: "var(--vp-radius-chip)", display: "inline-flex" }}>
          <button type="button" data-on="true">Total Value</button><button type="button">Performance</button>
        </span>
      </div>
      <div style={{ textAlign: "center", paddingBottom: "var(--uit-space-grid-12)" }}>
        <p className="rev-meta" style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "var(--uit-space-grid-4)" }}>Total market value <Info size={13} /></p>
        <p className="rev-amt" style={{ marginTop: "var(--uit-space-grid-4)" }}>$0<small>.74</small></p>
        <p className="rev-sub" style={{ marginTop: "var(--uit-space-grid-4)" }}>-$0.75 total return</p>
        <p className="rev-meta">last updated Yesterday, 23:50</p>
      </div>
      <div style={{ padding: "var(--uit-space-grid-28) var(--uit-space-grid-16) 0", position: "relative" }}>
        <svg width="361" height="86" className="rev-m-draw" style={{ display: "block", ["--rev-len" as string]: 361 }} aria-hidden>
          <path d="M0 43 H361" fill="none" stroke="var(--rev-fg)" strokeWidth="1.6" />
        </svg>
        <span className="rev-meta" style={{ fontSize: "var(--uit-type-size-11)" }}>$0.74</span>
      </div>
      <div style={{ paddingTop: "var(--uit-space-grid-32)" }}>
        <Periods items={["1D", "1W", "1M", "6M", "1Y", "Max"]} at={5} />
      </div>
      <h2 className="rev-section" style={{ paddingBottom: "var(--uit-space-grid-12)" }}>Current portfolio allocation <Info size={14} style={{ verticalAlign: "middle", opacity: .6 }} /></h2>
      <div className="rev-stack">
        <Card><div className="rev-row" style={{ minHeight: 64 }}>
          <Mark t="E" bg="var(--rev-art-29)" />
          <span style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
            <span className="rev-row-title">Ethena</span><span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>1.38254369 X·8:ENA</span></span>
          <span style={{ textAlign: "right" }}><span className="rev-row-value" style={{ display: "block" }}>$0.74</span>
            <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>100%</span></span>
        </div></Card>
        <Card><Row title="Something wrong? Get help!" chevron /></Card>
      </div>
    </Body>
    <Indicator />
  </Frame>
}

/* ── 4 · Hiệu suất danh mục mẫu ────────────────────────────────── */
const PORT_TABS = ["Slow and Steady", "Balanced Bundle", "Bold Stack", "Agg"]

export function PortfolioPerformanceLine() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl /><span style={{ flex: 1 }} /></div>
    <Body>
      <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-16)" }}>Available portfolios</h1>
      <div className="rev-seg" style={{ paddingBottom: "var(--uit-space-grid-20)", overflowX: "auto" }}>
        {PORT_TABS.map((t, i) => <button key={t} type="button" data-on={String(i === 1)} style={{ whiteSpace: "nowrap" }}>{t}</button>)}
      </div>
      <div className="rev-stack">
        <Card pad style={{ display: "flex", alignItems: "flex-start", gap: "var(--uit-space-grid-12)" }}>
          <span style={{ flex: 1 }}>
            <p style={{ fontSize: "var(--uit-type-size-26)", fontWeight: "var(--uit-type-weight-700)", lineHeight: "var(--uit-type-leading-32)", letterSpacing: "var(--uit-type-tracking-neg-0_5)" }}>Balanced<br />Bundle</p>
            <p className="rev-link" style={{ fontSize: "var(--uit-type-size-15)", marginTop: "var(--uit-space-grid-8)" }}>Risk 3/5</p>
          </span>
          <Pill sm style={{ background: "var(--rev-accent)", color: "var(--rev-art-37)", height: 26, fontSize: "var(--uit-type-size-12)" }}>⚡ Recommended</Pill>
        </Card>
      </div>
      <div style={{ padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) 0" }}>
        <p style={{ fontSize: "var(--uit-type-size-30)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_6)" }}>+45.79%</p>
        <p className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)", marginTop: "var(--uit-space-grid-4)" }}>Past 5 years · last updated Today, 00:13</p>
        <p className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Simulated past performance</p>
      </div>
      <div style={{ padding: "var(--uit-space-grid-20) var(--uit-space-grid-16) 0", position: "relative" }}>
        <LineChart seed={33} h={190} drift={0.78} hi="46.34%" lo="-24.11%" />
        <span className="rev-meta" style={{ position: "absolute", left: "var(--uit-space-18)", top: "var(--uit-space-128)", fontSize: "var(--uit-type-size-11)" }}>0%</span>
      </div>
    </Body>
    <div className="rev-bottom"><Pill variant="primary" style={{ width: "100%" }}>Select Balanced Bundle</Pill></div>
    <Indicator />
  </Frame>
}

/* ── 5 · Phân bổ + chỉ số rủi ro ───────────────────────────────── */
export function PortfolioAllocationTabs() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl />
      <span style={{ flex: 1, textAlign: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>Available portfolios</span><span style={{ width: 22 }} /></div>
    <Body>
      <div className="rev-seg" style={{ paddingBottom: "var(--uit-space-grid-20)", overflowX: "auto" }}>
        {PORT_TABS.map((t, i) => <button key={t} type="button" data-on={String(i === 1)} style={{ whiteSpace: "nowrap" }}>{t}</button>)}
      </div>
      <div style={{ display: "flex", alignItems: "center", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
        <h2 style={{ flex: 1, fontSize: "var(--uit-type-size-20)", fontWeight: "var(--uit-type-weight-600)" }}>Portfolio allocation <Info size={14} style={{ verticalAlign: "middle", opacity: .6 }} /></h2>
        <span className="rev-link" style={{ fontSize: "var(--uit-type-size-15)" }}>See all</span>
      </div>
      <div className="rev-stack">
        <Card>
          {[["Stocks", 57, "var(--rev-accent)"], ["Bonds", 41, "var(--rev-accent)"], ["Cash", 2, "var(--rev-accent)"]].map(([l, p, c]) =>
            <div className="rev-row" key={l as string}>
              <span className="rev-row-label" style={{ width: 62 }}>{l}</span>
              <AllocBar pct={p as number} color={c as string} />
              <span className="rev-row-value">{p}%</span>
            </div>)}
        </Card>
      </div>
      <div style={{ display: "flex", alignItems: "center", padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
        <h2 style={{ flex: 1, fontSize: "var(--uit-type-size-20)", fontWeight: "var(--uit-type-weight-600)" }}>Risk metrics <Info size={14} style={{ verticalAlign: "middle", opacity: .6 }} /></h2>
        <span className="rev-link" style={{ fontSize: "var(--uit-type-size-15)" }}>See all</span>
      </div>
      <div className="rev-stack">
        <Card>
          <KV label="Average annual return" value="+8.15%" />
          <KV label="Dividend yield" value="+1.87%" />
          <KV label="Maximum drawdown" value="-24.15%" />
          <KV label="Standard deviation" value="9.08%" />
        </Card>
      </div>
      <h2 className="rev-section" style={{ paddingBottom: "var(--uit-space-grid-12)" }}>About this portfolio</h2>
      <div className="rev-stack">
        <Card pad><p className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)", lineHeight: "var(--uit-type-leading-20)" }}>
          Designed for investment goals with a medium term horizon. Best for investors looking for relatively higher returns, whilst willing to accept…
        </p></Card>
      </div>
    </Body>
    <div className="rev-bottom"><Pill variant="primary" style={{ width: "100%" }}>Select Balanced Bundle</Pill></div>
    <Indicator />
  </Frame>
}

/* ── 6 · Tổng quan cổ phiếu ────────────────────────────────────── */
const STOCK_TABS = ["Overview", "Financials", "News"]

export function StockOverviewEvents() {
  return <Frame>
    <StatusBar />
    <AssetNav title="AAPL" sub="US$246.54" />
    <Body>
      <div className="rev-seg" style={{ paddingBottom: "var(--uit-space-grid-20)" }}>
        {STOCK_TABS.map((t, i) => <button key={t} type="button" data-on={String(i === 0)}>{t}</button>)}
      </div>
      <div style={{ display: "flex", alignItems: "center", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
        <h2 style={{ flex: 1, fontSize: "var(--uit-type-size-20)", fontWeight: "var(--uit-type-weight-600)" }}>Past events</h2>
        <span className="rev-link" style={{ fontSize: "var(--uit-type-size-15)" }}>See all</span>
      </div>
      <div className="rev-stack">
        <Card><div className="rev-row" style={{ minHeight: 76, alignItems: "flex-start", paddingTop: "var(--uit-space-grid-12)" }}>
          <span style={{ width: 3, alignSelf: "stretch", borderRadius: "var(--uit-radius-2)", background: "var(--rev-green)", marginRight: "var(--uit-space-grid-4)" }} />
          <span style={{ flex: 1 }}>
            <span className="rev-row-title" style={{ display: "block", fontSize: "var(--uit-type-size-16)" }}>Apple</span>
            <span className="rev-sub" style={{ display: "block", fontSize: "var(--uit-type-size-13)" }}>Dividend · US$0.25 per share</span>
            <span className="rev-sub" style={{ display: "block", fontSize: "var(--uit-type-size-13)" }}>13 February</span></span>
          <Mark t="A" bg="var(--rev-art-29)" />
        </div></Card>
      </div>
      <h2 className="rev-section" style={{ paddingBottom: "var(--uit-space-grid-12)" }}>About Apple</h2>
      <div className="rev-stack">
        <Card pad><p className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)", lineHeight: "var(--uit-type-leading-20)" }}>
          Apple Inc. designs, manufactures and markets smartphones, personal computers, tablets, wearables and accessories, and sells a variety of related services. Its product categories include i…
        </p><p className="rev-link" style={{ fontSize: "var(--uit-type-size-14)", marginTop: "var(--uit-space-grid-8)" }}>See more</p></Card>
      </div>
      <div style={{ display: "flex", alignItems: "center", padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
        <h2 style={{ flex: 1, fontSize: "var(--uit-type-size-20)", fontWeight: "var(--uit-type-weight-600)" }}>Alerts</h2>
        <span className="rev-link" style={{ fontSize: "var(--uit-type-size-15)" }}>See all</span>
      </div>
      <div className="rev-stack">
        <Card><div className="rev-row" style={{ minHeight: 64 }}>
          <span className="rev-act-circle" style={{ width: 38, height: 38 }}><Bell size={17} /></span>
          <span className="rev-row-title" style={{ flex: 1 }}>AAPL price alert</span>
          <Pill sm style={{ height: 30, fontSize: "var(--uit-type-size-14)" }}><Plus size={14} />Add</Pill>
        </div></Card>
      </div>
      <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-20) 0 0" }}>Capital at risk</p>
    </Body>
    <div className="rev-bottom"><Pill variant="primary" style={{ width: "100%" }}>Buy</Pill></div>
    <Indicator />
  </Frame>
}

/* ── 7 · Báo cáo tài chính, cột đôi ────────────────────────────── */
export function StockFinancialsBars() {
  return <Frame>
    <StatusBar />
    <AssetNav title="AAPL · Apple" sub="iPhones & Macs" />
    <Body>
      <div className="rev-seg" style={{ paddingBottom: "var(--uit-space-grid-20)" }}>
        {STOCK_TABS.map((t, i) => <button key={t} type="button" data-on={String(i === 1)}>{t}</button>)}
      </div>
      <div style={{ display: "flex", alignItems: "center", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
        <h2 style={{ flex: 1, fontSize: "var(--uit-type-size-20)", fontWeight: "var(--uit-type-weight-600)" }}>Income statement</h2>
        <span className="rev-link" style={{ fontSize: "var(--uit-type-size-15)" }}>See all</span>
      </div>
      <div className="rev-stack">
        <Card pad>
          <span className="rev-seg" style={{ padding: "var(--uit-space-grid-4)", background: "color-mix(in srgb, var(--rev-fg) 7%, transparent)", borderRadius: "var(--vp-radius-chip)", marginBottom: "var(--uit-space-grid-16)" }}>
            <button type="button" data-on="true" style={{ flex: 1 }}>Annual</button>
            <button type="button" style={{ flex: 1 }}>Quarterly</button>
          </span>
          <p className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)", paddingBottom: "var(--uit-space-grid-12)" }}>Profit margin: <span style={{ color: "var(--rev-fg)" }}>23.97%</span></p>
          <div style={{ display: "flex", gap: "var(--uit-space-grid-8)" }}>
            <BarPairs years={["2020", "2021", "2022", "2023", "2024"]} active="2024" w={268} />
            <span style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", paddingBottom: "var(--uit-space-grid-20)" }}>
              {["394.32B", "262.88B", "131.44B", "0.0"].map(v => <span key={v} className="rev-meta" style={{ fontSize: "var(--uit-type-size-10)" }}>{v}</span>)}
            </span>
          </div>
          <div style={{ display: "flex", gap: "var(--uit-space-grid-20)", paddingTop: "var(--uit-space-grid-12)" }}>
            {[["Revenue", "US$391.03B", "var(--rev-accent)"], ["Net income", "US$93.73B", "var(--rev-art-38)"]].map(([l, v, c]) =>
              <span key={l} style={{ display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: "var(--uit-space-grid-8)" }}>
                  <i style={{ width: 8, height: 8, borderRadius: "var(--uit-radius-2)", background: c, display: "block" }} />
                  <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>{l}</span></span>
                <span style={{ fontSize: "var(--uit-type-size-13)" }}>{v}</span></span>)}
          </div>
        </Card>
      </div>
      <div style={{ display: "flex", alignItems: "center", padding: "var(--uit-space-grid-24) var(--uit-space-grid-16) var(--uit-space-grid-12)" }}>
        <h2 style={{ flex: 1, fontSize: "var(--uit-type-size-20)", fontWeight: "var(--uit-type-weight-600)" }}>Balance sheet</h2>
        <span className="rev-link" style={{ fontSize: "var(--uit-type-size-15)" }}>See all</span>
      </div>
      <p className="rev-meta" style={{ textAlign: "center", padding: "var(--uit-space-grid-12) 0 0" }}>Capital at risk</p>
    </Body>
    <div className="rev-bottom"><Pill variant="primary" style={{ width: "100%" }}>Buy</Pill></div>
    <Indicator />
  </Frame>
}

/* ── 8 · Biểu đồ nến toàn màn ──────────────────────────────────── */
export function ChartFullscreenCandles() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl close />
      <span style={{ flex: 1, textAlign: "center" }}>
        <span style={{ display: "block", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>AAPL</span>
        <span className="rev-meta" style={{ display: "block", fontSize: "var(--uit-type-size-12)" }}>US$246.30</span></span>
      <Search size={20} /></div>
    <div style={{ flex: 1, position: "relative", display: "flex" }}>
      <Candles seed={9} n={46} w={337} h={520} />
      <span style={{ width: 56, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "var(--uit-space-grid-8) var(--uit-space-grid-4) var(--uit-space-grid-28)" }}>
        {["265.00", "260.00", "255.00", "250.00", "245.00", "240.00", "235.00", "230.00", "225.00", "220.00"].map((v, i) =>
          <span key={v} className="rev-meta" style={{ fontSize: "var(--uit-type-size-10)", textAlign: "right",
            background: i === 4 ? "var(--rev-green)" : undefined, color: i === 4 ? "var(--rev-art-39)" : undefined,
            borderRadius: i === 4 ? 3 : undefined, padding: i === 4 ? "var(--uit-space-optical-1) var(--uit-space-optical-3)" : undefined, fontWeight: i === 4 ? 700 : undefined }}>{v}</span>)}
      </span>
    </div>
    <div className="rev-axis">{["2025", "Feb", "Mar"].map(t => <span key={t}>{t}</span>)}</div>
    <div className="rev-tools">
      <span className="rev-tool">1D</span><span className="rev-tool">▥</span>
      <span className="rev-tool">⊕</span><span className="rev-tool"><Pencil size={15} /></span>
      <span style={{ marginLeft: "auto", display: "flex", gap: "var(--uit-space-grid-4)" }}>
        <span className="rev-tool" style={{ background: "var(--rev-accent)", color: "var(--rev-art-39)", minWidth: 28, padding: "var(--uit-space-grid-0)" }}>A</span>
        <span className="rev-tool" style={{ minWidth: 28, padding: "var(--uit-space-grid-0)" }}>L</span></span>
    </div>
    <Indicator />
  </Frame>
}

/* ── 9 · So sánh nhiều mã ──────────────────────────────────────── */
export function ChartCompareMulti() {
  return <Frame>
    <StatusBar />
    <div className="rev-nav"><BackControl close />
      <span style={{ flex: 1, textAlign: "center", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-600)" }}>AAPL</span>
      <Search size={20} /></div>
    <div style={{ flex: 1, position: "relative" }}>
      <MultiLine h={520} series={[
        { label: "TSLA", color: "var(--rev-art-40)", seed: 41, end: "59.43%" },
        { label: "NVDA", color: "var(--rev-art-38)", seed: 17, end: "10.85%" },
        { label: "AAPL", color: "var(--rev-green)", seed: 23, end: "+8.59%" },
      ]} />
    </div>
    <div className="rev-axis">{["Sep", "Nov", "2025", "Mar"].map(t => <span key={t}>{t}</span>)}</div>
    <div className="rev-tools">
      <span className="rev-tool">4D</span><span className="rev-tool">▥</span>
      <span className="rev-tool">⊕</span><span className="rev-tool"><Pencil size={15} /></span>
    </div>
    <Indicator />
  </Frame>
}

/* ── 10 · Analytics ────────────────────────────────────────────── */
export function AnalyticsOverview() {
  return <Frame>
    <span className="rev-grad" style={{ background: "linear-gradient(180deg,var(--rev-art-41) 0%,var(--rev-art-42) 40%,var(--rev-art-43) 70%)" }} />
    <div className="rev-layer">
      <StatusBar />
      <div className="rev-nav"><BackControl close /><span style={{ flex: 1 }} /></div>
      <Body>
        <h1 className="rev-large-title" style={{ paddingBottom: "var(--uit-space-grid-16)" }}>Analytics</h1>
        <div style={{ display: "flex", alignItems: "center", padding: "0 var(--uit-space-grid-16) var(--uit-space-grid-16)" }}>
          <span style={{ flex: 1, display: "flex", alignItems: "center", gap: "var(--uit-space-grid-4)", fontSize: "var(--uit-type-size-17)", fontWeight: "var(--uit-type-weight-500)" }}>Personal <ChevronDown size={16} /></span>
          <span className="rev-link" style={{ fontSize: "var(--uit-type-size-15)" }}>This month</span>
        </div>
        <div className="rev-stack">
          <Card pad style={{ background: "color-mix(in srgb, var(--rev-fg) 7%, transparent)" }}>
            <p className="rev-sub" style={{ fontSize: "var(--uit-type-size-14)" }}>Spent</p>
            <p style={{ fontSize: "var(--uit-type-size-30)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_6)" }}>$21</p>
            <div style={{ display: "flex", alignItems: "flex-end", gap: "var(--uit-space-grid-12)", paddingTop: "var(--uit-space-grid-12)" }}>
              <span style={{ flex: 1 }}>
                <span className="rev-link" style={{ fontSize: "var(--uit-type-size-13)", display: "block" }}>⇅ Average</span>
                <span style={{ fontSize: "var(--uit-type-size-14)" }}>$10.49 <span className="rev-sub">per week</span></span></span>
              <BarPairs years={["", "", "", "", ""]} w={132} h={56} seed={8} />
            </div>
          </Card>
          <div style={{ display: "flex", gap: "var(--uit-space-grid-16)" }}>
            {[["Income", "$20", "▴ $20", "var(--rev-green)"], ["Net cashflow", "-$1.10", "▾ Negative", "var(--rev-red)"]].map(([l, v, d, c]) =>
              <Card key={l} pad style={{ flex: 1, background: "color-mix(in srgb, var(--rev-fg) 7%, transparent)" }}>
                <p className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>{l}</p>
                <p style={{ fontSize: "var(--uit-type-size-24)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_5)" }}>{v}</p>
                <p style={{ fontSize: "var(--uit-type-size-13)", color: c, paddingTop: "var(--uit-space-grid-4)" }}>{d}</p>
                <span style={{ display: "flex", flexDirection: "column", gap: "var(--uit-space-grid-4)", paddingTop: "var(--uit-space-grid-16)" }}>
                  <i style={{ height: 5, borderRadius: "var(--uit-radius-3)", background: "var(--rev-green)", display: "block" }} />
                  <i style={{ height: 5, borderRadius: "var(--uit-radius-3)", background: "var(--rev-red)", display: "block" }} />
                </span>
              </Card>)}
          </div>
        </div>
        <h2 className="rev-section" style={{ paddingBottom: "var(--uit-space-grid-12)" }}>Budget</h2>
        <div className="rev-stack">
          <Card pad style={{ background: "color-mix(in srgb, var(--rev-fg) 7%, transparent)" }}>
            <p className="rev-sub" style={{ fontSize: "var(--uit-type-size-13)" }}>Personal</p>
            <p style={{ fontSize: "var(--uit-type-size-24)", fontWeight: "var(--uit-type-weight-700)", letterSpacing: "var(--uit-type-tracking-neg-0_5)" }}>$79 <span className="rev-sub" style={{ fontSize: "var(--uit-type-size-15)", fontWeight: "var(--uit-type-weight-400)" }}>left to spend</span></p>
            <p style={{ fontSize: "var(--uit-type-size-13)", color: "var(--rev-green)", paddingTop: "var(--uit-space-grid-4)" }}>● On track</p>
            <span style={{ display: "block", height: 5, borderRadius: "var(--vp-radius-chip)", background: "color-mix(in srgb, var(--rev-fg) 12%, transparent)", marginTop: "var(--uit-space-grid-16)" }}>
              <span style={{ display: "block", width: "79%", height: "100%", borderRadius: "var(--vp-radius-chip)", background: "var(--rev-green)",
                animation: "rev-grow var(--rev-spring-snap-ms,533ms) var(--rev-spring-snap,ease-out) both" }} /></span>
            <div style={{ display: "flex", paddingTop: "var(--uit-space-grid-8)" }}>
              <span className="rev-meta" style={{ flex: 1, fontSize: "var(--uit-type-size-11)" }}>79% remaining</span>
              <span className="rev-meta" style={{ fontSize: "var(--uit-type-size-11)" }}>$100</span></div>
          </Card>
        </div>
      </Body>
      <Indicator />
    </div>
  </Frame>
}

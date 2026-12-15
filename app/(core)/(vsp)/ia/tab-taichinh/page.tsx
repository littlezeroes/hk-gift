"use client"

import { DeviceBattery } from "@vsp/design-system/components/composite/screen/device-battery";
import { WalletActionCard } from "@vsp/design-system/components/composite/card/card";
import { NavigationTabs } from "@vsp/design-system/components/composite/tab/tab";
import { ChevronRight, TrendingUp, Building2, Shield, BarChart3, CreditCard, Car, Eye } from "lucide-react"


const CHART_POINTS = [20, 22, 21, 23, 22, 24, 23, 25, 24, 26, 25, 27, 26, 25, 27, 28, 27, 29, 28, 30, 29, 31, 30, 32, 33, 32, 34, 33, 35]
const chartMax = Math.max(...CHART_POINTS)
const chartMin = Math.min(...CHART_POINTS)

function ChartLine() {
  const w = 346, h = 70
  const pts = CHART_POINTS.map((v, i) => {
    const x = (i / (CHART_POINTS.length - 1)) * w
    const y = h - ((v - chartMin) / (chartMax - chartMin)) * h
    return `${x},${y}`
  }).join(" ")
  return (
    <svg width={w} height={h} className="w-full" viewBox={`0 0 ${w} ${h}`}>
      <polyline points={pts} fill="none" stroke="var(--vp-color-component-finance-tab-chart-guide)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  )
}

export default function TabTaiChinh() {
  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      <div className="h-[44px] px-[var(--vp-space-card-padding)] flex items-end justify-between text-xs font-semibold">
        <span>9:41</span>
        <div className="flex items-center gap-[var(--vp-space-detail-gap)]">
          <div className="flex gap-[var(--vp-space-detail-gap)]">{[1,2,3,4].map(i=><div key={i} className="w-[3px] rounded-full bg-foreground" style={{height:4+i*2}} />)}</div>
          <div className="flex gap-[var(--vp-space-detail-gap)] ml-[var(--vp-space-inline-xs)]">{[1,2,3,4].map(i=><div key={i} className="w-[3px] rounded-full bg-foreground" style={{height:4+i*2}} />)}</div>
          <DeviceBattery />
        </div>
      </div>

      <div className="h-[56px] px-[var(--vp-space-card-padding)] flex items-center">
        <p className="text-[18px] font-bold">Tài chính</p>
      </div>

      <div className="flex-1">
        {/* ═══ PHẦN TRÊN: ĐẦU TƯ ═══ */}

        {/* Dark card + chart */}
        <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xs)]">
          <div className="bg-foreground text-background rounded-[var(--vp-radius-card)] p-[var(--vp-space-card-padding-spacious)]">
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-medium opacity-60">Tài sản đầu tư</p>
              <button className="opacity-50"><Eye size={18} /></button>
            </div>
            <p className="text-[32px] font-bold tracking-tight mt-[var(--vp-space-detail-gap)]">25.000.000<span className="text-[18px] ml-[var(--vp-space-inline-xs)]">đ</span></p>
            <p className="text-[13px] font-semibold opacity-70 mt-[var(--vp-space-detail-gap)]">+57.500 đ · +0,23% hôm nay</p>
            <div className="mt-[var(--vp-space-item-gap-compact)] -mx-[var(--vp-space-inline-xs)]"><ChartLine /></div>
            <div className="flex gap-[var(--vp-space-inline-sm)] mt-[var(--vp-space-stack-sm)]">
              {["1T", "1Th", "3Th", "6Th", "1N", "Tất cả"].map((t, i) => (
                <button key={t} className={`px-[var(--vp-space-inline-md)] py-[var(--vp-space-detail-gap)] rounded-full text-[10px] font-semibold ${i === 1 ? "bg-background/25" : "opacity-40"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Swipe 3 cards: BĐS, CCQ, Sinh lời */}
        <section className="pt-[var(--vp-space-stack-lg)]">
          <div className="flex gap-[var(--vp-space-item-gap-compact)] overflow-x-auto px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-xs)]" style={{scrollbarWidth:'none'}}>
            {/* Sinh lời */}
            <WalletActionCard layout="carousel">
              <div className="w-[32px] h-[32px] rounded-full bg-foreground/8 flex items-center justify-center mb-[var(--vp-space-stack-sm)]">
                <TrendingUp size={16} />
              </div>
              <p className="text-[12px] text-foreground-secondary">Sinh lời</p>
              <p className="text-[17px] font-bold mt-[var(--vp-space-detail-gap)]">5.000.000 đ</p>
              <p className="text-[11px] font-semibold mt-[var(--vp-space-stack-xs)]">+12.500 đ · 5,5%/năm</p>
            </WalletActionCard>

            {/* BĐS */}
            <WalletActionCard layout="carousel">
              <div className="w-[32px] h-[32px] rounded-full bg-foreground/8 flex items-center justify-center mb-[var(--vp-space-stack-sm)]">
                <Building2 size={16} />
              </div>
              <p className="text-[12px] text-foreground-secondary">Bất động sản</p>
              <p className="text-[17px] font-bold mt-[var(--vp-space-detail-gap)]">20.000.000 đ</p>
              <p className="text-[11px] font-semibold mt-[var(--vp-space-stack-xs)]">+2,3% · Vinhomes GP</p>
            </WalletActionCard>

            {/* CCQ */}
            <WalletActionCard layout="carousel">
              <div className="w-[32px] h-[32px] rounded-full bg-foreground/8 flex items-center justify-center mb-[var(--vp-space-stack-sm)]">
                <BarChart3 size={16} />
              </div>
              <p className="text-[12px] text-foreground-secondary">Chứng chỉ quỹ</p>
              <p className="text-[17px] font-bold mt-[var(--vp-space-detail-gap)]">Khám phá</p>
              <p className="text-[11px] text-foreground-secondary mt-[var(--vp-space-stack-xs)]">Từ 50.000 đ</p>
            </WalletActionCard>
          </div>
        </section>

        {/* ═══ DIVIDER ═══ */}
        <div className="mx-[var(--vp-space-item-gap)] mt-[var(--vp-space-stack-xl)] mb-[var(--vp-space-stack-lg)] border-t border-border" />

        {/* ═══ PHẦN DƯỚI: BẢO VỆ & VAY ═══ */}
        <section className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-sm)]">
          <p className="text-[11px] font-bold text-foreground-secondary uppercase tracking-[1px] mb-[var(--vp-space-stack-sm)]">Bảo vệ &amp; Tín dụng</p>
          {[
            { icon: Shield, label: "Bảo hiểm", sub: "4 loại · 2 hợp đồng hoạt động" },
            { icon: CreditCard, label: "Ví trả sau", sub: "Hạn mức 5 triệu · Dư nợ 1,2 triệu" },
            { icon: Car, label: "Vay trả góp VinFast", sub: "Kỳ 12/36 · Còn lại 8,5 triệu" },
          ].map((p, i) => (
            <button key={p.label} className={`w-full flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-card-padding-compact)] text-left ${i < 2 ? "border-b border-border" : ""}`}>
              <div className="w-[40px] h-[40px] rounded-full bg-secondary flex items-center justify-center shrink-0">
                <p.icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[14px] font-semibold">{p.label}</p>
                <p className="text-[12px] text-foreground-secondary">{p.sub}</p>
              </div>
              <ChevronRight size={18} className="text-foreground-secondary shrink-0" />
            </button>
          ))}
        </section>
      </div>

      <NavigationTabs labels={["Trang chủ", "Thanh toán", "QR", "Giao dịch", "Tài chính"]} active="Tài chính" />
    </div>
  )
}

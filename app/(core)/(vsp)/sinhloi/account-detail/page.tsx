"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import * as React from "react"
import { useRouter } from "@registry/lib/preview-navigation"
import { ChevronLeft, Eye, EyeOff, ArrowDownLeft, TrendingUp, ArrowUpRight, Settings, Calendar, Flame } from "lucide-react"
import { useEarnBalances } from "../earn-balances"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import {
  MOCK_BALANCE, MOCK_ACCOUNT_BREAKDOWN, MOCK_DAILY_INTEREST, MOCK_PROFIT,
  SINHLOI_CONFIG, formatVND,
} from "../data"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* ── Page ─────────────────────────────────────────────────────── */
export default function AccountDetailPage() {
  const router = useRouter()
  const [hidden, setHidden] = React.useState(false)
  const [showYear, setShowYear] = React.useState(false)
  const [selectedYearIdx, setSelectedYearIdx] = React.useState(0)

  const { earnBalance: balance } = useEarnBalances()
  const { totalInterest, totalWithdrawn } = MOCK_ACCOUNT_BREAKDOWN
  const totalDeposited = balance - totalInterest + totalWithdrawn
  const { interestRate } = SINHLOI_CONFIG

  const currentMonth = new Date().getMonth() + 1
  const currentYear = new Date().getFullYear()

  // Profit data
  const years = MOCK_PROFIT.map((p) => p.year)
  const yearTabs = years.map((y) => ({ label: `${y}`, value: `${y}` }))
  const selectedYear = years[selectedYearIdx] ?? currentYear
  const yearData = MOCK_PROFIT.find((p) => p.year === selectedYear)

  // Streak
  const data = MOCK_DAILY_INTEREST
  const streakCount = data.filter((d) => d.amount > 0).length

  // Month grid for bottom sheet
  const months = Array.from({ length: 12 }, (_, i) => {
    const monthNum = i + 1
    const found = yearData?.months.find((m) => m.month === monthNum)
    return { month: monthNum, amount: found?.amount ?? 0, isEstimate: found?.isEstimate ?? false, hasData: !!found }
  })

  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <Header hostTypography
        variant="default"
        title="Chi tiết tài khoản"
        leading={
          <SurfaceIconButton
            type="button"
            onClick={() => router.back()}
            appearance="round" glyphSize="compact" aria-label="Quay lại"
          >
            <ChevronLeft className="text-foreground" />
          </SurfaceIconButton>
        }
        trailing={
          <SurfaceIconButton
            type="button"
            onClick={() => router.push("/sinhloi/settings")}
            appearance="round" glyphSize="medium" aria-label="Cài đặt"
          >
            <Settings className="text-foreground" />
          </SurfaceIconButton>
        }
      />

      <div className="flex-1 overflow-y-auto pb-[var(--vp-space-section-break)]">
        {/* ── Balance card ────────────────────────────── */}
        <div className="pt-[var(--vp-space-stack-lg)] px-[var(--vp-space-card-padding)]">
          <Section>
            <div className="flex flex-col items-center gap-[var(--vp-space-stack-xs)] py-[var(--vp-space-stack-sm)]">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary">
                TỔNG SỐ DƯ
              </p>
              <div className="flex items-center gap-[var(--vp-space-inline-md)]">
                <p className="text-[28px] font-bold leading-9 tabular-nums text-foreground">
                  {hidden ? "••••••••" : formatVND(balance)}
                </p>
                <button type="button" onClick={() => setHidden(!hidden)} className="p-[var(--vp-space-inline-xs)]">
                  {hidden
                    ? <EyeOff size={18} className="text-foreground-secondary" />
                    : <Eye size={18} className="text-foreground-secondary" />
                  }
                </button>
              </div>
              <p className="text-xs text-foreground-secondary">
                Lãi suất {interestRate}%/năm
              </p>
            </div>
          </Section>
        </div>

        {/* ── Breakdown ───────────────────────────────── */}
        <div className="pt-[var(--vp-space-section-group-gap)] px-[var(--vp-space-card-padding)]">
          <Section title="PHÂN TÍCH">
            <ItemList>
              <ItemListItem prefixType="avatar"
                prefix={
                  <div className="w-full h-full rounded-full flex items-center justify-center bg-info/10">
                    <ArrowDownLeft size={20} className="text-info" />
                  </div>
                }
                label="Đã nạp"
                metadata={hidden ? "••••" : `+${formatVND(totalDeposited)}`}
                divider
                onPress={() => router.push("/sinhloi/history?filter=deposit")}
                showChevron
              />
              <ItemListItem prefixType="avatar"
                prefix={
                  <div className="w-full h-full rounded-full flex items-center justify-center bg-success/10">
                    <TrendingUp size={20} className="text-success" />
                  </div>
                }
                label="Lãi tích lũy"
                metadata={hidden ? "••••" : `+${formatVND(totalInterest)}`}
                divider
                onPress={() => router.push("/sinhloi/history?filter=interest")}
                showChevron
              />
              <ItemListItem prefixType="avatar"
                prefix={
                  <div className="w-full h-full rounded-full flex items-center justify-center bg-danger/10">
                    <ArrowUpRight size={20} className="text-danger" />
                  </div>
                }
                label="Đã rút"
                metadata={hidden ? "••••" : `-${formatVND(totalWithdrawn)}`}
                onPress={() => router.push("/sinhloi/history?filter=withdrawal")}
                showChevron
              />
            </ItemList>
          </Section>
        </div>

        {/* ── Monthly profit ──────────────────────────── */}
        <div className="pt-[var(--vp-space-section-group-gap)] px-[var(--vp-space-card-padding)]">
          <Section title="LỢI NHUẬN THEO THÁNG">
            {/* Year tabs */}
            {yearTabs.length > 1 && (
              <div className="mb-[var(--vp-space-stack-md)] -mx-[var(--vp-space-item-gap)]">
                <Tab
                  tabs={yearTabs}
                  activeTab={`${selectedYear}`}
                  onTabChange={(v) => {
                    const idx = years.indexOf(Number(v))
                    if (idx >= 0) setSelectedYearIdx(idx)
                  }}
                />
              </div>
            )}

            {yearData ? (
              <ItemList>
                {yearData.months.map((month, idx) => (
                  <ItemListItem
                    key={month.month}
                    label={`Tháng ${month.month}`}
                    metadata={hidden ? "••••" : `+${formatVND(month.amount)}`}
                    suffix={
                      month.isEstimate
                        ? <Badge variant="warning">Ước tính</Badge>
                        : undefined
                    }
                    divider={idx < yearData.months.length - 1}
                  />
                ))}
              </ItemList>
            ) : (
              <p className="text-sm text-foreground-secondary text-center py-[var(--vp-space-stack-lg)]">
                Chưa có dữ liệu
              </p>
            )}

            {/* Year total */}
            {yearData && (
              <div className="pt-[var(--vp-space-stack-md)] flex items-center justify-between">
                <p className="text-sm text-foreground-secondary">Tổng năm {selectedYear}</p>
                <p className="text-md font-bold tabular-nums text-success">
                  {hidden ? "••••" : `+${formatVND(yearData.total)}`}
                </p>
              </div>
            )}

            {/* View full history */}
            <button
              type="button"
              onClick={() => setShowYear(true)}
              className="w-full mt-[var(--vp-space-stack-md)] text-center text-sm font-semibold text-success py-[var(--vp-space-stack-sm)]"
            >
              Xem tất cả tháng
            </button>
          </Section>
        </div>

        {/* ── Interest streak ─────────────────────────── */}
        <div className="pt-[var(--vp-space-section-group-gap)] px-[var(--vp-space-card-padding)]">
          <Section title="CHUỖI SINH LỜI">
            <ItemList>
              <ItemListItem prefixType="avatar"
                prefix={
                  <div className="w-full h-full rounded-full flex items-center justify-center bg-warning/10">
                    <Flame size={20} className="text-warning" />
                  </div>
                }
                label={`${streakCount} ngày liên tiếp`}
                sublabel="Sinh lời mỗi ngày"
                metadata={hidden ? "••••" : `+${formatVND(data.reduce((s, d) => s + d.amount, 0))}`}
              />
            </ItemList>
          </Section>
        </div>

        <div className="h-[32px]" />
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-0 inset-x-0 h-[21px] flex items-end justify-center pb-[var(--vp-space-stack-xs)] bg-background pointer-events-none">
        <HomeIndicatorBar />
      </div>

      {/* ── Year BottomSheet — Full month grid ────────── */}
      <BottomSheet open={showYear} onClose={() => setShowYear(false)}>
        <div className="pb-[var(--vp-space-stack-lg)]">
          <div className="flex items-center gap-[var(--vp-space-inline-md)] mb-[var(--vp-space-stack-lg)]">
            <SurfaceIconButton type="button" onClick={() => setShowYear(false)} glyphSize="compact" aria-label="Quay lại">
              <ChevronLeft className="text-foreground" />
            </SurfaceIconButton>
            <p className="flex-1 text-center text-lg font-semibold text-foreground">Lịch sử sinh lời</p>
            <div className="w-[44px]" />
          </div>

          {/* Total */}
          <div className="text-center mb-[var(--vp-space-section-gap)]">
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground-secondary">
              NĂM {yearData?.year ?? currentYear}
            </p>
            <p className="text-[24px] font-bold tabular-nums text-foreground mt-[var(--vp-space-stack-xs)]">
              {hidden ? "••••" : `+${formatVND(yearData?.total ?? 0)}`}
            </p>
          </div>

          {/* Month grid */}
          <div className="grid grid-cols-3 gap-[var(--vp-space-inline-md)]">
            {months.map((m) => {
              const isCurrent = m.month === currentMonth && selectedYear === currentYear
              return (
                <div
                  key={m.month}
                  className={`rounded-[var(--vp-radius-card-compact)] p-[var(--vp-space-surface-inline-inset)] min-h-[72px] ${
                    isCurrent ? "bg-foreground text-background" : "bg-secondary text-foreground"
                  }`}
                >
                  <p className={`text-xs font-semibold ${isCurrent ? "opacity-60" : "text-foreground-secondary"}`}>
                    Tháng {m.month}
                  </p>
                  {m.hasData && !hidden && (
                    <p className={`text-sm font-bold tabular-nums mt-[var(--vp-space-stack-xs)] ${isCurrent ? "" : "text-foreground"}`}>
                      {m.isEstimate ? "~" : "+"}{formatVND(m.amount)}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </BottomSheet>
    </div>
  )
}

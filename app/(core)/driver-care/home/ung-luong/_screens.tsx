"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import {
  ChevronLeft, ChevronRight, X, ArrowUpFromLine, ArrowDownToLine, Zap, History, Lock, Wallet, Landmark, Eye, EyeOff, Car,
  CircleCheck, TriangleAlert, Info, FileText,
} from "../../_icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Radio } from "@vsp/design-system/components/base/radio/radio"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { cn } from "@core/lib/utils"
import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { SectionTitle, useDC } from "../../_ui"
import { rankVisual } from "../../rank-config"
import {
  EARNED, LIMIT, MIN, STEP, RATE_EWA, RATE_LOAN, VSMART_OFF, DAYS, DUE, SETTLE,
  quote, readParams, vnd, type To, type Pay, type Step,
} from "./_model"
import { Onboarding } from "./_onboarding"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* Ứng lương — flow theo Proposal C3 + pattern Mobbin (KOHO hạn mức, Affirm "số này từ đâu",
 * DoorDash card nơi nhận, Cleo trả dần, Cash App câu uỷ quyền trên CTA, Dave chưa đủ điều kiện). */

const BASE = "/driver-care/home/ung-luong"
const pct = (n: number) => `${(n / LIMIT) * 100}%`

function useFlow() {
  const sp = useSearchParams()
  const dc = useDC()
  const router = useRouter()
  const p = readParams(new URLSearchParams(sp.toString()))
  const go = (step: Step, extra: Record<string, string> = {}) => router.push(dc.href(`${BASE}/${step}`, extra))
  return { ...dc, ...p, q: quote(p.amt, p.to), go, router }
}

/* ── Shell: Header → content → FixedBottom (hoặc home indicator) ── */
function Shell({ title, close, onBack, children, bottom, overlay }: {
  title: string; /** Màn mở lên: nút X, bấm = quay lại (20/10) */ close?: boolean; onBack?: () => void; children: React.ReactNode; bottom?: React.ReactNode
  /** Bottom sheets — render sau FixedBottom để không bị CTA đè lên */
  overlay?: React.ReactNode
}) {
  const router = useRouter()
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-[390px] bg-background text-foreground">
      <Header hostTypography
        title={title}
        leading={
          <Button variant="secondary" size="32" aria-label={close ? "Đóng" : "Quay lại"} onClick={onBack ?? (() => router.back())} className="size-[44px] p-0 [&>span:first-child]:bg-transparent">
            {close ? <X size={24} /> : <ChevronLeft size={24} />}
          </Button>
        }
      />
      <div className={bottom ? "pb-[calc(3_*_var(--vp-space-section-display-gap)_+_var(--vp-space-stack-sm))]" : "pb-[var(--vp-space-section-break-spacious)]"}>{children}</div>
      {bottom ? (
        <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">{bottom}</FixedBottom>
      ) : (
        <div className="fixed bottom-0 inset-x-0 flex justify-center pb-[var(--vp-space-stack-sm)]"><HomeIndicatorBar /></div>
      )}
      {overlay}
    </main>
  )
}

/* ── Thanh hạn mức 2 vùng: ứng lương (brand) | khoản vay (warning) ── */
function ZoneBar({ amt }: { amt?: number }) {
  const fillEwa = amt === undefined ? EARNED : Math.min(amt, EARNED)
  const fillLoan = amt === undefined ? 0 : Math.max(0, amt - EARNED)
  return (
    <div className="relative h-[8px] flex gap-[var(--vp-space-detail-gap)]">
      <div className="relative h-full rounded-l-full bg-background overflow-hidden" style={{ width: pct(EARNED) }}>
        <div className="h-full bg-brand" style={{ width: `${(fillEwa / EARNED) * 100}%` }} />
      </div>
      <div className="relative h-full flex-1 rounded-r-full bg-warning-subtle overflow-hidden">
        <div className="h-full bg-warning" style={{ width: `${(fillLoan / (LIMIT - EARNED)) * 100}%` }} />
      </div>
    </div>
  )
}

function Legend({ tone, label, value }: { tone: "brand" | "warning"; label: string; value: string }) {
  return (
    <div className="flex items-start gap-[var(--vp-space-inline-md)]">
      <span className={cn("mt-[var(--vp-space-detail-stack)] size-[8px] rounded-full shrink-0", tone === "brand" ? "bg-brand" : "bg-warning")} />
      <p className="flex-1 typo-body-s text-foreground-secondary">{label}</p>
      <p className="typo-title-xs">{value}</p>
    </div>
  )
}

/* ── Card chọn (radio) — không lồng button trong button ── */
function Option({ checked, onSelect, icon, title, sub, tag }: {
  checked: boolean; onSelect: () => void; icon?: React.ReactNode; title: string; sub?: string; tag?: React.ReactNode
}) {
  return (
    <div
      role="radio" aria-checked={checked} tabIndex={0}
      onClick={onSelect} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect()}
      className={cn("flex items-center gap-[var(--vp-space-inline-lg)] rounded-14 p-[var(--vp-space-surface-inline-inset)] cursor-pointer transition-colors",
        checked ? "bg-brand-subtle ring-[1.5px] ring-inset ring-brand" : "bg-secondary")}
    >
      <Radio checked={checked} onPress={onSelect} aria-label={title} />
      {icon && <span className="size-[36px] shrink-0 rounded-full bg-background flex items-center justify-center text-foreground-brand">{icon}</span>}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-[var(--vp-space-inline-sm)]"><p className="typo-title-xs">{title}</p>{tag}</div>
        {sub && <p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-detail-gap)]">{sub}</p>}
      </div>
    </div>
  )
}

function Row({ label, value, strong, sub }: { label: string; value: React.ReactNode; strong?: boolean; sub?: string }) {
  return (
    <div className="flex items-start gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]">
      <div className="flex-1"><p className={cn("typo-body-s", strong ? "text-foreground" : "text-foreground-secondary")}>{label}</p>{sub && <p className="typo-body-xs text-foreground-secondary">{sub}</p>}</div>
      <div className={cn("text-right", strong ? "typo-title-s" : "typo-title-xs")}>{value}</div>
    </div>
  )
}

const AdvanceArt = ({ size = 120 }: { size?: number }) => {
  const { tier } = useDC()
  return <img decoding="async" src={driverAsset(rankVisual(tier).financeIcons.advance)} alt="" style={{ width: size, height: size }} className="object-contain" />
}

const repayText = (pay: Pay, total: number, daily: number) =>
  pay === "once" ? `Tự trừ ví tài xế ${vnd(total)} ngày ${DUE}` : `Tự trừ ví tài xế ~${vnd(daily)}/ngày trong ${DAYS} ngày`

/* ═════════ Ví tài xế (GSM) — điểm vào + trạng thái sau khi ứng ═════════
 * Theo khung ví của Driver Care (home/vi): số dư giữa, action tròn, thẻ nhắc, lịch sử giao dịch. */
const WALLET_BALANCE = 2_450_000 // ⚠ số dư mẫu; khoá rút = min(tổng phải trả, số dư)

export function DriverWallet() {
  const { active, q, go, router, href } = useFlow()
  const [sheet, setSheet] = React.useState(false)
  const [hide, setHide] = React.useState(false)
  const held = Math.min(q.total, WALLET_BALANCE)
  const free = WALLET_BALANCE - held
  const money = (n: number) => (hide ? "••••••" : vnd(n))
  const actions = [
    { label: "Nạp", Icon: ArrowDownToLine, onPress: () => {} },
    { label: "Rút", Icon: ArrowUpFromLine, onPress: () => active && setSheet(true) },
    { label: "Lịch sử", Icon: History, onPress: () => {} },
  ]
  const activity = [
    ...(active ? [{ day: "Hôm nay", items: [{ title: "Nhận tiền ứng lương", detail: "VietCredit · 09:41", amount: `+${vnd(q.ewa + q.loan)}`, Icon: Zap }] }] : []),
    { day: active ? "Hôm qua" : "Hôm nay", items: [
      { title: "Thu nhập chuyến xe", detail: "12 chuyến · chờ quyết toán", amount: "+640.000đ", Icon: Car },
      { title: "Rút tiền về ngân hàng", detail: "Vietcombank · 08:15", amount: "−500.000đ", Icon: ArrowUpFromLine },
    ] },
  ]
  return (
    <main className="relative mx-auto min-h-dvh w-full max-w-[390px] bg-background text-foreground pb-[var(--vp-space-section-display-gap)]">
      <Header hostTypography title="Ví tài xế" leading={
        <Button variant="secondary" size="32" aria-label="Quay lại" onClick={() => router.push(href("/driver-care/opt/h4"))} className="size-[44px] p-0 [&>span:first-child]:bg-transparent"><ChevronLeft size={24} /></Button>
      } />

      <section aria-label="Số dư và thao tác ví" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
        <div className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
          <div className="flex items-center gap-[var(--vp-space-inline-sm)] typo-body-s text-foreground-secondary">Số dư ví
            <TextButton size="20" className="size-[32px] text-foreground-secondary" aria-label={hide ? "Hiện số dư" : "Ẩn số dư"} aria-pressed={hide} onClick={() => setHide(v => !v)}>{hide ? <EyeOff size={18} /> : <Eye size={18} />}</TextButton>
          </div>
          <p className="typo-heading-m tabular-nums">{money(WALLET_BALANCE)}</p>
          {active && <p className="flex items-center gap-[var(--vp-space-inline-xs)] typo-caption-m text-foreground-secondary"><Lock size={14} />Có thể rút {money(free)}</p>}
        </div>
        <div className="pt-[var(--vp-space-section-gap)] grid grid-cols-3 gap-[var(--vp-space-inline-lg)]">
          {actions.map(({ label, Icon, onPress }) => (
            <button key={label} type="button" onClick={onPress} className="flex flex-col items-center gap-[var(--vp-space-stack-sm)] py-[var(--vp-space-stack-xs)] rounded-14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <span className="size-[52px] rounded-full bg-secondary flex items-center justify-center"><Icon size={24} className="text-foreground" /></span>
              <span className="typo-title-xs">{label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* C3·1 — điểm vào Ứng lương (tag Mới + hạn mức); sau khi ứng → khoản đang trả */}
      <section aria-label="Ứng lương" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
        <button type="button" onClick={() => go(active ? "chi-tiet" : "gioi-thieu")} className="w-full flex items-center gap-[var(--vp-space-inline-lg)] rounded-14 bg-secondary p-[var(--vp-space-card-padding)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <AdvanceArt size={44} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-[var(--vp-space-inline-sm)]"><h2 className="typo-title-xs">{active ? "Khoản ứng đang trả" : "Ứng lương"}</h2>{!active && <Badge variant="success">Mới</Badge>}</div>
            <p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-xs)]">{active ? `Cần trả ${money(q.total)} · hạn ${DUE}` : `Ứng trước đến ${vnd(LIMIT)} · nhận tiền ngay`}</p>
          </div>
          <ChevronRight size={16} className="shrink-0 text-foreground-secondary" />
        </button>
      </section>

      <section aria-labelledby="wallet-activity" className="px-[var(--vp-space-card-padding)]">
        <div className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] flex items-center justify-between gap-[var(--vp-space-inline-md)]"><h2 id="wallet-activity" className="typo-title-s">Lịch sử giao dịch</h2><span className="typo-caption-s text-foreground-secondary">Dữ liệu mẫu</span></div>
        {activity.map(group => (
          <div key={group.day} className="pb-[var(--vp-space-stack-md)]">
            <h3 className="typo-caption-m text-foreground-secondary pb-[var(--vp-space-stack-xs)]">{group.day}</h3>
            <ItemList>{group.items.map(({ title, detail, amount, Icon }) => (
              <ItemListItem prefixType="avatar" key={title} label={title} subtitle={detail} metadata={hide ? "••••••" : amount} prefix={<Icon size={20} className="text-foreground-secondary" />}
                className="[&_.typo-title-s]:text-[14px] [&_.typo-title-s]:leading-[20px] [&_.typo-body-s]:text-[12px]" />
            ))}</ItemList>
          </div>
        ))}
      </section>

      <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto" />

      {/* H — Khoá rút: giải thích ngay lúc tài xế muốn rút */}
      <BottomSheet open={sheet} onClose={() => setSheet(false)} title="Rút tiền">
        <div className="w-full flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-lg)]">
          <div className="rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
            <Row label="Số dư ví" value={vnd(WALLET_BALANCE)} />
            <Row label="Giữ trả khoản ứng" value={`−${vnd(held)}`} sub={`Đến hạn ${DUE}`} />
            <Row label="Có thể rút" value={vnd(free)} strong />
          </div>
          <p className="typo-body-s text-foreground-secondary">Theo uỷ quyền bạn đã ký, phần tiền cần trả khoản ứng được giữ lại trong ví. Trả sớm để rút toàn bộ số dư.</p>
          <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
            <Button className="w-full" onClick={() => setSheet(false)}>Rút {vnd(free)}</Button>
            <Button variant="secondary" className="w-full" onClick={() => { setSheet(false); go("chi-tiet") }}>Trả sớm khoản ứng</Button>
          </div>
        </div>
      </BottomSheet>
    </main>
  )
}

/* ═════════ A — Ứng lương: hạn mức, khoản đang ứng, cách hoạt động ═════════ */
export function Overview() {
  const { state, active, q, amt, pay, go } = useFlow()
  const [why, setWhy] = React.useState(false)
  const [notify, setNotify] = React.useState(false)

  if (state === "not-eligible") {
    return (
      <Shell title="Ứng lương" bottom={
        <Button className="w-full" variant={notify ? "secondary" : "primary"} onClick={() => setNotify(true)}>
          {notify ? "Đã bật thông báo" : "Báo tôi khi có thể ứng"}
        </Button>
      }>
        <FeedbackState variant="status" className="pt-[var(--vp-space-section-gap)]" icon={<AdvanceArt size={200} />}
          title="Chưa có thu nhập để ứng"
          description={`Thu nhập kỳ trước đã được quyết toán vào ${SETTLE}. Chạy thêm chuyến để có số tiền ứng mới.`} />
        <SectionTitle title="Có thể ứng hiện tại" />
        <div className="px-[var(--vp-space-card-padding)]">
          <div className="rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
            <Row label="Thu nhập chờ quyết toán" value="0đ" />
            <Row label="Có thể ứng" value="0đ" strong />
          </div>
        </div>
      </Shell>
    )
  }

  return (
    <Shell title="Ứng lương" onBack={() => go("vi-tai-xe")} bottom={
      active
        ? <Button className="w-full" onClick={() => go("chi-tiet")}>Xem khoản đang ứng</Button>
        : <Button className="w-full" onClick={() => go("so-tien")}>Ứng ngay</Button>
    } overlay={<>
    {/* Affirm pattern — phân rã hạn mức */}
    <BottomSheet open={why} onClose={() => setWhy(false)} title="Số tiền có thể ứng">
      <div className="w-full flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-lg)]">
        <div className="rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
          <Row label="Thu nhập đã chạy" sub={`Chờ quyết toán ${SETTLE}`} value={vnd(EARNED)} />
          <Row label="Ứng thêm" sub="Theo lịch sử chạy xe và điểm tín dụng" value={vnd(LIMIT - EARNED)} />
          <Row label="Đang ứng" value="0đ" />
          <Row label="Có thể ứng" value={vnd(LIMIT)} strong />
        </div>
        <InformMessage hierarchy="warning" icon={<Info />} body={`Phần vượt thu nhập đã chạy là khoản vay, phí ${(RATE_LOAN * 100).toLocaleString("vi-VN")}%/${DAYS} ngày, cao hơn ứng lương.`} />
        <Button variant="secondary" className="w-full" onClick={() => setWhy(false)}>Đã hiểu</Button>
      </div>
    </BottomSheet>
    </>}>
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
        <div className="rounded-28 bg-brand-subtle p-[var(--vp-space-card-padding-spacious)] flex flex-col gap-[var(--vp-space-stack-lg)]">
          <div className="flex items-start gap-[var(--vp-space-inline-lg)]">
            <div className="flex-1">
              <p className="typo-body-s text-foreground-secondary">{active ? "Đang ứng" : "Có thể ứng tối đa"}</p>
              <p className="typo-heading-m">{active ? vnd(amt) : vnd(LIMIT)}</p>
            </div>
            <AdvanceArt size={64} />
          </div>
          {active ? (
            <p className="typo-body-s text-foreground-secondary">Trả xong khoản hiện tại để ứng tiếp. Mỗi lần chỉ có một khoản ứng.</p>
          ) : (
            <>
              <ZoneBar />
              <div className="flex flex-col gap-[var(--vp-space-detail-stack)]">
                <Legend tone="brand" label="Thu nhập đã chạy · phí thấp" value={vnd(EARNED)} />
                <Legend tone="warning" label="Ứng thêm · tính như khoản vay" value={vnd(LIMIT - EARNED)} />
              </div>
              <TextButton size="20" className="self-start" onClick={() => setWhy(true)}>Số này từ đâu ra?</TextButton>
            </>
          )}
        </div>
      </div>

      {active && (
        <>
          <SectionTitle title="Khoản đang ứng" />
          <div className="px-[var(--vp-space-card-padding)]">
            <button type="button" onClick={() => go("chi-tiet")} className="w-full text-left rounded-28 bg-secondary p-[var(--vp-space-card-padding)] flex items-center gap-[var(--vp-space-inline-lg)]">
              <div className="flex-1">
                <p className="typo-title-s">Cần trả {vnd(q.total)}</p>
                <p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-detail-gap)]">{pay === "once" ? `Tự trừ 1 lần ngày ${DUE}` : `Trừ dần ~${vnd(q.daily)}/ngày · đã trừ 0/${DAYS}`}</p>
              </div>
              <ChevronRight size={20} className="text-foreground-tertiary" />
            </button>
          </div>
        </>
      )}

      <SectionTitle title="Ứng lương hoạt động thế nào" />
      <ol className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-lg)]">
        {[
          ["Ứng trên tiền bạn đã chạy", `Không cần chờ đến ${SETTLE}. Phí ${(RATE_EWA * 100).toLocaleString("vi-VN")}% cho ${DAYS} ngày.`],
          ["Tiền về trong vài giây", "Nhận về Ví VinPay hoặc tài khoản ngân hàng của bạn."],
          ["Tự trả khi đến hạn", "Ví tài xế tự trừ một lần hoặc trừ dần mỗi ngày, tuỳ bạn chọn. Trả sớm bất kỳ lúc nào."],
        ].map(([t, d], i) => (
          <li key={t} className="flex gap-[var(--vp-space-inline-lg)]">
            <span className="size-[28px] shrink-0 rounded-full bg-brand-subtle text-foreground-brand flex items-center justify-center typo-title-xs">{i + 1}</span>
            <div><p className="typo-title-xs">{t}</p><p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-detail-gap)]">{d}</p></div>
          </li>
        ))}
      </ol>
      <p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] typo-caption-s text-foreground-secondary">Khoản ứng do VietCredit cung cấp. VinPay giải ngân và quản lý khoản ứng. Số dư ví tài xế không thay đổi khi bạn ứng.</p>

    </Shell>
  )
}

/* ═════════ B — Chọn số tiền, nơi nhận, cách trả ═════════ */
export function Amount() {
  const f = useFlow()
  const [amt, setAmt] = React.useState(f.amt)
  const [to, setTo] = React.useState<To>(f.to)
  const [pay, setPay] = React.useState<Pay>(f.pay)
  const q = quote(amt, to)
  const isLoan = q.loan > 0
  const presets: [number, string][] = [[500_000, "500K"], [1_000_000, "1 triệu"], [EARNED, "Hết thu nhập"], [LIMIT, "Tối đa"]]

  return (
    <Shell title="Ứng lương" bottom={
      <>
        <div className="flex items-center pb-[var(--vp-space-stack-md)]">
          <p className="flex-1 typo-body-s text-foreground-secondary">Tổng phải trả</p>
          <p className="typo-title-m">{vnd(q.total)}</p>
        </div>
        <Button className="w-full" onClick={() => f.go("xac-nhan", { amt: String(amt), to, pay })}>Tiếp tục</Button>
      </>
    }>
      <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
        <p className="typo-body-s text-foreground-secondary">Bạn muốn ứng</p>
        <p className={cn("typo-heading-l", isLoan && "text-foreground-warning")}>{vnd(amt)}</p>
        <p className="typo-body-xs text-foreground-secondary">Có thể ứng tối đa {vnd(LIMIT)}</p>
      </section>

      {/* Slider 2 vùng — kéo qua ngưỡng thu nhập thì đổi màu */}
      <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-xl)]">
        <div className="relative py-[var(--vp-space-stack-md)]">
          <ZoneBar amt={amt} />
          <span
            aria-hidden="true"
            className={cn("absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-[24px] rounded-full bg-background shadow-card ring-[3px] pointer-events-none", isLoan ? "ring-warning" : "ring-brand")}
            style={{ left: pct(amt) }}
          />
          <input
            type="range" min={MIN} max={LIMIT} step={STEP} value={amt}
            onChange={(e) => setAmt(Number(e.target.value))}
            aria-label="Số tiền muốn ứng" aria-valuetext={vnd(amt)}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          />
        </div>
        <div className="relative h-[20px]">
          <span className="absolute -translate-x-1/2 typo-caption-s text-foreground-secondary whitespace-nowrap" style={{ left: pct(EARNED) }}>▲ {vnd(EARNED)}</span>
        </div>
        <div className="flex gap-[var(--vp-space-inline-md)] pt-[var(--vp-space-stack-sm)] overflow-x-auto">
          {presets.map(([v, l]) => <Chip key={l} size="sm" selected={amt === v} onClick={() => setAmt(v)}>{l}</Chip>)}
        </div>
        <div className="pt-[var(--vp-space-stack-lg)]">
          {isLoan ? (
            <InformMessage hierarchy="warning" icon={<TriangleAlert />}
              body={<><b>{vnd(q.loan)}</b> vượt thu nhập đã chạy nên được tính là khoản vay, phí {(RATE_LOAN * 100).toLocaleString("vi-VN")}%/{DAYS} ngày.</>} />
          ) : (
            <InformMessage hierarchy="success" icon={<CircleCheck />}
              body={<>Trong thu nhập đã chạy · phí {(RATE_EWA * 100).toLocaleString("vi-VN")}%/{DAYS} ngày.</>} />
          )}
        </div>
      </section>

      <SectionTitle title="Nhận tiền về" />
      <div role="radiogroup" aria-label="Nhận tiền về" className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-sm)]">
        <Option checked={to === "vsmart"} onSelect={() => setTo("vsmart")} icon={<Wallet size={20} />} title="Ví VinPay"
          tag={<Badge variant="success">Giảm {VSMART_OFF * 100}% phí</Badge>} sub="Nhận ngay · dùng để thanh toán, rút về ngân hàng" />
        <Option checked={to === "bank"} onSelect={() => setTo("bank")} icon={<Landmark size={20} />} title="Vietcombank •••• 1234"
          sub="Về trong vòng 5 phút · tài khoản nhận lương trên Xanh SM" />
      </div>

      <SectionTitle title="Cách trả" />
      <div role="radiogroup" aria-label="Cách trả" className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-sm)]">
        <Option checked={pay === "once"} onSelect={() => setPay("once")} title="Trả 1 lần khi đến hạn" sub={`Ví tài xế tự trừ ${vnd(q.total)} ngày ${DUE}`} />
        <Option checked={pay === "daily"} onSelect={() => setPay("daily")} title="Trừ dần mỗi ngày" sub={`~${vnd(q.daily)}/ngày trong ${DAYS} ngày, đỡ bị trừ một lần`} />
      </div>

      <SectionTitle title="Chi phí" />
      <div className="px-[var(--vp-space-card-padding)]">
        <div className="rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
          <Row label="Số tiền ứng" value={vnd(amt)} />
          <Row label={`Phí ứng (${DAYS} ngày)`} value={
            to === "vsmart" && q.base > 0
              ? <span className="flex items-baseline gap-[var(--vp-space-inline-sm)] justify-end"><s className="typo-body-xs text-foreground-secondary">{vnd(q.base)}</s>{vnd(q.fee)}</span>
              : vnd(q.fee)
          } sub={isLoan ? `Gồm phí vay cho ${vnd(q.loan)}` : undefined} />
          <Row label="Tổng phải trả" value={vnd(q.total)} strong />
        </div>
      </div>
    </Shell>
  )
}

/* ═════════ C — Xác nhận + thông tin lần đầu + PIN ═════════ */
export function Confirm() {
  const { amt, to, pay, q, go } = useFlow()
  const [address, setAddress] = React.useState("")
  const [pinOpen, setPinOpen] = React.useState(false)
  const [pin, setPin] = React.useState("")
  const [busy, setBusy] = React.useState(false)

  React.useEffect(() => {
    if (pin.length !== 6) return
    setBusy(true)
    const t = setTimeout(() => go("thanh-cong", { adv: "1" }), 900)
    return () => clearTimeout(t)
  }, [pin]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Shell title="Xác nhận khoản ứng" bottom={
      <>
        <p className="typo-caption-s text-foreground-secondary pb-[var(--vp-space-stack-md)]">
          Bằng việc bấm Xác nhận, bạn đồng ý <a href="#" className="text-foreground-brand underline">Hợp đồng tín dụng</a> với VietCredit và <a href="#" className="text-foreground-brand underline">uỷ quyền Xanh SM</a> tự động trừ ví tài xế để trả khoản ứng.
        </p>
        <Button className="w-full" disabled={!address.trim()} onClick={() => setPinOpen(true)}>Xác nhận</Button>
      </>
    } overlay={<>
    <BottomSheet open={pinOpen} onClose={() => { if (!busy) { setPinOpen(false); setPin("") } }} title="Nhập mã PIN VinPay">
      <div className="w-full flex flex-col gap-[var(--vp-space-section-gap)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-sm)]">
        <p className="typo-body-s text-foreground-secondary">Xác nhận ứng {vnd(amt)}</p>
        <PinInput length={6} secure value={pin} onChange={setPin} disabled={busy} />
        <p className="typo-body-xs text-foreground-secondary">{busy ? "Đang giải ngân…" : "Nhập 6 số bất kỳ để xem tiếp"}</p>
        <KeypadIOS onPress={(d) => !busy && setPin((p) => (p + d).slice(0, 6))} onDel={() => !busy && setPin((p) => p.slice(0, -1))} />
      </div>
    </BottomSheet>
    </>}>
      <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
        <div className="rounded-28 bg-brand-subtle p-[var(--vp-space-card-padding-spacious)]">
          <p className="typo-body-s text-foreground-secondary">Nhận ngay về {to === "vsmart" ? "Ví VinPay" : "Vietcombank •••• 1234"}</p>
          <p className="typo-heading-m">{vnd(amt)}</p>
        </div>
        <div className="px-[var(--vp-space-inline-xs)] pt-[var(--vp-space-stack-md)]">
          <Row label={`Phí ứng (${DAYS} ngày)`} value={vnd(q.fee)} />
          <Row label="Tổng phải trả" value={vnd(q.total)} strong />
          <Row label="Cách trả" value={pay === "once" ? `1 lần · ${DUE}` : `~${vnd(q.daily)}/ngày`} sub={repayText(pay, q.total, q.daily)} />
        </div>
        {q.loan > 0 && (
          <InformMessage className="mt-[var(--vp-space-stack-sm)]" hierarchy="warning" icon={<TriangleAlert />}
            body={`Khoản này gồm ${vnd(q.loan)} vay với phí ${(RATE_LOAN * 100).toLocaleString("vi-VN")}%/${DAYS} ngày.`} />
        )}
      </section>

      <SectionTitle title="Thông tin của bạn" />
      <div className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-md)]">
        <div className="rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
          <Row label="Họ và tên" value="Nguyễn Văn An" />
          <Row label="Số CCCD" value="0790••••••123" />
        </div>
        <p className="typo-caption-s text-foreground-secondary">Lấy từ tài khoản Xanh SM đã xác thực. Chỉ cần điền một lần, lần sau ứng ngay.</p>
        <TextField label="Địa chỉ hiện tại" placeholder="Số nhà, đường, phường/xã, tỉnh/thành" value={address} onChange={(e) => setAddress(e.target.value)} />
      </div>

    </Shell>
  )
}

/* ═════════ D — Thành công ═════════ */
export function Success() {
  const { amt, to, pay, q, go } = useFlow()
  return (
    <Shell title="" close onBack={() => go("vi-tai-xe", { adv: "1" })} bottom={
      <div className="flex gap-[var(--vp-space-inline-md)]">
        <Button variant="secondary" className="flex-1" onClick={() => go("chi-tiet")}>Xem khoản ứng</Button>
        <Button className="flex-1" onClick={() => go("vi-tai-xe", { adv: "1" })}>Về ví tài xế</Button>
      </div>
    }>
      <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] flex flex-col items-center gap-[var(--vp-space-stack-sm)]">
        <AdvanceArt size={160} />
        <h1 className="typo-title-l pt-[var(--vp-space-stack-sm)]">Ứng lương thành công</h1>
        <p className="typo-heading-m text-foreground-brand">{vnd(amt)}</p>
        <p className="typo-body-s text-foreground-secondary">Tiền đã về {to === "vsmart" ? "Ví VinPay" : "Vietcombank •••• 1234"}</p>
      </section>
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
        <div className="rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
          <Row label="Tổng phải trả" value={vnd(q.total)} sub={`Gồm phí ${vnd(q.fee)}`} />
          <Row label={pay === "once" ? "Hạn trả" : "Trừ mỗi ngày"} value={pay === "once" ? DUE : `~${vnd(q.daily)}`} />
          <Row label="Cách trả" value="Tự trừ ví tài xế" />
        </div>
      </div>
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)]">
        <InformMessage icon={<Lock />} body={`Ví tài xế giữ lại ${vnd(q.total)} để trả khoản ứng. Số dư vẫn hiển thị đủ, chỉ phần này chưa rút được.`} />
      </div>
      <p className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] typo-caption-s text-foreground-secondary">Được cung cấp bởi VietCredit</p>
    </Shell>
  )
}

/* ═════════ E — Chi tiết khoản ứng + trả sớm ═════════ */
export function Detail() {
  const { amt, to, pay, q, go } = useFlow()
  const [early, setEarly] = React.useState(false)
  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = 20 + i
    const isLast = i === DAYS - 1
    return { date: `${d}/10`, value: isLast ? q.total - q.daily * (DAYS - 1) : q.daily }
  })
  return (
    <Shell title="Khoản ứng" bottom={<Button className="w-full" onClick={() => setEarly(true)}>Trả sớm</Button>} overlay={<>
    <BottomSheet open={early} onClose={() => setEarly(false)} title="Trả sớm khoản ứng">
      <div className="w-full flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-lg)]">
        <div className="rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
          <Row label="Số tiền trả" value={vnd(q.total)} strong />
          <Row label="Trả từ" value="Ví VinPay" sub="Số dư 1.250.000đ" />
        </div>
        <p className="typo-body-s text-foreground-secondary">Trả xong, phần tiền đang giữ trong ví tài xế được mở để rút ngay.</p>
        <Button className="w-full" onClick={() => go("vi-tai-xe", { adv: "0" })}>Trả {vnd(q.total)}</Button>
      </div>
    </BottomSheet>
    </>}>
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
        <div className="rounded-28 bg-brand-subtle p-[var(--vp-space-card-padding-spacious)] flex flex-col gap-[var(--vp-space-stack-md)]">
          <div className="flex items-center gap-[var(--vp-space-inline-md)]"><Badge variant="info">Đang ứng</Badge><span className="typo-body-xs text-foreground-secondary">Ứng ngày 19/10/2026</span></div>
          <div>
            <p className="typo-body-s text-foreground-secondary">Còn phải trả</p>
            <p className="typo-heading-m">{vnd(q.total)}</p>
          </div>
          {pay === "daily" ? (
            <>
              <div className="h-[6px] rounded-full bg-background overflow-hidden"><div className="h-full bg-brand" style={{ width: "0%" }} /></div>
              <p className="typo-body-xs text-foreground-secondary">Đã trừ 0/{DAYS} ngày · lần trừ tiếp theo 20/10</p>
            </>
          ) : (
            <p className="typo-body-xs text-foreground-secondary">Ví tài xế tự trừ 1 lần ngày {DUE}</p>
          )}
        </div>
      </div>

      <SectionTitle title="Lịch trừ tiền" />
      <ItemList className="px-[var(--vp-space-card-padding)]">
        {pay === "daily"
          ? days.map((d, i) => <ItemListItem key={d.date} label={d.date} sublabel="Tự trừ ví tài xế" metadata={vnd(d.value)} divider={i < days.length - 1} />)
          : <ItemListItem label={DUE} sublabel="Tự trừ ví tài xế" metadata={vnd(q.total)} />}
      </ItemList>

      <SectionTitle title="Thông tin khoản ứng" />
      <div className="px-[var(--vp-space-card-padding)]">
        <div className="rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
          <Row label="Số tiền ứng" value={vnd(amt)} sub={q.loan > 0 ? `Gồm ${vnd(q.loan)} khoản vay` : undefined} />
          <Row label="Phí ứng" value={vnd(q.fee)} />
          <Row label="Đã nhận về" value={to === "vsmart" ? "Ví VinPay" : "Vietcombank •••• 1234"} />
          <Row label="Bên cho vay" value="VietCredit" />
        </div>
      </div>
      <ItemList className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-sm)]">
        <ItemListItem label="Hợp đồng tín dụng" prefix={<FileText size={20} />} prefixType="icon" showChevron divider onPress={() => {}} />
        <ItemListItem label="Ví không đủ tiền khi đến hạn?" prefix={<Info size={20} />} prefixType="icon" showChevron onPress={() => go("khong-du-tien")} />
      </ItemList>

    </Shell>
  )
}

/* ═════════ G — Đến hạn, ví tài xế không đủ tiền ═════════ */
export function Shortfall() {
  const { q, go } = useFlow()
  const taken = Math.min(650_000, q.total - 50_000)
  const missing = q.total - taken
  return (
    <Shell title="Khoản ứng đến hạn" bottom={
      <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
        <Button className="w-full" onClick={() => go("vi-tai-xe", { adv: "0" })}>Trả {vnd(missing)} từ Ví VinPay</Button>
        <Button variant="secondary" className="w-full" onClick={() => go("vi-tai-xe")}>Nạp tiền vào ví tài xế</Button>
      </div>
    }>
      <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] flex flex-col gap-[var(--vp-space-stack-md)]">
        <span className="size-[56px] rounded-full bg-warning-subtle text-foreground-warning flex items-center justify-center"><TriangleAlert size={28} /></span>
        <h1 className="typo-title-l">Ví tài xế chưa đủ để trả khoản ứng</h1>
        <p className="typo-body-s text-foreground-secondary">Hôm nay {DUE} là hạn trả. Ví đã tự trừ được một phần, còn thiếu {vnd(missing)}.</p>
      </section>
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
        <div className="rounded-14 bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
          <Row label="Cần trả" value={vnd(q.total)} />
          <Row label="Đã tự trừ từ ví tài xế" value={`−${vnd(taken)}`} />
          <Row label="Còn thiếu" value={vnd(missing)} strong />
        </div>
      </div>
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)]">
        <InformMessage hierarchy="warning" icon={<Info />} body="Ví tài xế sẽ tự trừ tiếp khi có thu nhập mới. Trả đủ trước 23:59 hôm nay để khoản ứng không bị quá hạn." />
      </div>
    </Shell>
  )
}

export function AdvanceStep({ step }: { step: Step }) {
  const map: Record<Step, () => React.JSX.Element> = {
    "gioi-thieu": Onboarding, "vi-tai-xe": DriverWallet, "tong-quan": Overview, "so-tien": Amount, "xac-nhan": Confirm,
    "thanh-cong": Success, "chi-tiet": Detail, "khong-du-tien": Shortfall,
  }
  const Screen = map[step]
  return <Screen />
}

"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { useDC } from "../../../../_ui"
import calc from "../noxh.module.css"
import { assets, unitOf, netPrice, READY, roadmap, fmt, trd } from "../_data"

/* ③ Lộ trình đề xuất cho căn đã chọn (?can) theo tiền có sẵn (?co): gửi tiết kiệm → ký HĐ → vay → trả góp. */
const readyChip = (r: number) => r ? trd(r) : "Chưa có"
/* Vay ngân hàng: trả góp đều, lãi GIẢ ĐỊNH 5,5%/năm (giữa khoảng 5–6%) — chốt với ngân hàng đối tác. */
const BANK_RATE = 0.055
const LOAN_TERMS = [10, 15, 20, 25]
const LOAN_MIN = 30, LOAN_MAX = 70 // % giá căn
const bankPay = (loan: number, years: number) => { const r = BANK_RATE / 12, n = years * 12; return loan * r / (1 - (1 + r) ** -n) }

export default function NoxhRoadmap() {
  const router = useRouter()
  const { href } = useDC()
  const params = useSearchParams()
  const unit = unitOf(params.get("can"))
  const price = netPrice(unit)
  const co = Number(params.get("co"))
  /* "Số tiền khác": nhập ở bước ② (?co) hoặc ngay tại đây qua sheet */
  const [custom, setCustom] = useState<number | null>(co > 0 && !READY.includes(co) ? co : null)
  const [ready, setReady] = useState(params.get("co") !== null && co >= 0 ? co : READY[1])
  const [askAmount, setAskAmount] = useState(false)
  const [amount, setAmount] = useState("") // đồng, chỉ chữ số
  const applyAmount = () => { const v = Number(amount) / 1_000_000; if (!v) return; setCustom(READY.includes(v) ? null : v); setReady(v); setAskAmount(false) }
  const plan = roadmap(price, ready)
  const [loanPct, setLoanPct] = useState(LOAN_MAX)
  const [years, setYears] = useState(25)
  const loan = price * loanPct / 100
  const pay = bankPay(loan, years)
  /* Trả mỗi tháng (năm đầu) = trả ngân hàng + trả dần khoản GSM ứng lương (chia đều 60 tháng, giả định 0% lãi). */
  const early = pay + plan.ancu / 60
  /* Bậc thang tiền trả mỗi tháng sau khi vay: nặng năm 1–5, nhẹ dần từ năm 6. */
  const stairs = [
    { label: "Năm 1–5", value: early, tone: "bg-brand" },
    { label: "Từ năm 6", value: pay, tone: "bg-brand opacity-50" },
  ]
  const top = Math.max(...stairs.map(b => b.value))

  return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground pb-[var(--vp-layout-clearance-glass-navigation-content)]">
    <Header hostTypography title="Lộ trình mua nhà" leading={<SurfaceIconButton type="button" aria-label="Quay lại" glyphSize="regular" onClick={() => router.push(href("/driver-care/opt/h4/noxh/can-ho"))}><ChevronLeft /></SurfaceIconButton>} />

    <section className="px-[var(--vp-space-card-padding)]" aria-label="Căn đã chọn">
      <div className="flex items-center gap-[var(--vp-space-inline-lg)] rounded-14 bg-secondary p-[var(--vp-space-card-padding-compact)] tabular-nums">
        <img src={assets + unit.image} alt="" width={64} height={64} className="size-[64px] shrink-0 rounded-8 object-cover" />
        <div className="min-w-0 flex-1">
          <p className="typo-title-s">{unit.name}{unit.area ? ` · ${unit.area}m²` : ""}</p>
          <p className="typo-body-s text-foreground-secondary pt-[var(--vp-space-detail-gap)]">{trd(price)} · -{fmt(unit.discount, 1)}%</p>
        </div>
      </div>
      <h2 className="typo-title-s pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">Tiền có sẵn</h2>
      <div role="group" aria-label="Tiền có sẵn" className="-mx-[var(--vp-space-item-gap)] px-[var(--vp-space-card-padding)] flex gap-[var(--vp-space-inline-md)] overflow-x-auto [scrollbar-width:none]">
        {(custom ? [...READY, custom] : READY).map(r => <Chip key={r} size="sm" selected={ready === r} aria-pressed={ready === r} onClick={() => setReady(r)}>{readyChip(r)}</Chip>)}
        <Chip size="sm" onClick={() => { setAmount(""); setAskAmount(true) }}>Số tiền khác</Chip>
      </div>
    </section>

    <Divider lineStyle="big" className="pt-[var(--vp-space-section-gap)]" />
    <section className="px-[var(--vp-space-card-padding)]" aria-labelledby="noxh-timeline">
      <h2 id="noxh-timeline" className="typo-title-s pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">Lộ trình đề xuất</h2>
      <ol className="flex flex-col gap-[var(--vp-space-stack-md)]">
        {/* "Chưa có" tiền sẵn → bỏ bước gửi tiết kiệm */}
        {ready > 0 && <Step icon="road-wallet.png" title="Gửi tiết kiệm lãi suất 5,7%/năm"
          action={<Button variant="secondary" size="32" className="mt-[var(--vp-space-stack-sm)]" onClick={() => router.push(href("/sinhloi/deposit-withdraw"))}>Gửi tiền vào Ví mua nhà</Button>} />}
        <Step icon="road-sign.png" title="Ký hợp đồng nhận nhà" />
        <Step icon="road-bank.png" title="Vay thêm từ ngân hàng">
          <div className="text-center pt-[var(--vp-space-stack-xs)]">
            <label htmlFor="noxh-loan" className="typo-body-s">Số tiền vay</label>
            <p className="typo-title-l text-foreground whitespace-nowrap pt-[var(--vp-space-stack-xs)]">{trd(loan)}</p>
          </div>
          <input id="noxh-loan" type="range" min={LOAN_MIN} max={LOAN_MAX} step={5} value={loanPct} onChange={e => setLoanPct(Number(e.target.value))}
            className={`${calc.range} mt-[var(--vp-space-stack-md)]`} style={{ "--pct": (loanPct - LOAN_MIN) / (LOAN_MAX - LOAN_MIN) } as React.CSSProperties} />
          <div className="flex justify-between pt-[var(--vp-space-stack-sm)] typo-title-xs text-foreground-secondary"><span>{LOAN_MIN}%</span><span>{LOAN_MAX}%</span></div>

          <p className="typo-body-s pt-[var(--vp-space-stack-xl)] pb-[var(--vp-space-stack-sm)]">Kỳ hạn</p>
          <div role="group" aria-label="Kỳ hạn vay" className="flex gap-[var(--vp-space-inline-md)]">
            {LOAN_TERMS.map(y => <Chip key={y} size="sm" selected={years === y} aria-pressed={years === y} onClick={() => setYears(y)}>{y} năm</Chip>)}
          </div>

          <div className="mt-[var(--vp-space-stack-lg)] rounded-14 bg-brand-subtle p-[var(--vp-space-card-padding)]">
            <p className="typo-body-s text-center">Trả mỗi tháng</p>
            <p className="typo-heading-m text-foreground text-center whitespace-nowrap pt-[var(--vp-space-stack-xs)]">{trd(early)}</p>
            <div className="pt-[var(--vp-space-stack-lg)]" role="img" aria-label={stairs.map(b => `${b.label}: ${trd(b.value)}`).join(", ")}>
              <div className="flex items-end gap-[var(--vp-space-detail-gap)] h-[88px]">
                {stairs.map(b => <div key={b.label} className="flex flex-1 flex-col items-center justify-end h-full">
                  <span className="typo-caption-m font-semibold text-foreground whitespace-nowrap pb-[var(--vp-space-stack-xs)]">{trd(b.value)}</span>
                  <span className={`w-full first:rounded-tl-8 rounded-t-8 transition-[height] ${b.tone}`} style={{ height: `${Math.max(8, b.value / top * 56)}px` }} />
                </div>)}
              </div>
              <div className="flex gap-[var(--vp-space-detail-gap)] pt-[var(--vp-space-detail-stack)]">
                {stairs.map(b => <span key={b.label} className="flex-1 text-center typo-caption-s">{b.label}</span>)}
              </div>
              <p className="typo-caption-m text-center pt-[var(--vp-space-stack-sm)]">Nặng lúc đầu, nhẹ dần về sau</p>
            </div>
          </div>
        </Step>
      </ol>
    </section>

    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">
      <Button variant="primary" className="w-full" onClick={() => router.push(href("/driver-care/opt/h4/noxh/dang-ky"))}>Đăng ký quan tâm</Button>
    </FixedBottom>
    <BottomSheet open={askAmount} onClose={() => setAskAmount(false)} title="Bác đang có sẵn bao nhiêu?">
      <div className="pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-lg)]">
        <TextField autoFocus label="Số tiền (đ)" inputMode="numeric" value={amount ? fmt(Number(amount)) : ""}
          onChange={e => setAmount(e.target.value.replace(/\D/g, "").slice(0, 11))} />
        <Button variant="secondary" className="w-full" disabled={!Number(amount)} onClick={applyAmount}>Xem lộ trình</Button>
      </div>
    </BottomSheet>
  </main>
}

function Step({ icon, title, action, children }: { icon: string; title: string; action?: React.ReactNode; children?: React.ReactNode }) {
  return <li className="rounded-28 bg-background border border-border-bold p-[var(--vp-space-card-padding)] tabular-nums">
    <div className="flex items-center gap-[var(--vp-space-inline-lg)]">
      <img src={assets + icon} alt="" width={48} height={48} className="size-[48px] shrink-0 object-contain" />
      <div className="min-w-0 flex-1">
        <p className="typo-title-s">{title}</p>
        {action}
      </div>
    </div>
    {children && <div className="typo-body-s text-foreground-secondary pt-[var(--vp-space-stack-sm)]">{children}</div>}
  </li>
}

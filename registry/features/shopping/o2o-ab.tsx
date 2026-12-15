"use client"
/* Bố cục trả tiền "A → B" dùng chung cho O2O mua nhà và mua xe (Huy 07/12: "adapt UI cho flow xe tương tự" màn giữ căn / thanh toán cọc).
   Thanh bước (Stepper DS) · nguồn tiền ↓ người nhận · số tiền lớn · dòng phụ. Chỉ component DS + token. */
import * as React from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown02Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { AmountHero } from "@vsp/design-system/components/composite/payment-amount/payment-amount"
import { historyStyles as hs } from "@core-app/(vsp)/core-wallet/flows/_history-parts"
import { WalletLogo } from "@core-app/(vsp)/core-wallet/_wallet-logo"
import { cn } from "@vsp/design-system/lib/utils"
import { GlassSurface } from "@vsp/design-system/components/composite/glass-surface/glass-surface"
import ab from "./o2o-ab.module.css"

export { ab }
/* Huy 07/12 "progress bar màu xanh dương và tinh tế hơn": Stepper DS không có màu (DS-LOCK, không đè CSS),
   nên ghép thanh tiến độ riêng từ token. Huy 07/12 "dạng check mà tinh tế": chấm nhỏ có dấu tick, vạch mảnh nối, màu xanh thông tin. */
export function AbSteps({ steps, at, label }: { steps: readonly string[]; at: number; label: string }) {
  return <ol className={ab.prog} aria-label={label} style={{ ["--n" as string]: steps.length }}>
    {steps.map((st, i) => <li key={st} data-state={i < at ? "done" : i === at ? "now" : "next"} aria-current={i === at ? "step" : undefined}>
      <span className={ab.progDot} aria-hidden>{i < at && <HugeiconsIcon icon={Tick02Icon} size={10} strokeWidth={3} />}</span><span className={ab.progLabel}>{st}</span></li>)}
  </ol>
}
export function AbParties({ balance, action, to }: { balance: string; action?: React.ReactNode; to: { logo: string; name: string; note: string } }) {
  return <div className={cn(hs.detailCard, hs.parties, ab.ab)}>
    <div className={hs.party}><span className={ab.partyLogo}><WalletLogo mono width={28} height={17} /></span><div><strong>Ví VinPay</strong><p>Số dư {balance}</p></div>{action}</div>
    <div className={cn(hs.direction, ab.dir)}><HugeiconsIcon icon={ArrowDown02Icon} size={16} /></div>
    <div className={hs.party}><span className={ab.partyLogo}><img src={to.logo} alt="" /></span><div><strong>{to.name}</strong><p>{to.note}</p></div></div>
  </div>
}
export function AbAmount({ amount, subline }: { amount: string; subline: string }) {
  return <div className={ab.amount}><AmountHero value={amount.replace("đ", "")} unit="đ" readOnly /><p className={ab.subline}>{subline}</p></div>
}

/* Huy 07/12 "slider glass lấy đúng cái glass SVG của bottom bar": DS chưa có slider; ô range gốc vẫn nhận thao tác (trong suốt),
   vạch + phần đã kéo vẽ bằng token, núm là GlassSurface của DS (cùng lens, tint, blur với GlassBar ở bottom bar). */
export function GlassRange({ min, max, step, value, onChange, label }: { min: number; max: number; step: number; value: number; onChange: (v: number) => void; label: string }) {
  const pct = ((value - min) / (max - min)) * 100
  return <span className={ab.grange} style={{ ["--p" as string]: `${pct}%` }}>
    <span className={ab.grangeTrack} aria-hidden><span className={ab.grangeFill} /></span>
    <span className={ab.grangeThumb} aria-hidden><GlassSurface className={ab.grangeGlass} /></span>
    <input className={ab.grangeInput} type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} aria-label={label} />
  </span>
}

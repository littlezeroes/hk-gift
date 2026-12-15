"use client"

/* Driver Care Home đặt cạnh Home ví Driver (phương án A), có thanh đổi trạng thái tác động
 * lên khung VinPay. Mỗi khung là iframe 390×844 nên sticky/fixed bên trong vẫn đúng. */

import * as React from "react"
import { Suspense } from "react"
import { RANK_LABEL, type Rank } from "../_screen"
import { cn } from "@core/lib/utils"

type State = { rank: Rank; bal: "0" | "5m"; earn: "off" | "on"; loan: "off" | "on"; otp: "off" | "on"; v: string }

const RANKS: Rank[] = [0, 1, 2, 3, 4]

function Inner() {
  const [s, setS] = React.useState<State>({ rank: 3, bal: "5m", earn: "off", loan: "off", otp: "off", v: "a" })
  const q = `bar=0&v=${s.v}&rank=${s.rank}&bal=${s.bal}&earn=${s.earn}&loan=${s.loan}&otp=${s.otp}`

  const Chip = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) => (
    <button type="button" onClick={onClick}
      className={cn("rounded-full px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-detail-stack)] typo-caption-m transition-colors",
        on ? "bg-foreground text-background" : "bg-background text-foreground-secondary hover:bg-secondary")}>
      {children}
    </button>
  )
  const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="flex items-center gap-[var(--vp-space-inline-md)]">
      <span className="w-[92px] shrink-0 typo-caption-m text-foreground-tertiary">{label}</span>
      <div className="flex flex-wrap gap-[var(--vp-space-inline-sm)]">{children}</div>
    </div>
  )

  return (
    <main className="min-h-dvh bg-secondary px-[var(--vp-space-section-break)] py-[var(--vp-space-section-break)]">
      <h1 className="typo-title-m text-foreground">Home ví Driver — 30/11</h1>
      <p className="mt-[var(--vp-space-stack-xs)] max-w-[720px] typo-body-s text-foreground-secondary">
        Bỏ QR nhận tiền · bỏ mở tài khoản LPBank · Trả sau VinPay → Vay tiền mặt.
        Hai dịch vụ: Sinh lời VinPay + Vay tiền mặt, mỗi cái 2 trạng thái.
      </p>

      {/* Thanh đổi trạng thái — tác động lên khung VinPay bên phải */}
      <div className="mt-[var(--vp-space-section-gap)] flex w-fit flex-col gap-[var(--vp-space-item-gap-compact)] rounded-28 bg-sub-primary p-[var(--vp-space-card-padding-spacious)]">
        <Row label="Hạng">
          {RANKS.map(r => <Chip key={r} on={s.rank === r} onClick={() => setS(v => ({ ...v, rank: r }))}>{RANK_LABEL[r]}</Chip>)}
        </Row>
        <Row label="Số dư">
          <Chip on={s.bal === "0"} onClick={() => setS(v => ({ ...v, bal: "0" }))}>0đ</Chip>
          <Chip on={s.bal === "5m"} onClick={() => setS(v => ({ ...v, bal: "5m" }))}>5.000.000đ</Chip>
        </Row>
        <Row label="Sinh lời">
          <Chip on={s.earn === "off"} onClick={() => setS(v => ({ ...v, earn: "off" }))}>Chưa kích hoạt</Chip>
          <Chip on={s.earn === "on"} onClick={() => setS(v => ({ ...v, earn: "on" }))}>Đã kích hoạt</Chip>
        </Row>
        <Row label="Vay tiền mặt">
          <Chip on={s.loan === "off"} onClick={() => setS(v => ({ ...v, loan: "off" }))}>Chưa kích hoạt</Chip>
          <Chip on={s.loan === "on"} onClick={() => setS(v => ({ ...v, loan: "on" }))}>Đã kích hoạt</Chip>
        </Row>
        <Row label="Smart OTP">
          <Chip on={s.otp === "off"} onClick={() => setS(v => ({ ...v, otp: "off" }))}>Chưa bật</Chip>
          <Chip on={s.otp === "on"} onClick={() => setS(v => ({ ...v, otp: "on" }))}>Đã bật</Chip>
        </Row>
        <Row label="Phương án">
          {(["a", "b", "c", "d", "e", "f", "g"] as const).map(v => <Chip key={v} on={s.v === v} onClick={() => setS(p => ({ ...p, v }))}>{v.toUpperCase()}</Chip>)}
        </Row>
      </div>

      <div className="mt-[var(--vp-space-section-group-gap)] flex flex-wrap items-start gap-[var(--vp-space-section-break)]">
        <figure className="flex w-[390px] flex-col gap-[var(--vp-space-stack-sm)]">
          <figcaption className="typo-title-xs text-foreground">Driver Care Home</figcaption>
          <div className="h-[844px] w-[390px] overflow-hidden rounded-28 bg-background shadow-sheet">
            <iframe title="Driver Care Home" src={`/driver-care/opt/h4?tier=${s.rank}`} width={390} height={844} className="border-0" />
          </div>
        </figure>
        <figure className="flex w-[390px] flex-col gap-[var(--vp-space-stack-sm)]">
          <figcaption className="typo-title-xs text-foreground">Home ví VinPay (mới)</figcaption>
          <div className="h-[844px] w-[390px] overflow-hidden rounded-28 bg-background shadow-sheet">
            <iframe key={q} title="Home ví VinPay" src={`/driver-home?${q}`} width={390} height={844} className="border-0" />
          </div>
        </figure>
      </div>
    </main>
  )
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  )
}

"use client"

import type { ReactNode } from "react"
import { ArrowLeft01Icon, ArrowLeft02Icon } from "./_icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { cn } from "@core/lib/utils"

/* Shared blocks for hop-dong (Figma mVajVpHwBLc8e54qVQQFkD — Xác nhận thông tin, Ký hợp đồng, SMS OTP, Chỉnh sửa). */

export const BASE = "/driver-care/vay-nhanh/hop-dong"
type IconNode = readonly (readonly [string, Readonly<Record<string, string>>])[]
/** Renders a @hugeicons/core-free-icons glyph (the DLS icon set) as inline SVG, stroke = currentColor. */
export function HI({ icon, size = 24, className }: { icon: IconNode; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" className={cn("shrink-0", className)}>
    {icon.map(([tag, a], i) => tag === "path" ? <path key={i} {...a} /> : tag === "circle" ? <circle key={i} {...a} /> : null)}
  </svg>
}

/** Back button as Figma draws it: "arrow" = arrow-left-02 (←, Xác nhận / Ký hợp đồng), "chevron" = arrow-left-01 (Kiểm tra / OTP). */
export function BackButton({ onBack, glyph }: { onBack: () => void; glyph: "arrow" | "chevron" }) {
  return <button type="button" aria-label="Quay lại" onClick={onBack} className="-ml-[var(--vp-space-detail-gap)] size-[44px] flex items-center justify-center text-foreground">
    <HI icon={glyph === "arrow" ? ArrowLeft02Icon : ArrowLeft01Icon} />
  </button>
}

/** [VSP] Header — default variant, centred Title/M. */
export function NavHeader({ title, onBack, glyph = "chevron" }: { title: string; onBack: () => void; glyph?: "arrow" | "chevron" }) {
  return <Header hostTypography
    title={title}
    className="[&_.typo-title-m]:w-full [&_.typo-title-m]:text-center"
    leading={<BackButton onBack={onBack} glyph={glyph} />}
    trailing={<span aria-hidden="true" className="block size-[44px]" />}
  />
}

const STEPS: ReactNode[] = [<>Thông tin<br />bổ sung</>, <>Xác nhận<br />thông tin</>, "Ký hợp đồng"]

/** Stepper under the header — current = index of the active step (0..2). */
export function Stepper({ current }: { current: number }) {
  return <div className="relative bg-background px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-md)]">
    <div aria-hidden="true" className="absolute left-[67px] right-[66px] top-[var(--vp-space-stack-md)] flex">
      {[0, 1].map(i => <span key={i} className={cn("h-px flex-1", i < current ? "bg-brand" : "bg-border")} />)}
    </div>
    <ol aria-label="Tiến trình đăng ký" className="relative grid grid-cols-3 gap-[var(--vp-space-inline-lg)]">
      {STEPS.map((label, i) => {
        const done = i < current, active = i === current
        return <li key={i} aria-current={active ? "step" : undefined} className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
          <span className={cn("size-[24px] rounded-full border flex items-center justify-center typo-caption-m",
            done ? "bg-brand border-brand text-brand-foreground" : active ? "bg-background border-border-brand text-foreground-brand" : "bg-background border-border-bold text-foreground-tertiary")}>{i + 1}</span>
          <span className="typo-caption-s text-foreground text-center">{label}</span>
        </li>
      })}
    </ol>
  </div>
}

/** Expander card (white, rounded) with Title/S heading and optional action. */
export function InfoCard({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return <section className="rounded-[var(--vp-radius-card-compact)] bg-background p-[var(--vp-space-card-padding-compact)] flex flex-col gap-[var(--vp-space-stack-md)]">
    <div className="flex items-start justify-between gap-[var(--vp-space-inline-md)]">
      <h2 className="typo-title-s text-foreground">{title}</h2>
      {action}
    </div>
    <dl className="flex flex-col">{children}</dl>
  </section>
}

/** [VSP] itemList row — Body/M label + Title/S-Subtle value (right). */
export function Row({ label, value }: { label: string; value: ReactNode }) {
  return <div className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-surface-block-inset)]">
    <dt className="flex-1 min-w-0 whitespace-nowrap typo-body-m text-foreground-secondary">{label}</dt>
    <dd className="flex-1 min-w-0 typo-title-s-subtle text-foreground text-right">{value}</dd>
  </div>
}

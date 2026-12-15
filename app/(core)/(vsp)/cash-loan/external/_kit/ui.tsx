"use client"

/*
 * Mảnh UI dùng chung cho toàn luồng Cash Loan External — chỉ ghép component VSP DLS (@core/components/ui/*),
 * không tự vẽ nút / tiêu đề. Lề màn 22 (layout.screenInset), card padding 12.
 *
 *   FlowHeader  — DLS <Header> + <IconButton> back/close (row pl 6 + IconButton pl 8 ⇒ ink back x 22, gate align-check R1)
 *   LargeTitle  — khối Large Title của DLS <Header> (không status/nav bar) cho hero / sheet
 *   InfoCard    — thẻ nhóm thông tin: nền background, bo 16, padding 12, tiêu đề Title/S + action phải
 *   InfoRow     — hàng nhãn/giá trị [VSP] itemList (nhãn Body/M secondary · giá trị Title/S-Subtle phải, py 10)
 *   CardAction  — CTA chữ cạnh tiêu đề thẻ ("Xem thêm", "Chỉnh sửa") = DLS <TextButton> màu Brand-secondary
 */

import type { ReactNode } from "react"
import { Header, type HeaderProps } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletTextButton as TextButton, type TextButtonProps } from "@vsp/design-system/components/base/text-button/text-button"
import { cn } from "@core/lib/utils"
import { useFlow } from "./nav"

export type NavKind = "back" | "close"

/** Nút leading của Header: back (arrow-left-01) / close (cancel-01). `circle` = Close nổi trên ảnh (36 nền trắng, viền, 80%). */
export function NavButton({ kind, onClick, shape = "plain" }: { kind: NavKind; onClick: () => void; shape?: "plain" | "circle" }) {
  return <IconButton icon={kind} label={kind === "back" ? "Quay lại" : "Đóng"} shape={shape} onClick={onClick} />
}

export interface FlowHeaderProps extends Omit<HeaderProps, "leading" | "children"> {
  /** back / close ở slot leading; "none" = không có nút. Mặc định back → useFlow().back */
  nav?: NavKind | "none"
  onNav?: () => void
  navShape?: "plain" | "circle"
  /** Nội dung dính dưới Header (vd. Stepper) */
  children?: ReactNode
}

export function FlowHeader({ nav = "back", onNav, navShape, children, background = true, className, ...props }: FlowHeaderProps) {
  const { back } = useFlow()
  const header = (
    <Header
      background={background}
      className={cn(!children && className)}
      leading={nav === "none" ? undefined : <NavButton kind={nav} shape={navShape} onClick={onNav ?? back} />}
      {...props}
    />
  )
  if (!children) return header
  return (
    <div className={cn(background && "bg-background", className)}>
      {header}
      {children}
    </div>
  )
}

/** Large Title của DLS Header (Title/L, px 22) đặt trong nội dung. `inset={false}` khi container đã có lề 22 (sheet slot). */
export function LargeTitle({
  title,
  description,
  inset = true,
  variant = "large-title",
  className,
}: {
  title: ReactNode
  description?: string
  inset?: boolean
  /** large-title = Title/L · large-title-28 = Title/XL (hero) */
  variant?: "large-title" | "large-title-28"
  className?: string
}) {
  return (
    <Header
      variant={variant}
      showStatusBar={false}
      showNavigationBar={false}
      background={false}
      largeTitle={title}
      description={description}
      className={cn(!inset && "[&>div]:px-0", className)}
    />
  )
}

export function InfoCard({
  title,
  action,
  children,
  className,
}: {
  title: string
  action?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn("flex flex-col gap-[var(--vp-space-stack-md)] rounded-16 bg-background p-[var(--vp-space-card-padding-compact)]", className)}>
      <div className="flex items-start justify-between gap-[var(--vp-space-inline-md)]">
        <h2 className="typo-title-s text-foreground">{title}</h2>
        {action}
      </div>
      <div className="flex flex-col">{children}</div>
    </section>
  )
}

/**
 * Hàng nhãn/giá trị — Figma [VSP] itemList dạng key–value. <ItemListItem> của DLS truncate nhãn và không
 * cho giá trị xuống dòng (địa chỉ), nên hàng dựng bằng token typo.
 */
export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-surface-block-inset)]">
      <p className="max-w-[60%] shrink-0 typo-body-m text-foreground-secondary">{label}</p>
      <p className="min-w-0 flex-1 text-right typo-title-s-subtle text-foreground">{value}</p>
    </div>
  )
}

export function CardAction({ icon, className, ...props }: Omit<TextButtonProps, "rightIcon" | "size"> & { icon?: ReactNode }) {
  return <TextButton size="24" rightIcon={icon} className={cn("shrink-0 text-foreground-brand-secondary", className)} {...props} />
}

/* ── LoanStepper — Stepper 3 bước dưới header "Đăng ký khoản vay" (Figma 64:165871 / I64:216176;40024728:97369) ──
 * Dùng chung cho Bổ sung thông tin (bước 1) · Xác nhận thông tin (2) · Ký hợp đồng (3). DLS chưa có Stepper.
 * `current` 1-based: bước < current = xong (nền brand, số trắng) · = current = đang làm (viền 1.5 brand) ·
 * bước sau = chưa tới (viền border). Đoạn nối giữa 2 bước tô brand khi đã qua bước trái.
 * Nhãn Caption/S (typo-caption-s, foreground). Đường nối chạy từ tâm bước 1 tới tâm bước 3 (grid 3 cột, gap 13, px 22). */
const LOAN_STEPS = ["Thông tin\nbổ sung", "Xác nhận\nthông tin", "Ký hợp đồng"] as const

// dls-allow: hand-made-stepper — định nghĩa duy nhất của stepper luồng Cash Loan (DLS chưa có Stepper)
export function LoanStepper({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol aria-label="Các bước đăng ký khoản vay" className="relative grid grid-cols-3 gap-[var(--vp-space-inline-lg)] px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-md)]">
      <li aria-hidden className="absolute left-[calc(22px+(100%-70px)/6)] right-[calc(22px+(100%-70px)/6)] top-[11.5px] flex">
        <span className={cn("h-px flex-1", current >= 2 ? "bg-brand" : "bg-border")} />
        <span className={cn("h-px flex-1", current >= 3 ? "bg-brand" : "bg-border")} />
      </li>
      {LOAN_STEPS.map((label, i) => {
        const n = i + 1
        const done = n < current
        const active = n === current
        return (
          <li key={label} aria-current={active ? "step" : undefined} className="relative flex min-w-0 flex-col items-center gap-[var(--vp-space-stack-xs)]">
            <span
              className={cn(
                "flex size-[24px] items-center justify-center rounded-full typo-caption-m",
                done && "bg-brand text-brand-foreground",
                active && "border-[1.5px] border-brand bg-background text-foreground-brand",
                !done && !active && "border-[1.5px] border-border bg-background text-foreground-tertiary",
              )}
            >
              {n}
            </span>
            <span className="whitespace-pre-line text-center typo-caption-s text-foreground">{label}</span>
          </li>
        )
      })}
    </ol>
  )
}

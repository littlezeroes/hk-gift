"use client"

import type { ReactNode } from "react"
import { cn } from "@core/lib/utils"

/**
 * Khung cuộn của một màn: Header (truyền qua `header`) → nội dung cuộn → `bottom` (FixedBottom).
 * `transform: translateZ(0)` ở PhoneFrame làm `fixed` con bám theo khung điện thoại.
 */
export function Screen({
  header,
  bottom,
  children,
  className,
  bodyClassName,
}: {
  header?: ReactNode
  bottom?: ReactNode
  children?: ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <main className={cn("absolute inset-0 flex flex-col bg-background text-foreground", className)}>
      {header ? <div className="relative z-10 shrink-0">{header}</div> : null}
      <div className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain", bottom ? "pb-[var(--vp-layout-clearance-action-spacious)]" : "pb-[var(--vp-layout-home-indicator)]", bodyClassName)}>{children}</div>
      {bottom}
    </main>
  )
}

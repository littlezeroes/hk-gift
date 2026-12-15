"use client"

/**
 * Label / value rows used by the confirmation sheet, result and transaction detail
 * (Figma [VSP] itemList without prefix: label Body/S, value Title/XS, right aligned).
 *
 * API
 *   <InfoRows rows density? className? />
 *     rows: { label: string; value: ReactNode; tone?: "default" | "success" | "danger"; id?: string }[]
 *     density: "regular" (row 44, sheet rows) | "compact" (row 36, grouped blocks)
 */

import * as React from "react"
import { cn } from "@core/lib/utils"

export interface InfoRow { id?: string; label: string; value: React.ReactNode; tone?: "default" | "success" | "danger" }

export function InfoRows({ rows, density = "regular", className }: { rows: InfoRow[]; density?: "regular" | "compact"; className?: string }) {
  return (
    <dl data-slot="info-rows" className={cn("flex w-full flex-col", className)}>
      {rows.map(row => (
        <div key={row.id ?? row.label} className={cn("flex items-start justify-between gap-[var(--vp-space-inline-lg)]", density === "compact" ? "py-[var(--vp-space-stack-sm)]" : "py-[var(--vp-space-card-padding-compact)]")}>
          <dt className="[font-family:var(--vp-type-body-s-family)] [font-size:var(--vp-type-body-s-size)] [line-height:var(--vp-type-body-s-line-height)] [font-weight:var(--vp-type-body-s-weight)] [letter-spacing:var(--vp-type-body-s-letter-spacing)] shrink-0 text-foreground">{row.label}</dt>
          <dd className={cn("[font-family:var(--vp-type-title-xs-family)] [font-size:var(--vp-type-title-xs-size)] [line-height:var(--vp-type-title-xs-line-height)] [font-weight:var(--vp-type-title-xs-weight)] [letter-spacing:var(--vp-type-title-xs-letter-spacing)] min-w-0 whitespace-pre-line break-words text-right", row.tone === "success" ? "text-foreground-success" : row.tone === "danger" ? "text-foreground-danger" : "text-foreground")}>{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}

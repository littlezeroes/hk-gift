"use client"

/*
 * Mảnh dùng chung trong section Onboarding (Figma B59vkwL2oTi5tjhBfNij3p · 64:214502).
 * - Back / Close: dùng FlowHeader (_kit/ui) = DLS Header + IconButton.
 * - BenefitRow: dòng [VSP] itemList có ảnh 44px không nền tròn và mô tả nhiều dòng —
 *   <ItemListItem> luôn bọc prefix 44px bằng nền tròn bg-secondary và truncate subtitle,
 *   nên không biểu diễn được hàng quyền lợi / cảnh báo / thông tin đối tác của Figma.
 */

import type { ReactNode } from "react"
import { cn } from "@core/lib/utils"

export const ASSET = "/cash-loan/external/onboarding"

export function BenefitRow({
  prefix,
  title,
  description,
  className,
  titleClassName = "typo-title-s text-foreground",
  descriptionClassName = "typo-body-s text-foreground-secondary",
}: {
  prefix: ReactNode
  title?: ReactNode
  description?: ReactNode
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}) {
  return (
    <div className={cn("flex w-full items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-card-padding-compact)]", className)}>
      <div className="flex shrink-0 items-center justify-center">{prefix}</div>
      <div className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-stack-xs)]">
        {title ? <p className={titleClassName}>{title}</p> : null}
        {description ? <p className={descriptionClassName}>{description}</p> : null}
      </div>
    </div>
  )
}

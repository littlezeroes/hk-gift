"use client"

import * as React from "react"
import { cn } from "@vinclub/lib/utils"
import { ButtonGroup, type ButtonGroupProps } from "@vinclub/components/ui/button-group"
import { ClubButton as Button } from "@vsp/design-system/components/base/button/button"

/*
 * VSP_Dialog
 * Figma: https://www.figma.com/design/m8U2GMl2eptDD5gv9iwXDs/VSP_Core-Components?node-id=4457-722
 *
 * Figma props → React props:
 *   type = default | Icon | Image
 *
 * Tokens (100% Figma match):
 *   Overlay        → background/contextual/overlay → var(--overlay) → rgba(38,38,38,0.6)
 *   Overlay blur   → backdrop-blur-[5px]
 *   Card bg        → background/surface/primary    → var(--background) → #ffffff
 *   Card radius    → 28px
 *   Card h-padding → 16px (px-4 on outer container)
 *
 *   Content pt     → 20px (pt-5)
 *   Content pb     → 8px  (pb-2)
 *   Content px     → 24px (px-6)
 *   Content gap    → 16px (gap-4) — icon/image → text block
 *   Text gap       → 8px  (gap-2) — title → description
 *
 *   Icon slot      → 36px
 *   Image slot     → 80px height
 *
 *   Title    → foreground/primary → var(--foreground) → #080808
 *   Title font → lg (20px) / semibold (600) / leading-6 (24px) / tracking -0.1px = -0.005em
 *   Description → foreground/primary → var(--foreground) → #080808
 *   Desc font → sm (14px) / regular (400) / leading-5 (20px)
 *
 *   Footer pad (Image) → px-[22px] py-[20px]
 *   Footer pad (others)→ pt-[16px] pb-[20px] px-6
 *   Button gap     → 12px
 */

export interface DialogProps {
  open?: boolean
  onClose?: () => void
  /** Figma "type" prop */
  type?: "default" | "icon" | "image"
  /** 80px image slot (type=image) */
  image?: React.ReactNode
  /** 36px icon slot (type=icon) */
  icon?: React.ReactNode
  title?: string
  description?: string
  primaryLabel?: string
  secondaryLabel?: string
  footerProps?: Omit<ButtonGroupProps, "layout" | "primaryLabel" | "secondaryLabel">
  /** Figma Button Group layout. Vertical stacks primary above secondary. */
  footerLayout?: ButtonGroupProps["layout"]
  /** Render the primary action only (Figma single-button footer). */
  single?: boolean
  /** Keep the card vertically centred on phone widths (Figma frame: justify-center, py-48). */
  centered?: boolean
  /** Image rendered inside the body as an 80×80 tile (Figma Image type, inline variant). */
  media?: React.ReactNode
  className?: string
}

function Dialog({
  open,
  onClose,
  type = "default",
  image,
  icon,
  title,
  description,
  primaryLabel = "Confirm",
  secondaryLabel = "Cancel",
  footerProps,
  footerLayout = "horizontal",
  single = false,
  centered = false,
  media,
  className,
}: DialogProps) {
  if (!open) return null

  const isImage = type === "image"

  return (
    /* Overlay + backdrop-blur-[5px] */
    <div
      className={cn("fixed inset-0 z-50 flex justify-center backdrop-blur-[5px] bg-overlay", centered ? "items-center px-[var(--vp-space-card-padding)] py-[var(--vp-space-section-break-spacious)]" : "items-end sm:items-center")}
      onClick={onClose}
    >
      {/* Modal card */}
      <div
        className={cn(
          "w-full max-w-sm bg-background rounded-28 overflow-hidden shadow-xl",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image slot — 80px */}
        {isImage && image && (
          <div className="w-full h-[80px] overflow-hidden">{image}</div>
        )}

        {/* Body — pt-5 pb-2 px-6, gap-4 between icon/image and text, gap-2 in text */}
        <div
          className={cn(
            "flex flex-col items-center text-center gap-[var(--vp-space-stack-lg)]",
            isImage ? "pt-[var(--vp-space-card-padding-spacious)] pb-[var(--vp-space-stack-sm)] px-[var(--vp-space-section-gap)]" : "pt-[var(--vp-space-card-padding-spacious)] pb-[var(--vp-space-stack-sm)] px-[var(--vp-space-section-gap)]"
          )}
        >
          {/* Icon slot — 36px (type=icon) */}
          {type === "icon" && icon && (
            <div className="w-9 h-9 flex items-center justify-center shrink-0">
              {icon}
            </div>
          )}

          {/* Inline media — 80×80 (Image type, inline variant) */}
          {media && (
            <div className="w-20 h-20 shrink-0 overflow-hidden">{media}</div>
          )}

          {/* Text block — gap-2 */}
          <div className="flex flex-col gap-[var(--vp-space-stack-sm)] w-full">
            {title && (
              /* lg (20px) / semibold (600) / leading-6 / tracking -0.1px = -0.005em */
              <h2 className="text-lg font-semibold leading-6 tracking-[-0.005em] text-foreground">
                {title}
              </h2>
            )}
            {description && (
              /* sm (14px) / regular (400) / leading-5 */
              <p className="text-sm font-normal leading-5 text-foreground whitespace-pre-line">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          className={cn(
            isImage || media ? "px-[var(--vp-space-screen-inset)] py-[var(--vp-space-card-padding-spacious)]" : "pt-[var(--vp-space-card-padding)] pb-[var(--vp-space-card-padding-spacious)] px-[var(--vp-space-section-gap)]"
          )}
        >
          {single ? (
            <Button variant="primary" size="48" className="w-full" {...footerProps?.primaryProps}>
              {primaryLabel}
            </Button>
          ) : <ButtonGroup
            layout={footerLayout}
            size="48"
            primaryLabel={primaryLabel}
            secondaryLabel={secondaryLabel}
            {...footerProps}
          />}
        </div>
      </div>
    </div>
  )
}

Dialog.displayName = "VSP_Dialog"

export { Dialog }

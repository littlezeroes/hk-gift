"use client"

import * as React from "react"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { ArrowLeft02Icon, Cancel01Icon } from "@hugeicons/core-free-icons"
import { Button, type ButtonProps } from "@core/components/ui/button"
import { ChevronLeftSolidIcon } from "@core/components/ui/dls-icons"
import { cn } from "@core/lib/utils"

/*
 * IconButton — the icon-only press target of [VSP] TopNavBar (Figma KzwbNKTQUkX6xnRSJhx411 4436:1508,
 * spec vsp-design-os organisms/Header/top-nav-bar.spec.json). Built on DLS Button (secondary, motion none)
 * so press feedback / focus-visible ring follow the Button spec; nothing paints a border at rest.
 *
 *   shape plain   44 hit; back: pl 8 / pr 12 / py 10 (optical chevron), other glyphs p 10; glyph 24 stroke 1.7, no fill
 *                 back glyph = DLS ArrowLeft01VAppIcon (sharp V-app chevron "M17 4L9 12L17 20", butt/miter, stroke 1.7)
 *                 — NOT the free rounded ArrowLeft01Icon (2026-11-12, docs/dls/requests/2026-11-12-back-arrow.md).
 *                 Ink = vertex 9 − 1.7/√2 = 7.8 ⇒ glyph box 14 → ink 21.8 (align-check R1 ±1).
 *                 html[data-brand=gsm]: GreenSM arrow asset (40019186:3449), ink at 6 → shifted +2 so its ink also lands on 22.
 *   shape circle  44 hit, p 4 → 36 circle Background/Surface/Primary + 1px Border/Primary, opacity 0.8; back = chevron-left solid
 *   tone          inherit (default — follows the header text colour) | default | white
 *   size 24       compact inline glyph target (eye toggle, inline edit) — no padding, 24 box
 */
export interface IconButtonProps extends Omit<ButtonProps, "variant" | "size" | "intent" | "leftIcon" | "children" | "motion"> {
  /** "back" = arrow-left-01, "close" = cancel-01, or any Hugeicons icon. */
  icon: "back" | "close" | IconSvgElement
  /** Accessible name (required — the button has no text). */
  label: string
  shape?: "plain" | "circle"
  tone?: "inherit" | "default" | "white"
  size?: "44" | "24"
  iconSize?: number
  strokeWidth?: number
  /** Extra content after the glyph (e.g. a filter dot / badge). */
  children?: React.ReactNode
}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, label, shape = "plain", tone = "inherit", size = "44", iconSize, strokeWidth = 1.7, className, children, ...props }, ref) => {
    const glyph = icon === "back" ? ArrowLeft02Icon /* user 2026-11-23: back = mũi tên ← Hugeicons, mọi brand */ : icon === "close" ? Cancel01Icon : icon
    return (
      <Button
        ref={ref}
        variant="secondary"
        size="32"
        motion="none"
        aria-label={label}
        data-slot="icon-button"
        data-shape={shape}
        data-icon={typeof icon === "string" ? icon : undefined}
        className={cn(
          "shrink-0 rounded-full !gap-0 [&>span:first-child]:hidden",
          size === "44" ? "size-[44px]" : "size-[24px] !p-0",
          size === "44" && (shape === "circle" ? "!p-[4px]" : icon === "back" ? "!py-[10px] !pl-[12px] !pr-[8px]" /* mũi tên ArrowLeft02 ink x≈4 ⇒ pl 12: row pl 6 + 12 + 4 = ink 22 */ : "!p-[10px]"),
          tone === "inherit" ? "text-[inherit]" : tone === "white" ? "text-foreground-white" : "text-foreground",
          className,
        )}
        {...props}
      >
        {shape === "circle"
          ? <span className="grid size-[36px] place-items-center rounded-full border border-border bg-background opacity-80">
              {icon === "back"
                ? <HugeiconsIcon icon={ChevronLeftSolidIcon} size={iconSize ?? 24} />
                : <HugeiconsIcon icon={glyph} size={iconSize ?? (icon === "close" ? 20 : 24)} strokeWidth={icon === "close" ? 1.75 : strokeWidth} />}
            </span>
          : icon === "back"
            ? <HugeiconsIcon icon={glyph} size={iconSize ?? 24} strokeWidth={strokeWidth} data-back-glyph="huge-arrow" />
            : <HugeiconsIcon icon={glyph} size={iconSize ?? 24} strokeWidth={strokeWidth} />}
        {children}
      </Button>
    )
  },
)

IconButton.displayName = "VSP_IconButton"

export { IconButton }

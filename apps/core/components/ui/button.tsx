import * as React from "react"
import {
  Button as DlsButton,
  buttonVariants,
  type ButtonProps as DlsButtonProps,
} from "@vsp/design-system/components/base/button/button"
import { componentTokens } from "@vsp/tokens/components"
import { cn } from "@core/lib/utils"
import motionStyles from "./button-motion.module.css"

/*
 * VSP Button — prototype adapter over the DLS Button.
 * Source of truth: packages/design-system/components/ui/button.tsx (http://127.0.0.1:3314/c/button).
 * Old copy: ./_pre-dls-backup/button.tsx
 *
 * Same props as before (variant · intent · size · isLoading · leftIcon). Prototype-only extras:
 *   motion   → no DLS equivalent. Kept as the opt-in wallet glow/pulse (button-motion.module.css keys off
 *              data-motion / data-variant / data-intent), default "none" = plain DLS button.
 *   null     → cva-era `variant={null}` etc. fall back to the DLS defaults.
 *
 * The DLS button paints padding / gap / colour / type inline and resets position, display, alignment and
 * white-space in its own stylesheet, so a call-site class for those would silently lose. dlsClassOverrides()
 * reads the call-site className and hands the matching property back to the class (or inline value).
 */

const b = componentTokens.button
const PAD = {
  "48": { x: b.largePaddingHorizontal, y: b.largePaddingVertical },
  "40": { x: b.regularPaddingHorizontal, y: b.regularPaddingVertical },
  "32": { x: b.compactPaddingHorizontal, y: b.compactPaddingVertical },
} as const

const TEXT_SIZE = /^text-(xs|sm|base|md|lg|xl|\d+xl|\[\d|\[length)/
const TEXT_NOT_COLOR = /^text-(left|right|center|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)$/
const FONT_WEIGHT = /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black|\[\d)/
const DISPLAY: Record<string, string> = {
  block: "block", inline: "inline", "inline-block": "inline-block", flex: "flex",
  "inline-flex": "inline-flex", grid: "grid", hidden: "none",
}
const POSITION = new Set(["static", "fixed", "absolute", "relative", "sticky"])
const JUSTIFY: Record<string, string> = {
  start: "flex-start", end: "flex-end", center: "center", between: "space-between",
  around: "space-around", evenly: "space-evenly", stretch: "stretch",
}
const ITEMS: Record<string, string> = {
  start: "flex-start", end: "flex-end", center: "center", baseline: "baseline", stretch: "stretch",
}

/**
 * Turn the call-site className into inline-style overrides for a DLS component that paints inline.
 * Only base utilities count (no `active:` / `[&>…]:` prefix). Returned keys set to `undefined` drop the
 * DLS inline value so the class applies; keyword utilities that the DLS stylesheet resets are mapped to
 * an inline value. `font` / `color` report whether typography / colour came from the call site.
 */
export function dlsClassOverrides(className: string | undefined, pad?: { x: number; y: number }) {
  const style: Record<string, string | number | undefined> = {}
  let font = false
  let color = false
  if (!className) return { style: style as React.CSSProperties, font, color }
  let padAll = false, padX = false, padY = false
  for (const raw of className.split(/\s+/)) {
    if (!raw || /^[^[]*:|\]:/.test(raw)) continue // variant-prefixed utility
    const t = raw.replace(/^!/, "")
    if (/^-?p-/.test(t)) padAll = true
    else if (/^-?p[xlrse]-/.test(t)) padX = true
    else if (/^-?p[ytb]-/.test(t)) padY = true
    else if (/^gap-/.test(t)) style.gap = undefined
    else if (/^max-w-/.test(t)) style.maxWidth = undefined
    else if (/^(h|size)-/.test(t)) style.height = undefined
    else if (/^typo-/.test(t)) {
      font = true
      Object.assign(style, { fontFamily: undefined, fontSize: undefined, fontWeight: undefined, lineHeight: undefined, letterSpacing: undefined })
    } else if (TEXT_SIZE.test(t)) { font = true; style.fontSize = undefined; style.lineHeight = undefined }
    else if (/^text-/.test(t) && !TEXT_NOT_COLOR.test(t)) { color = true; style.color = undefined }
    else if (FONT_WEIGHT.test(t)) { font = true; style.fontWeight = undefined }
    else if (/^font-/.test(t)) { font = true; style.fontFamily = undefined }
    else if (/^leading-/.test(t)) { font = true; style.lineHeight = undefined }
    else if (/^tracking-/.test(t)) { font = true; style.letterSpacing = undefined }
    else if (t in DISPLAY) style.display = DISPLAY[t]
    else if (POSITION.has(t)) style.position = t
    else if (/^justify-/.test(t) && JUSTIFY[t.slice(8)]) style.justifyContent = JUSTIFY[t.slice(8)]
    else if (/^items-/.test(t) && ITEMS[t.slice(6)]) style.alignItems = ITEMS[t.slice(6)]
    else if (/^whitespace-/.test(t)) style.whiteSpace = t.slice(11)
  }
  if (padAll || padX || padY) {
    style.padding = undefined
    if (pad && !padAll && !padX) style.paddingInline = pad.x
    if (pad && !padAll && !padY) style.paddingBlock = pad.y
  }
  return { style: style as React.CSSProperties, font, color }
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: DlsButtonProps["variant"] | null
  intent?: DlsButtonProps["intent"] | null
  size?: DlsButtonProps["size"] | null
  isLoading?: boolean
  leftIcon?: React.ReactNode
  /** DLS: force the pressed (inset) look */
  pressed?: boolean
  /** Wallet attention treatment (prototype-only, no DLS equivalent); "glow" | "pulse" opt in. */
  motion?: "auto" | "none" | "glow" | "pulse"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, intent, size, motion = "none", className, style, ...props }, ref) => {
    const v = variant ?? "primary"
    const i = intent ?? "default"
    const s = size ?? (String(b.defaultVariantSize) as NonNullable<DlsButtonProps["size"]>)
    const o = dlsClassOverrides(className, PAD[s])
    // `[&>span:first-child]:bg-transparent` used to clear the old bg layer; the DLS layer paints from --button-fill.
    const clearFill = className?.includes("[&>span:first-child]:bg-transparent")
    return (
      <DlsButton
        ref={ref}
        variant={v}
        intent={i}
        size={s}
        data-slot="button"
        data-variant={v}
        data-intent={i}
        data-size={s}
        data-motion={motion}
        className={cn(motionStyles.button, clearFill && "[&>span:first-child>svg]:hidden", className)}
        style={{ ...o.style, ...(clearFill ? { "--button-fill": "transparent" } : null), ...style } as React.CSSProperties}
        {...props}
      />
    )
  }
)

Button.displayName = "VSP_Button"

export { Button, buttonVariants }

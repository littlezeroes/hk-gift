import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_Label
 * Status label (lozenge) — Figma "[VSP] Label". NOT a form label.
 * Figma DLS: https://www.figma.com/design/KzwbNKTQUkX6xnRSJhx411/VSP-DLS?node-id=63-1635
 * (page 5120:14898 — no Brand variant; brand-switched via Global Themes vars)
 *
 * Figma props → React props:
 *   type           = general | success | info | warning | error | special → variant
 *                    (legacy aliases kept: default = general, danger = error)
 *   icon (bool)    + iconSystem 20px slot                                  → icon (ReactNode)
 *   contentLozenge = text                                                  → children
 *
 * Tokens (Figma DLS):
 *   Size     → h 28px, padding 4px/8px, gap 4px, icon 20px
 *   Radius   → 6px → rounded-6
 *   Text     → Title/XS → typo-title-xs (14/20, 600)
 *
 *   general  → Background/Surface/Secondary          + Foreground/Primary  → bg-secondary      text-foreground
 *   success  → Background/Contextual/Success-subtle  + Foreground/Success  → bg-success-subtle text-foreground-success
 *   info     → Background/Contextual/Info-subtle     + Foreground/Info     → bg-info-subtle    text-foreground-info
 *   warning  → Background/Contextual/Warning-subtle  + Foreground/Warning  → bg-warning-subtle text-foreground-warning
 *   error    → Background/Contextual/Danger-subtle   + Foreground/Danger   → bg-danger-subtle  text-foreground-danger
 *   special  → Background/Contextual/Brand           + Foreground/Inverse  → bg-primary        text-primary-foreground
 *              (VSP #1f1f1f · GSM #2dccd3 cyan)
 */

const labelVariants = cva(
  [
    "inline-flex items-center justify-center gap-[var(--vp-space-inline-xs)]",
    "h-[28px] px-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-xs)] rounded-6",
    "typo-title-xs whitespace-nowrap",
  ],
  {
    variants: {
      variant: {
        general: "bg-secondary text-foreground",
        default: "bg-secondary text-foreground",
        success: "bg-success-subtle text-foreground-success",
        info: "bg-info-subtle text-foreground-info",
        warning: "bg-warning-subtle text-foreground-warning",
        error: "bg-danger-subtle text-foreground-danger",
        danger: "bg-danger-subtle text-foreground-danger",
        special: "bg-primary text-primary-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface LabelProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof labelVariants> {
  /** Leading icon (Figma iconSystem slot, 20px) — inherits text color */
  icon?: React.ReactNode
}

const Label = React.forwardRef<HTMLSpanElement, LabelProps>(
  ({ className, variant, icon, children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(labelVariants({ variant }), className)}
        {...props}
      >
        {icon && (
          <span className="shrink-0 flex items-center justify-center size-5" aria-hidden="true">
            {icon}
          </span>
        )}
        {children}
      </span>
    )
  }
)

Label.displayName = "VSP_Label"

export { Label, labelVariants }

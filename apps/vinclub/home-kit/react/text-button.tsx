import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "./utils"

/*
 * VSP TextButton Component
 * Figma: [VSP]button/Text (node 3549:5572, VSP-DLS)
 *
 * Text-only button for inline actions. No background, no padding.
 *
 * Figma props → React props:
 *   size   → size      ("24" | "20")
 *   label  → children
 *   state  → disabled | CSS :active (whilepressing)
 *
 * Variants per Figma:
 *   size 24 → Title/S  (16px / 24px / semibold)  h-[var(--vsp-v15-dimension-24px)]   node 3549:5573
 *   size 20 → Title/XS (14px / 20px / semibold)  h-[var(--vsp-v15-dimension-20px)]   node 3549:5579
 *
 * States (colour only — no layout change):
 *   enabled       → Foreground/Brand → text-foreground-brand (canonical TextButton spec)
 *   whilepressing → Foreground/Primary → active:text-foreground   (Figma hardcodes #080808 = Grey.1000)
 *   disabled      → Disabled/Foreground → text-disabled-fg
 *
 * Brand is NOT a prop — colour and font family come from the token theme
 * (<html data-brand="gsm">), same as Button.
 */

const textButtonVariants = cva(
  [
    "inline-flex items-center justify-center whitespace-nowrap",
    "bg-transparent p-0",
    "text-foreground-brand",
    "cursor-pointer select-none transition-colors duration-150",
    "active:text-foreground",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 rounded-8",
    "disabled:pointer-events-none disabled:cursor-default disabled:text-disabled-fg",
  ],
  {
    variants: {
      size: {
        // Figma: Title/S — 16px / 24px / 600
        "24": "h-[var(--vsp-v15-dimension-24px)] typo-title-s",
        // Figma: Title/XS — 14px / 20px / 600
        "20": "h-[var(--vsp-v15-dimension-20px)] typo-title-xs",
      },
    },
    defaultVariants: {
      size: "24",
    },
  }
)

export interface TextButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof textButtonVariants> {}

const TextButton = React.forwardRef<HTMLButtonElement, TextButtonProps>(
  ({ className, size, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(textButtonVariants({ size }), className)}
        {...props}
      />
    )
  }
)

TextButton.displayName = "VSP_TextButton"

export { TextButton, textButtonVariants }

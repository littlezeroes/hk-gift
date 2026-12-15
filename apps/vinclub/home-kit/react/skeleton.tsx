import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "./utils"

/*
 * VSP_Skeleton
 * Loading placeholder with pulse animation.
 * Figma (VSP-DLS): page "Skeleton" 5539:13848 · [VSP] skeletonShape 5539:13876
 *   (single shape, no props, no Brand variant — brand switches via tokens only)
 *
 * Tokens (Figma match):
 *   Background        → Background/Surface/Secondary → bg-secondary
 *   Animation         → animate-pulse (Tailwind default)
 *
 *   shape variant     → h-[var(--vsp-v15-dimension-12px)] rounded-12 (Figma skeletonShape 120×12, Radius/12)
 *   text variant      → h-[var(--vsp-v15-dimension-16px)] rounded-8 (code-only text line)
 *   circle variant    → rounded-full
 *   rect variant      → rounded-14
 *   card variant      → rounded-28
 */

const skeletonVariants = cva("bg-secondary animate-pulse", {
  variants: {
    variant: {
      shape: "h-[var(--vsp-v15-dimension-12px)] rounded-12",
      text: "h-[var(--vsp-v15-dimension-16px)] rounded-8",
      circle: "rounded-full",
      rect: "rounded-14",
      card: "rounded-28",
    },
  },
  defaultVariants: {
    variant: "text",
  },
})

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  /** Width — CSS value or Tailwind class */
  width?: string | number
  /** Height — CSS value or Tailwind class */
  height?: string | number
}

function Skeleton({
  variant,
  width,
  height,
  className,
  style,
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn(skeletonVariants({ variant }), className)}
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
        ...style,
      }}
      {...props}
    />
  )
}

Skeleton.displayName = "VSP_Skeleton"

export { Skeleton, skeletonVariants }

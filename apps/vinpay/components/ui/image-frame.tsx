"use client"

import * as React from "react"
import { ImageOff } from "lucide-react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@vinpay/lib/utils"

/*
 * VSP_ImageFrame
 * Image display component with loading state and aspect ratio variants.
 * Figma (VSP-DLS): page "Image" 5867:397 · [VSP] Image 5867:398
 *   props: ratio (13 values) × scale by (Width | Height)
 *   No Brand variant — brand switches via tokens only.
 *
 * Tokens (Figma match):
 *   Container bg      → Background/Surface/Secondary → bg-secondary
 *   Container radius  → Figma 0 → radius="none"; code default "14" kept for back-compat
 *   Overflow          → hidden
 *
 *   Aspect ratios (Figma "ratio"):
 *     1:1 · 1:2 · 9:16 · 2:3 · 3:4 · 4:5 · 5:4 · 4:3 · 3:2 · 16:9 · 2:1 · 3:1 · 4:1
 *     legacy aliases: square → 1:1 · wide → 16:9 · tall → 3:4
 *   scale by          → "width" = w-full, height from ratio (Figma Width)
 *                        "height" = h-full, width from ratio (Figma Height)
 *
 *   Error icon size   → 24px · foreground-secondary
 *   Error text        → Body/XS → typo-body-xs · foreground-secondary
 */

const imageFrameVariants = cva("relative overflow-hidden bg-secondary", {
  variants: {
    ratio: {
      "1:1": "aspect-square",
      "1:2": "aspect-[1/2]",
      "9:16": "aspect-[9/16]",
      "2:3": "aspect-[2/3]",
      "3:4": "aspect-[3/4]",
      "4:5": "aspect-[4/5]",
      "5:4": "aspect-[5/4]",
      "4:3": "aspect-[4/3]",
      "3:2": "aspect-[3/2]",
      "16:9": "aspect-video",
      "2:1": "aspect-[2/1]",
      "3:1": "aspect-[3/1]",
      "4:1": "aspect-[4/1]",
      /* legacy aliases */
      square: "aspect-square",
      wide: "aspect-video",
      tall: "aspect-[3/4]",
    },
    scaleBy: {
      width: "w-full",
      height: "h-full",
    },
    radius: {
      none: "rounded-none",
      "8": "rounded-8",
      "14": "rounded-14",
      "28": "rounded-28",
    },
  },
  defaultVariants: {
    ratio: "square",
    scaleBy: "width",
    radius: "14",
  },
})

export interface ImageFrameProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof imageFrameVariants> {
  src?: string
  alt?: string
}

function ImageFrameContent({
  src,
  alt = "",
  ratio,
  scaleBy,
  radius,
  className,
  ...props
}: ImageFrameProps) {
  const [status, setStatus] = React.useState<"loading" | "loaded" | "error">(
    src ? "loading" : "error"
  )
  const imageRef = React.useRef<HTMLImageElement>(null)

  React.useEffect(() => {
    // Cached images can finish before React attaches onLoad during hydration.
    // Read the browser's image state after the commit instead of resetting it.
    const frame = requestAnimationFrame(() => {
      const image = imageRef.current
      if (image?.complete) setStatus(image.naturalWidth > 0 ? "loaded" : "error")
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div
      className={cn(imageFrameVariants({ ratio, scaleBy, radius }), className)}
      {...props}
    >
      {/* Loading skeleton */}
      {status === "loading" && (
        <div className="absolute inset-0 bg-secondary animate-pulse" />
      )}

      {/* Error state */}
      {status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-[var(--vp-space-stack-sm)]">
          <ImageOff size={24} className="text-foreground-secondary" />
          <span className="typo-body-xs text-foreground-secondary">
            Không tải được ảnh
          </span>
        </div>
      )}

      {/* Image */}
      {src && status !== "error" && (
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("error")}
          className={cn(
            "absolute inset-0 w-full h-full object-cover",
            status === "loading" && "opacity-0"
          )}
        />
      )}
    </div>
  )
}

function ImageFrame(props: ImageFrameProps) {
  // A changed source gets fresh loading/error state without resetting a loaded image.
  return <ImageFrameContent key={props.src} {...props} />
}

ImageFrame.displayName = "VSP_ImageFrame"

export { ImageFrame, imageFrameVariants }

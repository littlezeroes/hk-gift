/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "./image-frame.css";
import { ImageOff } from "../../base/icon/icon";
import { cva, type VariantProps } from "class-variance-authority";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createSurfaceClassNames } from "../../ui/surface-classes";
const cn = createSurfaceClassNames(mergeClasses);

const imageFrameVariants = cva(
  "vp-image-frame relative vp-surfaces-w-full vp-surfaces-rounded-14 overflow-hidden vp-surfaces-bg-secondary",
  {
    variants: {
      ratio: {
        square: "aspect-square",
        wide: "aspect-video",
        tall: "vp-surfaces-aspect-3-4",
      },
    },
    defaultVariants: {
      ratio: "square",
    },
  }
);

export interface ImageFrameProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof imageFrameVariants> {
  /** Primary image URL. */
  src?: string;
  /** Fallback URL attempted after primary loading fails. */
  fallbackSrc?: string;
  /** Accessible image description; empty for decorative imagery. */
  alt?: string;
}

function ImageFrame({
  src,
  fallbackSrc,
  alt = "",
  ratio,
  className,
  ...props
}: ImageFrameProps) {
  const [status, setStatus] = React.useState<"loading" | "loaded" | "error">(
    src ? "loading" : "error"
  );
  const imageRef = React.useRef<HTMLImageElement>(null);
  const [usingFallback, setUsingFallback] = React.useState(false);
  const displaySrc = usingFallback ? fallbackSrc : src;
  const fail = () => {
    if (fallbackSrc && !usingFallback) {
      setUsingFallback(true);
      setStatus("loading");
    } else setStatus("error");
  };
  React.useEffect(() => setUsingFallback(false), [src, fallbackSrc]);

  React.useEffect(() => {
    if (!displaySrc) setStatus("error");
    else if (imageRef.current?.complete) {
      if (imageRef.current.naturalWidth > 0) setStatus("loaded");
      else fail();
    } else setStatus("loading");
  }, [displaySrc, fallbackSrc, usingFallback]);

  return (
    <div
      data-slot="image-frame"
      data-ratio={ratio === null ? "none" : ratio ?? "square"}
      data-status={status}
      className={cn(imageFrameVariants({ ratio }), className)}
      {...props}
    >
      {}
      {status === "loading" && (
        <div
          data-slot="image-frame-loading"
          className="absolute vp-surfaces-inset-0 vp-surfaces-bg-secondary vp-surfaces-animate-pulse"
        />
      )}

      {}
      {status === "error" && (
        <div
          data-slot="image-frame-error"
          className="absolute vp-surfaces-inset-0 flex flex-col items-center justify-center vp-surfaces-gap-var-component-image-frame-gap-8"
        >
          <ImageOff
            data-slot="image-frame-error-icon"
            className="vp-surfaces-text-foreground-secondary"
          />
          <span
            data-slot="image-frame-error-label"
            className="vp-surfaces-text-xs vp-surfaces-font-normal vp-surfaces-text-foreground-secondary"
          >
            Không tải được ảnh
          </span>
        </div>
      )}

      {}
      {displaySrc && status !== "error" && (
        <img
          data-slot="image-frame-image"
          ref={imageRef}
          src={displaySrc}
          alt={alt}
          onLoad={() => setStatus("loaded")}
          onError={fail}
          className={cn(
            "absolute vp-surfaces-inset-0 vp-surfaces-w-full vp-surfaces-h-full object-cover",
            status === "loading" && "opacity-0"
          )}
        />
      )}
    </div>
  );
}

ImageFrame.displayName = "VSP_ImageFrame";

export { ImageFrame, imageFrameVariants };

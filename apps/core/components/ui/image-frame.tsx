/* Prototype compatibility; see the matching Batch C component spec. */
"use client";

import * as React from "react";
import "@vsp/design-system/components/ui/surfaces.css";
import {
  ImageFrame as DlsImageFrame,
  imageFrameVariants,
} from "@vsp/design-system/components/composite/image-frame/image-frame";

type Ratio =
  | "1:1"
  | "1:2"
  | "9:16"
  | "2:3"
  | "3:4"
  | "4:5"
  | "5:4"
  | "4:3"
  | "3:2"
  | "16:9"
  | "2:1"
  | "3:1"
  | "4:1"
  | "square"
  | "wide"
  | "tall";

const DLS_RATIO: Partial<Record<Ratio, "square" | "wide" | "tall">> = {
  square: "square",
  "1:1": "square",
  wide: "wide",
  "16:9": "wide",
  tall: "tall",
  "3:4": "tall",
};

const EXTRA_RATIO: Partial<Record<Ratio, string>> = {
  "1:2": "vp-surfaces-aspect-1-2",
  "9:16": "vp-surfaces-aspect-9-16",
  "2:3": "vp-surfaces-aspect-2-3",
  "4:5": "vp-surfaces-aspect-4-5",
  "5:4": "vp-surfaces-aspect-5-4",
  "4:3": "vp-surfaces-aspect-4-3",
  "3:2": "vp-surfaces-aspect-3-2",
  "2:1": "vp-surfaces-aspect-2-1",
  "3:1": "vp-surfaces-aspect-3-1",
  "4:1": "vp-surfaces-aspect-4-1",
};

const RADIUS = {
  none: "vp-surfaces-rounded-none",
  "8": "vp-surfaces-rounded-8",
  "14": "",
  "28": "vp-surfaces-rounded-28",
} as const;

export interface ImageFrameProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  src?: string;
  alt?: string;
  ratio?: Ratio | null;
  scaleBy?: "width" | "height" | null;
  radius?: keyof typeof RADIUS | null;
}

function ImageFrameContent({
  ratio,
  scaleBy,
  radius,
  className,
  ...props
}: ImageFrameProps) {
  const frame = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    // Cached images can finish before React attaches onLoad during hydration: replay the browser's result.
    const id = requestAnimationFrame(() => {
      const image = frame.current?.querySelector("img");
      if (image?.complete)
        image.dispatchEvent(
          new Event(image.naturalWidth > 0 ? "load" : "error")
        );
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const r = ratio ?? "square";
  const extra = [
    EXTRA_RATIO[r] ?? "",
    RADIUS[radius ?? "14"],
    scaleBy === "height" ? "h-full w-auto" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {}
      <DlsImageFrame
        data-slot="image-frame"
        {...props}
        {...{ ref: frame }}
        ratio={DLS_RATIO[r]}
        className={extra || undefined}
      />
    </>
  );
}

function ImageFrame(props: ImageFrameProps) {
  // A changed source gets fresh loading/error state without resetting a loaded image.
  return (
    <ImageFrameContent
      data-slot="image-frame-image-frame-2"
      key={props.src}
      {...props}
    />
  );
}

ImageFrame.displayName = "VSP_ImageFrame";

export { ImageFrame, imageFrameVariants };

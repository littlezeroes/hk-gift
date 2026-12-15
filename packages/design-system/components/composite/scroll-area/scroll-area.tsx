/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "../../ui/surfaces.css";
import { ScrollArea as ScrollAreaPrimitive } from "radix-ui";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createSurfaceClassNames } from "../../ui/surface-classes";
const cn = createSurfaceClassNames(mergeClasses);

function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  return (
    <ScrollAreaPrimitive.Root
      data-slot="scroll-area"
      className={cn("relative", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className="vp-surfaces-size-full vp-surfaces-rounded-inherit vp-surfaces-transition-color-box-shadow outline-none vp-surfaces-focus-visible-ring-3px vp-surfaces-focus-visible-ring-ring-50 vp-surfaces-focus-visible-outline-1"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar data-slot="scroll-area" />
      <ScrollAreaPrimitive.Corner data-slot="scroll-area-scroll-area-2" />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        "flex touch-none vp-surfaces-p-px vp-surfaces-transition-colors select-none",
        orientation === "vertical" &&
          "vp-surfaces-h-full vp-surfaces-w-2-5 vp-surfaces-border-l vp-surfaces-border-l-transparent",
        orientation === "horizontal" &&
          "vp-surfaces-h-2-5 flex-col vp-surfaces-border-t vp-surfaces-border-t-transparent",
        className
      )}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        data-slot="scroll-area-thumb"
        className="relative flex-1 vp-surfaces-rounded-full vp-surfaces-bg-border"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  );
}

export { ScrollArea, ScrollBar };

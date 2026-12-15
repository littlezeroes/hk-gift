/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import { spacing } from "../../../../tokens/generated/tokens";
import "../../ui/surfaces.css";
import { Popover as PopoverPrimitive } from "radix-ui";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createSurfaceClassNames } from "../../ui/surface-classes";
const cn = createSurfaceClassNames(mergeClasses);

function Popover({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

function PopoverTrigger({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

function PopoverContent({
  className,
  align = "center",
  sideOffset = spacing["space-inline-xs"],
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 vp-surfaces-w-72 origin-(--radix-popover-content-transform-origin) vp-surfaces-rounded-md vp-surfaces-border vp-surfaces-bg-popover vp-surfaces-p-4 vp-surfaces-text-popover-foreground vp-surfaces-shadow-md outline-hidden vp-surfaces-data-side-bottom-slide-in-from-top-2 vp-surfaces-data-side-left-slide-in-from-right-2 vp-surfaces-data-side-right-slide-in-from-left-2 vp-surfaces-data-side-top-slide-in-from-bottom-2 vp-surfaces-data-state-closed-animate-out vp-surfaces-data-state-closed-fade-out-0 vp-surfaces-data-state-closed-zoom-out-95 vp-surfaces-data-state-open-animate-in vp-surfaces-data-state-open-fade-in-0 vp-surfaces-data-state-open-zoom-in-95",
          className
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

function PopoverAnchor({
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

function PopoverHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="popover-header"
      className={cn(
        "flex flex-col vp-surfaces-gap-1 vp-surfaces-text-sm",
        className
      )}
      {...props}
    />
  );
}

function PopoverTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <div
      data-slot="popover-title"
      className={cn("vp-surfaces-font-medium", className)}
      {...props}
    />
  );
}

function PopoverDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="popover-description"
      className={cn("vp-surfaces-text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverAnchor,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
};

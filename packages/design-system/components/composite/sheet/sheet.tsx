/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import { SheetHeader } from "../sheet-header/sheet-header";
import "./sheet.css";
import { XIcon } from "../../base/icon/icon";
import { Dialog as SheetPrimitive } from "radix-ui";

import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createSurfaceClassNames } from "../../ui/surface-classes";
const cn = createSurfaceClassNames(mergeClasses);

interface SheetRootProps extends React.ComponentProps<typeof SheetPrimitive.Root> {
  /** Controls whether the modal is open. */
  open?: boolean;
  /** Sets its initial uncontrolled visibility. */
  defaultOpen?: boolean;
  /** Receives modal visibility changes. */
  onOpenChange?: (open: boolean) => void;
  /** Enables modal focus and interaction behavior. */
  modal?: boolean;
}

type SheetPartProps = {
  /** Preserves inherited primitive class hooks. */
  className?: string;
  /** Passes through existing primitive compatibility styles. */
  style?: React.CSSProperties;
  /** Supplies composed sheet content. */
  children?: React.ReactNode;
};

/** Root props control visibility, initial visibility, change callbacks, modality and children. */
function Sheet({ ...props }: SheetRootProps) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

/** Trigger props forward its content, class hooks and native button behavior. */
function SheetTrigger({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

/** Close props forward its content, class hooks and native button behavior. */
function SheetClose({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

/** Portal props forward its container, mount behavior and children. */
function SheetPortal({
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "vp-sheet-overlay fixed vp-surfaces-inset-0 z-50 vp-surfaces-bg-var-vsp-colors-backgroundcontextualoverlay vp-surfaces-data-state-closed-animate-out vp-surfaces-data-state-closed-fade-out-0 vp-surfaces-data-state-open-animate-in vp-surfaces-data-state-open-fade-in-0",
        className
      )}
      {...props}
    />
  );
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & SheetPartProps & {
  /** Chooses the edge from which the content enters. */
  side?: "top" | "right" | "bottom" | "left";
  /** Shows the built-in dismiss control. */
  showCloseButton?: boolean;
}) {
  return (
    <SheetPortal>
      <SheetOverlay data-slot="sheet" />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col vp-surfaces-gap-4 vp-surfaces-bg-background vp-surfaces-shadow-lg vp-surfaces-transition vp-surfaces-ease-in-out vp-surfaces-data-state-closed-animate-out vp-surfaces-data-state-closed-duration-300 vp-surfaces-data-state-open-animate-in vp-surfaces-data-state-open-duration-500",
          side === "right" &&
            "vp-surfaces-inset-y-0 vp-surfaces-right-0 vp-surfaces-h-full vp-surfaces-w-3-4 vp-surfaces-border-l vp-surfaces-data-state-closed-slide-out-to-right vp-surfaces-data-state-open-slide-in-from-right vp-surfaces-sm-max-w-sm",
          side === "left" &&
            "vp-surfaces-inset-y-0 vp-surfaces-left-0 vp-surfaces-h-full vp-surfaces-w-3-4 vp-surfaces-border-r vp-surfaces-data-state-closed-slide-out-to-left vp-surfaces-data-state-open-slide-in-from-left vp-surfaces-sm-max-w-sm",
          side === "top" &&
            "vp-surfaces-inset-x-0 vp-surfaces-top-0 vp-surfaces-h-auto vp-surfaces-border-b vp-surfaces-data-state-closed-slide-out-to-top vp-surfaces-data-state-open-slide-in-from-top",
          side === "bottom" &&
            "vp-surfaces-inset-x-0 vp-surfaces-bottom-0 vp-surfaces-h-auto vp-surfaces-border-t vp-surfaces-data-state-closed-slide-out-to-bottom vp-surfaces-data-state-open-slide-in-from-bottom",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close-button"
            className="absolute vp-surfaces-top-4 vp-surfaces-right-4 vp-surfaces-rounded-xs opacity-70 vp-surfaces-ring-offset-background vp-surfaces-transition-opacity hover:opacity-100 vp-surfaces-focus-ring-2 vp-surfaces-focus-ring-ring vp-surfaces-focus-ring-offset-2 focus:outline-hidden disabled:pointer-events-none vp-surfaces-data-state-open-bg-secondary"
          >
            <XIcon
              data-slot="sheet-close-icon"
              className="vp-surfaces-size-4"
            />
            <span
              data-slot="sheet-close-label"
              className="vp-surfaces-sr-only"
            >
              Close
            </span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  );
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn(
        "vp-surfaces-mt-auto flex flex-col vp-surfaces-gap-2 vp-surfaces-p-4",
        className
      )}
      {...props}
    />
  );
}

function SheetTitle({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "vp-surfaces-font-semibold vp-surfaces-text-foreground",
        className
      )}
      {...props}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn(
        "vp-surfaces-text-sm vp-surfaces-text-muted-foreground",
        className
      )}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};

/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "./bottom-sheet.css";
import { useReadOnlyPreview } from "../preview-context/preview-context";
import { Dialog as Modal } from "radix-ui";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createSurfaceClassNames } from "../../ui/surface-classes";
const cn = createSurfaceClassNames(mergeClasses);

export interface BottomSheetProps {
  /** Controls whether the modal sheet is open. */
  open?: boolean;
  /** Called when the modal requests dismissal. */
  onClose?: () => void;
  /** Scrollable sheet content. */
  children?: React.ReactNode;
  /** Compatibility classes for the panel. */
  className?: string;
  /** Optional fixed header content. */
  header?: React.ReactNode;
  /** Optional fixed footer content. */
  footer?: React.ReactNode;
  /** Compatibility classes for the scrollable content slot. */
  contentClassName?: string;
  /** Stacking layer shared by overlay and panel. */
  layer?: number;

  /** Shows the grabber region when true. */
  showGrabber?: boolean;
  /** Accessible sheet title. */
  "aria-label"?: string;
}

function StaticSheetContent({
  onOpenAutoFocus: _open,
  onCloseAutoFocus: _close,
  ...props
}: React.ComponentProps<typeof Modal.Content>) {
  return (
    <div data-slot="bottom-sheet" {...props} role="dialog" data-state="open" />
  );
}

function BottomSheet({
  open,
  onClose,
  children,
  className,
  header,
  footer,
  contentClassName,
  layer = 50,
  showGrabber = true,
  "aria-label": label = "Options",
}: BottomSheetProps) {
  const readOnly = useReadOnlyPreview();
  const trigger = React.useRef<HTMLElement | null>(null);
  const Portal = readOnly ? React.Fragment : Modal.Portal;
  const Overlay = readOnly ? "div" : Modal.Overlay;
  const Content = readOnly ? StaticSheetContent : Modal.Content;
  if (readOnly && !open) return null;
  return (
    <Modal.Root
      modal={!readOnly}
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose?.();
      }}
    >
      <Portal>
        <Overlay
          data-slot="bottom-sheet-overlay"
          className="vp-bottom-sheet-overlay fixed vp-surfaces-inset-0 z-50 vp-surfaces-bg-overlay"
          data-layer={layer}
          /* 02/12: CSS attr(data-layer type(<number>)) không được trình duyệt hiện tại hỗ trợ → rơi về z-50, sheet nằm dưới ví (z 80). Gán thẳng. */
          style={{ zIndex: layer }}
        />
        <Content
          data-slot="bottom-sheet"
          aria-describedby={undefined}
          data-layer={layer}
          style={{ zIndex: layer }}
          onOpenAutoFocus={(event) => {
            trigger.current = document.activeElement as HTMLElement;

            event.preventDefault();
            const panel = event.currentTarget as HTMLElement | null;
            if (panel) {
              panel.focus({ preventScroll: true });
            }
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger.current?.focus();
          }}
          className={cn(
            "vp-bottom-sheet fixed vp-surfaces-inset-x-0 vp-surfaces-bottom-0 z-50 vp-surfaces-w-full vp-surfaces-max-h-790px vp-surfaces-bg-background vp-surfaces-rounded-tl-28px vp-surfaces-rounded-tr-28px flex flex-col items-center overflow-hidden",
            className
          )}
        >
          <Modal.Title
            data-slot="bottom-sheet-title"
            className="vp-surfaces-sr-only"
          >
            {label}
          </Modal.Title>
          {}
          <div
            data-slot="bottom-sheet-grabber"
            hidden={!showGrabber}
            className="vp-surfaces-w-full flex justify-center vp-surfaces-py-var-component-bottom-sheet-py-8"
          >
            <div
              data-slot="bottom-sheet-handle"
              className="vp-surfaces-w-9 vp-surfaces-h-var-component-bottom-sheet-h-6 vp-surfaces-rounded-full vp-surfaces-bg-var-vsp-colors-backgroundsurfacetertiary"
            />
          </div>

          {header && (
            <div
              data-slot="bottom-sheet-header"
              className="vp-surfaces-w-full shrink-0"
            >
              {header}
            </div>
          )}
          {}
          <div
            data-slot="bottom-sheet-content"
            className={cn(
              "vp-surfaces-w-full vp-surfaces-min-h-0 flex-1 overflow-y-auto vp-surfaces-px-var-component-bottom-sheet-px-22 vp-surfaces-pb-4",
              contentClassName
            )}
          >
            {children}
          </div>

          {footer && (
            <div
              data-slot="bottom-sheet-footer"
              className="vp-surfaces-w-full shrink-0"
            >
              {footer}
            </div>
          )}
          {}
          <div
            data-slot="bottom-sheet-home"
            className="vp-surfaces-w-full vp-surfaces-h-var-component-bottom-sheet-h-21 flex items-end justify-center vp-surfaces-pb-var-component-bottom-sheet-pb-4"
          >
            <div
              data-slot="bottom-sheet-home-bar"
              className="vp-surfaces-w-var-component-bottom-sheet-w-139 vp-surfaces-h-var-component-bottom-sheet-h-5 vp-surfaces-rounded-full vp-surfaces-bg-foreground"
            />
          </div>
        </Content>
      </Portal>
    </Modal.Root>
  );
}

BottomSheet.displayName = "bottomSheet";

export { BottomSheet };

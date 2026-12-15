/* Web implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft02Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { Text } from "../../base/text/text";
import "../../ui/surfaces.css";
import "./sheet-header.css";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createSurfaceClassNames } from "../../ui/surface-classes";

const cn = createSurfaceClassNames(mergeClasses);

export interface SheetHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Select a grabber-only or full navigation header; omit for the edge-sheet container. */
  type?: "onlyGrabber" | "full";
  /** Centred title for the full header. */
  title?: string;
  /** Show the grabber in the full header. */
  grabber?: boolean;
  /** Select the leading action. */
  leftIcon?: "back" | "close" | "none";
  /** Handle the leading action. */
  onLeftPress?: () => void;
  /** Show and handle the trailing close action. */
  onClose?: () => void;
}

export function SheetHeader({ type, title, grabber = false, leftIcon = "back", onLeftPress, onClose, className, ...props }: SheetHeaderProps) {
  if (!type) {
    return <div data-slot="sheet-header" className={cn("flex flex-col vp-surfaces-gap-1-5 vp-surfaces-p-4", className)} {...props} />;
  }

  const handle = <span data-slot="sheet-header-grabber" aria-hidden="true" />;
  if (type === "onlyGrabber") {
    return <div data-slot="sheet-header" data-type="onlyGrabber" className={className} aria-hidden="true" {...props}>{handle}</div>;
  }
  return (
    <div data-slot="sheet-header" data-type="full" className={className} {...props}>
      <div data-slot="sheet-header-grabber-frame">{grabber && handle}</div>
      <div data-slot="sheet-header-navigation">
        <div data-slot="sheet-header-row">
          {title && <div data-slot="sheet-header-title-box"><Text as="h2" variant="titleM" data-slot="sheet-header-title">{title}</Text></div>}
          {leftIcon === "none" ? <span /> : <button data-slot="sheet-header-action" type="button" aria-label={leftIcon === "back" ? "Back" : "Close"} disabled={!onLeftPress} onClick={onLeftPress}><HugeiconsIcon data-slot="sheet-header-icon" icon={leftIcon === "back" ? ArrowLeft02Icon : Cancel01Icon} aria-hidden="true" /></button>}
          {onClose && <button data-slot="sheet-header-action" data-trailing type="button" aria-label="Close" onClick={onClose}><HugeiconsIcon data-slot="sheet-header-icon" icon={Cancel01Icon} aria-hidden="true" /></button>}
        </div>
      </div>
    </div>
  );
}

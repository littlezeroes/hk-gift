import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "@vsp/design-system/lib/utils";
import { Cancel16OutlineIcon, CancelCircleSharpSolidIcon, CheckmarkCircle02SolidIcon, InformationCircleSolidIcon } from "../../base/icons-solid/icons-solid";
import { TextButton } from "../../base/text-button/text-button";
import "./toast-bar.css";

export const toastBarVariants = cva("vp-toast-bar", {
  variants: { type: { default: null, error: null, success: null } },
  defaultVariants: { type: "default" }
});
const statusIcons = { default: InformationCircleSolidIcon, error: CancelCircleSharpSolidIcon, success: CheckmarkCircle02SolidIcon };

export interface ToastBarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toastBarVariants> {
  /** Optional leading status artwork. */
  icon?: React.ReactNode;

  /** Optional status heading. */
  title?: string;

  /** Optional message copy. */
  body?: string;

  /** Shows an inline action with this label. */
  actionLabel?: string;
  /** Called when the inline action is activated. */
  onAction?: () => void;

  /** Shows the dismiss button and handles activation. */
  onClose?: () => void;
}

export function ToastBar({ type: suppliedType, icon, title, body, actionLabel, onAction, onClose,
  className, role = "status", ...props }: ToastBarProps) {
  const type = suppliedType ?? "default";
  return <div {...props} data-slot="toast-bar" data-type={type} role={role} className={cn(toastBarVariants({type}), className)}>
    {icon !== null && <span data-slot="toast-bar-icon-frame"><span data-slot="toast-bar-icon">
      {icon === undefined ? <HugeiconsIcon icon={statusIcons[type]} size="var(--vp-size-icon-md)" aria-hidden="true" /> : icon}
    </span></span>}
    <div data-slot="toast-bar-content">
      {title && <span data-slot="toast-bar-title">{title}</span>}
      {body && <span data-slot="toast-bar-body">{body}</span>}
      {actionLabel && <div data-slot="toast-bar-action"><TextButton size={20} variant="success" label={actionLabel} onClick={onAction} /></div>}
    </div>
    {onClose && <button data-slot="toast-bar-close" type="button" aria-label="Dismiss" onClick={onClose}>
      <HugeiconsIcon data-slot="toast-bar-close-glyph" icon={Cancel16OutlineIcon} size="var(--vp-size-icon-sm)" aria-hidden="true" />
    </button>}
  </div>;
}

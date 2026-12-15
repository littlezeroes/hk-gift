/* Web implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { HugeiconsIcon } from "@hugeicons/react";
import { InformationCircleIcon } from "@hugeicons/core-free-icons";
import { TextButton } from "../../base/text-button/text-button";
import { cn } from "@vsp/design-system/lib/utils";
import "./inform-message.css";

const informMessageVariants = cva("vp-inform-message", {
  variants: { hierarchy: { secondary: "", primary: "", warning: "", success: "", error: "", outline: "" } },
  defaultVariants: { hierarchy: "secondary" },
});

export interface InformMessageProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof informMessageVariants> {
  presentation?: "control" | "wallet" | "club" | "payment";
  /** Replaces the default information icon; null hides it. */
  icon?: React.ReactNode;
  /** Contextual information content. */
  body: React.ReactNode;
  /** Optional inline action label. */
  actionLabel?: string;
  /** Called when the inline action is activated. */
  onAction?: () => void;
}

const nativeClasses = {
  club: cva("vp-native-message vp-club-message", { variants: { hierarchy: { primary: "vp-club-message-info", secondary: "bg-secondary dark:bg-muted", warning: "", success: "", error: "", outline: "vp-message-outline" } }, defaultVariants: { hierarchy: "secondary" } }),
  payment: cva("vp-native-message vp-payment-message", { variants: { hierarchy: { primary: "bg-info-subtle", secondary: "bg-secondary", warning: "bg-warning-subtle", success: "bg-success-subtle", error: "bg-danger-subtle", outline: "vp-message-outline" } }, defaultVariants: { hierarchy: "secondary" } }),
};

function InformMessage({ hierarchy, presentation = "control", icon,
  body, actionLabel, onAction, className, ...props }: InformMessageProps) {
  if (presentation === "club" || presentation === "payment") {
    const club = presentation === "club";
    const contentInk = !club && hierarchy === "error" ? "text-foreground-danger" : "text-foreground";
    return <div className={cn(nativeClasses[presentation]({ hierarchy }), className)} {...props}>
      {icon && (club
        ? <div className="vp-native-message-icon-frame"><span className="vp-native-message-club-icon text-foreground">{icon}</span></div>
        : <span className={cn("vp-native-message-payment-icon", contentInk)}>{icon}</span>)}
      <div data-slot="inform-message-content">
        <span className={cn(club ? "text-sm font-normal leading-5" : "typo-body-s", contentInk)}>{body}</span>
        {actionLabel && <button type="button" onClick={onAction} className={cn("shrink-0 focus-visible:outline-none focus-visible:underline", club ? "text-sm font-semibold leading-5 text-success" : "typo-title-xs text-foreground-brand")}>{actionLabel}</button>}
      </div>
    </div>;
  }
  const glyph = icon === undefined ? <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={1.5} /> : icon;
  return (
    <div {...props} data-message-surface={presentation === "wallet" ? presentation : undefined} data-slot="inform-message" data-hierarchy={hierarchy ?? "secondary"}
      className={cn(informMessageVariants({ hierarchy }), className)}>
      {glyph && <div data-slot="inform-message-icon-frame">
        <span data-slot="inform-message-icon" aria-hidden="true">{glyph}</span>
      </div>}
      <div data-slot="inform-message-content">
        <span data-slot="inform-message-body">{body}</span>
        {actionLabel && <div data-slot="inform-message-action">
          <TextButton size={20} label={actionLabel} onClick={onAction} />
        </div>}
      </div>
    </div>
  );
}
InformMessage.displayName = "InformMessage";
export { InformMessage, informMessageVariants };
export function WalletInformMessage(props: InformMessageProps) { return <InformMessage {...props} presentation="wallet" />; }
export function ClubInformMessage(props: InformMessageProps) { return <InformMessage {...props} presentation="club" />; }
export function PaymentInformMessage(props: InformMessageProps) { return <InformMessage {...props} presentation="payment" />; }
export const clubInformMessageVariants = nativeClasses.club;
export const paymentInformMessageVariants = nativeClasses.payment;

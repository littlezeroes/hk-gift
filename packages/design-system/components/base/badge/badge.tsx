/** badge review implementation; contract: ./spec.json (ARCHITECTURE §4). */
import "./badge.css";
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@vsp/design-system/lib/utils";

const badgeVariants = cva(
  "vp-badge-layout",
  {
    variants: {
      surface: { club: "vp-badge-club", payment: "vp-badge-payment" },
      variant: {
        default: "vp-badge-default",
        success: "vp-badge-success",
        warning: "vp-badge-warning",
        danger: "vp-badge-danger",
        info: "vp-badge-info",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

const dotColorMap: Record<string, string> = {
  default: "vp-badge-bg-foreground",
  success: "vp-badge-success-dot",
  warning: "vp-badge-warning-dot",
  danger: "vp-badge-danger-dot",
  info: "vp-badge-info-dot",
};

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Adds a leading status dot. */
  dot?: boolean;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    { className, variant = "default", surface, dot = false, children, ...props },
    ref
  ) => {
    return (
      <span
        data-slot="badge"
        ref={ref}
        className={cn(badgeVariants({ variant, surface }), className)}
        {...props}
      >
        {dot && (
          <span
            data-slot="badge-dot"
            className={cn(
              "vp-badge-dot-layout",
              dotColorMap[variant ?? "default"]
            )}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = "VSP_Badge";

const badgeIndicatorVariants = cva(
  "vp-badge-indicator-layout",
  {
    variants: {
      type: {
        label: "vp-badge-indicator-label",
        number:
          "vp-badge-indicator-number",
        dot: "vp-badge-indicator-dot",
      },
      outline: {
        true: "vp-badge-indicator-outline",
        false: "",
      },
    },
    defaultVariants: {
      type: "dot",
      outline: false,
    },
  }
);

export interface BadgeIndicatorProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeIndicatorVariants> {
  /** Selects label, number or dot content. */
  type?: "label" | "number" | "dot" | null;
  /** Adds the on-surface outline ring. */
  outline?: boolean | null;
}

const BadgeIndicator = React.forwardRef<HTMLSpanElement, BadgeIndicatorProps>(
  ({ className, type = "dot", outline, children, ...props }, ref) => (
    <span
      data-slot="badge-indicator"
      ref={ref}
      className={cn(badgeIndicatorVariants({ type, outline }), className)}
      {...props}
    >
      {type === "dot" ? null : children}
    </span>
  )
);

BadgeIndicator.displayName = "VSP_BadgeIndicator";

export interface DestinationBadgeProps extends React.ComponentPropsWithRef<"span"> {
  /** Distinguishes an in-wallet transfer from a bank account transfer. */
  destination: "wallet" | "bank";
  /** Matches a result row, a detected account, or the search hint. */
  presentation?: "compact" | "detected" | "hint";
}

function DestinationBadge({
  destination,
  presentation = "compact",
  ...props
}: DestinationBadgeProps) {
  return <span {...props} data-slot="badge-destination" data-destination={destination} data-presentation={presentation} />;
}

export { Badge, badgeVariants, BadgeIndicator, badgeIndicatorVariants, DestinationBadge };

export const ClubBadge = React.forwardRef<HTMLSpanElement, BadgeProps>((props, ref) => <Badge {...props} ref={ref} surface="club" />);
export const PaymentBadge = React.forwardRef<HTMLSpanElement, BadgeProps>((props, ref) => <Badge {...props} ref={ref} surface="payment" />);
export const clubBadgeVariants = (props?: Parameters<typeof badgeVariants>[0]) => badgeVariants({ ...props, surface: "club" });
export const paymentBadgeVariants = (props?: Parameters<typeof badgeVariants>[0]) => badgeVariants({ ...props, surface: "payment" });

export const PaymentBadgeIndicator = React.forwardRef<HTMLSpanElement, BadgeIndicatorProps>(
  ({ className, ...props }, ref) => <BadgeIndicator {...props} ref={ref} className={cn("vp-badge-payment", className)} />
);
export const paymentBadgeIndicatorVariants = (props?: Parameters<typeof badgeIndicatorVariants>[0]) => cn("vp-badge-payment", badgeIndicatorVariants(props));
ClubBadge.displayName = "ClubBadge";
PaymentBadge.displayName = "PaymentBadge";
PaymentBadgeIndicator.displayName = "PaymentBadgeIndicator";

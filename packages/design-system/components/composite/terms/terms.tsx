"use client";
/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import * as React from "react";
import "./terms.css";
import { Checkbox } from "../../base/checkbox/checkbox";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createProductClassNames } from "../../ui/product-classes";
const cn = createProductClassNames(mergeClasses);

/* Shipped Terms presentation; see the canonical terms/spec.json contract. */

export interface TermsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Terms copy and caller-owned links. */
  children: React.ReactNode;
  /** Select the fixed-bottom link and checkbox presentation. */
  variant?: "default" | "fixed-bottom" | null;
  /** Show checkbox variant */
  withCheckbox?: boolean;
  /** Checkbox checked state */
  checked?: boolean;
  /** Checkbox change handler */
  onChange?: (checked: boolean) => void;
}

function Terms({
  children,
  variant,
  withCheckbox = false,
  checked,
  onChange,
  className,
  ...props
}: TermsProps) {
  if (withCheckbox) {
    return (
      <div
        data-slot="terms"
        data-with-checkbox
        data-variant={variant || undefined}
        className={cn("vp-terms flex items-start vp-product-gap-3", className)}
        {...props}
      >
        <Checkbox
          checked={checked}
          onChange={onChange}
          className="vp-terms-checkbox vp-product-mt-2px shrink-0"
        />
        <div
          data-slot="terms-content"
          className="vp-product-text-xs vp-product-font-normal vp-product-leading-5 vp-product-text-foreground-secondary vp-product--a-text-foreground vp-product--a-font-medium vp-product--a-no-underline"
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      data-slot="terms"
      data-variant={variant || undefined}
      className={cn(
        "vp-terms vp-product-text-xs vp-product-font-normal vp-product-leading-5 vp-product-text-foreground-secondary",
        "vp-product--a-text-foreground vp-product--a-font-medium vp-product--a-no-underline",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

Terms.displayName = "VSP_Terms";

/** Returns the class for the fixed-bottom link presentation. */
export const termsVariants = ({
  variant,
}: { variant?: "default" | "fixed-bottom" | null } = {}) =>
  variant === "fixed-bottom" ? "vp-terms-fixed-bottom" : "";

export interface TermsGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

function TermsGroup({ children, className, ...props }: TermsGroupProps) {
  return (
    <div data-slot="terms-div" className={cn("vp-terms-group", className)} {...props}>
      {children}
    </div>
  );
}

TermsGroup.displayName = "VSP_TermsGroup";

export { Terms, TermsGroup };

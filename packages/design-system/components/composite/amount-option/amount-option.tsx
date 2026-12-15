/* Web build of AmountOption; contract: ./spec.json (ARCHITECTURE §4). Decisions DS-20261201-01, DS-20261201-02. */

"use client";

import * as React from "react";
import "./amount-option.css";
import { cn } from "@vsp/design-system/lib/utils";

export interface AmountOptionProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Main line: the denomination ("50.000đ") or the package volume ("7GB"). */
  label: React.ReactNode;
  /** Optional second line under the label, e.g. the package price. */
  caption?: React.ReactNode;
  /** Selected state: white fill, strong blue outline and corner check, subtle shadow. */
  selected?: boolean;
}

/** One cell of a fixed denomination / package grid. The caller owns the grid and the selection state. */
const AmountOption = React.forwardRef<HTMLButtonElement, AmountOptionProps>(
  ({ label, caption, selected = false, className, ...props }, ref) => (
    <button
      {...props}
      ref={ref}
      type="button"
      aria-pressed={selected}
      data-slot="amount-option"
      data-selected={selected || undefined}
      className={cn("vp-amount-option", className)}
    >
      <span data-slot="amount-option-label" className="vp-amount-option-label">{label}</span>
      {caption != null && (
        <span data-slot="amount-option-caption" className="vp-amount-option-caption">{caption}</span>
      )}
      {selected && (
        <span data-slot="amount-option-indicator" aria-hidden="true" className="vp-amount-option-indicator">
          <img
            data-slot="amount-option-check-glyph"
            src={new URL("../../ui/assets/select-box-check.svg", import.meta.url).href}
            alt=""
            width={7.60004}
            height={6.60004}
            className="vp-amount-option-check-glyph"
          />
        </span>
      )}
    </button>
  )
);

AmountOption.displayName = "VSP_AmountOption";

export { AmountOption };

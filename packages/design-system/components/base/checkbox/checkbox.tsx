"use client";

/** Checkbox review implementation; contract: ./spec.json (ARCHITECTURE §4). */
import * as React from "react";
import "./checkbox.css";

export interface CheckboxProps {
  /** Controlled selected state; otherwise internal state is used. */
  checked?: boolean;
  /** Sets the initial uncontrolled selection. */
  defaultChecked?: boolean;
  /** Shows the mixed selection mark. */
  indeterminate?: boolean;
  /** Disables selection changes. */
  disabled?: boolean;
  /** Uses the stronger unchecked outline. */
  highContrast?: boolean;
  /** Selection change callback. */
  onChange?: (checked: boolean) => void;
  /** Compatibility only; new callers use the semantic contract. */
  className?: string;
  /** DOM control identity. */
  id?: string;
  /** Accessible control name. */
  "aria-label"?: string;
}

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  function Checkbox(
    {
      checked: controlled,
      defaultChecked = false,
      indeterminate = false,
      disabled = false,
      highContrast = false,
      onChange,
      className,
      id,
      "aria-label": label,
    },
    ref
  ) {
    const [internal, setInternal] = React.useState(defaultChecked);
    const checked = controlled ?? internal;
    const active = checked || indeterminate;
    return (
      <button
        ref={ref}
        type="button"
        role="checkbox"
        id={id}
        data-slot="checkbox"
        data-active={active || undefined}
        data-high-contrast={highContrast || undefined}
        aria-label={label}
        aria-checked={indeterminate ? "mixed" : checked}
        disabled={disabled}
        className={"vsp-selection vp-checkbox " + (className || "")}
        onClick={() => {
          const next = !checked;
          setInternal(next);
          onChange?.(next);
        }}
      >
        {/* Box is CSS (not SVG rx) so SmoothCornersProvider can apply the 60% corner profile. */}
        <span
          data-slot="checkbox-box"
          aria-hidden="true"
          className="vp-checkbox-box"
        />
        {active && (
          <svg
            data-slot="checkbox-glyph"
            aria-hidden="true"
            className="vsp-selection-glyph"
            viewBox="0 0 24 24"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              vectorEffect="non-scaling-stroke"
              d={indeterminate ? "M20 12L4 12" : "M5 14L8.5 17.5L19 6.5"}
            />
          </svg>
        )}
      </button>
    );
  }
);

/* Web implementation; see spec.json. ARCHITECTURE §4. */

"use client";

import * as React from "react";
import "./select-box.css";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";

const cn = createInputClassNames(mergeClasses);

export interface SelectBoxProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  /** Seat map cells use the same selection semantics with a compact appearance. */
  appearance?: "card" | "seat";
  /** compact: fills its grid cell with the small inline padding — option grids (denominations, data packages). */
  density?: "regular" | "compact";
  /** Controlled selected state. */
  selected?: boolean;
  /** Initial selected state when uncontrolled. */
  defaultSelected?: boolean;
  /** Receives the toggled selected state. */
  onSelectedChange?: (selected: boolean) => void;
}

const RADIUS_TOKEN = /(?:^|\s)rounded-(?:3|8|10|12|14|16|28|36)(?=\s|$)/;

const SelectBox = React.forwardRef<HTMLButtonElement, SelectBoxProps>(
  (
    {
      selected: controlled,
      appearance = "card",
      density = "regular",
      defaultSelected = false,
      onSelectedChange,
      disabled,
      children,
      className,
      onClick,
      ...props
    },
    ref
  ) => {
    const [internal, setInternal] = React.useState(defaultSelected);
    const selected = controlled ?? internal;

    return (
      <button
        {...props}
        ref={ref}
        type="button"
        disabled={disabled}
        aria-pressed={selected}
        data-slot="select-box"
        data-selected={selected || undefined}
        data-appearance={appearance === "seat" ? appearance : undefined}
        data-density={appearance === "card" && density === "compact" ? density : undefined}
        className={appearance === "seat" ? cn("vp-seat-option", className) : cn(
          "vp-select-box vp-inputs-w-150px vp-inputs-px-24px vp-inputs-py-12px items-center",
          !(typeof className === "string" && RADIUS_TOKEN.test(className)) && "vp-inputs-rounded-16",
          className
        )}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented || disabled) return;
          setInternal(!selected);
          onSelectedChange?.(!selected);
        }}
      >
        <span
          className="vp-select-box-content"
          data-slot="select-box-content"
        >
          {children}
        </span>
        {selected && appearance === "card" && (
          <span
            data-slot="select-box-content"
            aria-hidden="true"
            className="vp-select-box-indicator"
          >
            <img
              data-slot="select-box-check-glyph"
              src={
                new URL("../../ui/assets/select-box-check.svg", import.meta.url)
                  .href
              }
              alt=""
              width={7.60004}
              height={6.60004}
              className="vp-select-box-check-glyph"
            />
          </span>
        )}
      </button>
    );
  }
);

SelectBox.displayName = "VSP_SelectBox";

export { SelectBox };

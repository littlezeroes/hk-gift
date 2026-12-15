/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "./dropdown.css";
import { ChevronDown, Check } from "../../base/icon/icon";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";

const cn = createInputClassNames(mergeClasses);

export interface DropdownOption {
  /** Caption above the selected value. */
  label: string;
  /** Controlled selected option value. */
  value: string;
}

export interface DropdownProps {
  /** Caption above the selected value. */
  label?: string;

  /** Available label/value choices. */
  options: DropdownOption[];

  /** Controlled selected option value. */
  value?: string;

  /** Receives the selected option value. */
  onChange?: (value: string) => void;

  /** Prompt when no option is selected. */
  placeholder?: string;

  /** Error copy beneath the control. */
  error?: string;

  /** Supporting copy when there is no error. */
  helpText?: string;

  /** Prevents opening and selecting options. */
  disabled?: boolean;

  /** Compatibility classes on the root. */
  className?: string;
}

const Dropdown = React.forwardRef<HTMLDivElement, DropdownProps>(
  (
    {
      label,
      options,
      value,
      onChange,
      placeholder,
      error,
      helpText,
      disabled,
      className,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const containerRef = React.useRef<HTMLDivElement>(null);

    const selectedOption = options.find((o) => o.value === value);

    // Close on outside click
    React.useEffect(() => {
      if (!open) return;
      const handler = (e: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(e.target as Node)
        ) {
          setOpen(false);
        }
      };
      document.addEventListener("mousedown", handler);
      return () => document.removeEventListener("mousedown", handler);
    }, [open]);

    // Close on Escape
    React.useEffect(() => {
      if (!open) return;
      const handler = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("keydown", handler);
      return () => document.removeEventListener("keydown", handler);
    }, [open]);

    return (
      <div
        data-slot="dropdown"
        data-error={!!error || undefined}
        data-disabled={disabled || undefined}
        data-open={open || undefined}
        data-placeholder={!selectedOption || undefined}
        ref={ref}
        className={cn("vp-dropdown", className)}
      >
        <div data-slot="dropdown-container" ref={containerRef}>
          <button
            data-slot="dropdown-trigger"
            type="button"
            disabled={disabled}
            onClick={() => !disabled && setOpen((prev) => !prev)}
            className="vp-dropdown-trigger"
          >
            <div
              data-slot="dropdown-content"
              className="vp-dropdown-content"
            >
              {label && (
                <span
                  data-slot="dropdown-label"
                  className="vp-dropdown-label"
                >
                  {label}
                </span>
              )}
              <span
                data-slot="dropdown-value"
                className="vp-dropdown-value"
              >
                {selectedOption ? selectedOption.label : placeholder}
              </span>
            </div>

            <span
              data-slot="dropdown-indicator"
              className="vp-dropdown-indicator"
            >
              <ChevronDown
                data-slot="dropdown-indicator-glyph"
                
              />
            </span>
          </button>

          {open && (
            <div
              data-slot="dropdown-menu"
              className="vp-dropdown-menu"
            >
              {options.map((option) => {
                const isSelected = option.value === value;
                return (
                  <button
                    data-slot="dropdown-option"
                    data-selected={isSelected || undefined}
                    key={option.value}
                    type="button"
                    onClick={() => {
                      onChange?.(option.value);
                      setOpen(false);
                    }}
                    className="vp-dropdown-option"
                  >
                    <span data-slot="dropdown-option-label" className="vp-dropdown-option-label">
                      {option.label}
                    </span>
                    {isSelected && (
                      <Check
                        data-slot="dropdown-selected-glyph"
                        
                        className="vp-dropdown-selected-glyph"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {(helpText || error) && (
          <p
            data-slot="dropdown-help"
            className="vp-dropdown-help"
          >
            {error ?? helpText}
          </p>
        )}
      </div>
    );
  }
);

Dropdown.displayName = "VSP_Dropdown";

export { Dropdown };

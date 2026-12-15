/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "./date-field.css";
import { Calendar } from "../../base/icon/icon";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";

const cn = createInputClassNames(mergeClasses);

export interface DateFieldProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Caption above the displayed date. */
  label?: string;

  /** Controlled selected date. */
  value?: Date;

  /** Receives the selected date, or undefined when cleared. */
  onChange?: (date: Date | undefined) => void;

  /** Earliest date allowed by the native picker. */
  min?: Date;

  /** Latest date allowed by the native picker. */
  max?: Date;

  /** Error copy replacing help text. */
  error?: string;

  /** Supporting copy below the control. */
  helpText?: string;
  /** Disables the native picker and trigger. */
  disabled?: boolean;

  /** Compatibility classes on the field root. */
  wrapperClassName?: string;
}

function formatDateDisplay(date?: Date): string {
  if (!date) return "";
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function toNativeValue(date?: Date): string {
  if (!date) return "";
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

const DateField = React.forwardRef<HTMLInputElement, DateFieldProps>(
  (
    {
      label,
      value,
      onChange,
      min,
      max,
      error,
      helpText,
      disabled,
      className,
      wrapperClassName,
      ...props
    },
    ref
  ) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [focused, setFocused] = React.useState(false);

    // Merge refs
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const handleNativeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      if (!val) {
        onChange?.(undefined);
        return;
      }
      const parsed = new Date(val + "T00:00:00");
      if (!isNaN(parsed.getTime())) {
        onChange?.(parsed);
      }
    };

    const handleContainerClick = () => {
      if (!disabled) {
        try {
          inputRef.current?.showPicker();
        } catch {
          inputRef.current?.focus();
        }
      }
    };

    return (
      <div
        data-slot="date-field"
        data-error={!!error || undefined}
        data-disabled={disabled || undefined}
        data-focused={focused || undefined}
        data-placeholder={!value || undefined}
        data-field="date-field"
        className={cn("vp-date-field", wrapperClassName)}
        {...props}
      >
        <div
          data-slot="date-field-container"
          role="button"
          tabIndex={-1}
          onClick={handleContainerClick}
          className={cn("vp-date-field-container", className)}
        >
          <div
            data-slot="date-field-content"
            className="vp-date-field-content"
          >
            {label && (
              <span
                data-slot="date-field-label"
                data-field-label
                className="vp-date-field-label"
              >
                {label}
              </span>
            )}
            <span
              data-slot="date-field-value"
              data-field-value
              className="vp-date-field-value"
            >
              {value ? formatDateDisplay(value) : "DD/MM/YYYY"}
            </span>

            <input
              data-slot="date-field-input"
              ref={inputRef}
              type="date"
              value={toNativeValue(value)}
              min={min ? toNativeValue(min) : undefined}
              max={max ? toNativeValue(max) : undefined}
              onChange={handleNativeChange}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              disabled={disabled}
              className="vp-date-field-input"
              tabIndex={-1}
            />
          </div>

          <Calendar
            data-slot="date-field-calendar"
            
            className="vp-date-field-calendar"
          />
        </div>

        {(helpText || error) && (
          <p
            data-slot="date-field-help"
            data-field-help
            
            className="vp-date-field-help"
          >
            {error ?? helpText}
          </p>
        )}
      </div>
    );
  }
);

DateField.displayName = "VSP_DateField";

export { DateField };

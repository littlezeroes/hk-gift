/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "./text-area.css";
import { InputCaret } from "../../base/input-caret/input-caret";
import { useReadOnlyPreview } from "../preview-context/preview-context";
import { cn as mergeClasses } from "@vsp/design-system/lib/utils";
import { createInputClassNames } from "../../ui/input-classes";

const cn = createInputClassNames(mergeClasses);

export interface TextAreaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  /** Caption above the multiline value. */
  label?: string;

  /** Supporting copy below the control. */
  helpText?: string;

  /** Error copy that replaces help text and changes the border. */
  error?: string;

  /** Controlled multiline text. */
  value?: string;

  /** Receives the new text value. */
  onChange?: (value: string) => void;

  /** Native character limit and denominator of the counter. */
  maxLength?: number;

  /** Initial number of visible text rows. */
  rows?: number;

  /** Compatibility classes for the field root. */
  wrapperClassName?: string;
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      helpText,
      error,
      value,
      onChange,
      disabled,
      placeholder,
      maxLength,
      rows = 4,
      className,
      wrapperClassName,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const preview = useReadOnlyPreview();
    const [focused, setFocused] = React.useState(false);
    const showFocus =
      !disabled &&
      !props.readOnly &&
      (focused || (preview && !!props.autoFocus));
    const charCount = value?.length ?? 0;

    return (
      <div
        data-slot="text-area"
        data-disabled={disabled || undefined}
        data-error={!!error || undefined}
        data-focused={showFocus || undefined}
        data-field="text-area"
        className={cn("vp-text-area", wrapperClassName)}
      >
        <div
          data-slot="text-area-container"
          className="vp-text-area-container"
        >
          {label && (
            <span
              data-slot="text-area-label"
              data-field-label
              className="vp-text-area-label"
            >
              {label}
            </span>
          )}

          <div
            data-slot="text-area-value"
            className="vp-text-area-value"
          >
            <textarea
              data-slot="text-area-input"
              data-field-value
              ref={ref}
              value={value}
              onChange={(e) => onChange?.(e.target.value)}
              onFocus={(event) => {
                setFocused(true);
                onFocus?.(event);
              }}
              onBlur={(event) => {
                setFocused(false);
                onBlur?.(event);
              }}
              disabled={disabled}
              placeholder={placeholder}
              maxLength={maxLength}
              rows={rows}
              className={cn("vp-text-area-input", className)}
              {...props}
            />
            {preview && showFocus && (
              <InputCaret
                data-slot="text-area-preview-caret"
                value={value}
                multiline
              />
            )}
          </div>
        </div>

        <div
          data-slot="text-area-footer"
          
          className="vp-text-area-footer"
        >
          {helpText || error ? (
            <p
              data-slot="text-area-help"
              data-field-help
              className="vp-text-area-help"
            >
              {error ?? helpText}
            </p>
          ) : (
            <span data-slot="text-area-help-spacer" />
          )}

          {maxLength !== undefined && (
            <span
              data-slot="text-area-counter"
              className="vp-text-area-counter"
            >
              {charCount}/{maxLength}
            </span>
          )}
        </div>
      </div>
    );
  }
);

TextArea.displayName = "VSP_TextArea";

export { TextArea };

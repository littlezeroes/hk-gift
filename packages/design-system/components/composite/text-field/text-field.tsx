/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "./text-field.css";
import { useReadOnlyPreview } from "../preview-context/preview-context";
import { ClearIcon } from "../../base/clear-icon/clear-icon";
import { InputCaret } from "../../base/input-caret/input-caret";
import { cn } from "@vsp/design-system/lib/utils";

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Always-visible label and input for the VinClub field. */
  variant?: "default" | "vinclub";

  /** Label that floats when focused or filled. */
  label?: string;

  /** Supporting text beneath the field. */
  helpText?: string;

  /** Error copy that replaces help text and marks the field invalid. */
  error?: string;

  /** Icon before the field content. */
  leadingIcon?: React.ReactNode;

  /** Icon after the field content; suppresses the clear action. */
  trailingIcon?: React.ReactNode;

  /** Allows clearing a focused, nonempty value. */
  clearable?: boolean;
  /** Handles the clear action before focus returns to the input. */
  onClear?: () => void;

  /** Compatibility classes for the outer field. */
  wrapperClassName?: string;
}

const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      variant = "default",
      clearable = true,
      onClear,
      helpText,
      error,
      leadingIcon,
      trailingIcon,
      disabled,
      className,
      wrapperClassName,
      onFocus,
      onBlur,
      ...props
    },
    ref
  ) => {
    const preview = useReadOnlyPreview();
    const [innerValue, setInnerValue] = React.useState(
      String(props.value ?? props.defaultValue ?? "")
    );
    const [focused, setFocused] = React.useState(false);
    const showFocus =
      !disabled &&
      !props.readOnly &&
      (focused || (preview && !!props.autoFocus));
    const value = String(props.value ?? innerValue);
    /* Figma [VSP] textField: unfocused and empty shows only the label (Body/M); focus or a value floats it to Caption. */
    const resting = !!label && !showFocus && value.length === 0;
    const showClear =
      clearable &&
      showFocus &&
      value.length > 0 &&
      !trailingIcon &&
      props.type !== "password";

    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);
    React.useEffect(() => {
      const el = inputRef.current;
      if (variant === "vinclub" || !el || document.activeElement !== el) return;
      setFocused(true);

      const end = el.value.length;
      try {
        el.setSelectionRange(end, end);
      } catch {
        /* Some native input types do not support selection. */
      }
    }, [variant]);

    React.useEffect(() => {
      const input = inputRef.current;
      const inertParent = input?.closest("[inert]");
      if (variant === "vinclub" || !props.autoFocus || !input || !inertParent) return;
      const observer = new MutationObserver(() => {
        if (!input.closest("[inert]")) {
          if (document.activeElement === document.body) input.focus({ preventScroll: true });
          observer.disconnect();
        }
      });
      observer.observe(inertParent, { attributes: true, attributeFilter: ["inert"] });
      return () => observer.disconnect();
    }, [props.autoFocus, variant]);

    const clear = () => {
      const input = inputRef.current;
      if (!input) return;
      if (onClear) onClear();
      else {
        const setValue = Object.getOwnPropertyDescriptor(
          HTMLInputElement.prototype,
          "value"
        )?.set;
        setValue?.call(input, "");
        input.dispatchEvent(
          new Event("input", { bubbles: true, composed: true })
        );
      }
      setInnerValue("");
      input.focus({ preventScroll: true });
    };
    if (variant === "vinclub") {
      return (
        <div data-slot="text-field" data-variant="vinclub" data-disabled={disabled || undefined}
          data-error={!!error || undefined} data-field-focused={focused || undefined}
          className={cn("vp-text-field", wrapperClassName)}>
          <div data-slot="text-field-container" className="vp-text-field-container">
            {leadingIcon && <span data-slot="text-field-leading" className="vp-text-field-leading">{leadingIcon}</span>}
            <div data-slot="text-field-content" className="vp-text-field-content">
              {label && <span data-slot="text-field-label" data-field-label className="vp-text-field-label">{label}</span>}
              <input data-slot="text-field-input" data-field-value ref={inputRef} disabled={disabled}
                onFocus={(event) => { setFocused(true); onFocus?.(event); }}
                onBlur={(event) => { setFocused(false); onBlur?.(event); }}
                className={cn("vp-text-field-input", className)} {...props} />
            </div>
            {trailingIcon && <span data-slot="text-field-trailing" className="vp-text-field-trailing">{trailingIcon}</span>}
          </div>
          {(helpText || error) && <p data-slot="text-field-help" data-field-help className="vp-text-field-help">{error ?? helpText}</p>}
        </div>
      );
    }
    return (
      <div
        data-slot="text-field"
        data-field="text-field"
        data-resting={resting || undefined}
        data-disabled={disabled || undefined}
        data-error={!!error || undefined}
        data-leading={!!leadingIcon || undefined}
        data-field-focused={showFocus || undefined}
        className={cn("vp-text-field", wrapperClassName)}
      >
        <div
          data-slot="text-field-container"
          data-resting={resting || undefined}
          onMouseDown={(event) => {
            if (event.target !== inputRef.current && !disabled) {
              event.preventDefault();
              inputRef.current?.focus();
            }
          }}
          className="vp-text-field-container"
        >
          {leadingIcon && (
            <span
              data-slot="text-field-leading"
              className="vp-text-field-leading"
            >
              {leadingIcon}
            </span>
          )}

          <div
            data-slot="text-field-content"
            className="vp-text-field-content"
          >
            {label && (
              <span
                data-slot="text-field-label"
                data-field-label
                className="vp-text-field-label"
              >
                {label}
              </span>
            )}
            <div
              data-slot="text-field-value"
              className={cn("vp-text-field-value", className)}
            >
              <input
                data-slot="text-field-input"
                data-field-value
                ref={inputRef}
                disabled={disabled}
                onFocus={(e) => {
                  setFocused(true);
                  onFocus?.(e);
                }}
                onBlur={(e) => {
                  setFocused(false);
                  onBlur?.(e);
                }}
                className={cn("vp-text-field-input", className)}
                {...props}
                onChange={(event) => {
                  setInnerValue(event.target.value);
                  props.onChange?.(event);
                }}
              />
              {preview && showFocus && (
                <InputCaret
                  data-slot="text-field-preview-caret"
                  value={
                    props.type === "password" ? "•".repeat(value.length) : value
                  }
                />
              )}
            </div>
          </div>

          {showClear && (
            <button
              data-slot="text-field-clear"
              type="button"
              className="vp-text-field-clear"
              aria-label={`Xóa ${label ?? props["aria-label"] ?? "nội dung"}`}
              onPointerDown={(event) => event.preventDefault()}
              onClick={clear}
            >
              <ClearIcon data-slot="text-field-clear-glyph" />
            </button>
          )}

          {trailingIcon && (
            <span
              data-slot="text-field-trailing"
              className="vp-text-field-trailing"
            >
              {trailingIcon}
            </span>
          )}
        </div>

        {(helpText || error) && (
          <p
            data-slot="text-field-help"
            data-field-help
            className="vp-text-field-help"
          >
            {error ?? helpText}
          </p>
        )}
      </div>
    );
  }
);

TextField.displayName = "VSP_TextField";

export { TextField };

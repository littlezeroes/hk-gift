/* Web implementation; see spec.json. ARCHITECTURE §4. */
"use client";

import * as React from "react";
import "./pin-input.css";
import { cn } from "@vsp/design-system/lib/utils";
import { useReadOnlyPreview } from "../preview-context/preview-context";

export interface PinInputProps {
  /** Number of input cells. */
  length: 4 | 6 | 8;
  /** Box compatibility, underline OTP, or masked PIN indicators. */
  variant?: "box" | "underline" | "asterisk";
  /** Native application treatment for boxed codes. */
  boxAppearance?: "default" | "club" | "payment";
  /** Bank codes reserve eight equally sized columns, even when six digits are requested. */
  cellLayout?: "fill" | "bank-code";
  /** Validation message below the cells. */
  errorMessage?: string;
  /** Focus the next empty cell on mount and controlled reset. */
  autoFocus?: boolean;

  /** Controlled digit string. */
  value?: string;

  /** Receives digits after typing, paste or deletion. */
  onChange?: (value: string) => void;

  /** Shows error borders instead of focus and disabled styling. */
  error?: boolean;

  /** Displays each entered digit as a dot. */
  secure?: boolean;

  /** Disables all native inputs. */
  disabled?: boolean;

  /** Compatibility classes on the group. */
  className?: string;
}

const PinInput = React.forwardRef<HTMLDivElement, PinInputProps>(
  (
    { length = 6, value = "", onChange, error, secure, disabled, className,
      variant = "box", boxAppearance = "default", cellLayout = "fill", errorMessage, autoFocus = false },
    ref
  ) => {
    const preview = useReadOnlyPreview();
    const [focusedIndex, setFocusedIndex] = React.useState<number | null>(
      autoFocus && !disabled ? Math.min(value.length, length - 1) : null
    );
    const messageId = React.useId();
    const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

    const previousValue = React.useRef(value);
    React.useEffect(() => {
      if (autoFocus && !disabled && !preview) {
        inputRefs.current[Math.min(value.length, length - 1)]?.focus({ preventScroll: true });
      }
      // Autofocus is a mount behavior; controlled resets are handled below.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    React.useEffect(() => {
      const cleared = previousValue.current.length > 0 && !value.length;
      previousValue.current = value;
      if (cleared && autoFocus && !disabled) {
        setFocusedIndex(0);
        if (!preview) inputRefs.current[0]?.focus({ preventScroll: true });
      }
    }, [value, autoFocus, disabled, preview]);

    const digits = React.useMemo(() => {
      const arr = value.split("").slice(0, length);
      while (arr.length < length) arr.push("");
      return arr;
    }, [value, length]);

    const focusBox = (index: number) => {
      if (index >= 0 && index < length) {
        inputRefs.current[index]?.focus();
      }
    };

    const updateValue = (index: number, char: string) => {
      const arr = [...digits];
      arr[index] = char;
      const newValue = arr.join("");
      onChange?.(newValue);
      return newValue;
    };

    const handleInput = (
      index: number,
      e: React.ChangeEvent<HTMLInputElement>
    ) => {
      const raw = e.target.value;
      // Take only the last character typed (handles paste-over)
      const char = raw.replace(/[^0-9]/g, "").slice(-1);
      if (!char) return;

      updateValue(index, char);
      // Auto-focus next box
      if (index < length - 1) {
        focusBox(index + 1);
      }
    };

    const handleKeyDown = (
      index: number,
      e: React.KeyboardEvent<HTMLInputElement>
    ) => {
      if (e.key === "Backspace") {
        e.preventDefault();
        if (digits[index]) {
          // Clear current box
          updateValue(index, "");
        } else if (index > 0) {
          // Move back and clear previous
          updateValue(index - 1, "");
          focusBox(index - 1);
        }
      } else if (e.key === "ArrowLeft" && index > 0) {
        e.preventDefault();
        focusBox(index - 1);
      } else if (e.key === "ArrowRight" && index < length - 1) {
        e.preventDefault();
        focusBox(index + 1);
      }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData
        .getData("text")
        .replace(/[^0-9]/g, "")
        .slice(0, length);
      if (!pasted) return;
      onChange?.(pasted.padEnd(length, "").slice(0, length));
      // Focus the box after last pasted digit
      const focusIndex = Math.min(pasted.length, length - 1);
      focusBox(focusIndex);
    };

    const state = disabled ? "disabled" : error ? "error" : value.length >= length ? "filled"
      : focusedIndex !== null ? "active" : "resting";
    if (variant === "asterisk") {
      return <div ref={ref} data-slot="pin-input" className={cn("vp-pin-input", className)}
        data-variant={variant} data-state={state} data-error={error || undefined}
        data-disabled={disabled || undefined} role="group" aria-label={`Đã nhập ${value.length} trên ${length} số`}
        aria-invalid={error || undefined} aria-describedby={errorMessage ? messageId : undefined}>
        <div data-slot="pin-input-indicator-row">
          {digits.map((digit, index) => <span key={index} data-slot="pin-input-indicator-frame" aria-hidden="true">
            {digit && secure === false
              ? <span data-slot="pin-input-digit">{digit}</span>
              : <span data-slot="pin-input-indicator" data-filled={!!digit || undefined}
                  data-active={!digit && index === value.length && !error && !disabled || undefined} />}
          </span>)}
        </div>
        <p data-slot="pin-input-message" id={messageId} data-hidden={!errorMessage || undefined}
          role={errorMessage ? "alert" : undefined}>{errorMessage || "Mã PIN không hợp lệ"}</p>
      </div>;
    }

    const surface = variant === "box" && boxAppearance !== "default" ? boxAppearance : undefined;
    const row = <div data-slot="pin-input" data-pin-surface={surface} data-variant={variant} data-state={state}
      data-cell-layout={variant === "underline" && cellLayout === "bank-code" ? cellLayout : undefined}
      data-error={error || undefined} data-disabled={disabled || undefined} ref={ref}
      className={cn("vp-pin-input", className)} role="group" aria-invalid={error || undefined}
      aria-describedby={errorMessage ? messageId : undefined}>
      {digits.map((digit, index) => {
        const input = <input data-slot="pin-input-cell" key={index}
          ref={el => { inputRefs.current[index] = el; }} type="text" inputMode="numeric"
          autoComplete="one-time-code" maxLength={2} disabled={disabled}
          value={secure && digit ? "\u2022" : digit} placeholder=" "
          data-filled={!!digit || undefined} data-active={focusedIndex === index || undefined}
          aria-invalid={error || undefined} aria-describedby={errorMessage ? messageId : undefined}
          onChange={e => handleInput(index, e)} onKeyDown={e => handleKeyDown(index, e)} onPaste={handlePaste}
          onFocus={e => { setFocusedIndex(index); e.target.select(); }} onBlur={() => setFocusedIndex(null)}
          className="vp-pin-input-cell" aria-label={`Digit ${index + 1}`} />;
        return variant === "box" ? input : <div key={index} data-slot="pin-input-field">
          {input}
          {!disabled && <span data-slot="pin-input-caret" aria-hidden="true"
            data-visible={focusedIndex === index && !digit || undefined} />}
        </div>;
      })}
    </div>;
    return errorMessage ? <div data-slot="pin-input-message-group" data-pin-message-surface={surface}>
      {row}<p id={messageId} data-slot="pin-input-message" role="alert">{errorMessage}</p>
    </div> : row;
  }
);

PinInput.displayName = "VSP_PinInput";
export { PinInput };

type NativePinInputProps = Omit<PinInputProps, "variant" | "boxAppearance" | "cellLayout" | "autoFocus">;

export type ClubPinInputProps = Omit<NativePinInputProps, "errorMessage" | "length"> & { length: 4 | 6 };
export type PaymentPinInputProps = NativePinInputProps;

export const ClubPinInput = React.forwardRef<HTMLDivElement, ClubPinInputProps>(
  (props, ref) => <PinInput {...props} ref={ref} boxAppearance="club" />
);
export const PaymentPinInput = React.forwardRef<HTMLDivElement, NativePinInputProps>(
  (props, ref) => <PinInput {...props} ref={ref} boxAppearance="payment" />
);
ClubPinInput.displayName = "ClubPinInput";
PaymentPinInput.displayName = "PaymentPinInput";

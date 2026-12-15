"use client";
/** Toggle review implementation; contract: ./spec.json (ARCHITECTURE §4). */
import * as React from 'react';
import './toggle.css';

export interface ToggleProps {
  /** Controlled selected state; otherwise internal state is used. */
  checked?: boolean;
  /** Sets the initial uncontrolled selection. */
  defaultChecked?: boolean;
  /** Recipient saving uses the wider switch from the transfer flow. */
  variant?: "default" | "recipient" | "payment" | "club";
  /** Disables setting changes. */
  disabled?: boolean;
  /** Selection change callback. */
  onChange?: (checked: boolean) => void;
  /** Compatibility only; new callers use the semantic contract. */
  className?: string;
  /** DOM control identity. */
  id?: string;
  /** Accessible control name. */
  'aria-label'?: string;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  {
    checked: controlled,
    defaultChecked = false,
    variant = "default",
    disabled = false,
    onChange,
    className,
    id,
    'aria-label': label,
  },
  ref
) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const checked = controlled ?? internal;
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      id={id}
      data-slot="toggle"
      data-variant={variant === "default" ? undefined : variant}
      aria-label={label}
      aria-checked={checked}
      disabled={disabled}
      className={'vsp-selection vp-toggle ' + (className || '')}
      onClick={() => {
        const next = !checked;
        setInternal(next);
        onChange?.(next);
      }}
    >
      {!disabled && (variant === "default" || variant === "recipient") && (
        <span
          data-slot="toggle-active-track"
          className="vp-toggle-track"
        />
      )}
      <span
        data-slot="toggle-thumb"
        className="vp-toggle-thumb"
      />
    </button>
  );
});


export const PaymentToggle = React.forwardRef<HTMLButtonElement, ToggleProps>((props, ref) => (
  <Toggle ref={ref} variant="payment" {...props} />
));
export const ClubToggle = React.forwardRef<HTMLButtonElement, ToggleProps>((props, ref) => (
  <Toggle ref={ref} variant="club" {...props} />
));

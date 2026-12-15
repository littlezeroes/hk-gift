/** Radio review implementation; contract: ./spec.json (ARCHITECTURE §4). */
import * as React from 'react';
import './radio.css';

export interface RadioProps {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  /** Every enabled activation, including reselecting a controlled source. */
  onPress?: (nextChecked: boolean) => void;
  className?: string;
  id?: string;
  'aria-label'?: string;
}

export const Radio = React.forwardRef<HTMLButtonElement, RadioProps>(function Radio(
  {
    checked: controlled,
    defaultChecked = false,
    disabled = false,
    onChange,
    onPress,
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
      role="radio"
      id={id}
      data-slot="radio"
      aria-label={label}
      aria-checked={checked}
      disabled={disabled}
      className={'vsp-selection vp-radio ' + (className || '')}
      onClick={() => {
        if (!checked) {
          setInternal(true);
          onChange?.(true);
        }
        onPress?.(!checked);
      }}
    >
      <svg
        data-slot="radio-glyph"
        aria-hidden="true"
        width="var(--vp-size-selection)"
        height="var(--vp-size-selection)"
        viewBox="0 0 24 24"
      >
        <circle data-slot="radio-outline" cx="12" cy="12" r="12" />
        <circle data-slot="radio-surface" cx="12" cy="12" r="11" />
        {checked && (
          <circle data-slot="radio-dot" cx="12" cy="12" r="6" />
        )}
      </svg>
    </button>
  );
});

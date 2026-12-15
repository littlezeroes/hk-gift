/** clear-icon review implementation; contract: ./spec.json (ARCHITECTURE §4). */
/** cancel-circle · Solid Rounded (Iconography 5153:27753, from vsp-design-os atoms/Icon/solid.ts): the field / search clear.
 *  user 2026-11-17: field clear is this small solid glyph, never an outline X. Drawn in a 16 box; X is cut out (evenodd). */
import './clear-icon.css';

export interface ClearIconProps {
  /** Legacy numeric glyph dimension override; defaults to the small icon size. */
  size?: number;
  /** Compatibility class hook. */
  className?: string;
}

export function ClearIcon({ size, className }: ClearIconProps) {
  return (
    <svg
      data-slot="clear-icon"
      data-custom-size={size !== undefined || undefined}
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 14.334 14.334"
      className={className}
    >
      <path
        data-slot="clear-icon-glyph"
        fill="currentColor"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.16699 0C11.125 3.27826e-07 14.334 3.20895 14.334 7.16699C14.334 11.125 11.125 14.334 7.16699 14.334C3.20895 14.334 0 11.125 0 7.16699C5.06639e-07 3.20895 3.20895 0 7.16699 0ZM9.63867 4.69531C9.37833 4.43497 8.95567 4.43498 8.69531 4.69531L7.16699 6.22461L5.63867 4.69629C5.37831 4.43595 4.95565 4.43593 4.69531 4.69629C4.43536 4.95663 4.43522 5.37843 4.69531 5.63867L6.22363 7.16699L4.69531 8.69531C4.43521 8.95555 4.43536 9.37736 4.69531 9.6377C4.95565 9.89805 5.37831 9.89804 5.63867 9.6377L7.16699 8.10938L8.69531 9.63867C8.95567 9.89901 9.37833 9.89901 9.63867 9.63867C9.89901 9.37832 9.89901 8.95566 9.63867 8.69531L8.10938 7.16699L9.63867 5.63867C9.89901 5.37833 9.89901 4.95567 9.63867 4.69531Z"
      />
    </svg>
  );
}

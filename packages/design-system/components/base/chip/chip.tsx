'use client';

/** chip review implementation; contract: ./spec.json (ARCHITECTURE §4). */

import './chip.css';
import * as React from 'react';
import { X } from "../icon/icon";
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@vsp/design-system/lib/utils';

const chipVariants = cva(
  'vp-chip-root',
  {
    variants: {
      variant: {
        filled: '',
        outline: 'vp-chip-border',
      },
      size: {
        sm: 'vp-chip-h-7',
        md: 'vp-chip-h-9',
      },
      selected: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      // Filled — default
      { variant: 'filled', selected: false, class: 'vp-chip-bg-secondary vp-chip-text-foreground' },
      // Filled — selected (inverted)
      { variant: 'filled', selected: true, class: 'vp-chip-bg-foreground vp-chip-text-background' },
      // Outline — default
      {
        variant: 'outline',
        selected: false,
        class: 'vp-chip-border-border vp-chip-transparent vp-chip-text-foreground',
      },
      // Outline — selected (inverted)
      {
        variant: 'outline',
        selected: true,
        class: 'vp-chip-border-foreground vp-chip-bg-foreground vp-chip-text-background',
      },
    ],
    defaultVariants: {
      variant: 'filled',
      size: 'md',
      selected: false,
    },
  }
);

export interface ChipProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'>,
    Omit<VariantProps<typeof chipVariants>, 'selected'> {
  /** Inverts the chip to show selection. */
  selected?: boolean;

  /** Surface chips use page foreground and background for the selected fill. */
  presentation?: "control" | "surface";
  /** Optional artwork for the dismiss action. */
  closeIcon?: React.ReactNode;

  /** Optional leading React node. */
  icon?: React.ReactNode;

  /** Optional dismissal callback; stops propagation. */
  onClose?: () => void;

  /** Optional press alias; runs after onClick. */
  onPress?: () => void;
}

const Chip = React.forwardRef<HTMLButtonElement, ChipProps>(
  (
    { className, variant, size, selected = false, presentation, closeIcon, icon, onClose, onPress, children, onClick, ...props },
    ref
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      onPress?.();
    };

    return (
      <button
        data-slot="chip"
        data-chip-surface={presentation === "surface" || undefined}
        ref={ref}
        type="button"
        onClick={handleClick}
        className={cn(chipVariants({ variant, size, selected }), className)}
        {...props}
      >
        {icon && (
          <span data-slot="chip-leading" className="vp-chip-leading">
            {icon}
          </span>
        )}

        <span data-slot="chip-label">{children}</span>

        {onClose && (
          <span
            data-slot="chip-close"
            role="button"
            tabIndex={-1}
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="vp-chip-close"
          >
            {closeIcon ?? <X data-slot="chip-close-glyph" strokeWidth={2.5} />}
          </span>
        )}
      </button>
    );
  }
);

Chip.displayName = 'VSP_Chip';

export { Chip, chipVariants };

/** Filter chip used in the VinClub membership feed. */
export function MembershipFilterChip({ selected = false, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return <button {...props} type="button" data-slot="chip" data-appearance="membership-filter" aria-pressed={selected}>{children}</button>;
}

/** Divider implementation and contract in spec.json. */
import './divider.css';
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@vsp/design-system/lib/utils';

export const dividerVariants = cva('vp-divider-root', {
  variants: { variant: { full: '', inset: 'vp-divider-inset' } },
  defaultVariants: { variant: 'full' },
});

export interface DividerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dividerVariants> {
  orientation?: 'horizontal' | 'vertical' | null;
  lineStyle?: 'solid' | 'dash' | 'big';
  label?: string;
}

export function Divider({ variant, orientation, lineStyle = 'solid', label, className, ...props }: DividerProps) {
  const vertical = orientation === 'vertical';
  const line = vertical && lineStyle === 'big' ? 'solid' : lineStyle;
  const showLabel = Boolean(label) && !vertical && line !== 'big';
  return (
    <div
      data-slot="divider"
      data-orientation={vertical ? 'vertical' : undefined}
      data-line-style={line}
      role="separator"
      aria-orientation={vertical ? 'vertical' : undefined}
      className={cn(dividerVariants({ variant }), showLabel && 'vp-divider-labeled', className)}
      {...props}
    >
      <div data-slot="divider-line" className="vp-divider-line" />
      {showLabel && <>
        <span data-slot="divider-label" className="vp-divider-label">{label}</span>
        <div data-slot="divider-line" className="vp-divider-line" />
      </>}
    </div>
  );
}

Divider.displayName = 'VSP_Divider';

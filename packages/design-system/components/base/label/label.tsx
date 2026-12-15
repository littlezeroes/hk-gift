/** Label review implementation; contract: ./spec.json (ARCHITECTURE §4). */
import * as React from 'react';
import { cva } from 'class-variance-authority';
import { squirclePath, FIGMA_SMOOTHING } from '../../shared/squircle';
import './label.css';

export const labelVariants = cva('inline-flex');
export interface LabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Selects general, success, info, warning, error or special appearance. */
  type?: string;
  /** Legacy appearance alias; explicit type takes precedence. */
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

export const Label = React.forwardRef<HTMLSpanElement, LabelProps>(function Label(
  { type, variant, children, style, ...props },
  forwarded
) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const [box, setBox] = React.useState({ width: 0, height: 0, radius: 0 });
  React.useImperativeHandle(forwarded, () => ref.current!);
  React.useLayoutEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const node = entry.target as HTMLElement;
      const radius = parseFloat(getComputedStyle(node).getPropertyValue('--vp-radius-label'));
      setBox({ width: node.offsetWidth, height: node.offsetHeight, radius });
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  let appearance = type || variant || 'general';
  if (!type && variant === 'danger') appearance = 'error';
  if (!type && variant === 'default') appearance = 'general';
  return (
    <span
      {...props}
      ref={ref}
      data-slot="label"
      className={'vp-label ' + (props.className || '')}
      data-appearance={appearance}
      data-measured={box.width > 0 || undefined}
      style={style}
    >
      {box.width > 0 && (
        <svg
          data-slot="label-background"
          aria-hidden="true"
          width={box.width}
          height={box.height}
        >
          <path
            d={squirclePath(box.width, box.height, box.radius, FIGMA_SMOOTHING)}
          />
        </svg>
      )}
      <span
        data-slot="label-text"
        className="vp-label-text"
      >
        {children}
      </span>
    </span>
  );
});

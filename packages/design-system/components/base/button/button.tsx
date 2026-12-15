/* Reads semantic tokens; renders Button. Contract: ./spec.json; ARCHITECTURE §4. */
import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@vsp/design-system/lib/utils';
import { squirclePath, FIGMA_SMOOTHING } from '../../shared/squircle';
import './button.css';
import './surface-button.css';
import { size as dimensions } from '../../../../tokens/generated/size';
import { Loader2 } from '../icon/icon';

export { dlsClassOverrides } from '../../shared/class-overrides';

export const buttonVariants = cva('vsp-button', {
  variants: {
    variant: { primary: '', secondary: '', surface: '' },
    intent: { default: '', danger: '', outlined: '' },
    size: { '48': '', '40': '', '32': '' },
  },
  defaultVariants: { variant: 'primary', intent: 'default', size: '48' },
});

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Selects primary, secondary or surface treatment; null uses primary. */
  variant?: 'primary' | 'secondary' | 'surface' | null;
  /** White background with black text for actions on dark surfaces. */
  tone?: 'default' | 'white';
  /** Selects default, danger or outlined intent; null uses default. */
  intent?: 'default' | 'danger' | 'outlined' | null;
  /** Selects large, regular or compact content; null uses large. */
  size?: '48' | '40' | '32' | null;
  /** Replaces content with a spinner and disables activation. */
  isLoading?: boolean;
  /** Optional React icon node. */
  leftIcon?: React.ReactNode;
  /** Previews the active surface inset. */
  pressed?: boolean;
  /** Opts into the wallet perimeter glow or pulse. */
  motion?: 'auto' | 'none' | 'glow' | 'pulse';
  presentation?: 'default' | 'club' | 'payment';
  loadingIcon?: React.ComponentType<{ className?: string; size: number }>;
}

const DefaultButton = React.forwardRef<HTMLButtonElement, ButtonProps>(function DefaultButton(
  {
    variant: suppliedVariant,
    intent: suppliedIntent,
    size: suppliedSize,
    isLoading = false,
    leftIcon,
    pressed = false,
    motion = 'none',
    tone = 'default',
    disabled,
    children,
    className,
    style,
    ...props
  },
  ref
) {
  const variant = suppliedVariant ?? 'primary';
  const intent = suppliedIntent ?? 'default';
  const size = suppliedSize ?? '48';
  const clearFill = className?.includes('[&>span:first-child]:bg-transparent');
  const localRef = React.useRef<HTMLButtonElement>(null);
  React.useImperativeHandle(ref, () => localRef.current!);
  const [box, setBox] = React.useState({ width: 0, height: 0, radius: 0, border: 0 });

  React.useLayoutEffect(() => {
    const node = localRef.current;
    if (!node) return;
    function measure() {
      const computed = getComputedStyle(node!);
      const next = {
        width: node!.offsetWidth,
        height: node!.offsetHeight,
        radius: parseFloat(computed.borderRadius) || 0,
        border: parseFloat(getComputedStyle(node!.firstElementChild!).strokeWidth) || 0,
      };
      setBox((previous) => (JSON.stringify(previous) === JSON.stringify(next) ? previous : next));
    }
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(node);
    const mutation = new MutationObserver(measure);
    mutation.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-brand'] });
    return () => {
      resize.disconnect();
      mutation.disconnect();
    };
  }, [size, variant]);

  const smooth = box.width > 0 && box.radius > 0 && box.radius < Math.min(box.width, box.height) / 2;
  const inactive = disabled || isLoading;
  return (
    <button
      type="button"
      {...props}
      ref={localRef}
      data-slot={(props as { 'data-slot'?: string })['data-slot'] ?? 'button'}
      data-motion={motion}
      data-tone={tone}
      data-clear-fill={clearFill || undefined}
      data-size={size}
      data-variant={variant}
      data-intent={intent}
      data-primary={variant === 'primary'}
      data-pressed={pressed}
      aria-busy={isLoading || undefined}
      aria-label={props['aria-label'] || (isLoading && typeof children === 'string' ? children : undefined)}
      disabled={inactive}
      className={cn('vsp-button', 'vp-button-motion', className)}
      style={style}
    >
      <span
        data-slot="button-background"
        className="vsp-button-bg"
        aria-hidden="true"
        data-smooth={smooth || undefined}
      >
        {smooth && (
          <svg width="100%" height="100%" viewBox={`0 0 ${box.width} ${box.height}`} preserveAspectRatio="none">
            <path d={squirclePath(box.width, box.height, box.radius, FIGMA_SMOOTHING)} className="vp-button-smooth-fill" />
            {box.border > 0 && (
              <path
                d={squirclePath(
                  Math.max(0, box.width - box.border),
                  Math.max(0, box.height - box.border),
                  Math.max(0, box.radius - box.border / 2),
                  FIGMA_SMOOTHING
                )}
                transform={`translate(${box.border / 2} ${box.border / 2})`}
                className="vp-button-smooth-stroke"
                strokeWidth={box.border}
              />
            )}
          </svg>
        )}
      </span>
      {isLoading ? (
        <svg data-slot="button-spinner" aria-hidden="true" viewBox="0 0 24 24" className="vsp-spinner">
          <circle
            cx="12"
            cy="12"
            r="8"
            className="vp-button-spinner-track"
          />
          <circle
            cx="12"
            cy="12"
            r="8"
            className="vp-button-spinner-arc"
            strokeLinecap="round"
            strokeDasharray={`${(2 * Math.PI * 8) / 4} ${2 * Math.PI * 8}`}
          />
        </svg>
      ) : (
        <>
          {leftIcon && (
            <span data-slot="button-icon" className="vsp-button-icon">
              {leftIcon}
            </span>
          )}
          <span data-slot="button-label" className="vsp-button-label">
            {children}
          </span>
        </>
      )}
    </button>
  );
});

type Surface = "club" | "payment";
type Hierarchy = "primary" | "secondary" | "surface";
type Size = "32" | "40" | "48";

export interface SurfaceButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Hierarchy | null;
  intent?: "default" | "danger" | null;
  size?: Size | null;
  leftIcon?: React.ReactNode;
  isLoading?: boolean;
  loadingIcon?: React.ComponentType<{ className?: string; size: number }>;
}

const common = "relative inline-flex items-center justify-center font-semibold whitespace-nowrap cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none";
const sizes = {
  "48": "vp-surface-button-lg text-md",
  "40": "vp-surface-button-md text-md",
  "32": "vp-surface-button-sm text-sm",
};

export const clubButtonVariants = cva([common, "rounded-full focus-visible:ring-offset-1"], {
  variants: {
    variant: { primary: "", secondary: "", surface: "" },
    intent: { default: "", danger: "" },
    size: { "32": sizes["32"], "48": sizes["48"] },
  },
  defaultVariants: { variant: "primary", intent: "default", size: "48" },
});

export const paymentButtonVariants = cva([common, "font-title"], {
  variants: {
    variant: { primary: "rounded-btn", secondary: "rounded-btn-secondary", surface: "rounded-btn-secondary" },
    intent: { default: "", danger: "" },
    size: sizes,
  },
  defaultVariants: { variant: "primary", intent: "default", size: "48" },
});

const background = {
  club: { primary: "rounded-full bg-foreground", secondary: "rounded-full bg-btn-secondary-bg", surface: "rounded-full bg-secondary" },
  payment: { primary: "rounded-btn bg-brand", secondary: "rounded-btn-secondary bg-btn-secondary-bg", surface: "rounded-btn-secondary bg-secondary" },
};

function makeSurfaceButton(surface: Surface) {
  const payment = surface === "payment";
  return React.forwardRef<HTMLButtonElement, SurfaceButtonProps>(function SurfaceButton({
    className, variant, intent, size, leftIcon, isLoading = false, disabled, children,
    loadingIcon: LoadingIcon = Loader2, ...props
  }, ref) {
    const inactive = Boolean(disabled || isLoading);
    const hierarchy = variant === undefined ? "primary" : variant;
    const danger = intent === "danger";
    const root = payment
      ? paymentButtonVariants({ variant, intent, size })
      : clubButtonVariants({ variant, intent, size: size === "40" ? null : size });
    const clubSecondaryDanger = !payment && danger && hierarchy === "secondary";
    const foreground = hierarchy === "primary"
      ? (payment ? "text-brand-foreground" : "text-background")
      : hierarchy && !clubSecondaryDanger && "text-foreground";
    const fill = clubSecondaryDanger ? "rounded-full vp-surface-button-club-danger-fill" : hierarchy && background[surface][hierarchy];
    const iconSize = dimensions["vp-light"][size === "32" ? "size-icon-md" : "size-icon-lg"];
    return (
      <button ref={ref} data-variant={variant} data-intent={intent} data-button-surface={surface}
        className={cn(root, foreground,
          danger && hierarchy === "primary" && (payment ? "text-danger-foreground" : "text-white"),
          danger && hierarchy === "secondary" && (payment ? "text-foreground-danger" : "vp-surface-button-club-danger-ink"),
          isLoading && (size === "32" ? "gap-0" : "vp-surface-button-loading-gap"),
          inactive && !isLoading && danger && size === "48" && "vp-surface-button-danger-gap",
          inactive && "disabled:cursor-default !text-disabled-fg", className)}
        disabled={inactive} {...props}>
        <span aria-hidden="true" className={cn("absolute transition-all vp-surface-button-background", !payment && "rounded-full", fill,
          payment && "vp-surface-button-payment-edge",
          danger && hierarchy === "primary" && "bg-danger",
          payment && danger && hierarchy === "secondary" && "bg-danger-subtle",
          inactive && "!bg-disabled-bg",
          !inactive && size === "48" && "vp-surface-button-press-lg",
          !inactive && size === "32" && "vp-surface-button-press-sm")} />
        {isLoading ? <span className="relative z-10 flex items-center justify-center"><LoadingIcon className="vp-surface-button-spinner animate-spin" size={iconSize} /></span> : <>
          {leftIcon && <span className={cn("relative z-10 shrink-0 flex items-center justify-center", size === "48" ? "vp-surface-button-icon-lg" : "vp-surface-button-icon-sm")}>{leftIcon}</span>}
          <span className="relative z-10 flex items-center vp-surface-button-label">{children}</span>
        </>}
      </button>
    );
  });
}

export const ClubButton = makeSurfaceButton("club");
export const PaymentButton = makeSurfaceButton("payment");

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button({ presentation = 'default', loadingIcon, ...props }, ref) {
  if (presentation === 'club' || presentation === 'payment') {
    const SurfaceButton = presentation === 'club' ? ClubButton : PaymentButton;
    const { intent, tone, ...surfaceProps } = props;
    return <SurfaceButton {...surfaceProps} intent={intent === 'outlined' ? 'default' : intent} loadingIcon={loadingIcon} ref={ref} />;
  }
  return <DefaultButton {...props} ref={ref} />;
});

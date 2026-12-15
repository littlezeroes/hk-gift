/** Text action review implementation; contract: ./spec.json (ARCHITECTURE §4). */
import * as React from 'react';
import './text-button.css';
import { cva } from 'class-variance-authority';
import { cn } from '@vsp/design-system/lib/utils';
import { dlsClassOverrides } from '../../shared/class-overrides';

export interface TextButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  ref?: React.Ref<HTMLButtonElement>;
  /** Action content. JSX children are also accepted. */
  label?: React.ReactNode;
  /** Selects regular or small label and icon styling. */
  size?: 24 | 20 | '24' | '20' | null;
  /** Selects primary foreground or secondary info color. */
  textRole?: 'button' | 'title';
  variant?: 'primary' | 'secondary' | 'success';
  /** Optional leading React node. */
  leftIcon?: React.ReactNode;
  /** Optional trailing React node. */
  rightIcon?: React.ReactNode;
  /** Preserves the caller pressed-state hook. */
  pressed?: boolean;
}

export function TextButton({
  label,
  children,
  size = 24,
  variant = 'primary',
  textRole = 'button',
  disabled = false,
  leftIcon,
  rightIcon,
  pressed = false,
  style,
  ...props
}: TextButtonProps) {
  return (
    <button
      {...props}
      type="button"
      disabled={disabled}
      data-slot="text-button"
      data-size={size ?? 24}
      data-pressed={pressed}
      data-text-role={textRole === 'title' ? textRole : undefined}
      data-variant={variant}
      className={'vsp-text-button ' + (props.className || '')}
      style={style}
    >
      {leftIcon && (
        <span data-slot="text-button-leading">
          {leftIcon}
        </span>
      )}
      <span data-slot="text-button-label">
        {label ?? children}
      </span>
      {rightIcon && (
        <span data-slot="text-button-trailing">
          {rightIcon}
        </span>
      )}
    </button>
  );
}

export function InlineTextButton({ children, size = "regular", tone = "muted", fixedLeading, ...props }:
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    size?: "small" | "regular" | "large";
    tone?: "muted" | "default" | "success";
    fixedLeading?: boolean;
  }) {
  return <button {...props} data-slot="text-button" data-inline-size={size} data-inline-tone={tone} data-fixed-leading={fixedLeading || undefined}>{children}</button>;
}

export interface PaymentTextButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: '24' | '20' | null;
}

export const paymentTextButtonVariants = cva('vp-text-action-payment', {
  variants: { size: { '24': 'vp-text-action-large', '20': 'vp-text-action-small' } },
  defaultVariants: { size: '24' },
});

export const PaymentTextButton = React.forwardRef<HTMLButtonElement, PaymentTextButtonProps>(
  ({ size, className, type = 'button', ...props }, ref) =>
    <button {...props} type={type} ref={ref} data-slot="text-button" className={cn(paymentTextButtonVariants({ size }), className)} />
);
PaymentTextButton.displayName = 'PaymentTextButton';

export const walletTextButtonVariants = cva('vp-text-action-wallet', {
  variants: { size: { '24': 'vp-text-action-large', '20': 'vp-text-action-small' } },
  defaultVariants: { size: '24' },
});

export const WalletTextButton = React.forwardRef<HTMLButtonElement, TextButtonProps>(
  ({ className, style, ...props }, ref) => {
    const override = dlsClassOverrides(className);
    return <TextButton {...props} ref={ref} className={className}
      data-inherit-color={override.color || undefined} data-inherit-font={override.font || undefined}
      style={{ ...override.style, ...style }} />;
  }
);
WalletTextButton.displayName = 'WalletTextButton';

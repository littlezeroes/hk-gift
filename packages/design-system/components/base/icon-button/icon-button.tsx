'use client';

/** icon-button review implementation; contract: ./spec.json (ARCHITECTURE §4). */
import * as React from 'react';
import { Icon, type IconSvg } from "../icon/icon";
import { ChevronLeftSolidIcon, CloseNavIcon } from '../../ui/icons-solid';
import { ArrowLeft02Icon } from '@hugeicons/core-free-icons';
import './icon-button.css';
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** back, close, or an existing Hugeicons glyph. */
  icon: 'back' | 'close' | IconSvg;
  /** Required accessible name. */
  label: string;
  /** Selects the plain or circular surface. */
  shape?: 'plain' | 'circle';
  /** Selects the inherited, default or white icon color. */
  /** inverse: filled dark circle with a white glyph — the main action of an increase/decrease pair (owner 2026-11-26). */
  tone?: 'inherit' | 'default' | 'white' | 'inverse';
  /** Selects the regular or compact target. */
  size?: '44' | '24';
  /** Legacy glyph dimension override; retain for compatibility, new callers use the default. */
  iconSize?: number;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    icon,
    label,
    shape = 'plain',
    tone = 'inherit',
    size = '44',
    iconSize,
    className = '',
    children,
    ...props
  },
  ref
) {
  let glyph: IconSvg;
  if (icon === 'back') glyph = shape === 'circle' ? ChevronLeftSolidIcon : ArrowLeft02Icon;
  else if (icon === 'close') glyph = CloseNavIcon;
  else glyph = icon;
  return (
    <button
      data-slot="icon-button"
      {...props}
      ref={ref}
      type={props.type ?? 'button'}
      className={'vsp-icon-button ' + className}
      data-shape={shape}
      data-icon={typeof icon === 'string' ? icon : undefined}
      data-tone={tone}
      data-nav-back={(icon === 'back' && shape === 'plain') || undefined}
      data-size={size}
      aria-label={label}
    >
      <Icon
        icon={glyph}
        data-slot="icon-button-glyph"
        data-custom-size={iconSize !== undefined || undefined}
        size={iconSize}
        strokeWidth={icon === 'back' && shape === 'circle' ? 0 : 1.7}
      />
      {icon === 'back' && shape === 'plain' && <span className="vsp-back-gsm" data-slot="icon-button-brand-glyph" aria-hidden="true" />}
      {children}
    </button>
  );
});

export interface SurfaceIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Native artwork uses the host glyph at its existing optical size. */
  glyphSize?: "small" | "compact" | "medium" | "regular" | "large";
  appearance?: "plain" | "round" | "surface" | "history-back";
  tone?: "inherit" | "default";
}

export const SurfaceIconButton = React.forwardRef<HTMLButtonElement, SurfaceIconButtonProps>(function SurfaceIconButton(
  { appearance = "plain", glyphSize, tone = "inherit", children, className, ...props }, ref
) {
  return <button {...props} ref={ref} data-slot="icon-button" data-surface-shape={appearance}
    data-glyph-size={glyphSize} data-tone={tone} className={className}>
    {children}
  </button>;
});

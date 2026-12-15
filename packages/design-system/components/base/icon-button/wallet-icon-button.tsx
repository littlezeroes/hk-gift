/** Wallet navigation appearance backed by the DLS Button surface. */
'use client';

import '@vsp/design-system/components/ui/adapter-icon-button.css';
import * as React from 'react';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import { ArrowLeft02Icon, Cancel01Icon } from '@hugeicons/core-free-icons';
import { Button, type ButtonProps } from '@vsp/design-system/components/base/button/button';
import { ChevronLeftSolidIcon } from '../../ui/icons-solid';
import { cn } from '@vsp/design-system/lib/utils';

export interface WalletIconButtonProps
  extends Omit<ButtonProps, 'variant' | 'size' | 'intent' | 'leftIcon' | 'children' | 'motion' | 'tone'> {
  icon: 'back' | 'close' | IconSvgElement;

  label: string;
  shape?: 'plain' | 'circle';
  /** inverse: filled dark circle with a white glyph (circle shape) — main action of an increase/decrease pair. */
  tone?: 'inherit' | 'default' | 'white' | 'inverse';
  size?: '44' | '24';
  iconSize?: number;
  strokeWidth?: number;

  children?: React.ReactNode;
}

const WalletIconButton = React.forwardRef<HTMLButtonElement, WalletIconButtonProps>(
  (
    {
      icon,
      label,
      shape = 'plain',
      tone = 'inherit',
      size = '44',
      iconSize,
      strokeWidth = 1.7,
      className,
      children,
      ...props
    },
    ref
  ) => {
    let glyph: IconSvgElement;
    if (icon === 'back') glyph = ArrowLeft02Icon;
    else if (icon === 'close') glyph = Cancel01Icon;
    else glyph = icon;

    let paddingClass = 'vp-adapter-icon-button-p-10';
    if (shape === 'circle') paddingClass = 'vp-adapter-icon-button-p-4';
    else if (icon === 'back') {
      paddingClass = 'vp-adapter-icon-button-py-10 vp-adapter-icon-button-pl-12 vp-adapter-icon-button-pr-8';
    }
    let toneClass = 'vp-adapter-icon-button-text-foreground';
    if (tone === 'inherit') toneClass = 'vp-adapter-icon-button-text-inherit';
    else if (tone === 'white') toneClass = 'vp-adapter-icon-button-white';
    else if (tone === 'inverse') toneClass = 'vp-adapter-icon-button-text-inherit';

    let glyphContent: React.ReactNode;
    if (shape === 'circle') {
      const circleSize = icon === 'close' ? 'var(--vp-size-icon-md)' : 'var(--vp-size-icon-lg)';
      const circleGlyph = icon === 'back' ? ChevronLeftSolidIcon : glyph;
      let circleStroke: number | undefined = strokeWidth;
      if (icon === 'back') circleStroke = undefined;
      else if (icon === 'close') circleStroke = 1.75;
      glyphContent = (
        <span
          data-slot="icon-button-circle"
          className={tone === 'inverse'
            ? "grid vp-adapter-icon-button-size-36 place-items-center vp-adapter-icon-button-rounded-full vp-adapter-icon-button-border vp-adapter-icon-button-inverse"
            : "grid vp-adapter-icon-button-size-36 place-items-center vp-adapter-icon-button-rounded-full vp-adapter-icon-button-border vp-adapter-icon-button-border-border vp-adapter-icon-button-bg-background opacity-80"}
        >
          <HugeiconsIcon
            data-slot="icon-button-glyph"
            icon={circleGlyph}
            size={iconSize ?? circleSize}
            strokeWidth={circleStroke}
          />
        </span>
      );
    } else {
      glyphContent = (
        <HugeiconsIcon
          data-slot="icon-button-glyph"
          icon={glyph}
          size={iconSize ?? 'var(--vp-size-icon-lg)'}
          strokeWidth={strokeWidth}
          data-back-glyph={icon === 'back' ? 'huge-arrow' : undefined}
        />
      );
    }
    return (
      <Button
        ref={ref}
        variant="secondary"
        size="32"
        motion="none"
        aria-label={label}
        data-slot="icon-button"
        data-shape={shape}
        data-tone={tone}
        data-icon={typeof icon === 'string' ? icon : undefined}
        className={cn(
          'shrink-0 vp-adapter-icon-button-rounded-full vp-adapter-icon-button-gap-0 vp-adapter-icon-button-hide-background',
          size === '44'
            ? 'vp-adapter-icon-button-size-44'
            : 'vp-adapter-icon-button-size-24 vp-adapter-icon-button-p-0',
          size === '44' && paddingClass,
          toneClass,
          className
        )}
        {...props}
      >
        {glyphContent}
        {children}
      </Button>
    );
  }
);

WalletIconButton.displayName = 'WalletIconButton';

export { WalletIconButton };

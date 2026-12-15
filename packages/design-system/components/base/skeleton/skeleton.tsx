/** Skeleton implementation and contract in spec.json. */
import * as React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@vsp/design-system/lib/utils';
import './skeleton.css';

export type SkeletonVariant = 'shape' | 'text' | 'circle' | 'rect' | 'card';
export const skeletonVariants = cva('vsp-skeleton');
export const nativeSkeletonVariants = cva('vp-native-skeleton', {
  variants: { variant: {
    shape: 'vp-native-skeleton-shape', text: 'vp-native-skeleton-text', circle: 'vp-native-skeleton-circle',
    rect: 'vp-native-skeleton-rect', card: 'vp-native-skeleton-card',
  } },
  defaultVariants: { variant: 'text' },
});
export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant | null;
  width?: string | number;
  height?: string | number;
  still?: boolean;
  surface?: 'wallet' | 'native';
}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(function Skeleton(
  { variant = 'text', width, height, still = false, surface, className, style, ...props }, ref
) {
  const native = surface === 'native';
  const shape = variant === 'shape' || !variant ? 'text' : variant;
  const walletOwnsWidth = surface === 'wallet' && /__|(?:^|[\s:])(?:w|size)-/.test(className ?? '');
  return <div {...props} ref={ref} data-slot="skeleton"
    data-variant={native ? variant : shape} data-custom-height={height !== undefined || undefined}
    data-still={still || undefined}
    {...(native ? {} : { role: 'progressbar', 'aria-label': 'Loading', 'aria-busy': true })}
    className={native ? cn(nativeSkeletonVariants({ variant }), className) : "vsp-skeleton " + (className || "")}
    style={{ width: width ?? (!native && !walletOwnsWidth && shape === 'circle' ? height : undefined), height, ...style }} />;
});

export const WalletSkeleton = React.forwardRef<HTMLDivElement, SkeletonProps>((props, ref) => <Skeleton {...props} ref={ref} surface="wallet" />);
export const NativeSkeleton = React.forwardRef<HTMLDivElement, SkeletonProps>((props, ref) => <Skeleton {...props} ref={ref} surface="native" />);
WalletSkeleton.displayName = 'WalletSkeleton';
NativeSkeleton.displayName = 'NativeSkeleton';

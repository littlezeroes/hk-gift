import type { ComponentPropsWithRef } from 'react';
import './device-frame-surface.css';

type DeviceProfile = "compact-frame" | "showcase-frame" | "wallet-display" | "comparison" | "mini-wallet" | "scanner-display" | "payment-display" | "festival-bezel" | "festival-display" | "driver-bezel" | "driver-display" | "loan-bezel" | "loan-display";

type SurfaceProps = {
  profile?: DeviceProfile;
  from?: 'compact' | 'tablet';
} & (({ as?: 'div' } & ComponentPropsWithRef<'div'>) | ({ as: 'iframe' } & ComponentPropsWithRef<'iframe'>));

export function DeviceFrameSurface(properties: SurfaceProps) {
  const slot = { 'data-slot': 'screen-device-frame', 'data-profile': properties.profile, 'data-from': properties.from };
  if (properties.as === 'iframe') {
    const { as, profile, from, ...native } = properties;
    return <iframe {...native} {...slot} />;
  }
  const { as, profile, from, ...native } = properties;
  return <div {...native} {...slot} />;
}

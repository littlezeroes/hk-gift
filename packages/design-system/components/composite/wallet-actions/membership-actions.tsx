'use client';
import type { ButtonHTMLAttributes, ComponentType } from 'react';
import { size } from '../../../../tokens/generated/size';
import './wallet-actions.css';

type NativeActionProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'style' | 'type'>;

/** Full-width membership CTA. The selected VinClub theme supplies its ink and surface. */
const membershipActionClasses = { primary: 'vx-primary', reward: 'vs-cta', inline: 'vs-pill', claim: 'vh-cta' } as const;

export function MembershipActionButton({ variant = 'primary', ...props }: NativeActionProps & {
  variant?: keyof typeof membershipActionClasses;
}) {
  return <button type="button" className={membershipActionClasses[variant]} data-slot="wallet-actions-membership-action" data-appearance={variant} {...props} />;
}

/** Compact wallet balance action in the membership header. Its icon slot preserves the host glyph. */
export function MembershipWalletButton({ label, balance, trailingIcon: Icon, ...props }: Omit<NativeActionProps, 'children'> & {
  label: string;
  balance: string;
  trailingIcon: ComponentType<{ size: number }>;
}) {
  return <button type="button" className="vx-pay" data-slot="wallet-actions-membership-balance" {...props}>
    <small data-slot="wallet-actions-balance-label">{label}</small>
    <b data-slot="wallet-actions-balance-value">{balance}</b>
    <Icon size={size['vp-light']['size-product-small-icon']} />
  </button>;
}

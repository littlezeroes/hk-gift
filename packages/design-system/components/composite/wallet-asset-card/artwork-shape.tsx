import {createElement, type ComponentPropsWithRef, type ElementType} from 'react';
import './artwork-shape.css';

export type WalletArtworkKind = "bill-wallet" | "bill-pocket" | "rewards-pouch" | "unpack-tray" | "unpack-note" | "metal-card" | "unpack-card" | "unpack-pocket" | "membership-tier" | "leather-card" | "leather-back";

/** Native artwork element. The canonical silhouette and pseudo-elements live in the artwork stylesheet. */
export function WalletArtwork<E extends ElementType = 'span'>({
  as, kind, ...native
}: { as?: E; kind: WalletArtworkKind } & Omit<ComponentPropsWithRef<E>, 'as' | 'kind'>) {
  const Part = as ?? 'span';
  const slot = typeof Part === 'string' ? {'data-slot': 'wallet-asset-card-artwork'} : {};
  return createElement(Part, { ...native, ...slot, 'data-wallet-artwork': kind });
}

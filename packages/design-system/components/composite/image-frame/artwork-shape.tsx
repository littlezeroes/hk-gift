import {createElement, type ComponentPropsWithRef, type ElementType} from 'react';
import './artwork-shape.css';

export type ImageArtworkKind = "palette-value" | "confetti" | "award-spark" | "membership-clock" | "rewards-clock" | "envelope" | "envelope-fold" | "envelope-top" | "envelope-bottom" | "family-flower" | "flip-counter" | "counter-seam" | "folder" | "train" | "bill-note" | "banknote" | "receipt" | "voucher-artwork" | "flip-digit" | "service-crop" | "story-thumb";

/** Native artwork element. The canonical silhouette and pseudo-elements live in the artwork stylesheet. */
export function ImageArtwork<E extends ElementType = 'span'>({
  as, kind, ...native
}: { as?: E; kind?: ImageArtworkKind } & Omit<ComponentPropsWithRef<E>, 'as' | 'kind'>) {
  const Part = as ?? 'span';
  const slot = typeof Part === 'string' ? {'data-slot': 'image-frame-artwork'} : {};
  return createElement(Part, { ...native, ...slot, 'data-image-artwork': kind });
}

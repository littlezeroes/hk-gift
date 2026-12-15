/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import type { CSSProperties } from "react";
import { visualSources, gsmVisualSources, type VisualKey } from "./visual-sources";
import "../../ui/visual-artwork.css";
import { size } from "../../../../tokens/generated/size";
const sizes = size["vp-light"];

export type { VisualKey } from "./visual-sources";
/** Artwork is selected by task/state, not by an arbitrary line icon. */
export function VisualArtwork({
  asset,
  size = sizes["size-rest-visual"],
  alt = "",
  style,
}: {
  asset: VisualKey;
  size?: number;
  alt?: string;
  style?: CSSProperties;
}) {
  const gsm = gsmVisualSources[asset];
  return (
    <span
      data-slot="visual-artwork"
      className="vsp-visual-artwork"
      data-visual-asset={asset}
      style={{ display: "inline-flex", flexShrink: 0, width: size, height: size, ...style }}
    >
      <img
        data-slot="visual-artwork-img-2"
        className={gsm ? "vsp-artwork-vsp" : undefined}
        src={visualSources[asset]}
        width={size}
        height={size}
        alt={alt}
        aria-hidden={!alt || undefined}
        decoding="async"
      />
      {gsm && (
        <img
          data-slot="visual-artwork-img-3"
          className="vsp-artwork-gsm"
          src={gsm}
          width={size}
          height={size}
          alt={alt}
          aria-hidden={!alt || undefined}
          decoding="async"
        />
      )}
    </span>
  );
}

/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import type { CSSProperties } from "react";
import { serviceVisualUrl, gsmServiceVisualUrl } from "./service-visual";
import "../../ui/service-artwork.css";
import { size } from "../../../../tokens/generated/size";
const sizes = size["vp-light"];

/** One service identity across home, onboarding, receipts and history. Brand
 * swaps through CSS, including inert review canvases, without remounting UI. */
export function ServiceArtwork({
  name,
  size = sizes["size-rest-service"],
  className = "",
  style,
}: {
  name: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      data-slot="service-artwork"
      className={"vsp-service-artwork " + className}
      aria-hidden
      style={{ width: size, height: size, ...style }}
    >
      <img
        data-slot="service-artwork-img-2"
        data-service-brand="vsp"
        src={serviceVisualUrl(name)}
        alt=""
        width={size}
        height={size}
      />
      <img
        data-slot="service-artwork-img-3"
        data-service-brand="gsm"
        src={gsmServiceVisualUrl(name)}
        alt=""
        width={size}
        height={size}
      />
    </span>
  );
}

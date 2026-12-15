"use client";
/* Shipped implementation; see spec.json. ARCHITECTURE §4. */
import "../../ui/earn-pig.css";
import { size } from "../../../../tokens/generated/size";
const sizes = size["vp-light"];

export function EarnPig({ size = sizes["size-rest-pig"] }: { size?: number }) {
  return (
    <span
      data-slot="earn-pig"
      className="vsp-earn-pig"
      style={{ width: size, height: size }}
      aria-label="Heo Sinh lời"
    >
      <img
        data-slot="earn-pig-img-2"
        className="vsp-earn-pig-body"
        src={new URL("../../../visual-system/assets/earn-pig.webp", import.meta.url).href}
        alt=""
        width={size}
        height={size}
      />
      {[0, 1, 2].map((i) => (
        <img
          data-slot="earn-pig-img-3"
          key={i}
          className="vsp-earn-pig-coin"
          src={new URL("../../../visual-system/assets/earn-coin.webp", import.meta.url).href}
          alt=""
          width={sizes["size-rest-pig-coin"]}
          height={sizes["size-rest-pig-coin"]}
          style={{
            animationDelay: [
              "0s",
              "var(--vp-motion-rest-pig-stagger-duration)",
              "var(--vp-motion-rest-pig-second-stagger-duration)",
            ][i],
          }}
        />
      ))}
    </span>
  );
}

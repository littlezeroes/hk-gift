/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import type { ReactNode } from "react";
import "../../ui/products.css";
export function ServiceIcon({
  children,
  treatment,
}: {
  children: ReactNode;
  treatment: "outline" | "duotone";
}) {
  return (
    <span
      data-slot="service-icon"
      className="vh-service-glyph"
      data-treatment={treatment}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

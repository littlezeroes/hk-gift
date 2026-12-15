/* Web implementation and Home renderer; see spec.json. ARCHITECTURE §4. */
"use client";

import { useId, type CSSProperties, type HTMLAttributes } from "react";
import lens from "../../../src/react-dom/glass-lens.json";
import styles from "../../../src/react-dom/glass-bar.module.css";

/** Uses the same lens, tint, blur and edge highlights as GlassBar. */
export function GlassSurface({
  children,
  className = "",
  style,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const id = `surface${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div
      data-slot="glass-surface"
      {...props}
      data-vsp-glass-surface
      className={`${styles.surface} ${className}`}
      style={
        {
          "--glass-surface": "var(--vp-color-component-glass-surface)",
          "--glass-lens": `url(#${id})`,
          WebkitBackdropFilter:
            "blur(var(--vp-size-surface-key-inset)) saturate(1.08)",
          backdropFilter: `url(#${id}) blur(var(--vp-size-surface-key-inset)) saturate(1.08)`,
          ...style,
        } as CSSProperties
      }
    >
      <svg
        data-slot="glass-surface-glass-surface-2"
        width="0"
        height="0"
        aria-hidden="true"
        focusable="false"
        className={styles.defs}
      >
        <defs
          dangerouslySetInnerHTML={{
            __html: lens.filter.replace("__GLASS_LENS_ID__", id),
          }}
        />
      </svg>
      {children}
    </div>
  );
}

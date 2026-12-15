"use client";
/* Shipped product implementation; see spec.json. ARCHITECTURE §4. */
import { useRef, type CSSProperties, type HTMLAttributes, type ReactNode, type MouseEvent } from "react";
import { useLiquidGlass } from "../../../src/react-dom/liquid-glass";
import "./wallet-actions.css";
export type WalletAction = {
  label: string;
  icon: ReactNode;
  subtitle?: string;
  onPress: (event: MouseEvent<HTMLButtonElement>) => void;
};
export function WalletActions({
  items,
  ...props
}: HTMLAttributes<HTMLElement> & { items: WalletAction[] }) {
  return (
    <nav data-slot="wallet-actions" {...props} className="vh-actions">
      {items.map((item) => (
        <button
          data-slot="wallet-actions-button"
          type="button"
          key={item.label}
          onClick={item.onPress}
        >
          {item.icon}
          <strong data-slot="wallet-actions-strong">{item.label}</strong>
          {item.subtitle && (
            <small data-slot="wallet-actions-small" className="vp-action-sub">
              {item.subtitle}
            </small>
          )}
        </button>
      ))}
    </nav>
  );
}

/** Rounded shortcuts on the wallet pocket or an individual account card. */
export function WalletRoundAction({ label, icon, onPress, glow, disabled, locked, glass, appearance = "pocket" }: {
  label: string;
  icon: ReactNode;
  onPress: () => void;
  glow?: boolean;
  disabled?: boolean;
  /** Unavailable but still tappable (e.g. wallet under maintenance): greyed, aria-disabled, onPress explains why. */
  locked?: boolean;
  /** GlassBar liquid-glass material (useLiquidGlass refraction + soft rim; frosted fallback off Chromium / reduced transparency). */
  glass?: boolean;
  appearance?: "pocket" | "home";
}) {
  const glassRef = useRef<HTMLSpanElement>(null);
  /* user 04/12 "button glass ok nhưng phải mờ border hơn": rim softer than GlassBar (0.9); "border vẫn dầy quá" → narrow band 8 + scale 30 so the refracted ring is thin. */
  const lens = useLiquidGlass(glassRef, { rimOpacity: 0.25, band: 8, scale: 30 });
  return <button type="button" data-slot="wallet-actions-pocket-button" aria-label={appearance === "pocket" ? label : undefined}
    data-appearance={appearance} data-glow={glow || undefined} data-locked={locked || undefined} aria-disabled={locked || undefined} disabled={disabled} onClick={onPress}>
    {glass && lens.filter && <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}><defs>{lens.filter}</defs></svg>}
    <span ref={glass ? glassRef : undefined} data-glass={glass ? (lens.active ? "refraction" : "fallback") : undefined}
      style={glass ? { "--glass-lens": `url(#${lens.id})` } as CSSProperties : undefined}>{icon}</span>{appearance === "home" ? <strong>{label}</strong> : <small>{label}</small>}
  </button>;
}

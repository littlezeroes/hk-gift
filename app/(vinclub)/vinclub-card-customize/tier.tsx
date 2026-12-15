"use client";

import { createContext, useContext } from "react";
import { TierBadge } from "@vinclub-app/vinclub-home/rank/badge";
import { DEFAULT_TIER, TIERS, type TierInfo } from "./data";

const TierContext = createContext<TierInfo>(TIERS[DEFAULT_TIER]);
export const TierProvider = TierContext.Provider;
export const useTier = () => useContext(TierContext);

/** The tier's mark: the home tier icon for Vàng, the rank study's "Lăng kính" diamond badge for Kim Cương. */
export function TierArt({ size, className }: { size: number; className?: string }) {
  const tier = useTier();
  if (tier.id === "kim-cuong") return <TierBadge tier="platinum" variant="diamond" size={size} className={className} />;
  return <img className={className} src="/vinclub-duo/tier/vang@3x.png" alt="" width={size} height={size} draggable={false} />;
}

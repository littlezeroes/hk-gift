"use client";

import { useRef } from "react";
import VinClubHome from "../page";
import "./premium.css";
import { useHoloMaterial } from "./use-holo-material";

/**
 * Web adaptation of NativeCook Holo Cash Card's light-following material and
 * damped release. The original VinClub page owns every node, route and flow.
 * Reference: https://nativecook.dev/blocks/holo-cash-card/
 * No autoplay, balance accrual, invented reward or replacement navigation.
 */
export default function PremiumHome() {
  const host = useRef<HTMLDivElement>(null);
  useHoloMaterial(host);
  return <div ref={host} className="nc-premium"><VinClubHome /></div>;
}

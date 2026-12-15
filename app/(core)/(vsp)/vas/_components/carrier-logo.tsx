"use client"

/**
 * Carrier logo (Viettel, MobiFone, Vinaphone, Vietnamobile, Gmobile, Wintel) from /public/vas/logos.
 * Itel and unknown carriers have no asset in Figma → neutral DLS tile with a SIM glyph.
 *
 * API
 *   <CarrierLogo carrierId size? className? />   size 44 (default) | 40 | 32 | 24
 */

import { Simcard01Icon } from "@hugeicons/core-free-icons"
import { getCarrier } from "../_lib/data"
import { LogoTile, type LogoSize } from "./provider-logo"

export function CarrierLogo({ carrierId, size = 44, className }: { carrierId: string | null | undefined; size?: LogoSize; className?: string }) {
  const carrier = getCarrier(carrierId)
  return <LogoTile src={carrier?.logo} alt={carrier?.name ?? "Nhà mạng"} size={size} fallback={Simcard01Icon} className={className} />
}

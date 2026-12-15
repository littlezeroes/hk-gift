"use client"

/**
 * Round logo tiles (image assets exported from Figma into /public/vas/logos). A missing logo renders a neutral
 * DLS tile with a generic glyph — a brand mark is never drawn by hand.
 *
 * API
 *   <LogoTile src alt size? fallback? className? />     generic tile: 44 (default) | 40 | 32 | 24, white, 1px Border
 *   <ProviderLogo providerId size? className? />        bill / loan provider (see PROVIDERS in _lib/data)
 */

import * as React from "react"
import { type IconSvgElement } from "@hugeicons/react"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import { BulbChargingIcon, DropletIcon, MoneyBag01Icon, SmartPhone01Icon, Wifi01Icon } from "@hugeicons/core-free-icons"
import { cn } from "@core/lib/utils"
import { getProvider, type Provider } from "../_lib/data"

export type LogoSize = 44 | 40 | 32 | 24

export function LogoTile({ src, alt, size = 44, fallback, className }: { src: string | null | undefined; alt: string; size?: LogoSize; /** Glyph shown when there is no image. */ fallback: IconSvgElement; className?: string }) {
  const [broken, setBroken] = React.useState(false)
  const image = src && !broken
  return (
    <span data-slot="logo-tile" data-logo={image ? "image" : "fallback"} role="img" aria-label={alt} style={{ width: size, height: size }}
      className={cn("relative grid shrink-0 place-items-center overflow-hidden rounded-full border border-border", image ? "bg-surface-white" : "bg-secondary text-foreground", className)}>
      {image
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={src} alt="" width={size} height={size} className="size-full object-cover" onError={() => setBroken(true)} />
        : <Icon icon={fallback} size={size >= 40 ? 24 : size >= 32 ? 18 : 14} strokeWidth={1.5} aria-hidden />}
    </span>
  )
}

const SERVICE_GLYPH: Record<Provider["service"], IconSvgElement> = { electric: BulbChargingIcon, water: DropletIcon, internet: Wifi01Icon, loan: MoneyBag01Icon, postpaid: SmartPhone01Icon }

export function ProviderLogo({ providerId, size = 44, className }: { providerId: string | null | undefined; size?: LogoSize; className?: string }) {
  const provider = getProvider(providerId)
  return <LogoTile src={provider?.logo} alt={provider?.name ?? "Nhà cung cấp"} size={size} fallback={SERVICE_GLYPH[provider?.service ?? "electric"]} className={className} />
}

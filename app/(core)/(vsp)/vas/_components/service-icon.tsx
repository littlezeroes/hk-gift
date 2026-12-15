"use client"

/**
 * Icon of the 7 VAS services: the shared 3D service art, no backing circle (user 2026-11-17 "icon bỏ hết circle xám").
 *
 * API
 *   <ServiceIcon service size? className? />     service: ServiceId · size 44 (default) | 56 | 40
 */

import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { cn } from "@core/lib/utils"
import { serviceArt } from "./service-heading"
import type { ServiceId } from "../_lib/data"

/* The service's 3D art in the Background/Surface/Secondary circle — the same art as Lịch sử rows and the Home tiles
   (@vinpay/lib/service-art), no longer a stroke glyph. */
export function ServiceIcon({ service, size = 44, className }: { service: ServiceId; size?: 40 | 44 | 56; className?: string }) {
  return (
    <div data-slot="service-icon" aria-hidden="true" style={{ width: size, height: size }} className={cn("grid shrink-0 place-items-center", className)}>
      <ImageFrame src={serviceArt(service)} alt="" className="rounded-none bg-transparent [&_img]:object-contain" style={{ width: size, height: size }} />
    </div>
  )
}

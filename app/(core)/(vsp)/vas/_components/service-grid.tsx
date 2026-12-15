"use client"
import { ImageFrame } from "@vsp/design-system/components/composite/image-frame/image-frame"
import { Button } from "@vsp/design-system/components/base/button/button"
import { getService, serviceHref, type ServiceId } from "../_lib/data"
import { useVasRouter } from "../_lib/nav"
import { ServiceIcon } from "./service-icon"
import { serviceArt } from "./service-heading"
export function ServiceGrid({ services, columns=3, appearance="glyph" }: { services: ServiceId[]; columns?:3|4; appearance?:"glyph"|"art" }) {
 const router = useVasRouter()
 return <div className={`grid ${columns===4?"grid-cols-4":"grid-cols-3"} gap-x-[var(--vp-space-inline-md)] gap-y-[var(--vp-space-stack-md)] py-[var(--vp-space-card-padding-compact)]`}>{services.map(id => <div className="flex flex-col items-center gap-[var(--vp-space-stack-sm)]" key={id}>
  <Button variant="secondary" size="48" className={appearance === "art" ? "h-[56px] w-[56px] bg-transparent p-0 shadow-none" : "h-[56px] w-[56px] p-0"} aria-label={getService(id).label} onClick={() => router.push(serviceHref(id))}>{appearance === "art" ? <ImageFrame src={serviceArt(id)} alt="" className="h-[56px] w-[56px] rounded-none bg-transparent [&_img]:object-contain" /> : <ServiceIcon service={id} size={56} />}</Button>
  <span className="[font-family:var(--vp-type-title-xs-family)] text-[length:var(--vp-type-title-xs-size)] leading-[var(--vp-type-title-xs-line-height)] font-[number:var(--vp-type-title-xs-weight)] tracking-[var(--vp-type-title-xs-letter-spacing)]">{getService(id).label}</span>
 </div>)}</div>
}

"use client"

/**
 * "Chọn dịch vụ" sheet (PO 23/11, was "Thanh toán") — pick a service (Figma 40018622:28615 · 29085 · 29305 · 29804 · 29667).
 * Sections: Thanh toán hóa đơn (Điện, Nước, Internet, Khoản vay, Cước trả sau) · Điện thoại (Nạp tiền, Mua mã thẻ, Mua data).
 * Only VAS Home uses it now: "Thêm hóa đơn mới" (no saved bill yet) asks which bill first (groups=["bill"]).
 * Switching service from an input step is gone — PO Thành 01/12: cắt tính năng chuyển service (the X on the service pill
 * goes back instead, 26/11).
 *
 * API
 *   <ServiceSwitchSheet
 *     onClose: () => void
 *     onSelect: (service: ServiceId) => void   what to open for the picked service
 *     groups?: ("bill" | "phone")[]          only these sections; default both
 *     release?: string | null                 ?release= build; "31-1" leaves out Cước trả sau
 *   />
 */

import * as React from "react"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { SERVICE_GROUPS, getService, serviceInRelease, type ServiceId } from "../_lib/data"
import { ServiceIcon } from "./service-icon"
import { VasSheet } from "./vas-sheet"

export function ServiceSwitchSheet({ onClose, onSelect, groups, release }: { onClose: () => void; onSelect: (service: ServiceId) => void; groups?: (typeof SERVICE_GROUPS)[number]["id"][]; release?: string | null }) {
  return (
    <VasSheet title="Chọn dịch vụ" onClose={onClose}>
      <div data-service-switch className="flex flex-col pb-[var(--vp-space-stack-sm)]">
        {SERVICE_GROUPS.filter(group => !groups || groups.includes(group.id)).map(group => (
          <section key={group.id} className="flex flex-col gap-[var(--vp-space-stack-md)] pt-[var(--vp-space-section-gap)]" aria-label={group.title}>
            <h3 className="[font-family:var(--vp-type-title-s-family)] text-[length:var(--vp-type-title-s-size)] leading-[var(--vp-type-title-s-line-height)] font-[number:var(--vp-type-title-s-weight)] tracking-[var(--vp-type-title-s-letter-spacing)] text-foreground">{group.title}</h3>
            <div>
              {group.services.filter(id => serviceInRelease(id, release)).map(id => {
                const service = getService(id)
                return <ItemListItem prefixType="avatar" key={id} label={service.label} prefix={<ServiceIcon service={id} />} onPress={() => onSelect(id)} />
              })}
            </div>
          </section>
        ))}
      </div>
    </VasSheet>
  )
}

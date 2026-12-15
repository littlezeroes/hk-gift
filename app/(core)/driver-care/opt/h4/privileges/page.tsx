"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import Link from "next/link"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { ChevronLeft } from "../../../_icons"
import { useDC } from "../../../_ui"
import { useBack } from "../detail-kit"
import { OFFLINE_PRIVILEGES } from "./data"
import { PrivilegeTickets } from "./ticket"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* Màn "Ưu đãi đối tác" (Home › Xem thêm): toàn bộ ưu đãi tại điểm đối tác, cùng vé với Home */
export default function PartnerOffers() {
  const { seg, href } = useDC()
  const back = useBack()
  const vehicle: "2W" | "4W" = seg.startsWith("4w") ? "4W" : "2W"
  return <main className="relative mx-auto w-full max-w-[390px] min-h-screen bg-sub-primary text-foreground pb-[var(--vp-space-section-break)]">
    <Header hostTypography variant="large-title" largeTitle="Ưu đãi đối tác" className="bg-sub-primary"
      leading={<SurfaceIconButton type="button" onClick={back} aria-label="Quay lại" glyphSize="regular"><ChevronLeft /></SurfaceIconButton>} />
    <p className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-md)] typo-body-s text-foreground-secondary">Xuất trình mã tại điểm đối tác để được giảm giá.</p>
    <PrivilegeTickets items={OFFLINE_PRIVILEGES} vehicle={vehicle} href={href} />
    <HomeIndicatorBar className="mx-auto mt-[var(--vp-space-section-group-gap)]" />
  </main>
}

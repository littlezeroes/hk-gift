"use client"
/* Tất cả dịch vụ — mở từ "Xem tất cả" ở khu Dịch vụ trên Tiện ích khi có hơn 6 dịch vụ (Teams "[Tiện ích Vinclub] Home ví",
   Trâm 17/11 mục 2). Danh mục và nguồn tên: ./_data.ts. Khung = AccountFrame (Header DLS, cùng template VinClub / GSM như
   Cài đặt › Thông tin tài khoản): VinClub = ClubSection mỗi nhóm; GSM = Section dòng phẳng.
   Review: ?services=2..7 (số dịch vụ đang mở trên kênh, mặc định 7) · ?soon=train (Vé tàu Sắp ra mắt). */
import * as React from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { ClubSection, Section } from "@vsp/design-system/components/composite/section/section"
import { ServiceArtwork } from "@vsp/design-system/components/composite/service-artwork/service-artwork"
import { AccountFrame, useAccountNav, useToast, useVinclubTemplate } from "../account/_frame"
import account from "../account/account.module.css"
import { SERVICE_WIDGETS, serviceCatalog, type ServiceEntry } from "./_data"

export function AllServicesScreen() {
  const query = useSearchParams()
  const vinclub = useVinclubTemplate()
  const go = useAccountNav()
  const [toast, toastNode] = useToast()
  const count = Number(query.get("services")) || SERVICE_WIDGETS.length
  const groups = serviceCatalog(count, query.get("soon") === "train")
  const embeddedHost = query.get("embedded") === "1" && query.get("hostCanvas") === "sumeria"
  const back = () => {
    if (embeddedHost && window.parent !== window) { window.parent.postMessage({ type: "vsp:home" }, document.referrer ? new URL(document.referrer).origin : window.location.origin); return }
    window.history.back()
  }
  /* Dịch vụ chưa có luồng trong prototype: cùng câu "Tính năng đang được phát triển" của Tiện ích. Sắp ra mắt: dòng tắt + badge. */
  const open = (s: ServiceEntry) => s.href ? go(s.href) : toast("Tính năng đang được phát triển")
  const row = (s: ServiceEntry) => <ItemListItem key={s.id} className={account.row} label={s.label} sublabel={s.soon ? undefined : s.sub} prefixType="avatar"
    prefix={<ServiceArtwork name={s.art} size={40} />} suffix={s.soon ? <Badge variant="info">Sắp ra mắt</Badge> : undefined} showChevron={!s.soon} disabled={s.soon} onPress={s.soon ? undefined : () => open(s)} />
  return <AccountFrame title="Tất cả dịch vụ" scenarioId="tien-ich-all-services" onBack={back} overlay={undefined}>
    {vinclub
      ? <div className={account.clubStack}>{groups.map(g => <ClubSection key={g.id} title={g.title} aria-label={g.title}>{g.services.map(row)}</ClubSection>)}</div>
      : groups.map(g => <Section key={g.id} title={g.title} paddingBottom={false}>{g.services.map(row)}</Section>)}
    {toastNode}
  </AccountFrame>
}

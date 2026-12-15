"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Badge } from "@vsp/design-system/components/base/badge/badge"
import { Tab } from "@vsp/design-system/components/composite/tab/tab"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { MediaCard } from "../../home-kit"
import { useBack } from "../../detail-kit"
import { useDC } from "../../../../_ui"
import { VOUCHER_DETAILS, voucherScene } from "../details"

// Dữ liệu minh hoạ ví đã cấp; không suy diễn trạng thái thật từ hạng hay thời điểm phát hành.
const WALLET = VOUCHER_DETAILS.slice(0, 6).map((voucher, i) => ({ voucher, status: i === 4 ? "used" : i === 5 ? "expired" : i === 3 ? "preparing" : "available" }))
const LABELS: Record<string, string> = { available: "Có thể dùng", preparing: "Đang chuẩn bị", used: "Đã dùng", expired: "Hết hạn" }
export default function MyVouchers() {
  const sp = useSearchParams(), router = useRouter(), back = useBack()
  const { href } = useDC()
  const tab = sp.get("tab") === "used" ? "used" : "available"
  const items = sp.get("wallet") === "empty" ? [] : WALLET.filter(item => tab === "used" ? ["used", "expired"].includes(item.status) : ["available", "preparing"].includes(item.status))
  return <main className="mx-auto max-w-[390px] min-h-screen bg-sub-primary text-foreground pb-[var(--vp-layout-clearance-action)]">
    <Header hostTypography title="Ví voucher" leading={<Button variant="secondary" size="32" aria-label="Quay lại" onClick={back}><ChevronLeft size={22} /></Button>} />
    <Tab tabs={[{ value: "available", label: "Có thể dùng" }, { value: "used", label: "Đã sử dụng" }]} activeTab={tab} onTabChange={value => router.replace(href("/driver-care/opt/h4/voucher/cua-toi", { tab: value }))} />
    <section className="px-[var(--vp-space-card-padding)]">
      <h1 className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">{tab === "used" ? "Ưu đãi đã sử dụng và hết hạn" : "Ưu đãi đã cấp cho bạn"}</h1>
      <p className="pb-[var(--vp-space-stack-md)] typo-body-s text-foreground-secondary">Voucher hạng cũ còn hạn vẫn dùng được khi bạn đổi hạng.</p>
      {items.length === 0 ? <div className="rounded-28 bg-background p-[var(--vp-space-card-padding)]"><h2 className="typo-title-s">{tab === "used" ? "Chưa có ưu đãi đã sử dụng" : "Chưa có ưu đãi có thể dùng"}</h2><p className="pt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Ưu đãi của bạn sẽ hiển thị tại đây.</p></div> : <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">{items.map(({ voucher: v, status }) => <MediaCard key={v.id} full tear size="s" title={v.label} sub={`${v.name} · ${v.sub}`} href={href(`/driver-care/opt/h4/voucher/${v.id}`, { vs: status === "available" ? "available" : status })} art={<img src={voucherScene(v)} alt="" className="absolute inset-0 size-full object-cover" />} badge={<Badge className="bg-secondary text-foreground typo-caption-s">{LABELS[status]}</Badge>} meta={<span>HSD {v.expires ?? "Đang cập nhật"}</span>} />)}</div>}
    </section>
    <FixedBottom showHomeIndicator className="mx-auto max-w-[390px]" />
  </main>
}

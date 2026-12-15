"use client"

import * as React from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { useDC } from "../../../_ui"
import { TIERS, personaOf, rankTier } from "../../../_persona"
import { CAT_SHORT, reached } from "../../../_content"
import { VOUCHER_DETAILS, voucherScene } from "../voucher/details"
import { MediaCard } from "../home-kit"

export function TierRules({ open, onClose }: { open: boolean; onClose: () => void }) {
  return <BottomSheet title="Quy tắc khi đổi hạng" open={open} onClose={onClose}>
    <ul className="flex flex-col gap-[var(--vp-space-stack-lg)] pb-[var(--vp-space-section-gap)] typo-body-m list-disc pl-[var(--vp-space-card-padding)]"><li>Voucher đã cấp không bị thu hồi.</li><li>Khi lên hoặc xuống hạng, voucher hạng cũ chưa dùng và còn hạn vẫn dùng bình thường.</li><li>Đầu kỳ mới, bạn nhận bộ voucher theo hạng mới.</li></ul>
    <Button variant="secondary" className="w-full" onClick={onClose}>Đã hiểu</Button>
  </BottomSheet>
}

export function VinClubBenefits() {
  const sp = useSearchParams(), router = useRouter()
  const { tier, phase, href } = useDC()
  const member = personaOf(tier, sp.get("persona")), level = rankTier(member.rank)
  const next = TIERS.find(t => t.tier === level + 1)
  const [rules, setRules] = React.useState(sp.get("sheet") === "rules")
  const [retried, setRetried] = React.useState(false)
  const error = sp.get("state") === "rank-error" && !retried
  // Bộ theo hạng × loại xe và periodEnd sẽ lấy từ Benefit Config; hiện chỉ minh hoạ bằng catalog có sẵn.
  const categories = ["an-uong", "mua-sam", "van-hanh", "suc-khoe", "giai-tri"] as const
  return <section className="px-[var(--vp-space-card-padding)] pb-[var(--vp-space-section-gap)]">
    <h2 className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">{error ? "Chưa thể lấy hạng" : `Quyền lợi hạng ${member.rank}`}</h2>
    {error ? <div role="alert" className="rounded-28 bg-secondary p-[var(--vp-space-card-padding)]"><p className="typo-title-s">Có lỗi xảy ra</p><p className="pt-[var(--vp-space-stack-sm)] typo-body-s text-foreground-secondary">Vui lòng thử lại sau.</p><p className="pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-md)] typo-caption-m text-foreground-secondary">Voucher đã cấp vẫn xem được trong Ưu đãi của tôi.</p><Button variant="secondary" onClick={() => setRetried(true)}>Thử lại</Button></div> : <>
      <p className="pb-[var(--vp-space-stack-md)] typo-body-s text-foreground-secondary">Hiệu lực đến {sp.get("periodEnd") ?? "31/12/2026"}</p>
      {categories.map(cat => { const items = VOUCHER_DETAILS.filter(v => v.cat === cat); return items.length > 0 && <ItemListItem key={cat} label={CAT_SHORT[cat]} subtitle={`${items.filter(v => reached(phase, v.from) && v.uses !== 0).length} ưu đãi dùng được`} onPress={() => router.push(href("/driver-care/opt/h4/voucher", { sub: cat === "giai-tri" ? "vui-choi" : cat === "van-hanh" ? "sac-pin" : cat, sheet: "", group: "category" }))} /> })}
      <h3 id="next-benefits" className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] typo-title-s">{next ? `Lên hạng ${next.rank} để nhận thêm` : "Giữ hạng để tiếp tục nhận quyền lợi"}</h3>
      {next ? <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">{VOUCHER_DETAILS.filter(v => v.cat === "an-uong" || v.cat === "mua-sam").slice(0, 2).map(v => <MediaCard full tear size="s" key={v.id} title={v.label} sub={v.sub} href={href(`/driver-care/opt/h4/voucher/${v.id}`, { vs: "next", nextTier: next.rank })} art={<img src={voucherScene(v)} alt="" className="absolute inset-0 size-full object-cover" />} meta={<span>Chỉ xem · Hạng {next.rank}</span>} />)}</div> : <p className="typo-body-s text-foreground-secondary">Bạn đang ở hạng cao nhất. Tiếp tục duy trì chất lượng vận doanh để giữ hạng trong kỳ tới.</p>}
    </>}
    <TextButton size="20" onClick={() => setRules(true)} className="mt-[var(--vp-space-stack-lg)] min-h-[44px] w-full whitespace-normal text-left text-foreground-brand">Ưu đãi thay đổi thế nào khi đổi hạng?</TextButton>
    <Button variant="secondary" className="mt-[var(--vp-space-stack-md)] w-full" onClick={() => router.push(href("/driver-care/opt/h4/voucher/cua-toi", { vs: "", sheet: "" }))}>Ưu đãi của tôi</Button>
    <TierRules open={rules} onClose={() => setRules(false)} />
  </section>
}

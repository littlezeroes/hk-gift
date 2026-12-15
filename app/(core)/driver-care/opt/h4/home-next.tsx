"use client"

import Link from "next/link"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Lock, Award } from "lucide-react"
import { cn } from "@core/lib/utils"
import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { optimizedAsset } from "../../optimized-asset"
import { rankVisual } from "../../rank-config"
import { GROUPS, type Persona } from "../../_persona"
import { BENEFITS, BENEFIT_SHORT, headNow, benefitState, nextTierName, type Phase } from "../../_content"

/* PRD 12/10 mục 3.2: gợi ý nhóm cần cải thiện + quyền lợi hạng kế tiếp. Chưa có % tiến trình / ngày kết thúc kỳ
 * (API Driver Index của Green SM sẽ trả; file Persona chưa có ngưỡng) → không hiển thị. */

/** Dòng gợi ý dưới tên hạng: nhóm điểm thấp nhất → hạng kế tiếp */
export function rankHint(member: Persona, tier: number) {
  if (!member.enough) return "Tích lũy đủ chuyến để được xét hạng"
  const weakest = [...GROUPS].sort((a, b) => member.score[a.key] - member.score[b.key])[0]
  return tier >= 4 ? `Giữ ${weakest.name.toLowerCase()} để duy trì hạng` : `Cải thiện ${weakest.name.toLowerCase()} để lên ${nextTierName(tier)}`
}

/** Icon 3D (public/driver-care/icons/v2) cho từng quyền lợi trong ma trận */
const BENEFIT_ICON: Record<string, string> = {
  vay: "vay-tieu-dung", "ung-luong": "ung-luong", "tra-sau": "vay-tra-gop", "bao-hiem": "bao-hiem", sltd: "sltd", "tc-dac-biet": "vay-tieu-dung",
  "van-hanh": "bao-duong", "bac-tai-xanh": "di-chuyen", "suc-khoe": "suc-khoe", "an-uong": "an-uong", "mua-sam": "mua-sam", "giai-tri": "vui-choi", "gan-bo": "khac",
}

/** Thẻ hạng kiểu thẻ hội viên (20/10): ngọc hạng 3D làm điểm nhấn trên nền hạng.
 * Hạng < Xuất sắc → ngọc hạng kế tiếp + tối đa 3 quyền lợi bị khóa (ưu tiên quyền lợi hạng hiện tại chưa có).
 * Xuất sắc → ngọc hiện tại + duy trì hạng + quyền lợi thâm niên. */
export function NextTier({ tier, phase, href }: { tier: number; phase: Phase; href: string }) {
  const top = tier >= 4
  const next = Math.min(4, Math.max(1, tier + 1))
  const visual = rankVisual(top ? 4 : next)
  const gains = top ? [] : BENEFITS
    .filter(b => benefitState(b, next, phase) !== "locked")
    .map(b => ({ id: b.id, name: BENEFIT_SHORT[b.id]?.name ?? b.label, now: headNow(b, tier, phase), then: headNow(b, next, phase), soon: benefitState(b, next, phase) === "soon" }))
    .filter(g => g.then && g.then !== g.now)
    .sort((a, b) => Number(!!a.now) - Number(!!b.now))
    .slice(0, 3)
  const loyalty = top ? headNow(BENEFITS.find(b => b.id === "gan-bo")!, 4, phase) : null
  return <section aria-labelledby="next-tier-title" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-group-gap)]">
    <div className="relative isolate overflow-hidden rounded-28 border border-border bg-brand-subtle">
      <img aria-hidden="true" loading="lazy" decoding="async" src={driverAsset(optimizedAsset(visual.background))} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-top dark:opacity-20" />
      <div className="flex items-start gap-[var(--vp-space-inline-lg)] p-[var(--vp-space-card-padding)] pb-[var(--vp-space-stack-md)]">
        <div className="min-w-0 flex-1 pt-[var(--vp-space-stack-xs)]">
          <p className="typo-body-xs text-foreground-secondary">{top ? "Hạng của bạn" : "Hạng kế tiếp"}</p>
          <h2 id="next-tier-title" className={cn("whitespace-nowrap", !top && nextTierName(tier).length > 8 ? "typo-title-m" : "typo-title-l")}>{top ? "Duy trì Xuất sắc" : `Mở khóa ${nextTierName(tier)}`}</h2>
          <p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-xs)]">{top ? "Giữ phong độ để giữ quyền lợi." : "Thêm quyền lợi khi lên hạng."}</p>
        </div>
        {visual.badge && <img aria-hidden="true" loading="lazy" decoding="async" src={driverAsset(optimizedAsset(visual.badge))} alt="" className={cn("size-[88px] shrink-0 object-contain", !top && "opacity-90")} />}
      </div>
      <ul className="grid grid-cols-3 gap-[var(--vp-space-inline-md)] px-[var(--vp-space-card-padding)]">
        {top
          ? loyalty && <li className="col-span-3 rounded-14 bg-background/85 p-[var(--vp-space-surface-block-inset)] flex items-center gap-[var(--vp-space-inline-md)]">
              <Award size={18} className="shrink-0 text-foreground-brand" />
              <span className="min-w-0"><span className="block typo-caption-m text-foreground-secondary">Quyền lợi thâm niên</span><span className="block typo-title-xs">{loyalty}</span></span>
            </li>
          : <li className="col-span-3 rounded-14 bg-background/90 px-[var(--vp-space-card-padding-compact)]">
              {gains.map((g, i) => <div key={g.id} className={cn("flex h-[56px] items-center gap-[var(--vp-space-inline-lg)]", i < gains.length - 1 && "border-b border-border")}>
                <img aria-hidden="true" loading="lazy" decoding="async" src={`/driver-care/icons/v2/${BENEFIT_ICON[g.id] ?? "khac"}.png`} alt="" className="size-[32px] shrink-0 object-contain" />
                <span className="min-w-0 flex-1">
                  <span className="block typo-title-xs truncate">{g.name}</span>
                  <span className="block typo-body-s text-foreground-secondary truncate">{g.then}</span>
                </span>
                {g.soon
                  ? <span className="shrink-0 rounded-8 bg-secondary px-[var(--vp-space-inline-sm)] py-[var(--vp-space-detail-gap)] typo-caption-m text-foreground-secondary">Sắp ra mắt</span>
                  : <Lock size={16} aria-label="Chưa mở khóa" className="shrink-0 text-foreground-tertiary" />}
              </div>)}
            </li>}
      </ul>
      <div className="p-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-md)]">
        <Link prefetch={false} href={href} className="block"><Button variant="secondary" size="32" tabIndex={-1} className="w-full">{top ? "Xem điều kiện duy trì" : "Xem cách lên hạng"}</Button></Link>
      </div>
    </div>
  </section>
}

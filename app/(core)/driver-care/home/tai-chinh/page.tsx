"use client"

import Link from "next/link"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { Status, useDC } from "../../_ui"
import { BrandShell, TodoRow } from "../../_v2"
import { FINANCE, PHASE_LABEL, reached } from "../../_content"
import { FIN_ICON, finIcon3D, Icon3D, finValue } from "../../_dc"

/* Cụm 3 — Sản phẩm tài chính: đúng 5 sản phẩm của brief, mỗi sản phẩm điều kiện riêng (không gom hạn mức).
 * L1 dùng chung IA, khác trạng thái + CTA xác thực. Hạn mức theo hạng từ 01/2027 (Credit Scoring). */
export default function Finance() {
  const { lv, tier, phase, href, fin } = useDC()
  const locked = lv !== "l2"

  return (
    <BrandShell title="Tài chính" subtitle="5 sản phẩm · thẩm định riêng từng sản phẩm" active="tai-chinh">
      <div className="px-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-sm)]">
        {locked && <TodoRow title="Xác thực tài khoản" sub="Bắt buộc trước khi dùng sản phẩm tài chính" cta="Xác thực" to={href("/driver-care/ekyc", { from: "home" })} />}
        <InformMessage body={reached(phase, "t1") ? "Hạn mức vay theo hạng thành viên (Credit Scoring)." : "Hạn mức theo hạng thành viên áp dụng từ 01/2027."} />
      </div>
      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)] flex flex-col gap-[var(--vp-space-stack-sm)]">
        {FINANCE.map((f) => {
          const I = FIN_ICON[f.label]
          const live = f.from !== null && reached(phase, f.from)
          const kind = !live ? "soon" : locked ? "locked" : f.label === "Ứng lương" ? "ok" : "check"
          const card = (
            <div className="rounded-14 bg-sub-primary p-[var(--vp-space-card-padding-compact)] flex items-center gap-[var(--vp-space-inline-lg)]">
              <span className="size-[44px] shrink-0 rounded-14 bg-brand-subtle flex items-center justify-center"><Icon3D src={finIcon3D(f.label, fin)} fallback={I} size={36} /></span>
              <span className="flex-1 min-w-0">
                <span className="block typo-title-xs">{f.label}</span>
                <span className="block typo-body-xs text-foreground-secondary">
                  {!live ? (f.from ? `Sắp ra mắt · ${PHASE_LABEL[f.from]}` : "Chưa có mốc triển khai") : `${f.need} ${finValue(f, phase, tier)}`}
                </span>
              </span>
              <Status kind={kind} />
            </div>
          )
          return live && !locked && f.to ? <Link key={f.label} href={href(f.to)}>{card}</Link> : <div key={f.label}>{card}</div>
        })}
      </div>
    </BrandShell>
  )
}

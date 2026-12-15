"use client"

import { useRouter } from "next/navigation"
import { cn } from "@core/lib/utils"
import { useDC } from "../../../_ui"
import { ART, BASE, BottomCta, Provider, Screen, StatusHeader } from "../_shared"

/*
 * Figma 206:65993 ([Screen] Giải ngân thành công · 0%=OFF) — default
 * Figma 206:66047 (0%=ON) — ?state=0
 */
export default function Page() {
  const router = useRouter()
  const { href, state } = useDC()
  const zero = state === "0"
  return (
    <Screen>
      <img src={ART + (zero ? "gn0-bg.webp" : "gn-bg.webp")} alt="" aria-hidden="true" width={390} height={399} decoding="async" className="absolute inset-x-0 top-0 h-[399px] w-full object-cover" />
      <StatusHeader />
      <section className={cn("relative flex flex-col items-center gap-[var(--vp-space-section-group-gap)] px-[var(--vp-space-section-group-gap)] pb-[var(--vp-layout-clearance-action-spacious)] text-center", zero ? "mt-[var(--vp-space-section-break)]" : "mt-[var(--vp-space-section-display-gap)]")}>
        <img src={ART + (zero ? "gn0-art.webp" : "gn-art.webp")} alt="" width={176} height={176} decoding="async" fetchPriority="high" className="size-[176px] object-contain" />
        <div className="flex w-full flex-col items-center gap-[var(--vp-space-item-gap-compact)]">
          {zero && <p className="typo-title-m-subtle text-foreground-warning">Gói vay ưu đãi 0%</p>}
          <h1 className="typo-title-l text-foreground">Giải ngân thành công</h1>
          <p className={cn("typo-heading-l", zero ? "text-foreground-warning" : "text-foreground-brand")}>5.000.000đ</p>
          <p className="typo-body-m text-foreground">Chúc mừng bạn đã được duyệt hồ sơ.<br />Hãy kiểm tra số dư tài khoản ngân hàng<br />trong vòng 5 phút nữa nhé!</p>
          <Provider />
        </div>
      </section>
      <BottomCta label="Đóng" onClick={() => router.push(href(BASE + "/danh-sach", { state: "chua-den-han" }))} />
    </Screen>
  )
}

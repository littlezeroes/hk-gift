"use client"

import Link from "next/link"
import { Power, MapPin } from "../_icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { useDC } from "../_ui"
import { tierName } from "../_content"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/* S0 — Entry point trên app tài xế GSM: 1 lối vào duy nhất + hiển thị hạng (BRD: "Hiển thị hạng trên app tài xế") */
export default function DriverAppEntry() {
  const { lv, tier, href } = useDC()
  return (
    <div className="relative w-full max-w-[390px] min-h-screen bg-background text-foreground flex flex-col">
      <Header hostTypography showStatusBar title="App tài xế GSM" />
      <div className="mx-[var(--vp-space-item-gap)] h-[260px] rounded-28 bg-secondary flex flex-col items-center justify-center gap-[var(--vp-space-stack-md)]">
        <MapPin size={32} className="text-foreground-tertiary" />
        <Button leftIcon={<Power size={20} />}>Bật nhận chuyến</Button>
      </div>

      <div className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)] flex flex-col gap-[var(--vp-space-stack-md)]">
        {lv === "l0" ? (
          <Link href={href("/driver-care/ob")} className="rounded-28 bg-secondary p-[var(--vp-space-card-padding)] flex items-center gap-[var(--vp-space-inline-lg)]">
            <span className="flex-1"><span className="block typo-title-s">Kích hoạt VinPay</span><span className="block typo-body-xs text-foreground-secondary">Ví điện tử của GSM · mở Driver Care</span></span>
            <span className="rounded-full bg-brand text-brand-foreground px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-detail-stack)] typo-title-xs">Kích hoạt</span>
          </Link>
        ) : (
        <Link href={href("/driver-care/home")} className="rounded-28 bg-brand-subtle p-[var(--vp-space-card-padding)] flex items-center gap-[var(--vp-space-inline-lg)]">
          <span className="size-[44px] rounded-full bg-brand text-brand-foreground flex items-center justify-center typo-title-s">{tier}</span>
          <span className="flex-1">
            <span className="block typo-title-s">Driver Care · {tierName(tier)}</span>
            <span className="block typo-body-xs text-foreground-secondary">
              {lv === "l2" ? "3 ưu đãi mới · thưởng tháng đạt 82%" : "Xác thực để mở thêm quyền lợi"}
            </span>
          </span>
          <span className="typo-title-xs text-foreground-brand">Mở</span>
        </Link>
        )}

        <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
          <div className="rounded-14 bg-secondary p-[var(--vp-space-card-padding-compact)]"><p className="typo-body-xs text-foreground-secondary">Số dư ví</p><p className="typo-title-s">*** đ</p></div>
          <div className="rounded-14 bg-secondary p-[var(--vp-space-card-padding-compact)]"><p className="typo-body-xs text-foreground-secondary">Thông báo</p><p className="typo-title-s">12</p></div>
        </div>
      </div>

      <div className="mt-auto flex justify-center pb-[var(--vp-space-stack-sm)] pt-[var(--vp-space-section-gap)]">
        <HomeIndicatorBar />
      </div>
    </div>
  )
}

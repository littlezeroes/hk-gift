"use client"

// Figma B59vkwL2oTi5tjhBfNij3p — "[Screen] Giải ngân thành công" (flow shape 156:48428)
//   206:65993 → biến thể 0%=OFF (số tiền màu brand, hero xu bạc)
//   206:66047 → biến thể 0%=ON  ("Gói vay ưu đãi 0%", số tiền + hero màu vàng)
// Bố cục: ảnh nền "image 88" 390×399 sau Header → Illustration 176 → title/amount/desc/"Được cung cấp bởi TNEX"
//   → [VSP] fixedBottom "Đóng". Illustration + tiêu đề = DLS FeedbackState (status); số tiền / mô tả / nhà cung cấp
//   nằm ngay dưới (FeedbackState chỉ có title + desc chuỗi). Dòng "Gói vay ưu đãi 0%" đặt trên số tiền.
import Image from "next/image"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { cn } from "@core/lib/utils"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { ASSET } from "./status-result"

function Disbursed({ zeroRate }: { zeroRate: boolean }) {
  const { go } = useFlow()
  return (
    <Screen
      bodyClassName="relative"
      bottom={
        <FixedBottom showHomeIndicator>
          <Button variant="primary" size="48" className="w-full" onClick={() => go("trang-thai-loans")}>
            Đóng
          </Button>
        </FixedBottom>
      }
    >
      {/* image 88 — 390×399, object-cover */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[399px]">
        <Image
          src={`${ASSET}/${zeroRate ? "disbursed-0-hero.png" : "disbursed-hero.png"}`}
          alt=""
          fill
          sizes="390px"
          className="object-cover"
          priority
        />
      </div>

      <div className="relative">
        <Header hostTypography background={false} />

        {/* Figma: Header 100 + gap 64 (OFF) / 40 (ON); VSP Header cao 110 → bù 10px */}
        {/* Slot illustration 200 của FeedbackState chứa ảnh 176 → bù -12px để giữ vị trí Figma */}
        <div className={cn("flex flex-col items-center gap-[var(--vp-space-item-gap-compact)] px-[var(--vp-space-section-group-gap)] text-center", zeroRate ? "pt-[var(--vp-space-card-padding)]" : "pt-[var(--vp-space-section-break)]")}>
          <FeedbackState
            variant="status"
            className="px-0"
            icon={
              <Image
                src={`${ASSET}/${zeroRate ? "disbursed-0-illus.png" : "disbursed-illus.png"}`}
                alt=""
                width={176}
                height={176}
                className="size-[176px] object-contain"
              />
            }
            title="Giải ngân thành công"
          />
          <div className="flex w-full flex-col items-center gap-[var(--vp-space-item-gap-compact)]">
            {zeroRate && <p className="typo-title-m-subtle text-decor-yellow">Gói vay ưu đãi 0%</p>}
            <p className={cn("typo-heading-l tabular-nums", zeroRate ? "text-decor-yellow" : "text-foreground-brand")}>
              5.000.000đ
            </p>
            <p className="typo-body-m text-foreground">
              Chúc mừng bạn đã được duyệt hồ sơ.
              <br />
              Hãy kiểm tra số dư tài khoản ngân hàng
              <br />
              trong vòng 5 phút nữa nhé!
            </p>
            <div className="flex items-center justify-center gap-[var(--vp-space-inline-md)]">
              <span className="typo-caption-m-subtle text-foreground-tertiary">Được cung cấp bởi</span>
              <Image src={`${ASSET}/tnex-logo.png`} alt="TNEX" width={60} height={20} className="h-[20px] w-[60px] object-cover" />
            </div>
          </div>
        </div>
      </div>
    </Screen>
  )
}

export function DisbursedScreen() {
  return <Disbursed zeroRate={false} />
}

export function DisbursedZeroRateScreen() {
  return <Disbursed zeroRate />
}

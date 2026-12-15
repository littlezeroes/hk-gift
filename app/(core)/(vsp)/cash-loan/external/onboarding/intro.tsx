"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — 215:46354 "[VSP] Onboarding (DLS)"
 * (135:374439 là bản trùng y hệt, cùng main component 135:374438 → gộp vào màn này)
 * Link "Chính Sách Bảo Vệ Dữ Liệu Cá Nhân." mở sheet 1481:48674; sheet đó link chéo sang 1481:49008.
 * "Vai trò của VinPay & Green SM" → màn Đối tác giải ngân (314:132035).
 * CTA "Khám phá ngay" → [Screen] Vay nhanh - 4 bước (theo Flow arrow 1467:48648).
 */

import { useState } from "react"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader, LargeTitle } from "../_kit/ui"
import { ASSET, BenefitRow } from "./_shared"
import { LegalSheet, type LegalDoc } from "./legal-sheet"

const BENEFITS = [
  { img: "usp-no-statement.png", title: "Không cần sao kê ngân hàng", desc: "Chỉ cần căn cước, tiền về sau vài phút" },
  { img: "usp-zero-interest.png", title: "0% lãi khoản vay dưới 3 triệu*", desc: "*Tùy theo điều kiện của tài xế" },
  { img: "usp-settle-anytime.png", title: "Tất toán bất kỳ lúc nào", desc: "Không phải chờ tới kỳ" },
]

export function OnboardingIntro({ initialSheet = null }: { initialSheet?: LegalDoc | null }) {
  const { go, index } = useFlow()
  const [sheet, setSheet] = useState<LegalDoc | null>(initialSheet)

  return (
    <>
      {/* [VSP] Image 390×312 — nằm dưới header trong suốt */}
      <img src={`${ASSET}/intro-hero.png`} alt="" className="pointer-events-none absolute inset-x-0 top-0 h-[312px] w-full object-cover" />
      <Screen
        className="bg-transparent"
        bodyClassName="pb-[var(--vp-layout-clearance-loan-onboarding)]"
        header={
          <FlowHeader background={false} nav="close" navShape="circle" onNav={index} />
        }
        bottom={
          <FixedBottom showHomeIndicator>
            {/* [VSP] Section v2 · Quyền riêng tư (1445:5394) */}
            <div className="mb-[var(--vp-space-stack-xl)] flex flex-col items-start gap-[var(--vp-space-stack-xs)]">
              <p className="typo-caption-2xs font-medium text-foreground-tertiary">
                VinPay tôn trọng dữ liệu cá nhân của bạn. Để biết thêm chi tiết về cách thức VinPay xử lý dữ liệu cá nhân, vui lòng truy cập{" "}
                {/* Link trong đoạn văn: TextButton chạy inline theo dòng chữ */}
                <TextButton
                  size="20"
                  className="inline h-auto whitespace-normal align-baseline typo-caption-2xs font-medium text-foreground-brand-secondary"
                  onClick={() => setSheet("privacy")}
                >
                  Chính Sách Bảo Vệ Dữ Liệu Cá Nhân.
                </TextButton>
              </p>
              <TextButton size="20" className="typo-caption-m text-foreground-brand-secondary" onClick={() => go("onboarding-partners")}>
                Vai trò của VinPay &amp; Green SM
              </TextButton>
            </div>
            <Button className="w-full" onClick={() => go("onboarding-steps")}>Khám phá ngay</Button>
          </FixedBottom>
        }
      >
        <div className="flex flex-col items-center gap-[var(--vp-space-stack-lg)] bg-gradient-to-b from-transparent to-background to-[20%] px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-section-gap)]">
          <img src={`${ASSET}/intro-money-bag.png`} alt="" className="size-[80px] object-contain" />
          <div className="flex w-full flex-col items-center gap-[var(--vp-space-stack-xs)] text-center">
            <p className="typo-title-m text-foreground">Vay nhanh VinPay</p>
            {/* Hero căn giữa theo Figma: DLS Header Large Title (bản 28) trong lề 22 của khối */}
            <LargeTitle
              variant="large-title-28"
              inset={false}
              className="[&>div]:pb-0"
              title={
                <>
                  <span className="-mb-[var(--vp-space-stack-xs)] block">Bác tài cần tiền</span>
                  <span className="block text-foreground-brand-secondary">vài phút có liền</span>
                </>
              }
            />
          </div>
          {/* Quyền lợi · Có mô tả (1445:5202) */}
          <div className="w-full rounded-28 bg-background px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)] shadow-soft">
            {BENEFITS.map((b) => (
              <BenefitRow
                key={b.title}
                prefix={<img src={`${ASSET}/${b.img}`} alt="" className="size-[44px] object-contain" />}
                title={b.title}
                description={b.desc}
              />
            ))}
          </div>
        </div>
      </Screen>
      <LegalSheet doc={sheet} onClose={() => setSheet(null)} onSwitch={setSheet} />
    </>
  )
}

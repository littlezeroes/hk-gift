"use client"


import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
/* Onboarding v2 — "Phương thức thanh toán chính thức của Green SM". Figma k8O71GbRiiWsL0xG0f1qSh · 40045427:656662 (390×844). */

import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { IcCross } from "../_icons"
import { useBrandText } from "@core-app/(vsp)/core-wallet/_brand-name"

const I = "/sinhloi/intro/"
const ROWS = [
  { icon: "v2-pay", title: "Thanh toán liền mạch", sub: "Thanh toán nhanh chóng, an toàn" },
  { icon: "v2-earn", title: "VinPay Earn", sub: "Sinh lời đến 5,25%/năm trên số dư nhàn rỗi" },
  { icon: "v2-paylater", title: "VinPay Later", sub: "Chi tiêu linh hoạt với hạn mức cao" },
]

export default function EarnOnboardingV2() {
  const bt = useBrandText()
  const router = useRouter()
  const sp = useSearchParams()
  const go = (path: string) => { const b = sp.get("brand"); router.push(b ? `${path}?brand=${b}` : path) }

  return (
    <main className="relative isolate mx-auto min-h-dvh w-full max-w-[390px] overflow-hidden bg-background pb-[var(--vp-layout-clearance-stacked-actions)] text-foreground">
      {/* Hero — gradient + two blurred glows + illustration (Figma 40045171:643145) */}
      <div aria-hidden className="absolute left-0 top-0 -z-10 h-[249px] w-[391px] overflow-hidden bg-[linear-gradient(var(--reserve-hero-start),var(--reserve-hero-end))]">
        <img src={I + "v2-glow-cyan.svg"} alt="" width={604} height={414} className="absolute left-[34px] top-[-144px] h-[414px] w-[604px] max-w-none" />
        <img src={I + "v2-glow-mint.svg"} alt="" width={604} height={414} className="absolute left-[-137px] top-[-161px] h-[414px] w-[604px] max-w-none" />
        <img src={I + "v2-hero.webp"} alt="" width={309} height={206} decoding="async" fetchPriority="high" className="absolute left-[27px] top-[36px] h-[206px] w-[309px]" />
      </div>

      <Header hostTypography
        className="relative bg-transparent"
        leading={
          <SurfaceIconButton type="button" aria-label="Đóng" onClick={() => go("/sinhloi/entry/home")} className="relative ml-[var(--vp-space-inline-md)] flex size-[32px] items-center justify-center overflow-hidden rounded-8 bg-background text-foreground-secondary shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_5%,transparent),0_2px_1.5px_-0.5px_color-mix(in_srgb,var(--foreground)_3%,transparent)] backdrop-blur-[12px]">
            <IcCross />
          </SurfaceIconButton>
        }
      />

      {/* [VSP] Section v2 — starts at y=203 */}
      <section className="mt-[calc(var(--vp-space-section-display-gap)_+_var(--vp-space-section-break))] flex flex-col items-center gap-[var(--vp-space-stack-lg)] bg-[linear-gradient(170.89deg,transparent_7.94%,var(--background)_26.86%)] px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-break)]">
        <div className="flex w-full flex-col gap-[var(--vp-space-stack-sm)]">
          <p className="typo-title-s">Kích hoạt VinPay</p>
          <h1 className="typo-title-l">Phương thức thanh toán<br />chính thức của Green SM</h1>
        </div>
        <div className="flex w-full flex-col rounded-[var(--reserve-card-radius)] bg-background px-[var(--vp-space-card-padding-compact)] py-[var(--vp-space-stack-sm)] shadow-[0_8px_20px_color-mix(in_srgb,var(--foreground)_10%,transparent)]">
          <div className="flex w-[343px] flex-col gap-[var(--vp-space-stack-sm)]">{/* Figma inner container is 343px (overhangs the 334px content box) */}
          {ROWS.map((r) => (
            <div key={r.icon} className="flex items-center gap-[var(--vp-space-inline-md)]">
              <img src={`${I}${r.icon}.webp`} alt="" width={48} height={48} decoding="async" className="size-[48px] shrink-0" />
              <div className="flex min-w-0 flex-1 flex-col gap-[var(--vp-space-stack-xs)] py-[var(--vp-space-detail-stack)]">
                <p className="typo-title-s truncate">{bt(r.title)}</p>
                <p className="typo-body-s text-foreground-secondary">{r.sub}</p>
              </div>
            </div>
          ))}
          </div>
        </div>
      </section>

      <FixedBottom showHomeIndicator className="mx-auto max-w-[390px] pt-0 [&>div:last-child]:mt-[var(--vp-space-stack-md)]">
        <p className="py-[var(--vp-space-stack-sm)] font-caption text-[10px] font-semibold leading-[16px] text-foreground-tertiary">
          VinPay tôn trọng dữ liệu cá nhân của bạn. Để biết thêm chi tiết về cách thức VinPay xử lý dữ liệu cá nhân, vui lòng truy cập <span className="text-foreground-brand">Chính Sách Bảo Vệ Dữ Liệu Cá Nhân.</span>
        </p>
        <Button variant="primary" className="mt-[var(--vp-space-stack-md)] w-full" onClick={() => go("/sinhloi/activate")}>Kích hoạt ngay</Button>
      </FixedBottom>
    </main>
  )
}

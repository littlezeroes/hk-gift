"use client"

import { DeviceFrameSurface } from "@vsp/design-system/components/composite/screen/device-frame-surface";
import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { ArrowDown01Icon, Clock03Icon, HelpCircleIcon, MoneyBag01Icon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { cn } from "@core/lib/utils"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


/*
 * Quản lý khoản vay — Figma Cash Loan mVajVpHwBLc8e54qVQQFkD, node 64:368085 ("Danh sách khoản vay")
 *   [VSP] Header (Large Title, nền brand) → Sheet (rounded-t-28, Background/Surface/Primary-muted)
 *   → Card "Khoản vay" (135:374084) → 2 tile tiện ích → disclaimer → [VSP] Bottom navigation bar
 * Hiển thị trong khung iPhone 390×844 khi màn rộng (≥ sm); trên điện thoại render toàn màn, không khung.
 * Lề nội dung sheet = 22 (layout.screenInset, sync-standard) — thay px-10 của Figma.
 */

const breakdown = [
  { label: "Gốc", value: "2.000.000đ" },
  { label: "Lãi và phí", value: "355.300đ" },
  { label: "Tổng cần trả", value: "2.355.300đ" },
]

const tiles = [
  { title: "Lịch sử khoản vay", src: "/cash-loan/dashboard/history.png", tone: "bg-brand-subtle" },
  { title: "Đối tác giải ngân", src: "/cash-loan/dashboard/partner.png", tone: "bg-info-subtle" },
]

const icon = (svg: IconSvgElement) => <HugeiconsIcon icon={svg} size={24} strokeWidth={1.5} color="currentColor" />

function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-secondary sm:flex sm:items-center sm:justify-center sm:py-[var(--vp-space-section-group-gap)]">
      <DeviceFrameSurface from="tablet" profile="loan-bezel" className="sm:shrink-0  sm:bg-foreground sm:p-[var(--vp-space-card-padding-compact)] sm:shadow-soft">
        <DeviceFrameSurface from="tablet" profile="loan-display" className="relative h-dvh w-full overflow-hidden sm:h-[844px] sm:w-[390px] ">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[11px] z-50 hidden h-[34px] w-[120px] -translate-x-1/2 rounded-full bg-foreground sm:block" />
          {children}
        </DeviceFrameSurface>
      </DeviceFrameSurface>
    </div>
  )
}

export default function LoanManage() {
  const router = useRouter()
  const [expanded, setExpanded] = useState(false)
  const [tab, setTab] = useState("loan")

  return (
    <div data-brand="gsm">
      <PhoneFrame>
        <main className="flex h-full flex-col overflow-y-auto bg-brand text-foreground">
          <Header hostTypography
            variant="large-title"
            className="shrink-0 !bg-transparent [&_p]:whitespace-pre-line"
            largeTitle="Quản lý khoản vay"
            description={"Gói vay dành riêng cho\ntài xế GreenSM"}
            leading={<IconButton icon="back" label="Quay lại" onClick={() => router.push("/cash-loan")} />}
          />

          {/* Sheet — onlyGrabber header (22px, grabber ẩn) */}
          <div className="mt-[var(--vp-space-section-break)] flex-1 rounded-t-28 bg-background-muted pt-[var(--vp-space-card-padding-spacious)] pb-[var(--vp-layout-clearance-glass-navigation-content)]">
            <section className="flex flex-col gap-[var(--vp-space-section-gap)] px-[var(--vp-space-screen-inset)]">

              {/* Card khoản vay — dải brand-subtle phía sau, card trắng chồng lên. */}
              <div className="relative pb-[var(--vp-space-section-heading-inset)]">
                <div aria-hidden="true" className="absolute inset-0 rounded-[var(--radius-14)] border border-border bg-brand-subtle shadow-[var(--vp-elevation-loan-stack-base)]" />
                <div className="relative flex h-[44px] items-center px-[var(--vp-space-card-padding-compact)]">
                  <p className="typo-title-xs-subtle truncate pr-[calc(2_*_var(--vp-space-section-break))]">Kỳ thanh toán tiếp theo 12/08/2026</p>
                </div>
                <Image src="/cash-loan/dashboard/money-bag.png" alt="" width={80} height={80} className="absolute right-[14px] top-[-17px] size-[80px] object-contain" />

                <div className="relative -mb-[var(--vp-space-section-heading-inset)] flex flex-col gap-[var(--vp-space-stack-sm)] rounded-[var(--radius-14)] bg-background px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-stack-lg)] pb-[var(--vp-space-stack-xs)] shadow-[var(--vp-elevation-loan-stack-top)]">
                  <div className="flex items-start justify-between gap-[var(--vp-space-inline-lg)]">
                    <div className="flex flex-col gap-[var(--vp-space-stack-xs)]">
                      <p className="typo-title-xs text-foreground-tertiary">Dư nợ đến hạn</p>
                      <p className="typo-title-l tabular-nums">2.355.300đ</p>
                    </div>
                    <div className="flex flex-col items-end gap-[var(--vp-space-stack-xs)]">
                      <p className="typo-title-xs text-foreground-tertiary">Hạn thanh toán</p>
                      <p className="typo-title-l tabular-nums">12/11/2026</p>
                    </div>
                  </div>

                  <div>
                    <div aria-hidden="true" className="border-t border-dashed border-border" />
                    <TextButton
                      aria-expanded={expanded}
                      onClick={() => setExpanded(!expanded)}
                      className="h-[48px] w-full justify-between text-foreground active:text-foreground"
                    >
                      <span>Xem chi tiết dư nợ</span>
                      <HugeiconsIcon icon={ArrowDown01Icon} size={20} strokeWidth={1.5} color="currentColor" className={cn("transition-transform", expanded && "rotate-180")} />
                    </TextButton>
                    {expanded && (
                      <dl className="grid grid-cols-2 gap-y-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-md)]">
                        {breakdown.map(row => (
                          <div key={row.label} className="contents">
                            <dt className="typo-body-s text-foreground-secondary">{row.label}</dt>
                            <dd className="typo-title-xs text-right tabular-nums">{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>

                  {/* Figma: [VSP] Button/Brand cao 40px */}
                  <Button variant="primary" className="w-full !py-[var(--vp-space-stack-sm)]">Thanh toán ngay</Button>

                  <div className="flex h-[40px] items-center">
                    <p className="typo-body-s text-foreground-tertiary">Khoản vay 12.000.000đ x 6 tháng</p>
                  </div>
                </div>
              </div>

              {/* Tiện ích */}
              <div className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
                {tiles.map(tile => (
                  <TextButton
                    key={tile.title}
                    className={cn("h-auto flex-col items-start justify-start gap-[var(--vp-space-stack-md)] whitespace-normal rounded-14 border border-border p-[var(--vp-space-card-padding-compact)] text-left text-foreground active:text-foreground", tile.tone)}
                  >
                    <Image src={tile.src} alt="" width={44} height={44} className="size-[44px] object-contain" />
                    <span className="typo-title-s-subtle">{tile.title}</span>
                  </TextButton>
                ))}
              </div>

              <p className="typo-body-xs text-foreground-tertiary">
                Khoản vay nhanh được cung cấp và chịu trách nhiệm bởi Tổ chức Tài chính. GSM là giải pháp nền tảng.
              </p>
            </section>
          </div>
        </main>

        {/* [VSP] Bottom navigation bar — Background/Masker + glass bar + home indicator */}
        <div className="absolute inset-x-0 bottom-0 z-40 flex flex-col items-center bg-gradient-to-b from-transparent to-background to-90%">
          {/* globals.css: .rounded-full có mask-image (smooth corners) nên cắt shadow của GlassBar — đặt shadow ở wrapper */}
          <div className="m-[var(--vp-space-item-gap)] rounded-[var(--vp-radius-chip)] shadow-sheet">
            <GlassBar
              className="static translate-x-0"
              activeItem={tab}
              onItemChange={setTab}
              items={[
                { value: "loan", label: "Vay nhanh", icon: icon(MoneyBag01Icon), activeIcon: <span className="[&_path]:fill-current">{icon(MoneyBag01Icon)}</span> },
                { value: "history", label: "Lịch sử", icon: icon(Clock03Icon) },
                { value: "faq", label: "Hỏi đáp", icon: icon(HelpCircleIcon) },
              ]}
            />
          </div>
          <div className="flex h-[21px] items-center justify-center">
            <HomeIndicatorBar />
          </div>
        </div>
      </PhoneFrame>
    </div>
  )
}

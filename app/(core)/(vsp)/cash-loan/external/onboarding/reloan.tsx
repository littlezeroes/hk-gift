"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — 458:55103 "Danh sách khoản vay – Quỹ dự phòng (reloan)"
 * Nhánh "Reloan" (Flow shape 458:55230): bác tài đã tất toán → vay lại.
 * CTA "Đăng ký lại ngay" mở [Sheet] Cảnh báo lừa đảo (206:63605) → "Đã hiểu" đi offering-main.
 * Bottom nav: [VSP] Bottom navigation bar → <GlassBar>.
 */

import { useState } from "react"
import { Clock03Icon, HelpCircleIcon, MoneyBag01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletGlassBar as GlassBar } from "@vsp/design-system/components/composite/glass-bar/glass-bar"
import { Screen } from "../_kit/screen"
import { useFlow } from "../_kit/nav"
import { FlowHeader } from "../_kit/ui"
import { ASSET, BenefitRow } from "./_shared"
import { FraudSheet } from "./fraud-sheet"
import { HomeIndicatorBar } from "@vsp/design-system/components/composite/screen/home-indicator-bar";


const BENEFITS = [
  { img: "reloan-benefit-1.png", title: "Không cần làm lại hồ sơ", desc: "Rút ngắn thời gian đăng ký" },
  { img: "reloan-benefit-2.png", title: "Tiếp sức đúng lúc", desc: "Sẵn sàng vốn để sạc xe và bảo dưỡng" },
  { img: "reloan-benefit-3.png", title: "Cơ hội nâng hạn mức", desc: "Trả đúng hạn để nhận hạn mức cao hơn" },
]

const FAQS = [
  { img: "faq-1.png", q: "Khi nào được vay khoản mới?", a: "Ngay sau khi tất toán khoản hiện tại, bác tài gửi yêu cầu vay mới trên ứng dụng." },
  { img: "faq-2.png", q: "Làm sao để tăng hạn mức?", a: "Trả đúng hạn và chạy xe đều đặn trên GreenSM giúp hạn mức được xét tăng lần sau." },
  { img: "faq-3.png", q: "Làm sao để trả nợ?", a: "Vào Khoản vay, chọn Thanh toán ngay rồi trả bằng ví VinPay hoặc chuyển khoản." },
  { img: "faq-4.png", q: "Có thể tất toán trước hạn không?", a: "Được. Bác tài trả hết dư nợ bất cứ lúc nào, không cần chờ tới kỳ thanh toán." },
  { img: "faq-5.png", q: "Trả trễ hạn thì sao?", a: "Khoản vay phát sinh phí trễ hạn theo hợp đồng. Trả đúng hạn để giữ hạn mức tốt." },
]

export function OnboardingReloan({ initialFraudOpen = false }: { initialFraudOpen?: boolean }) {
  const { go } = useFlow()
  const [fraud, setFraud] = useState(initialFraudOpen)
  const [tab, setTab] = useState("loans")

  return (
    <>
      <Screen className="bg-brand" bodyClassName="pb-[var(--vp-layout-clearance-glass-navigation-content)]">
        {/* IMG header – reloan (swap) */}
        <div className="relative h-[257px]">
          <img src={`${ASSET}/reloan-header.png`} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="relative">
            <FlowHeader variant="large-title" background={false} largeTitle="Quỹ dự phòng" />
            {/* Mô tả có số tiền đậm — description của Header chỉ nhận chuỗi nên đặt ngay dưới khối Large Title */}
            <div className="px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-stack-sm)] text-foreground">
              <p className="typo-body-m">
                Hạn mức lên đến
                <br />
                <span className="font-semibold">100.000.000đ</span>
              </p>
            </div>
          </div>
        </div>

        {/* Sheet trắng bo 28 phủ lên ảnh header */}
        <div className="relative -mt-[var(--vp-space-stack-xl)] min-h-[777px] rounded-t-28 bg-background pt-[var(--vp-space-card-padding-spacious)]">
          <div className="px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-section-gap)]">
            {/* [Local] Card – Quỹ dự phòng (Reloan) */}
            <div className="flex flex-col gap-[var(--vp-space-stack-md)] rounded-16 bg-background px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-md)] shadow-float">
              <div>
                {BENEFITS.map((b) => (
                  <BenefitRow
                    key={b.title}
                    prefix={<img src={`${ASSET}/${b.img}`} alt="" className="size-[44px] object-contain" />}
                    title={b.title}
                    description={b.desc}
                  />
                ))}
              </div>
              <Button className="w-full" onClick={() => setFraud(true)}>Đăng ký lại ngay</Button>
            </div>
          </div>

          <Section variant="page" title="Câu hỏi thường gặp" paddingBottom={false} contentClassName="px-0">
            <div className="flex snap-x snap-mandatory gap-[var(--vp-space-inline-lg)] overflow-x-auto scroll-px-[var(--vp-space-screen-inset)] px-[var(--vp-space-screen-inset)] pb-[var(--vp-space-section-gap)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {FAQS.map((f) => (
                <div key={f.q} className="flex w-[264px] shrink-0 snap-start flex-col items-start gap-[var(--vp-space-stack-sm)] rounded-16 bg-background p-[var(--vp-space-card-padding-compact)] shadow-float">
                  <img src={`${ASSET}/${f.img}`} alt="" className="size-[60px] object-contain" />
                  <p className="typo-title-s w-full truncate text-foreground">{f.q}</p>
                  <p className="typo-body-s line-clamp-2 text-foreground-secondary">{f.a}</p>
                  <TextButton size="20">Xem chi tiết</TextButton>
                </div>
              ))}
            </div>
          </Section>

          <p className="typo-body-xs px-[var(--vp-space-screen-inset)] pt-[var(--vp-layout-empty-inset)] pb-[var(--vp-space-section-gap)] text-foreground-tertiary">
            Khoản vay nhanh được cung cấp và chịu trách nhiệm bởi Tổ chức Tài chính. GSM là giải pháp nền tảng
          </p>
        </div>
      </Screen>

      <GlassBar
        bottomFade
        className="bottom-[calc(var(--vp-space-section-group-gap)_+_var(--vp-space-detail-stack))]"
        activeItem={tab}
        onItemChange={setTab}
        items={[
          { value: "loans", label: "Khoản vay", icon: <HugeiconsIcon icon={MoneyBag01Icon} size={24} strokeWidth={1.5} /> },
          { value: "history", label: "Lịch sử", icon: <HugeiconsIcon icon={Clock03Icon} size={24} strokeWidth={1.5} /> },
          { value: "faq", label: "Hỏi đáp", icon: <HugeiconsIcon icon={HelpCircleIcon} size={24} strokeWidth={1.5} /> },
        ]}
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-50 flex h-[21px] items-center justify-center">
        <HomeIndicatorBar />
      </div>

      <FraudSheet open={fraud} onClose={() => setFraud(false)} onConfirm={() => go("offering-main")} />
    </>
  )
}

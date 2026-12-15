"use client"

/*
 * Figma B59vkwL2oTi5tjhBfNij3p — 314:132035 "[Screen] Kiểm tra thông tin" (header "Đối tác giải ngân")
 * Mở từ link "Vai trò của VinPay & Green SM" ở màn onboarding-intro.
 * Mỗi thẻ có 2 trạng thái mô tả: thu gọn ("Xem thêm" — TNEX trong Figma) / mở rộng ("Thu gọn" — VietCredit).
 */

import { useState } from "react"
import { Call02Icon, Location05Icon, Mail01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Divider } from "@vsp/design-system/components/base/divider/divider"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Screen } from "../_kit/screen"
import { FlowHeader } from "../_kit/ui"
import { ASSET, BenefitRow } from "./_shared"

const PARTNERS = [
  {
    name: "TNEX Finance",
    logo: "partner-tnex.png",
    short: "Công ty Tài chính TNHH MTV TNEX là tổ chức cung cấp khoản vay và hỗ trợ khách hàng",
    // Figma chỉ có trạng thái thu gọn cho TNEX — bản mở rộng dùng lại câu ngắn.
    full: "Công ty Tài chính TNHH MTV TNEX là tổ chức cung cấp khoản vay và hỗ trợ khách hàng",
    address: "Tầng 7, Tòa nhà TNR Tower, 54A Nguyễn Chí Thanh, phường Láng Thượng, quận Đống Đa, Hà Nội",
    hotline: "1800 599 982",
    email: "tnex.com.vn",
    expanded: false,
  },
  {
    name: "VietCredit",
    logo: "partner-vietcredit.png",
    short: "Công ty cổ phần Tín Việt là tổ chức cung cấp khoản vay và hỗ trợ khách hàng trong quá trình sử dụng sản phẩm.",
    full: "Công ty cổ phần Tín Việt là tổ chức cung cấp khoản vay và hỗ trợ khách hàng trong quá trình sử dụng sản phẩm. Công ty cổ phần Tín Việt là tổ chức cung cấp khoản vay và hỗ trợ khách hàng trong quá trình sử dụng sản phẩm",
    address: "Trụ sở chính: Tầng 9, Tòa nhà V.E.T, 98 Hoàng Quốc Việt, phường Nghĩa Đô, Hà Nội",
    hotline: "1900 6515 (Thứ Hai – Thứ Sáu, 8:30 – 17:30)",
    email: "phucvu247@vietcredit.com.vn",
    expanded: true,
  },
]

function PartnerCard({ p }: { p: (typeof PARTNERS)[number] }) {
  const [open, setOpen] = useState(p.expanded)
  const info = [
    { icon: Location05Icon, label: "Địa chỉ", value: p.address },
    { icon: Call02Icon, label: "Tổng đài CSKH", value: p.hotline },
    { icon: Mail01Icon, label: "Email", value: p.email },
  ]
  return (
    <div className="flex flex-col gap-[var(--vp-space-stack-md)] rounded-16 bg-background p-[var(--vp-space-card-padding-compact)]">
      <div className="flex flex-col">
        <BenefitRow
          prefix={<img src={`${ASSET}/${p.logo}`} alt="" className="size-[44px] rounded-12 object-cover" />}
          title={p.name}
          titleClassName="typo-title-m truncate text-foreground"
        />
        <p className="typo-body-s text-foreground">
          {open ? p.full : p.short}{" "}
          <TextButton
            size="20"
            aria-expanded={open}
            className="inline h-auto align-baseline text-foreground-brand"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Thu gọn" : "Xem thêm"}
          </TextButton>
        </p>
      </div>
      <Divider />
      <div className="flex flex-col">
        {info.map((r) => (
          <BenefitRow
            key={r.label}
            className="py-[var(--vp-space-stack-sm)]"
            prefix={<HugeiconsIcon icon={r.icon} size={24} strokeWidth={1.5} className="text-foreground" />}
            title={r.label}
            titleClassName="typo-title-xs text-foreground"
            description={r.value}
          />
        ))}
      </div>
    </div>
  )
}

export function OnboardingPartners() {
  return (
    <Screen className="bg-secondary" header={<FlowHeader title="Đối tác giải ngân" nav="close" />}>
      <div className="flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-screen-inset)] py-[var(--vp-space-section-gap)]">
        {PARTNERS.map((p) => (
          <PartnerCard key={p.name} p={p} />
        ))}
      </div>
    </Screen>
  )
}

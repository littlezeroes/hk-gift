"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight, ArrowDownToLine, ArrowUpFromLine, ArrowRightLeft, Eye, EyeOff, Bell } from "../../_icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { useDC } from "../../_ui"

// Sample activity for the wallet prototype; replace with the wallet ledger when connected.
const ACTIVITY = [
  { day: "Hôm nay", items: [
    { title: "Nạp tiền vào ví", detail: "LPBank · 09:41", amount: "+500.000đ", Icon: ArrowDownToLine },
    { title: "Chuyển tiền", detail: "Nguyễn Văn An · 08:15", amount: "−150.000đ", Icon: ArrowRightLeft },
  ] },
  { day: "Hôm qua", items: [
    { title: "Rút tiền về ngân hàng", detail: "LPBank · 18:30", amount: "−300.000đ", Icon: ArrowUpFromLine },
    { title: "Nạp tiền vào ví", detail: "LPBank · 07:20", amount: "+1.000.000đ", Icon: ArrowDownToLine },
  ] },
]

export default function Wallet() {
  const router = useRouter()
  const { lv, href } = useDC()
  const [hide, setHide] = React.useState(false)
  const verified = lv === "l2"
  const bankLink = verified ? href("/driver-care/link", { from: "home" }) : href("/driver-care/ekyc", { from: "link" })
  const actions = [
    { label: "Chuyển", Icon: ArrowRightLeft, to: verified ? href("/transfer/entry") : href("/driver-care/ekyc") },
  ]
  return <main className="relative w-full max-w-[390px] mx-auto min-h-screen bg-background text-foreground pb-[var(--vp-space-section-display-gap)]">
    <Header hostTypography title="Ví VinPay" leading={<Button variant="secondary" size="32" aria-label="Quay lại" onClick={() => router.push(href("/driver-care/opt/h4"))} className="size-[44px] p-0 [&>span:first-child]:bg-transparent"><ChevronLeft size={24} /></Button>} />
    <section aria-label="Số dư và thao tác ví" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
      <div className="flex flex-col items-center gap-[var(--vp-space-stack-xs)]">
        <div className="flex items-center gap-[var(--vp-space-inline-sm)] typo-body-s text-foreground-secondary">Số dư ví<TextButton size="20" className="size-[32px] text-foreground-secondary" aria-label={hide ? "Hiện số dư" : "Ẩn số dư"} aria-pressed={hide} onClick={() => setHide(value => !value)}>{hide ? <EyeOff size={18} /> : <Eye size={18} />}</TextButton></div>
        <p className="typo-heading-m tabular-nums">{hide ? "••••••" : "2.450.000đ"}</p>
      </div>
      <div className="pt-[var(--vp-space-section-gap)] flex justify-center gap-[var(--vp-space-inline-lg)]">
        {actions.map(({ label, Icon, to }) => <Link key={label} href={to} className="w-[96px] flex flex-col items-center gap-[var(--vp-space-stack-sm)] py-[var(--vp-space-stack-xs)] rounded-14 focus-visible:ring-2 focus-visible:ring-ring">
          <span className="size-[52px] rounded-full bg-secondary flex items-center justify-center"><Icon size={24} className="text-foreground" /></span><span className="typo-title-xs">{label}</span>
        </Link>)}
      </div>
    </section>
    <section aria-label="Nhắc nhở" className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-gap)]">
      <Link href={verified ? href("/driver-care/smart-otp") : bankLink} className="flex items-start gap-[var(--vp-space-inline-lg)] rounded-14 bg-secondary p-[var(--vp-space-card-padding)]">
        <span className="size-[36px] shrink-0 rounded-full bg-background flex items-center justify-center text-foreground-secondary"><Bell size={20} /></span>
        <div className="min-w-0 flex-1"><h2 className="typo-title-xs">{verified ? "Kích hoạt Smart OTP" : "Hoàn tất xác thực ví"}</h2><p className="typo-body-xs text-foreground-secondary mt-[var(--vp-space-stack-xs)]">{verified ? "Bảo vệ giao dịch chuyển tiền bằng Smart OTP." : "Xác thực tài khoản để sử dụng đầy đủ tính năng chuyển tiền."}</p></div>
        <ChevronRight size={16} className="shrink-0 self-center text-foreground-secondary" />
      </Link>
    </section>
    <section aria-labelledby="activity-title" className="px-[var(--vp-space-card-padding)]">
      <div className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)] flex items-center justify-between gap-[var(--vp-space-inline-md)]"><h2 id="activity-title" className="typo-title-s">Lịch sử giao dịch</h2><span className="typo-caption-s text-foreground-secondary">Dữ liệu mẫu</span></div>
      {ACTIVITY.map(group => <div key={group.day} className="pb-[var(--vp-space-stack-md)]"><h3 className="typo-caption-m text-foreground-secondary pb-[var(--vp-space-stack-xs)]">{group.day}</h3><ItemList>{group.items.map(({ title, detail, amount, Icon }) => <ItemListItem prefixType="avatar" key={detail} label={title} subtitle={detail} metadata={hide ? "••••••" : amount} prefix={<Icon size={20} className="text-foreground-secondary" />} className="[&_.typo-title-s]:text-[14px] [&_.typo-title-s]:leading-[20px] [&_.typo-body-s]:text-[12px]" />)}</ItemList></div>)}
    </section>
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto" />
  </main>
}

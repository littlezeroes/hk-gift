"use client"

/*
 * Onboarding — Ứng lương cho bác tài. Dựng theo khung Onboarding Vay nhanh (vay-nhanh/gioi-thieu/onboarding):
 * hero · art · tiêu đề 2 dòng · thẻ 3 USP · tiện ích (lịch sử, đối tác, cảnh báo) · consent chia sẻ dữ liệu (NĐ 13/2023) · Khám phá ngay.
 * Review states: ?state=checked | partner | warning · ?elig=no → Chưa đủ điều kiện
 */

import { useState, type ReactNode } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { X, History, Landmark, ShieldAlert, CircleCheck, MapPin } from "../../_icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { driverAsset } from "@core-app/driver-care/optimized-assets"
import { useDC } from "../../_ui"
import { rankVisual } from "../../rank-config"
import { LIMIT, vnd } from "./_model"

const ART = "/driver-care/vay-nhanh/gioi-thieu/"
const BASE = "/driver-care/home/ung-luong"
type Sheet = "partner" | "warning" | null

// ⚠ Địa chỉ, tổng đài VietCredit: chờ PO/pháp chế cung cấp bản chính thức.
const PARTNER = [
  ["Website", "vietcredit.com.vn"],
  ["Tổng đài CSKH", "Đang cập nhật"],
]

const WARNINGS = [
  "Chỉ ứng lương trong ứng dụng Xanh SM Driver, không qua đường link hay ứng dụng khác.",
  "Không cung cấp thông tin cá nhân hoặc mã OTP, mã PIN cho bất kỳ ai qua mạng xã hội, điện thoại hoặc tin nhắn lạ.",
  "Không chuyển bất kỳ khoản phí nào để được duyệt hoặc nhận tiền ứng.",
  "Phí ứng chỉ được trừ tự động từ ví tài xế theo lịch đã xác nhận.",
  "Khi nghi ngờ có dấu hiệu lừa đảo, hãy liên hệ tổng đài VietCredit hoặc Xanh SM để được hỗ trợ kịp thời.",
]

function SheetArt({ file }: { file: string }) {
  return (
    <div className="relative h-[80px] w-[82px] overflow-hidden shrink-0">
      <img src={ART + file} alt="" className="absolute h-[125%] w-[121.95%] max-w-none left-[-10.98%] top-[-14.38%]" />
    </div>
  )
}

export function Onboarding() {
  const router = useRouter()
  const sp = useSearchParams()
  const { href, state, tier } = useDC()
  const [agreed, setAgreed] = useState(state === "checked")
  const [sheet, setSheet] = useState<Sheet>(state === "partner" || state === "warning" ? state : null)
  const eligible = sp.get("elig") !== "no"
  const icons = rankVisual(tier).financeIcons
  const usps: { src: string; tile?: boolean; label: ReactNode }[] = [
    { src: ART + "usp-income.webp", label: <>Theo thu nhập<br />đã chạy</> },
    { src: driverAsset(icons.advance) ?? icons.advance, label: <>Nhận tiền<br />ngay lập tức</> },
    { src: ART + "usp-repay.webp", tile: true, label: <>Tự trừ ví,<br />trả sớm tuỳ ý</> },
  ]

  return (
    <main className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground">
      <img src={ART + "hero.webp"} alt="" className="absolute left-0 top-0 h-[312px] w-full object-cover" />

      <Header hostTypography
        className="relative bg-transparent"
        leading={
          <Button variant="secondary" aria-label="Đóng" className="size-[36px] rounded-full p-0 bg-background/80" onClick={() => router.back()}>
            <X size={20} strokeWidth={1.75} />
          </Button>
        }
      />

      <div className="relative flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-card-padding)] pb-[var(--vp-layout-clearance-loan-onboarding)] bg-gradient-to-b from-transparent to-background to-[20%]">
        <section className="flex flex-col items-center gap-[var(--vp-space-stack-lg)]">
          <img src={driverAsset(icons.ungLuong)} alt="" width={80} height={80} className="size-[80px] object-contain" />
          <div className="w-full flex flex-col items-center gap-[var(--vp-space-stack-xs)] px-[var(--vp-space-card-padding-compact)] text-center">
            <p className="typo-title-m">Ứng lương cho bác tài</p>
            <h1 className="typo-title-xl w-full">
              <span className="block mb-[calc(-1_*_var(--vp-space-stack-xs))]">Chạy xe hôm nay</span>
              <span className="block text-brand-pressed">ứng tiền ngay hôm nay</span>
            </h1>
            <p className="typo-body-s text-foreground-secondary pb-[var(--vp-space-stack-sm)]">Ứng trước đến {vnd(LIMIT)}, phí từ 0,7% mỗi 7 ngày</p>
          </div>
          <div className="w-full flex items-start justify-center gap-[var(--vp-space-inline-md)] px-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-md)] bg-background rounded-4xl shadow-sheet">
            {usps.map(u => (
              <div key={u.src} className="flex-1 min-w-0 h-[128px] flex flex-col items-center gap-[var(--vp-space-stack-xs)] px-[var(--vp-space-inline-md)] overflow-hidden">
                <img src={u.src} alt="" width={64} height={64} decoding="async" className={"size-[64px] object-contain rounded-4xl" + (u.tile ? " border border-border-secondary" : "")} />
                <p className="typo-body-s text-center w-full">{u.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col">
          <div className="border border-border rounded-2xl px-[var(--vp-space-card-padding-compact)] backdrop-blur-[12px] shadow-subtle [&_p]:font-medium">
            <ItemListItem label="Lịch sử ứng lương" prefixType="icon" prefix={<History size={24} />} showChevron onPress={() => {}} />
            <ItemListItem label="Đối tác giải ngân" prefixType="icon" prefix={<Landmark size={24} />} showChevron onPress={() => setSheet("partner")} />
            <ItemListItem label="Cảnh báo lừa đảo" prefixType="icon" prefix={<ShieldAlert size={24} />} showChevron onPress={() => setSheet("warning")} />
          </div>
          <p className="typo-body-xs text-foreground-secondary px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-surface-block-inset)]">Khoản ứng lương được cung cấp và chịu trách nhiệm bởi VietCredit. GSM là nền tảng kết nối.</p>
        </section>
      </div>

      <FixedBottom showHomeIndicator className="mx-auto max-w-[390px] px-[var(--vp-space-screen-inset)] pt-0">
        <div className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]">
          <Checkbox id="ul-consent" checked={agreed} onChange={setAgreed} aria-label="Đồng ý điều khoản" className={agreed ? undefined : "border-border-bold"} />
          <label htmlFor="ul-consent" className="flex-1 text-[10px] leading-[16px] font-semibold text-foreground-tertiary">
            Tôi đồng ý cho phép{" "}
            <span className="text-brand-pressed">GreenSM chia sẻ dữ liệu thu nhập và số dư ví tài xế với VinPay và VietCredit</span>
            {" "}để xét hạn mức ứng lương.
          </label>
        </div>
        <Button variant="primary" className="w-full mt-[var(--vp-space-stack-md)]" disabled={!agreed}
          onClick={() => router.push(href(`${BASE}/tong-quan`, eligible ? {} : { state: "not-eligible" }))}>
          Khám phá ngay
        </Button>
      </FixedBottom>

      <BottomSheet open={sheet !== null} onClose={() => setSheet(null)} className="mx-auto max-w-[390px]">
        {sheet === "partner" && (
          <div className="flex flex-col gap-[var(--vp-space-section-gap)] pt-[var(--vp-space-stack-lg)]">
            <div className="flex flex-col gap-[var(--vp-space-stack-lg)]">
              <SheetArt file="partner.webp" />
              <div className="flex flex-col gap-[var(--vp-space-stack-sm)]">
                <h2 className="typo-title-l">Đối tác giải ngân</h2>
                <p className="typo-body-m text-foreground-secondary">Là Công ty Tài chính Cổ phần Tín Việt (VietCredit), công ty được cấp phép và hoạt động theo luật các tổ chức tín dụng tại Việt Nam. VinPay chuyển tiền ứng về ví hoặc tài khoản của bạn.</p>
              </div>
            </div>
            <div className="flex flex-col [&_p]:whitespace-normal">
              {PARTNER.map(([label, value]) => (
                <ItemListItem key={label} label={label} sublabel={value} prefixType="icon" prefix={<MapPin size={24} />} className="py-[var(--vp-space-stack-sm)]" />
              ))}
            </div>
          </div>
        )}
        {sheet === "warning" && (
          <div className="flex flex-col gap-[var(--vp-space-item-content-gap)] pt-[var(--vp-space-section-break)]">
            <SheetArt file="scam.webp" />
            <h2 className="typo-title-l">Cảnh báo lừa đảo</h2>
            <ul className="flex flex-col">
              {WARNINGS.map(w => (
                <li key={w} className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]">
                  <CircleCheck size={24} className="shrink-0 text-foreground-success" />
                  <p className="typo-body-m text-foreground-secondary">{w}</p>
                </li>
              ))}
            </ul>
          </div>
        )}
        <Button variant="primary" className="w-full mt-[var(--vp-space-section-heading-inset)]" onClick={() => setSheet(null)}>Đã hiểu</Button>
      </BottomSheet>
    </main>
  )
}

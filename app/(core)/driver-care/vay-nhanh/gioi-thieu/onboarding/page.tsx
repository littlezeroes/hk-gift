"use client"

/*
 * Onboarding — Vay nhanh cho bác tài
 * Figma mVajVpHwBLc8e54qVQQFkD · 215:46354 (chưa tick) · 135:374439 (đã tick)
 * Sheets: 206:63604 Đối tác giải ngân · 206:63605 Cảnh báo lừa đảo
 * Flow: Khám phá ngay → "Đủ điều kiện vay?" YES → Offering · NO → trang-thai/khong-co-goi-vay (191:54589)
 * Review states: ?state=checked | partner | warning   ·  ?elig=no → nhánh NO
 */

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { useState, type ReactNode } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Cancel01Icon, Clock03Icon, BankIcon, Alert01Icon, Location05Icon, CheckmarkCircle02Icon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { useDC } from "../../../_ui"
import { ART, BASE, NO_OFFER, Hi } from "../_shared"

type Sheet = "partner" | "warning" | null

const USPS: { file: string; tile?: boolean; label: ReactNode }[] = [
  { file: "usp-income.webp", label: <>Không cần chứng minh thu nhập</> },
  { file: "usp-zero.webp", label: <>0% lãi khoản vay dưới <br />3 triệu</> },
  { file: "usp-repay.webp", tile: true, label: <>Dư tiền lúc nào, trả<br />lúc đó</> },
]

const PARTNER = [
  ["Địa chỉ", "Tầng 20, Tòa nhà số 54A Nguyễn Chí Thanh, phường Láng, Hà Nội."],
  ["Tổng đài CSKH", "19006954"],
  ["Website", "tnexfinance.com.vn"],
]

const WARNINGS = [
  "Chỉ tải ứng dụng chính thức từ CH Play (Android) hoặc App Store (iOS).",
  "Không cung cấp thông tin cá nhân hoặc mã OTP cho bất kỳ ai qua mạng xã hội, điện thoại, ứng dụng lạ hoặc đường link không rõ nguồn gốc.",
  "Không chuyển bất kỳ khoản phí nào để được giải ngân hoặc xét duyệt hồ sơ dưới bất kỳ hình thức nào.",
  "Kiểm tra kỹ tên công ty cho vay trước khi thực hiện giao dịch.",
  "Khi nghi ngờ có dấu hiệu lừa đảo, hãy liên hệ hotline 19006954 của TNEX Finance hoặc… của …..để được tư vấn và hỗ trợ kịp thời.",
]

/* [VSP] Image with Figma crop (h125% w122% offset) for the 82×80 sheet illustrations */
function SheetArt({ file }: { file: string }) {
  return (
    <div className="relative h-[80px] w-[82px] overflow-hidden shrink-0">
      <img src={ART + file} alt="" className="absolute h-[125%] w-[121.95%] max-w-none left-[-10.98%] top-[-14.38%]" />
    </div>
  )
}

export default function OnboardingPage() {
  const router = useRouter()
  const sp = useSearchParams()
  const { href, state } = useDC()
  const [agreed, setAgreed] = useState(state === "checked")
  const [sheet, setSheet] = useState<Sheet>(state === "partner" || state === "warning" ? state : null)
  const eligible = sp.get("elig") !== "no"

  return (
    <main className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground">
      {/* Hero illustration — [VSP] Image 390×312 */}
      <img src={ART + "hero.webp"} alt="" className="absolute left-0 top-0 h-[312px] w-full object-cover" />

      <Header hostTypography
        className="relative bg-transparent"
        leading={
          <SurfaceIconButton type="button" aria-label="Đóng" onClick={() => router.back()} >
            <span className="size-[36px] rounded-full bg-background/80 border border-border flex items-center justify-center opacity-80">
              <Hi icon={Cancel01Icon} size={20} strokeWidth={1.75} />
            </span>
          </SurfaceIconButton>
        }
      />

      <div className="relative flex flex-col gap-[var(--vp-space-stack-lg)] px-[var(--vp-space-card-padding)] pb-[var(--vp-layout-clearance-loan-onboarding)] bg-gradient-to-b from-transparent to-background to-[20%]">
        {/* Section — hero copy + USP card */}
        <section className="flex flex-col items-center gap-[var(--vp-space-stack-lg)]">
          <img src={ART + "money-bag.webp"} alt="" width={80} height={80} className="size-[80px] object-contain" />
          <div className="w-full flex flex-col items-center gap-[var(--vp-space-stack-xs)] px-[var(--vp-space-card-padding-compact)] text-center">
            <p className="typo-title-m">Vay nhanh cho bác tài</p>
            <h1 className="typo-title-xl w-full">
              <span className="block mb-[calc(-1_*_var(--vp-space-stack-xs))]">Bác tài cần tiền</span>
              <span className="block text-brand-pressed">vài phút có liền</span>
            </h1>
            <p className="typo-body-s text-foreground-secondary pb-[var(--vp-space-stack-sm)]">Chỉ cần căn cước tiền về sau vài phút</p>
          </div>
          <div className="w-full flex items-start justify-center gap-[var(--vp-space-inline-md)] px-[var(--vp-space-inline-md)] py-[var(--vp-space-stack-md)] bg-background rounded-4xl shadow-sheet">
            {USPS.map(u => (
              <div key={u.file} className="flex-1 min-w-0 h-[128px] flex flex-col items-center gap-[var(--vp-space-stack-xs)] px-[var(--vp-space-card-padding-compact)] overflow-hidden">
                <img src={ART + u.file} alt="" width={64} height={64} decoding="async" className={"size-[64px] object-contain rounded-4xl" + (u.tile ? " border border-border-secondary" : "")} />
                <p className="typo-body-s text-center w-full">{u.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section — utilities + disclaimer */}
        <section className="flex flex-col">
          <div className="border border-border rounded-2xl px-[var(--vp-space-card-padding-compact)] backdrop-blur-[12px] shadow-subtle [&_p]:font-medium">
            <ItemListItem label="Lịch sử khoản vay" prefixType="icon" prefix={<Hi icon={Clock03Icon} />} showChevron onPress={() => {}} />
            <ItemListItem label="Đối tác giải ngân" prefixType="icon" prefix={<Hi icon={BankIcon} />} showChevron onPress={() => setSheet("partner")} />
            <ItemListItem label="Cảnh báo lừa đảo" prefixType="icon" prefix={<Hi icon={Alert01Icon} />} showChevron onPress={() => setSheet("warning")} />
          </div>
          <p className="typo-body-xs text-foreground-secondary px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-surface-block-inset)]">Khoảng vay nhanh được cung cấp và chi trách nhiệm bởi Tổ chức Tài chính. GSM là giải pháp nền trảng</p>
        </section>
      </div>

      <FixedBottom showHomeIndicator className="mx-auto max-w-[390px] px-[var(--vp-space-screen-inset)] pt-0">
        <div className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)]">
          <Checkbox id="vn-consent" checked={agreed} onChange={setAgreed} aria-label="Đồng ý điều khoản" className={agreed ? undefined : "border-border-bold"} />
          <label htmlFor="vn-consent" className="flex-1 text-[10px] leading-[16px] font-semibold text-foreground-tertiary">
            Tôi đồng ý với các điều khoản, điều kiện cho phép{" "}
            <span className="text-brand-pressed">GreenSM chia sẻ dữ liệu cá nhân với VinPay</span>
            {" "}để đăng ký ví VinPay và sử dụng các dịch vụ.
          </label>
        </div>
        <Button variant="primary" className="w-full mt-[var(--vp-space-stack-md)]" disabled={!agreed} onClick={() => router.push(href(eligible ? BASE + "/offering" : NO_OFFER))}>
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
                <p className="typo-body-m text-foreground-secondary">Là Công ty Tài chính TNHH MTV TNEX <br />(TNEX Finance), công ty được cấp phép và hoạt động theo luật các tổ chức tín dụng tại Việt Nam.</p>
              </div>
            </div>
            <div className="flex flex-col [&_p]:whitespace-normal">
              {PARTNER.map(([label, value]) => (
                <ItemListItem key={label} label={label} sublabel={value} prefixType="icon" prefix={<Hi icon={Location05Icon} />} className="py-[var(--vp-space-stack-sm)]" />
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
                  <Hi icon={CheckmarkCircle02Icon} className="text-foreground-success" />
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

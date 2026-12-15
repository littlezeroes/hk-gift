"use client"

import { useState } from "react"
import Image from "next/image"
import { useSearchParams } from "next/navigation"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"
import { ArrowRight01Icon, CalendarCheckIn01Icon, FileValidationIcon, PercentCircleIcon, SecurityCheckIcon, Tick02Icon } from "@hugeicons/core-free-icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { cn } from "@core/lib/utils"

const Icon = ({ icon, size = 24, className }: { icon: IconSvgElement; size?: number; className?: string }) => <HugeiconsIcon icon={icon} size={size} strokeWidth={1.5} color="currentColor" className={className} />
/* Khối large title 28 của Header DLS dưới nav (không lặp status bar / nav). */
const LargeTitle = ({ className }: { className?: string }) => <Header hostTypography variant="large-title-28" showStatusBar={false} showNavigationBar={false} background={false} className={className} largeTitle={<>Khoản vay linh hoạt<br/>cho bác tài</>} />

const steps = ["Kiểm tra hạn mức & chọn gói vay", "Xác thực danh tính và bổ sung thông tin", "Ký hợp đồng bằng SMS OTP", "Chờ duyệt và nhận giải ngân"]
const stepImages = ["check-limit", "verify-identity", "sign-contract", "receive-money"]
const questions = ["Ai là đối tác giải ngân?", "Cần chuẩn bị giấy tờ gì?", "Lãi suất và phí tính thế nào?"]
const answers = [
  "Thông tin tổ chức cung cấp khoản vay được hiển thị trong gói vay và hợp đồng trước khi bác tài xác nhận.",
  "Chuẩn bị căn cước còn hiệu lực. Các thông tin cần bổ sung sẽ được hiển thị trong bước xác thực danh tính.",
  "Ưu đãi 0% lãi cho khoản vay dưới 3 triệu tùy theo điều kiện của tài xế. Lãi suất, phí và tổng tiền cần trả được hiển thị trong gói vay và hợp đồng trước khi ký.",
]

function Process({ flat = false }: { flat?: boolean }) {
  return <ItemList className="[&_p]:whitespace-normal [&_p]:overflow-visible [&_p]:text-clip">
    {steps.map((label, i) => <ItemListItem key={label} label={label} className="min-h-[64px] [&_p]:typo-body-s" prefixType={flat ? "icon" : "avatar"} prefix={<span className={cn("flex shrink-0 items-center justify-center bg-brand-subtle typo-title-xs text-foreground-brand-secondary", flat ? "size-[24px] rounded-8" : "size-[44px] rounded-full")}>{i + 1}</span>} />)}
  </ItemList>
}

function LoanJourney() {
  return <section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)]" aria-label="Quy trình vay nhanh">
    <ol className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)] pt-[var(--vp-space-stack-md)] pb-[var(--vp-space-stack-sm)]">
      {steps.map((title, index) => <li key={title} className="flex min-w-0 flex-col items-start rounded-14 bg-brand-subtle p-[var(--vp-space-card-padding-compact)]">
        <p className="typo-title-s text-foreground-brand-secondary">Bước {index + 1}</p>
        <div className="flex h-[104px] w-full items-center justify-center">
          <Image src={`/cash-loan/intro/step-${stepImages[index]}-3d-v1.png`} alt="" width={88} height={88} priority className="size-[88px] object-contain" />
        </div>
        <h2 className="typo-title-xs-subtle pt-[var(--vp-space-stack-sm)]">{title}</h2>
      </li>)}
    </ol>
  </section>
}

function FAQ({ flat = false }: { flat?: boolean }) {
  const [question, setQuestion] = useState<number | null>(null)
  return <Section variant="page" title="Câu hỏi thường gặp" paddingBottom={false}>
    <div className={cn(flat ? "rounded-14 border border-border px-[var(--vp-space-card-padding)]" : "rounded-28 bg-secondary px-[var(--vp-space-card-padding)]")}>
      {questions.map((title, i) => <div key={title}>
        <TextButton aria-haspopup="dialog" onClick={() => setQuestion(i)} className="min-h-[56px] h-auto w-full justify-between gap-[var(--vp-space-inline-lg)] whitespace-normal py-[var(--vp-space-card-padding-compact)] text-left text-foreground typo-body-s">
          {title}<Icon icon={ArrowRight01Icon} size={18} className="shrink-0" />
        </TextButton>
      </div>)}
    </div>
    <BottomSheet open={question !== null} onClose={() => setQuestion(null)} onBack={() => setQuestion(null)} title={question !== null ? questions[question] : "Câu hỏi thường gặp"} className="max-w-[390px] rounded-t-14">
      {question !== null && <p className="typo-body-s py-[var(--vp-space-stack-lg)] text-foreground-secondary">{answers[question]}</p>}
    </BottomSheet>
  </Section>
}

function Benefits({ tiles = false, flat = false }: { tiles?: boolean; flat?: boolean }) {
  return <div className={cn(tiles ? "grid grid-cols-2 gap-[var(--vp-space-stack-md)]" : "flex flex-col gap-[var(--vp-space-stack-md)]")}>
    {[{ icon: FileValidationIcon, title: "Không cần sao kê" }, { icon: CalendarCheckIn01Icon, title: "Tất toán sớm" }].map(({icon, title}) => <div key={title} className={cn("flex gap-[var(--vp-space-stack-md)]", !flat && "rounded-28 bg-secondary p-[var(--vp-space-card-padding)]", flat ? "items-center py-[var(--vp-space-card-padding-compact)]" : tiles ? "min-h-[112px] flex-col items-start" : "items-center")}>
      <Icon icon={icon} className="text-foreground-brand-secondary shrink-0"/><span className="typo-title-xs">{title}</span>
    </div>)}
  </div>
}

export default function IntroPreview() {
  const params = useSearchParams()
  const option = ["1", "2", "3"].includes(params.get("option") ?? "") ? params.get("option")! : "1"
  const [started, setStarted] = useState(false)
  return <main data-brand="gsm" data-option={option} className="relative mx-auto flex h-dvh min-h-[620px] w-full max-w-[390px] flex-col overflow-hidden bg-background text-foreground">
    <div className="flex-1 overflow-y-auto pb-[calc(var(--vp-layout-clearance-action)_+_var(--vp-space-stack-lg))]" data-screen-scroll>
      <Header hostTypography variant={option === "3" ? "large-title" : "default"} title={option !== "3" ? "Vay nhanh VinPay" : undefined} largeTitle={option === "3" ? "Vay nhanh với 4 bước" : undefined} leading={<IconButton icon="back" label="Quay lại các phương án" onClick={() => window.top?.location.assign("/cash-loan/intro-options")} />} trailing={option !== "3" ? <IconButton icon="close" label="Đóng màn xem thử" onClick={() => window.top?.location.assign("/cash-loan/intro-options")} /> : undefined} />

      {option === "1" && <>
        <LargeTitle className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-xs)]"/>
        <section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]">
          <div className="relative mt-[var(--vp-space-stack-xs)] min-h-[204px] overflow-hidden rounded-28 bg-brand-subtle p-[var(--vp-space-card-padding-spacious)]">
            <p className="typo-caption-m text-foreground-brand-secondary">ƯU ĐÃI LÃI SUẤT</p>
            <p className="typo-heading-xl mt-[var(--vp-space-stack-sm)] text-foreground-brand-secondary">0%</p>
            <p className="typo-title-xs mt-[var(--vp-space-stack-sm)] max-w-[144px]">Khoản vay<br/>dưới 3 triệu*</p>
            <Image src="/cash-loan/dashboard/money-bag.png" alt="" width={156} height={156} priority className="absolute right-[4px] bottom-[8px] size-[156px] object-contain" />
          </div>
          <div className="mt-[var(--vp-space-stack-md)]"><Benefits tiles/></div>
          <p className="typo-body-xs mt-[var(--vp-space-stack-md)] text-foreground-secondary">*Tùy theo điều kiện của tài xế.</p>
        </section>
        <Section variant="page" title="Vay nhanh với 4 bước" paddingBottom={false}><Process /></Section>
      </>}

      {option === "2" && <>
        <p className="typo-caption-m-caps px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-section-gap)] text-foreground-brand-secondary">ĐƠN GIẢN TỪ BƯỚC ĐẦU</p>
        <LargeTitle className="pt-[var(--vp-space-stack-sm)] pb-[var(--vp-space-stack-xs)]"/>
        <section className="px-[var(--vp-space-screen-inset)] pt-[var(--vp-space-stack-sm)]">
          <div className="mt-[var(--vp-space-stack-sm)] flex items-center justify-between rounded-28 bg-brand-subtle p-[var(--vp-space-card-padding)]">
            <div><p className="typo-title-l text-foreground-brand-secondary">0% lãi suất</p><p className="typo-body-s mt-[var(--vp-space-stack-xs)]">Khoản vay dưới 3 triệu*</p></div>
            <Icon icon={PercentCircleIcon} size={40} className="text-foreground-brand-secondary shrink-0"/>
          </div>
          <p className="typo-body-xs mt-[var(--vp-space-stack-sm)] text-foreground-secondary">*Tùy theo điều kiện của tài xế.</p>
        </section>
        <Section variant="page" title="4 bước để nhận khoản vay" paddingBottom={false}><Process/></Section>
        <Section variant="page" title="Linh hoạt cho bác tài" paddingBottom={false}>
          <div className="flex flex-wrap gap-x-[var(--vp-space-section-gap)] gap-y-[var(--vp-space-stack-md)] typo-body-s">{["Không cần sao kê", "Tất toán sớm"].map(t => <span key={t} className="flex items-center gap-[var(--vp-space-inline-md)]"><Icon icon={Tick02Icon} size={18} className="text-foreground-brand-secondary"/>{t}</span>)}</div>
        </Section>
      </>}

      {option === "3" && <LoanJourney/>}

      <FAQ flat={option === "3"}/>
    </div>
    <FixedBottom showHomeIndicator className="absolute">
      <Button variant="primary" className="w-full" onClick={() => setStarted(true)}>Bắt đầu</Button>
    </FixedBottom>
    <BottomSheet open={started} onClose={() => setStarted(false)} title="Kiểm tra hạn mức" className={cn("max-w-[390px]", option === "3" && "rounded-t-14")} onBack={option === "3" ? () => setStarted(false) : undefined} headerRight={option !== "3" ? <IconButton icon="close" label="Đóng" size="24" tone="default" onClick={() => setStarted(false)} /> : undefined}>
      <FeedbackState className="py-[var(--vp-space-card-padding)]" icon={<Icon icon={SecurityCheckIcon} size={64} className="text-foreground-brand-secondary"/>} title="Kiểm tra hạn mức & chọn gói vay" description="Đây là bước tiếp theo trong bản xem thử. Thông tin gói vay sẽ hiển thị tại đây trước khi bác tài xác nhận đăng ký." actionLabel="Quay lại giới thiệu" actionProps={{ className: "w-full", onClick: () => setStarted(false) }} />
    </BottomSheet>
  </main>
}

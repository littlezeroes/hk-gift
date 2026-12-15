"use client"

import { SurfaceIconButton } from "@vsp/design-system/components/base/icon-button/icon-button";
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@core/components/_shadcn/select"
import { useDC } from "../../../../_ui"

/* Đăng ký quan tâm NOXH: thông tin GSM điền sẵn, bác tài chỉ chọn nhu cầu → "Tôi quan tâm". */
const AREAS = ["Hà Nội", "TP. Hồ Chí Minh", "Hải Phòng", "Khu vực khác"]
const PLANS = ["Vay hỗ trợ lãi suất", "Hũ tích lũy gắn bó", "Chưa chắc chắn"]
const TIMES = ["Trong 6 tháng", "6–12 tháng", "Trên 12 tháng"]

export default function NoxhRegister() {
  const router = useRouter()
  const { href } = useDC()
  const [area, setArea] = useState("")
  const [plan, setPlan] = useState("")
  const [time, setTime] = useState("")
  const [done, setDone] = useState(false)
  const ready = Boolean(area && plan && time)

  if (done) return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground flex flex-col">
    <Header hostTypography />
    <section className="flex-1 px-[var(--vp-space-card-padding)] pt-[var(--vp-space-section-break-spacious)]">
      <FeedbackState variant="status" icon={<img src="/driver-care/noxh/hero-house.png" alt="" width={200} height={200} className="size-[200px] object-contain" />}
        title="Đã ghi nhận đăng ký" description="GreenSM sẽ liên hệ bác tài qua số điện thoại khi có dự án nhà ở xã hội phù hợp." />
    </section>
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">
      <Button variant="primary" className="w-full" onClick={() => router.push(href("/driver-care/opt/h4"))}>Về trang chủ</Button>
    </FixedBottom>
  </main>

  return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground pb-[var(--vp-layout-clearance-glass-navigation-content)]">
    <Header hostTypography title="Đăng ký quan tâm" leading={<SurfaceIconButton type="button" aria-label="Quay lại" glyphSize="regular" onClick={() => router.back()}><ChevronLeft /></SurfaceIconButton>} />
    <section className="px-[var(--vp-space-card-padding)]" aria-labelledby="noxh-info">
      <h2 id="noxh-info" className="typo-title-s pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">Thông tin của bạn</h2>
      <div className="flex flex-col gap-[var(--vp-space-stack-md)]">
        <TextField label="Họ và tên" value="NGUYỄN VĂN A" readOnly />
        <TextField label="Số điện thoại" value="0987 654 321" readOnly helpText="Lấy từ tài khoản GreenSM" />
      </div>
    </section>
    <section className="px-[var(--vp-space-card-padding)]" aria-labelledby="noxh-need">
      <h2 id="noxh-need" className="typo-title-s pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">Nhu cầu mua nhà</h2>
      <Select value={area} onValueChange={setArea}>
        <SelectTrigger aria-label="Khu vực muốn mua" className="w-full data-[size=default]:h-[58px] rounded-12 border-border shadow-none px-[var(--vp-space-surface-inline-inset)] py-[var(--vp-space-stack-sm)] [&_svg]:size-[20px]">
          <span className="min-w-0 flex-1 flex flex-col items-start gap-[var(--vp-space-detail-gap)] text-left"><span className="typo-body-xs text-foreground-secondary">Khu vực muốn mua</span><span className={`typo-title-xs-subtle ${area ? "text-foreground" : "text-foreground-tertiary"}`}><SelectValue placeholder="Chọn khu vực" /></span></span>
        </SelectTrigger>
        <SelectContent>{AREAS.map(v => <SelectItem key={v} value={v}>{v}</SelectItem>)}</SelectContent>
      </Select>
      <p className="typo-title-xs pt-[var(--vp-space-stack-xl)] pb-[var(--vp-space-stack-sm)]">Phương án tài chính quan tâm</p>
      <div role="group" aria-label="Phương án tài chính" className="flex flex-wrap gap-[var(--vp-space-inline-md)]">
        {PLANS.map(v => <Chip key={v} size="sm" selected={plan === v} aria-pressed={plan === v} onClick={() => setPlan(v)}>{v}</Chip>)}
      </div>
      <p className="typo-title-xs pt-[var(--vp-space-stack-xl)] pb-[var(--vp-space-stack-sm)]">Dự kiến mua nhà</p>
      <div role="group" aria-label="Thời gian dự kiến" className="flex flex-wrap gap-[var(--vp-space-inline-md)]">
        {TIMES.map(v => <Chip key={v} size="sm" selected={time === v} aria-pressed={time === v} onClick={() => setTime(v)}>{v}</Chip>)}
      </div>
    </section>
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">
      <p className="typo-body-xs text-foreground-secondary pb-[var(--vp-space-stack-md)]">Đăng ký chỉ để ghi nhận nhu cầu, chưa phát sinh nghĩa vụ mua nhà.</p>
      <Button variant="primary" disabled={!ready} className="w-full" onClick={() => setDone(true)}>Tôi quan tâm</Button>
    </FixedBottom>
  </main>
}

"use client"
import { cn } from "@core/lib/utils"

import { useRouter } from "next/navigation"
import { X } from "../../../_icons"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { useDC } from "../../../_ui"
import styles from "../../../home/quy-du-phong/reserve.module.css"

/* ① Onboarding quyền lợi mua NOXH — template Vay nhanh (Figma 135:374438), hạng Xuất sắc + Tốt (sheet NOXH tạm tính). → ② lộ trình mua nhà */
const assets = "/driver-care/noxh/"
const benefits = [
  ["benefit-discount.png", "Giảm giá trực tiếp 1,5–3,5% theo hạng và thời gian gắn bó"],
  ["benefit-priority.png", "Ưu tiên suất mua sớm, hỗ trợ thủ tục nhanh chóng"],
  ["benefit-loan.png", "Hỗ trợ vay đến 90% giá trị căn hộ"],
  ["step4-pay.png", "Lãi suất 5,4%/năm, trả góp đến 25 năm"],
]

export default function NoxhIntro() {
  const router = useRouter()
  const { href } = useDC()
  return <main data-noxh-intro className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground pb-[var(--vp-layout-clearance-stacked-actions)]">
    {/* Cùng ảnh với thumbnail "Ưu đãi mua nhà ở xã hội" trên Trang chủ (đồng bộ thumbnail ↔ trang trong, 20/10) */}
    <img src="/driver-care/visuals/gsm-ecosystem/noxh.webp" alt="" width={390} height={312} className={cn(styles.city, "object-cover")} />
    <Header hostTypography className={styles.header} leading={<Button variant="secondary" aria-label="Đóng" className="size-[36px] rounded-full p-0 bg-background/80" onClick={() => router.back()}><X size={20} strokeWidth={1.5} /></Button>} />
    <section className={`px-[var(--vp-space-card-padding)] ${styles.content}`} aria-labelledby="noxh-title">
      <div className={styles.heading}>
        <img src={assets + "hero-house.png"} alt="" width={80} height={80} className="size-[80px] object-contain" />
        <div className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">
          <h1 id="noxh-title" className="typo-title-xl"><span className="block mb-[calc(-1_*_var(--vp-space-stack-xs))]">Yên tâm cầm lái</span><span className="text-foreground-brand">Xây chắc tương lai</span></h1>
          <p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-xs)]">Dành cho bác tài thâm niên từ 6 tháng</p>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-[var(--vp-space-inline-lg)]">
        {benefits.map(([file, label]) => <li key={file} className="aspect-square rounded-28 bg-background border border-border-bold p-[var(--vp-space-card-padding)] flex flex-col gap-[var(--vp-space-stack-md)]">
          <img src={assets + file} alt="" width={56} height={56} className="size-[56px] object-contain" />
          <p className="typo-body-m text-pretty">{label}</p>
        </li>)}
      </ul>
    </section>
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">
      <Button variant="primary" className="w-full" onClick={() => router.push(href("/driver-care/opt/h4/noxh/can-ho"))}>Tiếp tục</Button>
    </FixedBottom>
  </main>
}

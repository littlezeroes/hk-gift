"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { X } from "lucide-react"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Checkbox } from "@vsp/design-system/components/base/checkbox/checkbox"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { ItemList, ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { useDC } from "../../_ui"
import styles from "./reserve.module.css"

const assets = "/driver-care/cash-loan-onboarding/"
const benefits = [
  ["income.png", "Không cần chứng minh thu nhập"],
  ["interest.png", "0% lãi khoản vay dưới 3 triệu"],
  ["repayment.png", "Dư tiền lúc nào, trả lúc đó"],
]

export default function ReserveIntro() {
  const [accepted, setAccepted] = useState(true)
  const [panel, setPanel] = useState<"partner" | "warning" | "terms" | null>(null)
  const router = useRouter()
  const { href, state } = useDC()
  return <main data-reserve-intro data-figma-node="135:374439" className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground pb-[calc(3_*_var(--vp-space-section-break-spacious)_+_var(--vp-space-section-break))]">
    <img src={assets + "city.png"} alt="" width={390} height={312} className={styles.city} />
    <Header hostTypography className={styles.header} leading={<Button variant="secondary" aria-label="Đóng" className="size-[36px] rounded-full p-0 bg-background/80" onClick={() => router.push(href("/driver-care/opt/h4"))}><X size={20} strokeWidth={1.5} /></Button>} />
    <section className={`px-[var(--vp-space-card-padding)] ${styles.content}`} aria-labelledby="loan-intro-title">
      <div className={styles.heading}>
        <img src={assets + "loan.png"} alt="" width={80} height={80} className="size-[80px] object-contain" />
        <div className="pt-[var(--vp-space-section-gap)] pb-[var(--vp-space-stack-md)]">
          <p className="typo-title-m">Vay nhanh cho bác tài</p>
          <h1 id="loan-intro-title" className="typo-title-xl mt-[var(--vp-space-stack-xs)]"><span className="block mb-[calc(-1_*_var(--vp-space-stack-xs))]">Bác tài cần tiền</span><span className="text-foreground-brand">vài phút có liền</span></h1>
          <p className="typo-body-s text-foreground-secondary mt-[var(--vp-space-stack-xs)]">Chỉ cần căn cước tiền về sau vài phút</p>
        </div>
      </div>
      <div className={`rounded-28 bg-background shadow-soft ${styles.benefits}`}>
        {benefits.map(([file, label]) => <div key={file} className={styles.benefit}>
          <img src={assets + file} alt="" width={64} height={64} className="size-[64px] shrink-0 object-contain" />
          <p className="typo-title-xs-subtle">{label}</p>
        </div>)}
      </div>
    </section>
    <section className="px-[var(--vp-space-card-padding)] pt-[var(--vp-space-stack-lg)]">
      <ItemList className="rounded-14 border border-border px-[var(--vp-space-card-padding-compact)]">
        <ItemListItem label="Lịch sử khoản vay" prefixType="icon" prefix={<img src="/driver-care/loan/history.svg" alt="" width={24} height={24} />} showChevron onPress={() => router.push(href("/driver-care/home/quy-du-phong/history"))} className="[&_p]:font-medium" />
        <ItemListItem label="Đối tác giải ngân" prefixType="icon" prefix={<img src={assets + "partner.svg"} alt="" />} showChevron onPress={() => setPanel("partner")} className="[&_p]:font-medium" />
        <ItemListItem label="Cảnh báo lừa đảo" prefixType="icon" prefix={<img src="/driver-care/loan/warning.svg" alt="" width={24} height={24} />} showChevron onPress={() => setPanel("warning")} className="[&_p]:font-medium" />
      </ItemList>
      <p className="typo-body-xs text-foreground-secondary px-[var(--vp-space-card-padding-compact)] pt-[var(--vp-space-stack-md)]">Khoản vay nhanh được cung cấp và chịu trách nhiệm bởi Tổ chức Tài chính. GSM là giải pháp nền tảng.</p>
    </section>
    <FixedBottom showHomeIndicator className="max-w-[390px] mx-auto">
      <div className="flex items-center gap-[var(--vp-space-inline-lg)] py-[var(--vp-space-stack-sm)] mb-[var(--vp-space-stack-md)]">
        <Checkbox id="reserve-consent" checked={accepted} onChange={setAccepted} aria-label="Đồng ý chia sẻ dữ liệu" />
        <div className={styles.legal}><label htmlFor="reserve-consent">Tôi đồng ý với các điều khoản, điều kiện cho phép </label><button type="button" onClick={() => setPanel("terms")} className="text-foreground-brand text-left underline-offset-2 hover:underline">GreenSM chia sẻ dữ liệu cá nhân với VinPay</button><label htmlFor="reserve-consent"> để đăng ký ví VinPay và sử dụng các dịch vụ.</label></div>
      </div>
      <Button variant="primary" disabled={!accepted} className="w-full" onClick={() => router.push(href("/driver-care/home/quy-du-phong/" + (state === "no-offer" ? "no-offer" : "offer")))}>Khám phá ngay</Button>
    </FixedBottom>
    <BottomSheet open={panel !== null} onClose={() => setPanel(null)} title={panel === "partner" ? "Đối tác giải ngân" : panel === "warning" ? "Cảnh báo lừa đảo" : "Chia sẻ dữ liệu cá nhân"} headerRight={<Button variant="secondary" size="32" aria-label="Đóng chi tiết" onClick={() => setPanel(null)}><X size={20} /></Button>}>
      <div className="typo-body-m text-foreground-secondary py-[var(--vp-space-stack-lg)]">
        {panel === "partner" && <><p>Công ty Tài chính TNHH MTV TNEX (TNEX Finance) là đối tác giải ngân của dịch vụ.</p><p className="mt-[var(--vp-space-stack-md)]">Tổng đài CSKH: <a href="tel:19006954" className="text-foreground-brand">19006954</a></p></>}
        {panel === "warning" && <ul className="list-disc pl-[var(--vp-space-card-padding-spacious)] flex flex-col gap-[var(--vp-space-stack-md)]"><li>Không cung cấp mã OTP cho bất kỳ ai.</li><li>Không chuyển khoản phí để được xét duyệt hoặc giải ngân.</li><li>Chỉ sử dụng ứng dụng chính thức. Khi nghi ngờ lừa đảo, liên hệ tổng đài 19006954.</li></ul>}
        {panel === "terms" && <p>Việc đăng ký yêu cầu bạn đồng ý cho phép GreenSM chia sẻ dữ liệu cá nhân với VinPay để đăng ký ví và sử dụng dịch vụ. Bạn có thể bỏ chọn trước khi tiếp tục.</p>}
      </div>
    </BottomSheet>
  </main>
}

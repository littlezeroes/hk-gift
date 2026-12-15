"use client"

import Image from "next/image"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { Button } from "@vsp/design-system/components/base/button/button"
import { WalletSection as Section } from "@vsp/design-system/components/composite/section/section"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import styles from "./banks.module.css"

const banks = [
  ["Techcombank", "fidelity/bank-techcom.svg"], ["BIDV", "fidelity/bank-bidv.svg"], ["Vietinbank", "fidelity/bank-vietin.svg"],
  ["Vietcombank", "1ac2b.svg"], ["MBbank", "da4d7.svg"], ["LPbank", "82459.svg"],
]

export default function BankPickerFidelity() {
  const router = useRouter()
  const params = useSearchParams()
  const error = params.get("state") === "error"
  return <main className={styles.screen} data-fidelity-screen="S13" data-state={error ? "error" : "list"}>
    <Header variant="large-title" largeTitle="Thêm mới tài khoản / thẻ" className={styles.header} data-fidelity="header"
      leading={<TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => router.push("/driver-care/fidelity/completion?brand=gsm")}><ChevronLeft size={24} /></TextButton>} />
    {error ? <FeedbackState className={styles.error} icon={<Image unoptimized src="/driver-care/activation/fidelity/bank-list-error.svg" alt="" width={56} height={56} />} title="Có lỗi xảy ra " description={"Đã xảy ra sự cố trong quá trình xử lý.\nVui lòng thử lại."} /> : <section className={styles.body} data-fidelity="body">
      <Section variant="page" title="Tài khoản ngân hàng" paddingBottom={false}>
      <div className={styles.grid}>
        {banks.map(([name, image]) => <Button variant="secondary" key={name} className={styles.tile} onClick={() => router.push(`/driver-care/fidelity/bank-form?state=40029373:200211&bank=${encodeURIComponent(name)}&brand=gsm`)}>
          <span className={styles.tileContent}><span className={styles.logo}><Image unoptimized src={"/driver-care/activation/" + image} alt="" width={26} height={26} /></span><span>{name}</span></span>
        </Button>)}
      </div></Section>
      <Section variant="page" title="Thẻ" paddingBottom={false}>
      <ItemListItem prefixType="avatar" className={styles.napas} label="Thẻ nội địa Napas" subtitle="Liên kết với 40 ngân hàng nội địa" showChevron
        prefix={<Image unoptimized src="/driver-care/activation/6a1fe.png" alt="" width={40} height={40} />}
        onPress={() => router.push("/driver-care/activate/napas?bank=NAPAS&brand=gsm")} />
    </Section></section>}
    <FixedBottom showHomeIndicator className={styles.footer} />
  </main>
}

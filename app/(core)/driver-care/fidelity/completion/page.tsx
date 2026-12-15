"use client"

import Image from "next/image"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { Check, ChevronLeft } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { ItemListItem } from "@vsp/design-system/components/composite/item-list/item-list"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import styles from "./completion.module.css"

export default function CompletionFidelity() {
  const router = useRouter()
  return <main className={styles.screen} data-fidelity-screen="S02-completion">
    <Header className={styles.header} leading={<TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => router.push("/driver-care/activate/verification?brand=gsm&storyStep=3&consent=true")}><ChevronLeft size={24} /></TextButton>} />
    <section data-fidelity="body">
      <FeedbackState variant="status" className={styles.feedback}
        icon={<Image unoptimized src="/driver-care/activation/c5d18.png" alt="" width={200} height={200} />}
        title="Hoàn tất xác thực tài khoản" description="Liên kết tài khoản ngân hàng để hoàn tất kích hoạt tài khoản" />
      <div className={styles.checklist}>
        <ItemListItem className={styles.row} label="Xác thực tài khoản" prefixType="icon" prefix={<span className={styles.done}><Check size={14} /></span>} />
        <ItemListItem className={styles.row} label="Liên kết tài khoản ngân hàng " prefixType="icon" prefix={<span className={styles.pending} />} />
      </div>
    </section>
    <FixedBottom showHomeIndicator className={styles.footer}><Button className="w-full" onClick={() => router.push("/driver-care/fidelity/banks?brand=gsm")}>Tiếp tục</Button></FixedBottom>
  </main>
}

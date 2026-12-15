"use client"

import Image from "next/image"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { ChevronLeft, Info } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { WalletInformMessage as InformMessage } from "@vsp/design-system/components/composite/inform-message/wallet-inform-message";
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import styles from "./napas.module.css"

export default function NapasFidelity() {
  const router = useRouter()
  return <main className={styles.screen} data-fidelity-screen="S19-napas">
    <Header className={styles.header} leading={<TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => router.push("/driver-care/fidelity/banks?brand=gsm")}><ChevronLeft size={24} /></TextButton>} />
    <section className={styles.body} data-fidelity="body"><FeedbackState variant="status" className={styles.feedback}
      icon={<div className={styles.illustration}><Image unoptimized src="/driver-care/activation/fidelity/napas-illustration.png" alt="" width={200} height={235} /></div>}
      title="Thực hiện liên kết thẻ nội địa NAPAS" description="Bạn sã được chuyển sang trang dịch vụ của NAPAS để thực hiện liên kết thẻ" /></section>
    <FixedBottom showHomeIndicator className={styles.footer}>
      <InformMessage hierarchy="primary" icon={<Info size={16} />} className={styles.notice} body="10.000đ sẽ được ghi nợ vào thẻ để xác thực liên kết và được ngân hàng hoàn lại  trong 1-7 ngày làm việc" />
      <ButtonGroup className={styles.buttons} primaryLabel="Label" secondaryLabel="Label" primaryProps={{ onClick: () => router.push("/driver-care/fidelity/reference?state=napas&brand=gsm") }} secondaryProps={{ onClick: () => router.push("/driver-care/fidelity/banks?brand=gsm") }} />
    </FixedBottom>
  </main>
}

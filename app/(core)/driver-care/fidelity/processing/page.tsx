"use client"

import Image from "next/image"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import styles from "./processing.module.css"

export default function ProcessingFidelity() {
  return <main className={styles.screen} data-fidelity-screen="processing">
    <Header showNavigationBar={false} className={styles.header} />
    <section className={styles.body} aria-live="polite" data-fidelity="body"><FeedbackState variant="status" className={styles.feedback}
      icon={<Image unoptimized src="/driver-care/activation/fidelity/verification-processing.png" alt="" width={200} height={200} />}
      title="Đang xác thực" description={"Chúng tôi đang xác thực và đối chiếu với thông tin của bạn. Vui lòng chờ trong\ngiây lát"} /></section>
    <FixedBottom showHomeIndicator className={styles.footer} />
  </main>
}

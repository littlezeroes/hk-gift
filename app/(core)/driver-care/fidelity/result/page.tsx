"use client"

import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import Image from "next/image"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import styles from "./result.module.css"

// Faithful review of S18. Product routes keep their existing behavior.
export default function ResultFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const state = params.get("state") ?? "success"
  const success = state === "success"
  const title = success ? "Liên kết [tên ngân hàng] thành công" : "Liên kết [tên ngân hàng]  thất bại"
  const description = success
    ? "Từ giờ, bạn có thể dùng tài khoản ngân hàng này để nạp, rút tiền và thanh toán trên VinPay."
    : state === "already-linked"
      ? "Thẻ này đã được liên kết. Vui lòng sử dụng thẻ khác để thực hiện liên kết mới."
      : "Vui lòng kiểm tra lại thông tin tài khoản và thực hiện lại."

  return <main className={styles.screen} data-fidelity-screen="S18" data-state={state}>
    <Header showNavigationBar={false} className={styles.header} data-fidelity="header" />
    <section className={styles.body} data-fidelity="body">
      <FeedbackState variant="status" className={success ? styles.success : styles.failure}
        icon={<Image unoptimized src={`/driver-care/activation/fidelity/result-${success ? "success" : "fail"}-render.png`} width={200} height={200} alt="" data-fidelity="artwork" />}
        title={title} description={description} />
    </section>
    <FixedBottom showHomeIndicator className={styles.footer} data-fidelity="fixedBottom">
      <ButtonGroup layout="vertical" primaryLabel={success ? "Nạp tiền" : "Thực hiện lại"} secondaryLabel="Đóng"
        primaryProps={{ onClick: () => router.push(success ? "/driver-care/home/vi" : "/driver-care/link/form") }}
        secondaryProps={{ onClick: () => router.push("/driver-care/home") }} />
    </FixedBottom>
  </main>
}

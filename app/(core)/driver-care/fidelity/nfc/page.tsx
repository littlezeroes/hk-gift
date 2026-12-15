"use client"

import Image from "next/image"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { Button } from "@vsp/design-system/components/base/button/button"
import styles from "./nfc.module.css"

export default function NFCFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const state = params.get("state") ?? "waiting"
  const success = state === "success"
  const cancel = () => router.push("/driver-care/fidelity/method?state=nfc&legacy=true&brand=gsm&embedded=1")
  return <main className={styles.screen} data-fidelity-screen="nfc" data-state={state}>
    <BottomSheet open onClose={cancel} className={styles.sheet}>
      <section className={styles.content}>
        {!success && <FeedbackState title="Sẵn sàng quét" description="Áp sát chip Căn cước vào vị trí đọc NFC ở mặt lưng điện thoại" className={styles.intro} />}
        <Image unoptimized src={`/driver-care/activation/fidelity/${success ? "9a2c6" : "8fc1c"}.svg`} width={114} height={114} alt={success ? "Đọc thành công" : "Vị trí đặt CCCD"} className={styles.icon} />
        {state === "reading" && <div className={styles.readingSteps}>{Array.from({length:5},(_,i) => <Image unoptimized key={i} src={`/driver-care/activation/fidelity/${i < 2 ? "3d238" : "8e771"}.svg`} width={21} height={21} alt="" />)}</div>}
        {success && <><FeedbackState title="" description="Thành công" className={styles.success} /><div className={styles.steps}>{Array.from({length:5},(_,i) => <Image unoptimized key={i} src="/driver-care/activation/fidelity/3d238.svg" width={21} height={21} alt="" />)}</div></>}
      </section>
      <FixedBottom className={styles.footer} showHomeIndicator><Button variant="secondary" className="w-full" onClick={cancel}>Huỷ</Button></FixedBottom>
    </BottomSheet>
  </main>
}

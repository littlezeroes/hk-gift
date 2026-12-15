"use client"

import Image from "next/image"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button";
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import styles from "./reference.module.css"

/** Third-party content remains an explicit read-only reference, as in the source. */
export default function ExternalReference() {
  const params = useSearchParams()
  const router = useRouter()
  const state = params.get("state") ?? "bank-terms"
  const external = state.startsWith("vneid-")
  const napas = params.get("state") === "napas"
  if (external) return <main className={styles.external} data-fidelity-screen="reference" data-state={state} aria-label="Ảnh tham chiếu ứng dụng VNeID">
    {state === "vneid-2" ? <><div className={styles.vneid2}><Image unoptimized src="/driver-care/activation/fidelity/ba8f9.png" alt="VNeID · Bước 2" width={390} height={1293} /></div><div className={styles.vneid2Bottom}><Image unoptimized src="/driver-care/activation/fidelity/ba8f9.png" alt="" width={390} height={1293} /></div></> : <Image unoptimized src={`/driver-care/activation/fidelity/${state === "vneid-1" ? "2a0b2" : "9dcb3"}.png`} alt={`VNeID · ${state}`} width={390} height={845} className={styles.externalPhoto} />}
  </main>
  return <main className={`${styles.screen} ${napas ? styles.napas : ""}`} data-fidelity-screen="reference" data-state={napas ? "napas" : "bank-terms"}>
    <Header title={napas ? "Thêm thẻ" : "Điều khoản & Điều kiện của {{TÊN NGÂN HÀNG}}"} className={styles.header}
      leading={<TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => router.push("/driver-care/fidelity/banks?brand=gsm")}><ChevronLeft size={24} /></TextButton>} />
    {napas ? <section className={styles.napasBody}>
      <Image unoptimized src="/driver-care/activation/fidelity/napas-reference.png" alt="Trang thêm thẻ của Napas — ảnh tham chiếu từ thiết kế" width={390} height={717} />
      <p className={styles.merchant}>{"[tên NCC]"}</p><p className={styles.amount}>10.000đ</p>
    </section> : <section className={styles.webview}><h1>Weview UI</h1></section>}
    <FixedBottom showHomeIndicator className={styles.footer} />
  </main>
}

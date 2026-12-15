"use client"

import Image from "next/image"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { feedbackStates, type FeedbackKey } from "./states"
import styles from "./feedback.module.css"

const assets = "/driver-care/activation/fidelity/"

export default function FeedbackFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const key = params.get("state") ?? "nfc-fail"
  const state = (Object.hasOwn(feedbackStates, key) ? key : "nfc-fail") as FeedbackKey
  const config: { title: string; description: string; primary: string; secondary?: string; primaryHref: string; secondaryHref?: string; art: string } = feedbackStates[state]
  const small = config.art === "unavailable"
  const login = config.art === "login"
  const go = (href: string) => router.push(href + (href.includes("?") ? "&" : "?") + "brand=gsm")
  const art = config.art === "waiting" ? undefined : config.art === "warning" ? <div className={styles.warningArt}>
    <Image unoptimized src={assets + "nfc-feedback-card.png"} alt="" width={114} height={114} />
    <Image unoptimized src={assets + "feedback-warning.png"} alt="" width={59} height={59} />
  </div> : <Image unoptimized src={assets + (small ? "vneid-unavailable.png" : config.art === "processing" ? "bank-processing.png" : "login-confirm.png")} alt="" width={small ? 150 : 200} height={small ? 150 : 200} />

  return <main className={`${styles.screen} ${small ? styles.small : ""} ${login ? styles.login : ""}`} data-fidelity-screen="feedback" data-state={state}>
    <Header showNavigationBar={login} background className={styles.header} data-fidelity="header"
      leading={login ? <TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => go("/driver-care/home")}><ChevronLeft size={24} /></TextButton> : undefined} />
    <section className={styles.body} data-fidelity="body">
      <FeedbackState variant="status" icon={art} title={config.title} description={config.description} className={styles.feedback} />
    </section>
    <FixedBottom showHomeIndicator className={styles.footer} data-fidelity="fixedBottom">
      <ButtonGroup layout="vertical" primaryLabel={config.primary} secondaryLabel={config.secondary} showSecondary={!!config.secondary}
        primaryProps={{ onClick: () => go(config.primaryHref) }} secondaryProps={{ onClick: () => go(config.secondaryHref ?? "/driver-care/home") }} />
    </FixedBottom>
  </main>
}

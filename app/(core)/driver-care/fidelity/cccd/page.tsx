"use client"

import { useState } from "react"
import Image from "next/image"
import { CircleX } from "lucide-react"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { TextField } from "@vsp/design-system/components/composite/text-field/text-field"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletButtonGroup as ButtonGroup } from "@vsp/design-system/components/composite/button-group/button-group"
import { SourceKeyboard } from "../_components/source-keyboard"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import styles from "./sheet.module.css"

/** Review route composed from the active DLS tokens and components. */
export default function CCCDFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const state = params.get("state") ?? "empty"
  const [value, setValue] = useState(state === "filled" || state === "error" ? "029932188211" : "")
  const [edited, setEdited] = useState(false)
  const error = state === "error" && !edited
  const secondary = state === "keyboard" || state === "typing"
  const change = (next: string) => { setValue(next.replace(/\D/g, "").slice(0, 12)); setEdited(true) }
  const close = () => router.push("/driver-care/activate/verification?brand=gsm&storyStep=2")

  return <main className={styles.screen} data-fidelity-screen="S04" data-state={state}>
    <BottomSheet open title="" closeIcon="x" onBack={close} onClose={close} className={styles.sheet}>
      <section className={styles.body} data-fidelity="body">
        <div className={styles.intro}>
          <div className={styles.artwork} data-fidelity="artwork"><Image unoptimized src="/driver-care/activation/fidelity/vneid-render.png" width={72} height={72} alt="" /></div>
          <h1>Xác thực bằng VNeID</h1>
          <p>Nhập số CCCD để tiếp tục xác thực qua VNeID.</p>
        </div>
        <TextField autoFocus label="Số Căn cước công dân" inputMode="numeric" autoComplete="off" value={value}
          placeholder="Nhập số Căn cước công dân của bạn" onChange={e => change(e.target.value)}
          trailingIcon={value ? <TextButton size="24" className="text-foreground-secondary" onClick={() => change("")} aria-label="Xoá số CCCD"><CircleX size={14} /></TextButton> : undefined}
          error={error ? "Số CCCD chưa đúng định dạng. Vui lòng kiểm tra và nhập đủ 12 số" : undefined}
          wrapperClassName={styles.field} data-fidelity="input" />
      </section>
      <FixedBottom className={styles.footer} data-fidelity="fixedBottom">
        <ButtonGroup primaryLabel="Tiếp tục" secondaryLabel="Thoát" showSecondary={secondary}
          primaryProps={{ disabled: value.length !== 12 || error, onClick: () => router.push("/driver-care/activate/info?brand=gsm") }}
          secondaryProps={{ onClick: close }} />
      </FixedBottom>
      <SourceKeyboard value={value} onChange={change} data-fidelity="keyboard" />
    </BottomSheet>
  </main>
}

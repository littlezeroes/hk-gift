"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { useWalletRouter as useRouter } from "@core-app/(vsp)/core-wallet/_router"
import { useSearchParams } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { WalletDlsHeader as Header } from "@core-app/(vsp)/core-wallet/_page-header"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { Button } from "@vsp/design-system/components/base/button/button"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"
import { WalletDialog as Dialog } from "@vsp/design-system/components/composite/dialog/dialog"
import { SourceKeyboard } from "../_components/source-keyboard"
import states from "./states.json"
import styles from "./otp.module.css"

export default function OTPFidelity() {
  const params = useSearchParams()
  const router = useRouter()
  const key = params.get("state") ?? "sms-empty"
  const config = states[(Object.hasOwn(states, key) ? key : "sms-empty") as keyof typeof states]
  const bank = config.mode === "bank"
  const length = config.length as 6 | 8
  const [value, setValue] = useState(config.value)
  const [edited, setEdited] = useState(false)
  const [handoff, setHandoff] = useState(params.get("modal") === "open")
  const [hint, setHint] = useState(false)
  const [seconds, setSeconds] = useState(3)
  const pins = useRef<HTMLDivElement>(null)
  const error = config.error && !edited
  const complete = value.length === length && !error
  const change = (next: string) => { setValue(next.replace(/\D/g, "").slice(0, length)); setEdited(true) }
  const result = () => router.push("/driver-care/fidelity/result?state=success&brand=gsm")
  useEffect(() => {
    pins.current?.querySelectorAll("input")[Math.min(config.value.length, length - 1)]?.focus({ preventScroll: true })
  }, [config, length])
  const freeze = params.get("freeze") === "1"
  useEffect(() => {
    if (!handoff || freeze) return
    const timer = window.setInterval(() => setSeconds(s => Math.max(0, s - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [handoff, freeze])
  const open = () => { setSeconds(3); setHandoff(true) }
  const paste = async () => {
    try { change(await navigator.clipboard.readText()) } catch { pins.current?.querySelector("input")?.focus() }
  }
  const pinFields = <>
    <PinInput ref={pins} length={length} value={value} onChange={change} error={error} className={styles.pins} />
    {error && <p className={styles.error} role="alert">Mã OTP không đúng, bạn còn X lần thử</p>}
  </>
  const back = <TextButton size="24" className="size-[44px] text-foreground" aria-label="Quay lại" onClick={() => router.push("/driver-care/fidelity/cccd?state=empty&brand=gsm")}><ChevronLeft size={24} /></TextButton>

  return <main className={`${styles.screen} ${bank ? styles.bank : styles.sms} ${config.compact ? styles.compact : ""}`} data-fidelity-screen="S16" data-state={key}>
    <Header title={bank ? "Xác thực OTP" : undefined} leading={back} className={styles.header} data-fidelity="header" />
    {bank ? <section className={styles.bankBody} data-fidelity="body">
      <div className={styles.step}>
        <span className={`${styles.marker} rounded-full`}>1</span>
        <div className={styles.copy}>
          <h1>Mở ứng dụng <strong>{"{Tên ngân hàng}"}</strong> để lấy mã xác thực</h1>
          <TextButton size="24" className={styles.hint} onClick={() => setHint(true)}>Xem hướng dẫn</TextButton>
          <Button variant="secondary" className="w-full" onClick={open}>Mở ứng dụng</Button>
        </div>
      </div>
      <div className={styles.step}>
        <span className={`${styles.marker} rounded-full`}>2</span>
        <div className={styles.copy}>
          <div className={styles.pinHeading}><h2>Nhập mã {length} chữ số</h2>{config.paste && <TextButton size="20" onClick={paste}>Dán</TextButton>}</div>
          <div className={styles.bankPins}>{pinFields}</div>
        </div>
      </div>
    </section> : <section data-fidelity="body">
      <div className={styles.smsHeading}>
        <div className={`${styles.bankLogo} rounded-full`}><Image unoptimized src="/driver-care/activation/fidelity/bank-glyph.svg" alt="" width={29} height={32} /></div>
        <h1>Nhập mã xác thực OTP </h1>
        <p>{config.vpbank ? <>Mã OTP được VPBank gửi đến <strong>083******607</strong></> : <>Mã OTP được [ngân hàng] gửi đến{"             "}<strong>083******607</strong></>}</p>
      </div>
      <div className={styles.smsPins}>{pinFields}</div>
    </section>}
    <div className={styles.bottom}>
      {complete && <FixedBottom className={styles.footer} data-fidelity="fixedBottom"><Button className="w-full" onClick={result}>Tiếp tục</Button></FixedBottom>}
      <SourceKeyboard value={value} onChange={change} maxLength={length} data-fidelity="keyboard" />
    </div>
    <BottomSheet open={handoff} onClose={() => setHandoff(false)} className={styles.handoff}>
      <section className={styles.handoffCopy}><h2>Chuyển sang ứng dụng {"{Tên Ngân Hàng}"} để lấy mã xác thực</h2><p>Sau khi hoàn tất, ứng dụng sẽ tự động quay lại để tiếp tục.</p></section>
      <FixedBottom showHomeIndicator className={styles.handoffFooter}><Button className="w-full" aria-disabled={seconds > 0} onClick={() => { if (seconds > 0) return; setHandoff(false); pins.current?.querySelector("input")?.focus() }}>Mở ứng dụng {"{Tên Ngân Hàng}"}{seconds > 0 ? ` (${seconds}s)` : ""}</Button></FixedBottom>
    </BottomSheet>
    <Dialog open={hint} onClose={() => setHint(false)} title="Lấy mã xác thực" description="Mở ứng dụng {Tên ngân hàng} để lấy mã xác thực" primaryLabel="Đã hiểu" footerProps={{ showSecondary: false, primaryProps: { onClick: () => setHint(false) } }} />
  </main>
}

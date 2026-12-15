"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import { Button } from "@vsp/design-system/components/base/button/button"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { FixedBottom } from "@vsp/design-system/components/composite/fixed-bottom/fixed-bottom"
import { HugeiconsIcon } from "@hugeicons/react"
import { SecurityCheckIcon } from "@hugeicons/core-free-icons"
import { WalletFeedbackState as FeedbackState } from "@vsp/design-system/components/composite/feedback-state/feedback-state"
import styles from "./smart-otp.module.css"

type Stage = "intro" | "otp" | "pin" | "confirm" | "success" | "failed"
const stages: Stage[] = ["intro", "otp", "pin", "confirm", "success", "failed"]
const simplePin = (value: string) => /^(\d)\1{5}$/.test(value) || "0123456789".includes(value) || "9876543210".includes(value)

/** UI simulation: SMS/key services are not connected; PIN stays in component memory. */
export default function SmartOTP() {
  const params = useSearchParams(), router = useRouter()
  const fixture = params.get("stage") as Stage
  const [stage, setStage] = useState<Stage>(stages.includes(fixture) ? fixture : "intro")
  const [otp, setOtp] = useState("")
  const [pin, setPin] = useState("")
  const [confirmation, setConfirmation] = useState("")
  const [error, setError] = useState("")
  const [resendIn, setResendIn] = useState(30)
  const [remaining, setRemaining] = useState(120)
  const [notice, setNotice] = useState("")
  useEffect(() => {
    if (stage !== "otp") return
    const timer = setInterval(() => { setResendIn(n => Math.max(0, n - 1)); setRemaining(n => Math.max(0, n - 1)) }, 1000)
    return () => clearInterval(timer)
  }, [stage])
  const exit = () => {
    const target = params.get("returnTo")
    if (target?.startsWith("/") && !target.startsWith("//") && !target.includes("\\")) router.push(target)
    else router.back()
  }
  const go = (next: Stage) => { setError(""); setStage(next) }
  const requestOtp = () => { setOtp(""); setError(""); setResendIn(30); setRemaining(120); setNotice("Đã gửi lại mã OTP") }
  const verifyOtp = () => {
    if (remaining === 0) { setError("Mã OTP đã hết hiệu lực. Vui lòng yêu cầu mã mới để tiếp tục."); return }
    if (otp !== "444444") { setError("Mã OTP không chính xác. Vui lòng kiểm tra và thử lại."); return }
    setOtp(""); go("pin")
  }
  const title = stage === "otp" ? "Nhập mã xác thực OTP" : stage === "pin" || stage === "confirm" ? "Cài đặt mã PIN Smart OTP" : "Kích hoạt Smart OTP"
  const value = stage === "otp" ? otp : stage === "confirm" ? confirmation : pin
  const change = (next: string) => { setError(""); setOtp(next) }
  const submit = () => {
    if (stage === "intro" || stage === "failed") { setPin(""); setConfirmation(""); requestOtp(); go("otp"); return }
    if (stage === "otp") { verifyOtp(); return }
    if (stage === "pin" || stage === "confirm") {
      if (simplePin(pin)) { setError("Mã PIN không hợp lệ. Vui lòng chọn mã PIN khác."); return }

      if (confirmation !== pin) { setError("Mã PIN không trùng khớp. Vui lòng thử lại."); return }
      setPin(""); setConfirmation(""); go(params.get("save") === "fail" ? "failed" : "success"); return
    }
    exit()
  }
  return <main className={styles.screen} data-smart-otp-stage={stage}>
    <Header hostTypography variant={stage === "intro" || stage === "success" || stage === "failed" ? "default" : "large-title"} largeTitle={stage === "intro" || stage === "success" || stage === "failed" ? undefined : title} leading={<IconButton icon="back" label="Quay lại" onClick={() => stage === "confirm" ? go("pin") : exit()} />} />
    <section className={styles.body}>
      {stage === "intro" ? <><FeedbackState variant="status" imageSrc="/core-wallet/otp/lock@3x.png" title="Kích hoạt Smart OTP" description="Cài đặt mã PIN 6 số để tạo mã Smart OTP xác thực giao dịch." /><ul className={styles.benefits}>{["Hoàn toàn miễn phí", "Hạn chế tin nhắn lừa đảo, an toàn tối đa", "Dễ dàng thanh toán khi ở nước ngoài"].map(text => <li key={text} className="typo-body-s"><HugeiconsIcon icon={SecurityCheckIcon} size={20} className="text-foreground-success"/>{text}</li>)}</ul></>
        : stage === "success" || stage === "failed" ? <FeedbackState variant="status" title={stage === "success" ? "Kích hoạt Smart OTP thành công" : "Kích hoạt Smart OTP thất bại"} description={stage === "success" ? "Bạn có thể tiếp tục giao dịch đã chọn." : "Không thể hoàn tất kích hoạt. Vui lòng thử lại."} />
        : stage === "pin" || stage === "confirm" ? <>
          <div className={styles.pinGroup} data-smart-pin="first"><p className="typo-title-xs">Nhập mã PIN Smart OTP</p><PinInput autoFocus length={6} secure value={pin} onChange={v=>{setPin(v);setConfirmation("");setError("")}} className={styles.circularPin} error={!!error && simplePin(pin)} errorMessage={error && simplePin(pin) ? error : undefined} /></div>
          <div className={styles.pinGroup} data-smart-pin="second"><p className="typo-title-xs">Nhập lại mã PIN Smart OTP</p><PinInput length={6} secure value={confirmation} onChange={v=>{setConfirmation(v);setError("")}} className={styles.circularPin} error={!!error && !simplePin(pin)} errorMessage={error && !simplePin(pin) ? error : undefined} /></div>
          <aside className={styles.notes}><p className="typo-body-s">Lưu ý</p><ul className="typo-body-s"><li>Tránh sử dụng ngày sinh</li><li>Tránh chọn các dãy số theo thứ tự 123456, 987654 hoặc các dãy lặp như 111111, 222222</li><li>Không dùng lại mã PIN đã thiết lập ở nơi khác</li></ul></aside>
        </> : <><p className="typo-body-m">Vui lòng nhập mã OTP được gửi đến số điện thoại đã đăng ký.</p>
          <PinInput key={stage} autoFocus length={6} variant="box" value={value} onChange={change} error={!!error} errorMessage={error || undefined} />
          <TextButton disabled={resendIn > 0} onClick={requestOtp}>Gửi lại mã OTP{resendIn > 0 ? ` (${resendIn}s)` : ""}</TextButton>
        </>}
      <p className="sr-only" role="status" aria-live="polite">{notice}</p>
    </section>
    <FixedBottom showHomeIndicator><Button className="w-full" size="48" disabled={stage === "otp" ? otp.length !== 6 : stage === "pin" || stage === "confirm" ? pin.length !== 6 || confirmation.length !== 6 : false} onClick={submit}>{stage === "intro" ? "Kích hoạt ngay" : stage === "otp" ? "Xác nhận" : stage === "pin" || stage === "confirm" ? "Kích hoạt" : stage === "success" ? "Tiếp tục" : stage === "failed" ? "Thử lại" : "Tiếp tục"}</Button></FixedBottom>
  </main>
}

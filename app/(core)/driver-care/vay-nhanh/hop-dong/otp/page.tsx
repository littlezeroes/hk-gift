"use client"

import { Suspense, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { useDC } from "@core-app/driver-care/_ui"
import { BackButton, BASE } from "../_shared"

/*
 * Figma 64:214528 (nhập OTP), 64:214529 (OTP sai), 64:214530 (ẩn trong Figma — gửi lại mã).
 * Prototype: mã 000000 = sai (mô phỏng nhánh NO), 6 số khác = hợp lệ → Trạng thái hồ sơ.
 * ?state=error | resend để review.
 */
const MAX_TRIES = 5
const WRONG = "000000"

function Screen() {
  const router = useRouter()
  const { href, state } = useDC()
  const [otp, setOtp] = useState("")
  const [tries, setTries] = useState(state === "error" ? 1 : 0)
  const [error, setError] = useState(state === "error")
  const [seconds, setSeconds] = useState(state === "resend" ? 0 : 128)

  useEffect(() => {
    if (seconds <= 0) return
    const t = window.setTimeout(() => setSeconds(s => s - 1), 1000)
    return () => window.clearTimeout(t)
  }, [seconds])

  useEffect(() => {
    if (otp.length !== 6) return
    const t = window.setTimeout(() => {
      if (otp === WRONG) { setTries(n => n + 1); setError(true); setOtp("") }
      else router.push(href("/driver-care/vay-nhanh/trang-thai/dang-xu-ly"))
    }, 300)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otp])

  const type = (v: string) => { setError(false); setOtp(v.slice(0, 6)) }

  return <main className="relative mx-auto min-h-dvh max-w-[390px] bg-background text-foreground">
    <Header hostTypography variant="large-title" largeTitle="Nhập mã xác thực OTP"
      className="[&>div:last-child]:px-[var(--vp-space-screen-inset)]"
      leading={<BackButton glyph="chevron" onBack={() => router.push(href(BASE + "/ky-hop-dong"))} />} />
    <section className="px-[var(--vp-space-screen-inset)]">
      <p className="typo-body-s text-foreground">Vui lòng nhập mã OTP được gửi đến <b className="typo-title-xs">0327724959</b></p>
      <div className="pt-[var(--vp-space-section-group-gap)]">
        <PinInput length={6} value={otp} onChange={type} error={error} className="justify-start"
          errorMessage={error ? `OTP không hợp lệ. Bạn còn ${MAX_TRIES - tries} lượt nhập mã OTP` : undefined} />
      </div>
      <div className="pt-[var(--vp-space-section-heading-inset)]">
        <TextButton size="24" disabled={seconds > 0} onClick={() => { setSeconds(128); setOtp(""); setError(false) }}>
          {seconds > 0 ? `Gửi lại mã OTP (${seconds}s)` : "Gửi lại mã OTP"}
        </TextButton>
      </div>
    </section>
    {/* _keyboardFull (Figma y 537, h 307): keys start +23px, 54px row pitch, 76px bottom inset — no home indicator in Figma */}
    <div className="fixed bottom-0 left-1/2 z-10 h-[307px] w-full max-w-[390px] -translate-x-1/2 rounded-t-[var(--vp-radius-card-medium)] bg-tertiary px-[var(--vp-space-inline-sm)] pt-[var(--vp-space-card-padding-compact)] [&>div]:bg-transparent [&>div]:gap-x-[var(--vp-space-stack-sm)] [&>div]:gap-y-[var(--vp-space-stack-sm)]">
      <KeypadIOS onPress={d => type(otp + d)} onDel={() => type(otp.slice(0, -1))} />
    </div>
  </main>
}

export default function Page() {
  return <Suspense><Screen /></Suspense>
}

"use client"

/*
 * SMS OTP — "[Screen] Nhập mã OTP"
 * Figma B59vkwL2oTi5tjhBfNij3p · section 64:214525
 *   64:214528 → nhập mã (mặc định)
 *   64:214529 → OTP không hợp lệ (còn X lượt)
 *   64:214530 → sai quá số lần ("Sai > X lần") — vượt giới hạn
 * Flow: "OTP hợp lệ?" YES → bo-sung-form · NO → 64:214529 · sai > X lần → 64:214530
 * Demo: mã nào khác 000000 là đúng; 000000 = sai.
 *
 * Đồng bộ đợt 1 (2026-11-11): khung = Core Wallet `AuthStepLayout` (Header large title + mô tả, lề 22) +
 * `CodeField` (DLS PinInput variant="underline"). Bàn phím số iOS của Figma Cash Loan giữ ở slot `footer`.
 * `AuthStepLayout` dựng trên `Phone` của Ví (nền hero + nút back tone trắng); Core Wallet tắt lớp đó khi nhúng host
 * (flows/_app.tsx hostSkin). Luồng Cash Loan là mini app nền trắng nên tắt cùng các biến đó trên khung bọc — xem
 * docs/dls/sync-round-1/cashloan-design.md (cần prop `surface="plain"` ở AuthStepLayout).
 */

import { useEffect, useRef, useState } from "react"
import { KeypadIOS } from "@vsp/design-system/components/composite/keypad-ios/keypad-ios"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { AuthStepLayout, CodeField } from "../../../core-wallet/flows/_auth-layout"
import { useFlow } from "../_kit/nav"

const OTP_LENGTH = 6
const RESEND_SECONDS = 128
const MAX_ATTEMPTS = 5
const WRONG_CODE = "000000"
const PHONE = "0327724959"

/** Tắt nền hero + shader của Phone (Ví) và đưa nút back về màu chữ thường — giống hostSkin của Core Wallet khi nhúng.
 *  Header Ví đặt lại --foreground = trắng bên trong, nên chụp màu chữ của trang vào --cl-ink ở khung bọc trước.
 *  Phone (Ví) giới hạn max-width 390 / cao min(844, 100dvh) bằng CSS module (ngoài layer ⇒ cần !); khung Cash Loan
 *  full màn (393×852 trên máy thật / gate) nên bỏ giới hạn để lề 22 giữ đúng. */
const PLAIN_WALLET_SURFACE =
  "[&>[data-core-phone]]:max-w-none! [&>[data-core-phone]]:h-full! [--cl-ink:var(--foreground)] [--wallet-canvas-gradient:none] [--wallet-header-color:transparent] [&_[data-wallet-shader]]:hidden [&_[data-wallet-header]_button]:text-[color:var(--cl-ink)]"

export type OtpState = "input" | "invalid" | "locked"

export function OtpScreen({ initialState = "input" }: { initialState?: OtpState }) {
  const { go, back } = useFlow()
  const [value, setValue] = useState("")
  const [state, setState] = useState<OtpState>(initialState)
  const [attemptsLeft, setAttemptsLeft] = useState(initialState === "invalid" ? MAX_ATTEMPTS - 1 : MAX_ATTEMPTS)
  const [seconds, setSeconds] = useState(RESEND_SECONDS)
  const pinRef = useRef<HTMLDivElement>(null)
  const locked = state === "locked"

  // Đếm ngược "Gửi lại mã OTP (128s)"
  useEffect(() => {
    if (locked || seconds <= 0) return
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [seconds, locked])

  // Ô đang nhập = ô trống đầu tiên (nhập bằng bàn phím số trên màn, PinInput chỉ tự focus lúc mount)
  useEffect(() => {
    if (locked) return
    const inputs = pinRef.current?.querySelectorAll("input")
    inputs?.[Math.min(value.length, OTP_LENGTH - 1)]?.focus({ preventScroll: true })
  }, [value, locked])

  const submit = (code: string) => {
    if (code !== WRONG_CODE) {
      setTimeout(() => go("bo-sung-form"), 250)
      return
    }
    const left = attemptsLeft - 1
    setAttemptsLeft(left)
    setValue("")
    setState(left <= 0 ? "locked" : "invalid")
  }

  const change = (next: string) => {
    if (locked) return
    const code = next.replace(/\D/g, "").slice(0, OTP_LENGTH)
    setValue(code)
    if (state === "invalid" && code.length > 0) setState("input")
    if (code.length === OTP_LENGTH) submit(code)
  }

  const resend = () => {
    setSeconds(RESEND_SECONDS)
    setValue("")
    setState("input")
  }

  const errorMessage =
    state === "invalid"
      ? `OTP không hợp lệ. Bạn còn ${attemptsLeft} lượt nhập mã OTP`
      : locked
        ? "Yêu cầu vượt giới hạn. Vui lòng thử lại sau ít phút"
        : undefined

  return (
    <main className={`absolute inset-0 flex justify-center bg-background ${PLAIN_WALLET_SURFACE}`}>
      <AuthStepLayout
        scenarioId={`CL-otp-${state}`}
        onBack={back}
        title="Nhập mã xác thực OTP"
        // Mô tả có số điện thoại đậm — description của Header chỉ nhận chuỗi nên đi qua slot `intro` (cùng lề 22)
        intro={
          <p className="typo-body-s text-foreground">
            Vui lòng nhập mã OTP được gửi đến <span className="font-semibold">{PHONE}</span>
          </p>
        }
        field={
          <div ref={pinRef}>
            <CodeField
              length={OTP_LENGTH}
              value={value}
              onChange={change}
              error={state !== "input"}
              errorMessage={errorMessage}
              disabled={locked}
              meta={
                <div className="pt-[var(--vp-space-stack-lg)]">
                  <TextButton type="button" disabled={locked || seconds > 0} onClick={resend}>
                    {locked || seconds <= 0 ? "Gửi lại mã OTP" : `Gửi lại mã OTP (${seconds}s)`}
                  </TextButton>
                </div>
              }
            />
          </div>
        }
        footer={
          <div
            className="shrink-0 rounded-t-28 bg-secondary px-[var(--vp-space-inline-sm)] pt-[var(--vp-space-surface-block-inset)] pb-[var(--vp-space-section-display-gap)]"
            data-align-exempt="bàn phím số iOS (KeypadIOS) full-bleed, phím theo lề hệ thống 6"
          >
            <KeypadIOS onPress={(d) => change(value + d)} onDel={() => !locked && change(value.slice(0, -1))} />
          </div>
        }
      />
    </main>
  )
}

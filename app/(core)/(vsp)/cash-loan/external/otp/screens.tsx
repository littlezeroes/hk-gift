"use client"

// Figma B59vkwL2oTi5tjhBfNij3p — 64:214528 (nhập mã), 64:214529 (OTP không hợp lệ), 64:214530 (vượt giới hạn)
import { OtpScreen } from "./otp-screen"

export function OtpInputScreen() {
  return <OtpScreen initialState="input" />
}

export function OtpInvalidScreen() {
  return <OtpScreen initialState="invalid" />
}

export function OtpLockedScreen() {
  return <OtpScreen initialState="locked" />
}

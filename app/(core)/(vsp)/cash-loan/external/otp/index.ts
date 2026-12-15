import type { ScreenDef } from "../_kit/types"
import { OtpInputScreen, OtpInvalidScreen, OtpLockedScreen } from "./screens"

export const screens: ScreenDef[] = [
  { id: "otp-input", title: "Nhập mã OTP", figmaNode: "64:214528", Component: OtpInputScreen },
  { id: "otp-invalid", title: "Nhập mã OTP · OTP không hợp lệ", figmaNode: "64:214529", Component: OtpInvalidScreen },
  { id: "otp-locked", title: "Nhập mã OTP · Vượt giới hạn", figmaNode: "64:214530", Component: OtpLockedScreen },
]

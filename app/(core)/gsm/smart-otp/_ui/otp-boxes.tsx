/* GSM kit · OtpBoxes — 6 ô nhập mã OTP (a-otp-*). = DS PinInput variant="box" boxAppearance="payment".
   import { OtpBoxes } from "../_ui/otp-boxes"
   <OtpBoxes value="" />          trống, ô đầu focus
   <OtpBoxes value="2501" />      4 số, ô thứ 5 focus (viền + caret)
   Props: value?: string, error?: boolean, errorMessage?: string, focus?: boolean (mặc định true).
   Chưa hiệu chỉnh với harness: màu viền focus (DS foreground-primary vs Figma xanh lá) và căn hàng (DS căn giữa vs Figma căn trái) cần đo khi dựng a-otp-*. */
import { PinInput } from "@vsp/design-system/components/composite/pin-input/pin-input"

export function OtpBoxes({ value = "", error = false, errorMessage, focus = true }: { value?: string; error?: boolean; errorMessage?: string; focus?: boolean }) {
  return <PinInput variant="box" boxAppearance="payment" length={6} value={value} error={error} errorMessage={errorMessage} autoFocus={focus} />
}

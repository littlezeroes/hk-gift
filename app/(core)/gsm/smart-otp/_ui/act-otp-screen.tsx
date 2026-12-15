/* GSM kit (nhóm kích hoạt) · ActOtpScreen — màn "Nhập mã xác thực OTP" (a-otp-empty 40028856:206870, a-otp-typing 40028856:206993).
   DS Screen: header = GsmHeader large-title (mô tả = DS OtpDescription trong slot description của DS Header, giữ nguyên kiểu DS),
   nội dung = lề 22, py 24, [VSP] pinShow (DS PinInput box payment qua OtpBoxes, hàng 328 căn trái như Figma)
   + dòng helptext (cao bằng line-height Body/XS) + DS TextButton "Gửi lại mã OTP (128s)" (disabled),
   footer = _keyboardFull: DS Keyboard variant="ios" (nền, phím, nút xoá của DS) + DS HomeIndicator.
   Lệch với Figma (cỡ chữ mô tả, bàn phím iOS raster, ô focus) ghi trong scripts/gsm/ds-gaps.md.
   import { ActOtpScreen } from "../_ui/act-otp-screen"
   <ActOtpScreen value="2501" />
   Props: value?: string (số đã nhập, ô kế tiếp focus). */
"use client"
import { useState } from "react"
import { Screen, HomeIndicator } from "@vsp/design-system/components/composite/screen/screen"
import { Keyboard } from "@vsp/design-system/components/composite/keyboard/keyboard"
import { OtpDescription } from "@vsp/design-system/components/base/otp-phone/otp-phone"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { GsmHeader } from "./header"
import { OtpBoxes } from "./otp-boxes"

export function ActOtpScreen({ value: initial = "" }: { value?: string }) {
  const [value, setValue] = useState(initial)
  return (
    <Screen
      scroll={false}
      header={<GsmHeader largeTitle="Nhập mã xác thực OTP" description={<OtpDescription>{"Vui lòng nhập mã OTP được gửi đến 0327724959"}</OtpDescription>} />}
      footer={<div style={{ flexShrink: 0 }}>
        <Keyboard
          variant="ios"
          onPress={(d) => setValue((v) => (v.length < 6 ? v + d : v))}
          onDel={() => setValue((v) => v.slice(0, -1))}
        />
        <HomeIndicator />
      </div>}
    >
      <div style={{ paddingInline: "var(--vp-space-screen-inset)", paddingBlock: "var(--vp-space-section-gap)", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        {/* [VSP] pinShow: hàng 6 ô 48 cách 8 = 328, căn trái (fit-content: gap đã ghi); dưới là dòng helptext Body/XS cách 8.
            DS PinInput box chỉ dựng dòng message khi có errorMessage → giữ chỗ bằng line-height token (gap đã ghi). */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-stack-sm)" }}>
          <div style={{ width: "fit-content" }}>
            <OtpBoxes value={value} />
          </div>
          <div aria-hidden="true" style={{ height: "var(--vp-type-body-xs-line-height)" }} />
        </div>
        <TextButton disabled size="24">Gửi lại mã OTP (128s)</TextButton>
      </div>
    </Screen>
  )
}

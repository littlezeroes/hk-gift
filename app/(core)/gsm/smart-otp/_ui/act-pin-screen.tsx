/* GSM a-pin · ActPinScreen — khung chung "Cài đặt mã PIN Smart OTP" (a-pin-*).
   = DS Screen (header GsmHeader, footer bàn phím hoặc nút) + DS Section (py24, nội dung px22) chứa một cột gap 24:
     2 trường PIN (ActPinDots) + Lưu ý (ActPinNotice) + (tuỳ màn) hàng "Xác thực với Face ID" bật (kit ToggleRow = DS ItemListItem + PaymentToggle).
   import { ActPinScreen, PIN_MISMATCH } from "../_ui/act-pin-screen"
   <ActPinScreen first={{ value: "123", active: true }} second={{}} faceId />            bàn phím + "Xong"
   <ActPinScreen first={{ value: "123456" }} second={{ value: "123456" }} cta="Xác nhận" /> nút primary thay bàn phím
   Props: first / second: { value?, active?, error?, errorMessage? }; cta?: string; faceId?: boolean (hàng Face ID, nằm dưới bàn phím như Figma). */
import { Screen } from "@vsp/design-system/components/composite/screen/screen"
import { Section } from "@vsp/design-system/components/composite/section/section"
import { GsmHeader } from "./header"
import { GsmFixedBottom } from "./fixed-bottom"
import { ToggleRow } from "./setting-rows"
import { ActPinDots } from "./act-pin-dots"
import { ActPinNotice } from "./act-pin-notice"
import { ActPinKeypad } from "./act-pin-keypad"

type Field = { value?: string; active?: boolean; error?: boolean; errorMessage?: string }

export const PIN_MISMATCH = "Mã PIN không trùng khớp, vui lòng thử lại"

export function ActPinScreen({ first, second, cta, faceId = false }: { first: Field; second: Field; cta?: string; faceId?: boolean }) {
  return (
    <Screen
      scroll={false}
      header={<GsmHeader largeTitle="Cài đặt mã PIN Smart OTP" />}
      footer={cta ? <GsmFixedBottom label={cta} /> : <ActPinKeypad />}
    >
      <Section>
        {/* Slot [VSP] Section v2: các khối cách nhau 24 (section-gap). */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-section-gap)" }}>
          <ActPinDots label="Nhập mã PIN Smart OTP" {...first} />
          <ActPinDots label="Nhập lại mã PIN Smart OTP" {...second} />
          <ActPinNotice />
          {faceId && <ToggleRow label="Xác thực với Face ID" checked />}
        </div>
      </Section>
    </Screen>
  )
}

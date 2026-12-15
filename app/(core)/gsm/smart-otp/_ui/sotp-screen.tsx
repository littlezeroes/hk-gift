/* GSM kit · Màn "Mã Smart OTP của bạn" (b-sotp-code, b-sotp-animated, b-sotp-error) — Figma [Screen] SOTP 40033162:40879.
   Ghép từ kit (GsmScreen, GsmStatusBar 44 + DS Header background={false} + IconButton back, GsmFixedBottom) + DS Text (titleL, bodyM, headingM) + DS Button (isLoading ở trạng thái đang tạo mã).
   Khối Option2 (ảnh khoá 3D + nền mạch) là ảnh xuất từ Figma (public/gsm/smart-otp/sotp); thẻ mã OTP không có component DS → SotpCodeCard.
   import { SotpScreen } from "../_ui/sotp-screen"
   <SotpScreen state="code" />       khoá đóng, thẻ mã có viền sáng, nút "Xác thực"
   <SotpScreen state="animated" />   khoá mở + nền mạch, nút đang tải (DS Button isLoading)
   <SotpScreen state="error" />      thẻ mã nổi (đổ bóng, lên 16) + viền sáng, nút "Xác thực"
   Vị trí theo Figma: Option2 top 44 cao 246; khối chữ + thẻ top 292, lề screen-inset 22, cách 24 (section-gap). */
import { Text } from "@vsp/design-system/components/base/text/text"
import { Button } from "@vsp/design-system/components/base/button/button"
import { GsmScreen } from "./screen"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { IconButton } from "@vsp/design-system/components/base/icon-button/icon-button"
import { GsmStatusBar } from "./status-bar"
import { GsmFixedBottom } from "./fixed-bottom"
import { SotpCodeCard } from "./sotp-card"

const A = "/gsm/smart-otp/sotp"
/* Số đo Figma không có token (ghi trong ds-gaps.md): khối Option2 cao 246, ô khoá cách đỉnh khối 63; ảnh gợn sáng 306x244 lệch 0.913 theo trục dọc. */
const OPTION2_H = 246
const LOCK_TOP = 63
const RIPPLE = { w: 306, h: 244, top: 0.913 }
export const SOTP_TITLE = "Mã Smart OTP của bạn"
export const SOTP_DESC = "Sau khi bấm Xác thực, mã OTP sẽ được tự động điền để hoàn tất giao dịch."

/* Option2 (390x246 ở y 44): ảnh "Slot popup /Image view" 120 ở giữa; ảnh nguồn lệch trong khung như Figma (inset 7.08%/7.44%, 85.83%
   ở trạng thái khoá đóng; 3.67%/3.4%, 92.5% ở trạng thái mở). Trạng thái mở thêm nền mạch (390x246, PNG @2x xuất từ Figma node Background 40030511:328275; bản SVG xuất ra vẽ sai dải màu gradient) và gợn sáng (Mask group 40030511:328325, PNG @2x xuất từ Figma, nội dung 306x244 ở 42,0.913; bản SVG mask gradient vẽ sai dải màu). */
function SotpLockArea({ open }: { open: boolean }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: 0, top: "var(--vp-size-44)", width: "var(--vp-size-390)", height: OPTION2_H, overflow: "hidden", background: "var(--vp-color-background-surface-primary)" }}>
      {open && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={`${A}/circuit.png`} style={{ position: "absolute", left: 0, top: 0, width: "var(--vp-size-390)", height: OPTION2_H, display: "block", maxWidth: "none" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" src={`${A}/ripple.png`} width={RIPPLE.w} height={RIPPLE.h} style={{ position: "absolute", left: "var(--vp-size-42)", top: RIPPLE.top, display: "block", maxWidth: "none" }} />
        </>
      )}
      <div style={{ position: "absolute", left: "50%", marginLeft: "calc(var(--vp-size-120) / -2)", top: LOCK_TOP, width: "var(--vp-size-120)", height: "var(--vp-size-120)", overflow: "hidden" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          src={open ? `${A}/lock-open.png` : `${A}/lock.png`}
          style={open
            ? { position: "absolute", left: "3.67%", top: "3.4%", width: "92.5%", height: "92.5%", maxWidth: "none", display: "block" }
            : { position: "absolute", left: "7.08%", top: "7.44%", width: "85.83%", height: "85.83%", maxWidth: "none", display: "block" }}
        />
      </div>
    </div>
  )
}

export function SotpScreen({ state, code = "123456" }: { state: "code" | "animated" | "error"; code?: string }) {
  return (
    <GsmScreen>
      <SotpLockArea open={state === "animated"} />
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%" }}>
        {/* [VSP] Header không có nền (Option2 nằm dưới, nền mạch hiện qua hàng điều hướng) → ghép như GsmHeader nhưng Header background={false} */}
        <div data-gsm-header="">
          <GsmStatusBar size="44" />
          <Header showStatusBar={false} background={false} leading={<IconButton icon="back" label="Quay lại" />} />
        </div>
      </div>
      <div style={{
        position: "absolute", left: "var(--vp-space-screen-inset)", right: "var(--vp-space-screen-inset)", top: `calc(var(--vp-size-44) + ${OPTION2_H}px + var(--vp-space-2))`,
        display: "flex", flexDirection: "column", gap: "var(--vp-space-section-gap)", alignItems: "center",
      }}>
        {/* Figma "title + des" b-sotp-*: gap 10 (title box y292 h32 → desc box y334). Không có token semantic cho 10 (stack-sm = 8) → primitive space-10, ghi ở ds-gaps.md. */}
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-10)", textAlign: "center", width: "100%" }}>
          <Text as="div" variant="titleL">{SOTP_TITLE}</Text>
          <Text as="div" variant="bodyM">{SOTP_DESC}</Text>
        </div>
        <SotpCodeCard code={code} glow elevated={state === "error"} />
      </div>
      {state === "animated"
        ? <GsmFixedBottom><Button variant="primary" size="48" className="w-full" isLoading aria-label="Xác thực" /></GsmFixedBottom>
        : <GsmFixedBottom label="Xác thực" />}
    </GsmScreen>
  )
}

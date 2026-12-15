/* GSM kit · SotpCodeCard — thẻ mã Smart OTP (Figma "Proto Soft OTP" 40030511:329851) trên b-sotp-*.
   DS không có component hiển thị mã OTP kèm thanh thời gian → ghép từ DS Text headingM + khối token (ghi trong ds-gaps.md).
   import { SotpCodeCard } from "../_ui/sotp-card"
   <SotpCodeCard code="123456" glow />            thẻ trắng 346x94 bo 14, chữ số cách 8, thanh tiến trình 158x6 bo 8 màu brand
   <SotpCodeCard code="123456" glow elevated />   lớp "Proto Soft OTP" phủ lên: thẻ trắng bo 16, pad 8/12, đổ bóng 0 8 40 (cao 110, nhô lên 16)
   Viền sáng (layer "Animation" › "Blur S": viền 2 #2dccd3 blur 1, nét gradient của khung hình hoạt ảnh) = ảnh xuất từ Figma
   public/gsm/smart-otp/sotp/glow.png (350x98 @2x, đã tách nền canvas thành alpha). */
import { Text } from "@vsp/design-system/components/base/text/text"
import s from "./sotp-card.module.css"

const GLOW = "/gsm/smart-otp/sotp/glow.png"
/* Số đo Figma không có token (ghi trong ds-gaps.md): ảnh viền sáng 350x98 (kích thước ảnh xuất), rãnh tiến trình rộng 158.
   Bóng thẻ nổi Figma 0 8 40 0 #0000001a → dùng token DS cùng hình học --vp-shadow-authen-usp-ambient (0 8 40 0); màu token #a8a8a81f khác Figma = DS gap. */
const GLOW_SIZE = { w: 350, h: 98 }
const TRACK_W = 158
const ELEVATED_SHADOW = "var(--vp-shadow-authen-usp-ambient)"

function CodeContent({ code }: { code: string }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--vp-space-8)",
      padding: "var(--vp-space-16) var(--vp-space-16) var(--vp-space-24) var(--vp-space-14)",
    }}>
      <div role="img" aria-label={code} style={{ display: "flex", gap: "var(--vp-space-8)", justifyContent: "center", width: "100%", whiteSpace: "nowrap" }}>
        {code.split("").map((d, i) => (
          <Text key={i} variant="headingM" aria-hidden="true">{d}</Text>
        ))}
      </div>
      {/* OTP Progress: rãnh 158x6 (surface-secondary) với phần đầy 160 → phủ kín rãnh ở khung hình này */}
      <div className={s.bar8} style={{ width: TRACK_W, height: "var(--vp-size-6)", overflow: "hidden", background: "var(--vp-color-background-surface-secondary)" }}>
        <div className={s.bar8} style={{ width: "var(--vp-size-160)", height: "100%", background: "var(--vp-color-background-contextual-progress-active)" }} />
      </div>
    </div>
  )
}

function Glow({ top }: { top: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt="" aria-hidden="true" src={GLOW} width={GLOW_SIZE.w} height={GLOW_SIZE.h} style={{ position: "absolute", left: "calc(var(--vp-space-2) * -1)", top: `calc(${top} - var(--vp-space-2))`, display: "block", maxWidth: "none", pointerEvents: "none" }} />
}

export function SotpCodeCard({ code, glow = true, elevated = false }: { code: string; glow?: boolean; elevated?: boolean }) {
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div className={s.card14} style={{ background: "var(--vp-color-background-surface-primary)", overflow: "hidden" }}>
        <CodeContent code={code} />
      </div>
      {elevated ? (
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
          <div className={s.card16} style={{
            background: "var(--vp-color-background-surface-primary)", overflow: "hidden",
            padding: "var(--vp-space-8) var(--vp-space-12)",
            boxShadow: ELEVATED_SHADOW,
          }}>
            <CodeContent code={code} />
          </div>
          {glow && <Glow top="var(--vp-space-8)" />}
        </div>
      ) : glow && <Glow top="0px" />}
    </div>
  )
}

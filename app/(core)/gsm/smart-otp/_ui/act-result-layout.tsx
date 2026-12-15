/* GSM kit · act-result · ResultLayout — màn kết quả kích hoạt (a-success, a-success-note, a-failed).
   Figma: Header status-only 54 → vùng giữa flex 1 (căn giữa, lề 32, ảnh → chữ cách 32) → [khối thẻ cài đặt] → [VSP] fixedBottom.
   Ghép từ GsmStatusBar + TitleBlock (DS Text titleL/bodyM, cách 10) + GsmFixedBottom; ảnh 3D xuất từ Figma (public/gsm/smart-otp).
   import { ResultLayout } from "../_ui/act-result-layout"
   <ResultLayout image={{ src, frame: [120, 119], inset: [x, y, w, h] }} title desc cta="Đóng" gap={16} below={<…/>} />
   Props: image.src, image.frame [w,h] (khung Figma), image.inset [left, top, width, height] (px, vị trí ảnh trong khung theo Figma),
          title, desc, cta, gap? (khoảng cách giữa các khối cấp màn: a-failed 16, a-success 0), below? (khối dưới vùng giữa). */
import type { ReactNode } from "react"
import { GsmScreen } from "./screen"
import { GsmStatusBar } from "./status-bar"
import { GsmFixedBottom } from "./fixed-bottom"
import { TitleBlock } from "./hero"

export type ResultImage = { src: string; frame: [number, number]; inset: [number, number, number, number] }

export function ResultLayout({ image, title, desc, cta, gap = 0, below }: {
  image: ResultImage; title: ReactNode; desc: ReactNode; cta: string; gap?: 0 | 16; below?: ReactNode
}) {
  const [fw, fh] = image.frame
  const [l, t, w, h] = image.inset
  return (
    <GsmScreen>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0, gap: gap ? "var(--vp-space-stack-lg)" : 0 }}>
        <GsmStatusBar size="54" />
        <div style={{
          flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          gap: "var(--vp-space-32)", paddingInline: "var(--vp-space-32)",
        }}>
          <div style={{ position: "relative", width: fw, height: fh, flexShrink: 0, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" src={image.src} style={{ position: "absolute", left: l, top: t, width: w, height: h, maxWidth: "none", display: "block" }} />
          </div>
          <TitleBlock title={title} desc={desc} gap={10} />
        </div>
        {below}
        {/* Chỗ của [VSP] fixedBottom (DS FixedBottom là position: fixed): pt 12 + nút 48 + pb 16 + home indicator 21. */}
        <div aria-hidden="true" style={{
          flexShrink: 0,
          height: "calc(var(--vp-space-stack-md) + var(--vp-size-48) + var(--vp-space-stack-lg) + var(--vp-size-home-indicator-frame))",
        }} />
      </div>
      <GsmFixedBottom label={cta} />
    </GsmScreen>
  )
}

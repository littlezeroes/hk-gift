/* GSM kit · Hero + TitleBlock + BenefitCard — khối giữa màn giới thiệu/kết quả (ảnh 3D 120 + tiêu đề + mô tả [+ thẻ lợi ích]).
   Ghép từ DS Text (titleL, bodyM, bodyS) + DS Icon; ảnh 3D là ảnh xuất từ Figma (public/gsm/smart-otp).
   DS FeedbackState không dùng được (khoảng cách 16/4 và ảnh 200 khác Figma 32/8-10 và 120) → ghi trong ds-gaps.md.
   import { Hero, TitleBlock, BenefitCard } from "../_ui/hero"
   <Hero image="/gsm/smart-otp/otp-glass-1234.webp" title="…" desc={<>…<br/>…</>} top={54} bottom={97}><BenefitCard items={[…]} /></Hero>
     Vùng tuyệt đối từ `top` tới cách đáy `bottom` (px khung), flex cột căn giữa dọc, ảnh → chữ cách 32 (--vp-space-32), lề 22 (screen-inset).
     Props Hero: image, title, desc, top?=54, bottom: number, titleGap?: 8 | 10, children? (đặt dưới chữ, cách 24 section-gap).
   <TitleBlock title desc gap={8} align="center" />  Text titleL + Text bodyM, cách 8 (stack-sm) hoặc 10 (--vp-space-10).
   <BenefitCard items={["…"]} />  thẻ sub-primary bo 16, pad 12/14, dòng 32 cách 8; icon khiên đặc 20 (DS Icon, màu foregroundSuccess). */
import type { ReactNode } from "react"
import k from "./kit.module.css"
import { Text } from "@vsp/design-system/components/base/text/text"
import { Icon } from "@vsp/design-system/components/base/icon/icon"
import type { IconSvgElement } from "@hugeicons/react"

/* Hugeicons "security-check" bản solid (Figma [VSP] icon, export 1:1 của khung 20 → hình 16.25x17.917 lệch 1.875/1.04; scale 1.2 vào viewBox 24 của Hugeicons).
   Bản free chỉ có nét (SecurityCheckIcon) nên giữ hình học Figma như DS icons-solid vẫn làm. */
const SecurityCheckSolid: IconSvgElement = [
  ["path", {
    key: "0",
    transform: "scale(1.2) translate(1.875 1.0415)",
    d: "M9.00586 0.513672C9.36937 0.706257 9.89891 0.968691 10.5557 1.24414C11.8735 1.79682 13.6862 2.39438 15.6875 2.59277L16.25 2.64844V8.16504C16.25 11.5332 14.2082 13.9642 12.2666 15.5146C11.29 16.2944 10.3168 16.8701 9.58887 17.251C9.22409 17.4418 8.125 17.917 8.125 17.917C8.125 17.917 7.02591 17.4418 6.66113 17.251C5.93322 16.8701 4.95996 16.2944 3.9834 15.5146C2.04177 13.9642 0 11.5332 0 8.16504V2.64844L0.5625 2.59277C2.56384 2.39438 4.37652 1.79682 5.69434 1.24414C6.35109 0.96869 6.88063 0.706257 7.24414 0.513672C7.42583 0.417409 8.125 0 8.125 0C8.125 0 8.82417 0.417409 9.00586 0.513672ZM7.29199 10.2803L6.21484 9.20215L5.03613 10.3809L7.29199 12.6367L12.8809 7.04785L11.7031 5.86914L7.29199 10.2803Z",
    fill: "currentColor",
    fillRule: "evenodd",
  }],
] as unknown as IconSvgElement

export function TitleBlock({ title, desc, gap = 8, align = "center" }: { title: ReactNode; desc?: ReactNode; gap?: 8 | 10; align?: "center" | "left" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: `var(--vp-space-${gap})`, textAlign: align, width: "100%" }}>
      <Text as="p" variant="titleL" style={{ margin: 0 }}>{title}</Text>
      {desc !== undefined && <Text as="p" variant="bodyM" style={{ margin: 0 }}>{desc}</Text>}
    </div>
  )
}

export function Hero({ image, title, desc, top = 54, bottom, titleGap = 8, children }: {
  image: string; title: ReactNode; desc?: ReactNode; top?: number; bottom: number; titleGap?: 8 | 10; children?: ReactNode
}) {
  return (
    <div style={{
      position: "absolute", left: 0, right: 0, top, bottom, display: "flex", flexDirection: "column",
      gap: "var(--vp-space-32)", alignItems: "center", justifyContent: "center", paddingInline: "var(--vp-space-screen-inset)",
    }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="" src={image} width={120} height={120} style={{ display: "block", flexShrink: 0, objectFit: "cover" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--vp-space-section-gap)", width: "100%", flexShrink: 0 }}>
        <TitleBlock title={title} desc={desc} gap={titleGap} />
        {children}
      </div>
    </div>
  )
}

export function BenefitCard({ items }: { items: ReactNode[] }) {
  return (
    <div className={k.card16} style={{
      background: "var(--vp-color-background-surface-sub-primary)",
      padding: "var(--vp-space-12) var(--vp-space-14)", display: "flex", flexDirection: "column", gap: "var(--vp-space-stack-sm)",
    }}>
      {items.map((t, i) => (
        <div key={i} style={{ display: "flex", gap: "var(--vp-space-stack-sm)", height: "var(--vp-size-32)", alignItems: "center" }}>
          <Icon icon={SecurityCheckSolid} size={20} strokeWidth={0} color="foregroundSuccess" style={{ flexShrink: 0 }} />
          <Text as="p" variant="bodyS" style={{ margin: 0, flex: 1, textAlign: "left" }}>{t}</Text>
        </div>
      ))}
    </div>
  )
}

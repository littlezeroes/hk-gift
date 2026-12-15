"use client"
/* Huy 10/12 "tao cần animation cái này cho sinh lời giống onboarding": màn chào động của Sinh lời khi CHƯA bật — cùng khung và cách chạy
   với video Kích hoạt ví (ui-templates/sumeria/vsp/activate-welcome): full màn tối, X trên trái, tiêu đề + mô tả chữ trắng đổi theo cảnh,
   nút chính dưới cùng, thanh tab của Home đã ẩn (màn mở trong khung luồng của Ví).
   Cảnh (một vòng 11s, CSS keyframes trên token thời lượng / easing): tờ tiền đi vào máy → xu sinh ra lăn trên băng chuyền → máy quay lia sang
   phải → cột kính mọc lên theo từng xu, mũi tên vàng đi lên → mờ dần, lặp lại. prefers-reduced-motion: ảnh tĩnh cảnh cuối.
   Asset: glass-champagne (illustrator + visual-reviewer PASS); xu = coin của visual system theo brand; quầng sáng theo màu brand (GSM tự đổi). */
import { useEffect, useRef } from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { illustrationVisualUrl, gsmIllustrationVisualUrl } from "@vsp/design-system/components/composite/service-artwork/service-visual"
import { Header } from "@vsp/design-system/components/composite/header/header"
import { WalletIconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import "./earn-welcome.css"

const A = (part: "machine" | "note" | "bar" | "arrow") => illustrationVisualUrl(`earn-welcome-${part}`)

export type EarnWelcomeCopy = { chapters: readonly { title: string; sub: string }[]; cta: string }

/* Một CTA như video Kích hoạt ví (QA 10/12: không thêm nút phụ ngoài yêu cầu). */
export function EarnWelcome({ copy, gsm, onStart, onClose }: { copy: EarnWelcomeCopy; gsm: boolean; onStart: () => void; onClose: () => void }) {
  const coin = gsm ? gsmIllustrationVisualUrl("coin") : illustrationVisualUrl("coin")
  const last = copy.chapters[copy.chapters.length - 1]
  const root = useRef<HTMLElement>(null)
  /* Mở màn là vào ngay cảnh tờ tiền đầu tiên (mốc 0,7s của vòng), không qua khung đen mờ dần — ảnh chụp chart/Engine cũng có cảnh. */
  useEffect(() => { root.current?.getAnimations({ subtree: true }).forEach(a => { a.currentTime = ((a.currentTime as number | null) ?? 0) + 700 }) }, [])
  return (
    <main ref={root} className="ew" data-ew-brand={gsm ? "gsm" : "vcl"} aria-labelledby="ew-title">
      <div className="ew-stage" aria-hidden>
        <div className="ew-world">
          <i className="ew-glow" data-at="machine" />
          <i className="ew-glow" data-at="bars" />
          {/* Băng chuyền: từ cửa ra xu của máy chạy sang khu cột kính. */}
          <span className="ew-belt" />
          {[0, 1, 2, 3].map(i => <img key={i} className="ew-coin" data-i={i} src={coin} alt="" decoding="async" />)}
          <img className="ew-machine" src={A("machine")} alt="" decoding="async" />
          {/* Tờ tiền chỉ hiện phía trên khe: khung cắt có mép dưới = khe máy, tờ tiền trượt xuống là "vào máy". */}
          <span className="ew-slot">{[0, 1, 2].map(i => <img key={i} className="ew-note" data-i={i} src={A("note")} alt="" decoding="async" />)}</span>
          <span className="ew-bars">{[0, 1, 2, 3].map(i => <span key={i} className="ew-bar" data-i={i}><img src={A("bar")} alt="" decoding="async" /></span>)}</span>
          <span className="ew-arrow"><img src={A("arrow")} alt="" decoding="async" /></span>
          <span className="ew-pile">{[0, 1, 2].map(i => <img key={i} data-i={i} src={coin} alt="" decoding="async" />)}</span>
        </div>
      </div>
      <Header className="ew-header" hostTypography background={false} textTheme="white" leading={<WalletIconButton icon="close" tone="white" label="Đóng" onClick={onClose} />} />
      <div className="ew-foot">
        {/* Các chương chồng cùng một ô lưới (không nhảy bố cục); trình đọc màn hình đọc chương cuối. */}
        <h1 id="ew-title" className="ew-title" aria-label={last.title}>{copy.chapters.map((c, i) => <span key={i} data-ch={i} aria-hidden>{c.title}</span>)}</h1>
        <p className="ew-sub" aria-hidden>{copy.chapters.map((c, i) => <span key={i} data-ch={i} aria-hidden>{c.sub}</span>)}</p>
        <Button className="ew-cta" variant="primary" size="48" onClick={onStart}>{copy.cta}</Button>
      </div>
    </main>
  )
}

"use client"

import css from "./story-scene.module.css"

/* Huy 10/12 "xấu quá làm simple thôi", "theo GSM nhưng thêm hiệu ứng đổi màu premium hơn" (Figma VSP x GSM 30/9, [Screen] Onboard 40030441:162533):
 * mỗi slide = một hình tay cầm điện thoại kiểu GSM (Codex image_gen, ref card GSM, tông VinPay: máy bạc, màn navy, điểm nhấn vàng champagne, CCCD kính xanh nhạt — Huy 10/12 "CCCD màu xanh": qr/nfc chỉnh tông thẻ hồng → xanh nhạt, giữ bố cục; Huy 10/12 "CCCD đồng bộ với CCCD trong video hướng dẫn": thẻ trong qr/nfc vẽ lại theo thẻ trong video NFC nfc-original-champagne-v9 — xanh mint, vệt ánh vàng dọc, ô ảnh trắng avatar cam, chip vàng; prompt docs/imagegen/story-gsm-v1.md),
 * chuyển động nhẹ: hình trôi lên xuống, một vệt sáng lướt qua. Nền card đổi màu ngọc trai chậm (flow.module.css .guide). */
const ART = (n: string) => `/driver-care/activation/story-gsm/${n}.webp`
export type StorySceneKind = "qr" | "nfc" | "face"

export function StoryScene({ kind, paused }: { kind: StorySceneKind; paused?: boolean }) {
  return <div className={css.scene} data-kind={kind} data-paused={paused || undefined} aria-hidden="true">
    <img className={css.art} src={ART(kind)} alt="" />
  </div>
}

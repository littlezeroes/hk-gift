/* Chuyển cảnh shared element danh sách xe ↔ chi tiết (user 03/12, ref vinfast-flow-review-v2.html).
   Bản ref dựng xe 3D bằng three.js từ hình vẽ đơn giản; ở đây dùng ảnh thật của VinFast:
   ảnh nghiêng ngang (thẻ) xoay dần sang ảnh góc 3/4 (chi tiết) bằng rotateY + phối cảnh, đồng thời bay lên và phóng to.
   Khi có model GLB thật thì thay phần "xoay" bằng 3D, giữ nguyên nhịp. */

export type Box = { x: number; y: number; w: number; h: number }

/* Hộp của phần tử so với khung .vf (khung có thể bị scale khi xem trong Engine) */
export function relBox(root: HTMLElement, el: Element): Box {
  const r = root.getBoundingClientRect(), b = el.getBoundingClientRect(), k = r.width / root.offsetWidth || 1
  return { x: (b.left - r.left) / k, y: (b.top - r.top) / k, w: b.width / k, h: b.height / k }
}

/* Hộp thật của ảnh trong <img> object-fit: contain, object-position: bottom center */
export function containBox(root: HTMLElement, img: HTMLImageElement): Box {
  const b = relBox(root, img), nw = img.naturalWidth || 1, nh = img.naturalHeight || 1
  const s = Math.min(b.w / nw, b.h / nh), w = nw * s, h = nh * s
  return { x: b.x + (b.w - w) / 2, y: b.y + b.h - h, w, h }
}

export const wait = (ms: number) => new Promise<void>(r => window.setTimeout(r, ms))
export const frames = (n = 2) => new Promise<void>(r => { const f = (k: number) => k ? requestAnimationFrame(() => f(k - 1)) : r(); f(n) })
export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
export async function ready(img: HTMLImageElement | null) { if (!img) return; if (!img.complete) await new Promise(r => { img.onload = img.onerror = r }); try { await img.decode() } catch {} }

const EASE = "cubic-bezier(.65,0,.35,1)" /* mượt đầu và cuối (in-out cubic, như ref) */
const P = "perspective(900px)"

/* Bay từ hộp `from` tới hộp `to`. dir 1: ảnh ngang → ảnh 3/4 (mở); dir -1: ngược lại (quay lại) */
export function fly(el: HTMLElement, from: Box, to: Box, dir: 1 | -1, duration: number) {
  const side = el.querySelector<HTMLElement>("[data-pose=side]")!, front = el.querySelector<HTMLElement>("[data-pose=front]")!
  const at = (b: Box) => ({ left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` })
  const opt: KeyframeAnimationOptions = { duration, easing: EASE, fill: "both" }
  /* ảnh ngang xoay đi (mép đầu xe lùi vào), ảnh 3/4 xoay tới; chồng mờ ở đoạn giữa cho liền mạch */
  const sideK: Keyframe[] = [{ offset: 0, opacity: 1, transform: `${P} rotateY(0deg)` }, { offset: .32, opacity: 1 }, { offset: .52, opacity: 0, transform: `${P} rotateY(-62deg)` }, { offset: 1, opacity: 0, transform: `${P} rotateY(-62deg)` }]
  const frontK: Keyframe[] = [{ offset: 0, opacity: 0, transform: `${P} rotateY(48deg)` }, { offset: .44, opacity: 0, transform: `${P} rotateY(48deg)` }, { offset: .66, opacity: 1 }, { offset: 1, opacity: 1, transform: `${P} rotateY(0deg)` }]
  const rev = (k: Keyframe[]) => k.map(f => ({ ...f, offset: 1 - (f.offset as number) })).reverse()
  const a = el.animate([at(from), at(to)], opt)
  side.animate(dir > 0 ? sideK : rev(sideK), opt)
  front.animate(dir > 0 ? frontK : rev(frontK), opt)
  return a.finished
}

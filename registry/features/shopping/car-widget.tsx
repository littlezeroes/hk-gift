"use client"
/* user 05/12 "widget chọn xe VinFast: model 3D trên card xám, chọn màu, loại xe xoay ngang, action lái thử …" —
   dùng lại engine 3D của mini app Ô tô (vinfast-car-3d): vẽ xe GLB thật vào canvas dùng chung rồi chép sang canvas của widget,
   xe tự xoay chậm, kéo ngang để xoay. Khi mini app đang dùng canvas (bay / trang chi tiết) widget dừng vẽ. */
import * as React from "react"
import { Card } from "@vsp/design-system/components/composite/card/card"
import { Text } from "@vsp/design-system/components/base/text/text"
import { Button } from "@vsp/design-system/components/base/button/button"
import { Chip } from "@vsp/design-system/components/base/chip/chip"
import { TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import { BrandLine } from "./ui"
import { CARS, heroColor, paintOf, type ColorId } from "./vinfast-car-data"
import { getCarGL, hasModel, S1, CW, CH } from "./vinfast-car-3d"

const MODELS = CARS.filter(c => hasModel(c.id))
/* user 05/12 "chiếc xe to ra chút": camera gần hơn ~10% so với S1 của mini app */
const POSE = { ...S1, d: S1.d * .9 }

export function CarPickerWidget({ onTestDrive, onConsult }: { onTestDrive: (carId: string) => void; onConsult: (carId: string) => void }) {
  const [carId, setCarId] = React.useState(MODELS.find(c => c.id === "vf6")?.id ?? MODELS[0]?.id)
  const car = MODELS.find(c => c.id === carId) ?? MODELS[0]
  const [color, setColor] = React.useState<ColorId>(() => heroColor(car))
  React.useEffect(() => { setColor(heroColor(car)) }, [car])
  const hex = paintOf(car, color).gl
  const stage = React.useRef<HTMLCanvasElement>(null)
  const yaw = React.useRef(S1.yaw), drag = React.useRef<{ x: number } | null>(null)

  /* user 05/12 "add lại animation khi đổi màu": đổi mẫu → nạp xe; đổi màu cùng mẫu → setColor (sơn quét qua thân như mini app Ô tô) */
  const hexRef = React.useRef(hex); hexRef.current = hex
  const loaded = React.useRef<string | null>(null)
  React.useEffect(() => {
    const gl = getCarGL(); if (!gl || loaded.current !== car.id) return
    gl.setColor(hex)
  }, [hex, car.id])
  React.useEffect(() => {
    const gl = getCarGL(), cv = stage.current
    if (!gl || !cv) return
    const ctx = cv.getContext("2d"); if (!ctx) return
    let raf = 0, live = true, ready = false, visible = true, last = 0, borrowed = false
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || navigator.webdriver
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick() }); io.observe(cv)
    /* user 05/12 "lag quá": tối đa 30 khung/giây, tạm dừng khi đang cuộn trang hoặc tab ẩn — vẽ WebGL + chép sang canvas 2D mỗi khung là phần nặng nhất của hub */
    let scrolling = 0
    const onScroll = () => { window.clearTimeout(scrolling); scrolling = window.setTimeout(() => { scrolling = 0; kick() }, 140) }
    window.addEventListener("scroll", onScroll, { capture: true, passive: true })
    const onVis = () => { if (!document.hidden) kick() }; document.addEventListener("visibilitychange", onVis)
    const frame = (t: number) => {
      raf = 0
      if (!live || !ready || !visible || document.hidden) return
      if ((scrolling && !drag.current) || (last && t - last < 30)) { if (!scrolling) kick(); return }
      /* mini app đang giữ canvas 3D → không tranh; khi trả lại thì nạp lại xe của widget */
      if (gl.canvas.isConnected) { borrowed = true; kick(); return }
      if (borrowed || loaded.current !== car.id) { gl.load(car.id, hexRef.current, { ...POSE, yaw: yaw.current }); loaded.current = car.id; borrowed = false }
      const dt = last ? Math.min(.07, (t - last) / 1000) : 0; last = t
      if (!drag.current && !still) yaw.current -= dt * .35 /* user 05/12 "xoay 3D bị sai hướng": mặt xe trôi sang phải, cùng chiều kéo tay */
      gl.setPose({ ...POSE, yaw: yaw.current }); gl.render()
      ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(gl.canvas, 0, 0, cv.width, cv.height)
      kick()
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame) }
    gl.ready(car.id).then(() => { if (!live) return; ready = true; kick() })
    return () => { live = false; cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("scroll", onScroll, { capture: true }); document.removeEventListener("visibilitychange", onVis); window.clearTimeout(scrolling) }
  }, [car.id])

  const onDown = (e: React.PointerEvent) => { drag.current = { x: e.clientX }; (e.currentTarget as Element).setPointerCapture?.(e.pointerId) }
  const onMove = (e: React.PointerEvent) => { if (!drag.current) return; yaw.current -= (e.clientX - drag.current.x) * .012; drag.current = { x: e.clientX } }
  const onUp = () => { drag.current = null }

  /* user 05/12 "design system quá, out the box … gọn gàng", "thòn lòn … gọn nhất có thể": 3 tầng — mẫu xe + giá · sân khấu thấp có tên mẫu in chìm · màu + Lái thử */
  return <Card padding="none" gap="none" className="sm-car-widget" aria-label="Chọn xe VinFast">
    <BrandLine brand="VinFast" />
    <div className="sm-car-widget-top sm-foryou-head"><Text as="h3" variant="titleS">Xe dành cho bạn</Text></div>
    <div className="sm-car-widget-top">
      <div className="sm-car-widget-models" role="tablist" aria-label="Mẫu xe">{MODELS.map(c =>
        <TextButton key={c.id} size={20} variant={c.id === car.id ? "primary" : "secondary"} role="tab" aria-selected={c.id === car.id} data-active={c.id === car.id || undefined} onClick={() => setCarId(c.id)}>{c.name}</TextButton>)}</div>
          </div>
    <div className="sm-car-widget-stage">
      <span className="sm-car-widget-mark" aria-hidden>{car.name}</span>
      <canvas ref={stage} width={CW * 2} height={CH * 2} role="img" aria-label={`${car.name}, ${paintOf(car, color).name}. Kéo ngang để xoay`}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} />
    </div>
    <div className="sm-car-widget-bottom">
      {car.colors.length > 1 && <div className="sm-car-widget-colors" role="radiogroup" aria-label="Màu xe">{car.colors.map(c =>
        <Chip key={c} size="sm" variant="outline" selected={c === color} role="radio" aria-checked={c === color} aria-label={paintOf(car, c).name} className="sm-car-swatch"
          style={{ "--swatch": paintOf(car, c).hex } as React.CSSProperties} onClick={() => setColor(c)} />)}</div>}
      <Button size="40" className="sm-car-widget-cta sm-car-widget-glass" onClick={() => onTestDrive(car.id)}>Chi tiết</Button>{/* user 05/12 "bỏ giá", "light mode, card xám"; "xem chi tiết button -> chi tiết glass" */}
    </div>
  </Card>
}

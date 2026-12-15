"use client"

import { type GraphicName } from "./brand-graphic"
import * as React from "react"
import { WalletTextButton as TextButton } from "@vsp/design-system/components/base/text-button/text-button"
import styles from "./flow.module.css"
import { StoryScene } from "./story-scene"

/* user 10/12 "sửa lại tất cả những cái story ở onboarding theo hướng dẫn ban đầu": card hướng dẫn trở lại 3 bước xác thực (tay cầm điện thoại QR · NFC · khuôn mặt).
 * Các hành vi không được thực hiện chuyển thành ô chữ nhỏ ở màn Kích hoạt thành công (prohibited-rules.tsx). */
const STORIES = [
  { title: "Quét QR trên căn cước / CCCD", image: "identity" as GraphicName },
  { title: "Bổ sung thông tin qua NFC hoặc VNeID", image: "nfc" as GraphicName },
  { title: "Xác thực khuôn mặt", image: "face" as GraphicName },
]
const HAND = ["qr", "nfc", "face"] as const
export function VerificationStory({ paused, initialStep = 1, pinned = false, started = false }: { paused: boolean; initialStep?: number; pinned?: boolean; started?: boolean }) {
  const [index, setIndex] = React.useState(initialStep - 1)
  const fills = React.useRef<(HTMLSpanElement | null)[]>([])
  const [holding, setHolding] = React.useState(false)
  const [manuallySelected, setManuallySelected] = React.useState(false)
  const [hidden, setHidden] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const elapsed = React.useRef(0)
  const down = React.useRef({ time: 0, x: 0 })
  const select = (next: number) => {
    setManuallySelected(true)
    elapsed.current = 0
    const fill = fills.current[index]
    if (fill) fill.style.transform = "scaleX(0)"
    setIndex((next + STORIES.length) % STORIES.length)
  }
  React.useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const motion = () => setReduced(media.matches)
    const visibility = () => setHidden(document.hidden)
    motion(); visibility(); media.addEventListener("change", motion); document.addEventListener("visibilitychange", visibility)
    return () => { media.removeEventListener("change", motion); document.removeEventListener("visibilitychange", visibility) }
  }, [])
  React.useEffect(() => {
    if (paused || holding || hidden || reduced || pinned || manuallySelected) return
    let frame: number, previous = performance.now()
    const tick = (now: number) => {
      elapsed.current += now - previous; previous = now
      const fill = fills.current[index]
      /* user 2026-11-26 "bug nè": hết bước thì giữ thanh đầy rồi mới sang bước sau (trước đây cùng frame ghi đè về 0 → bước đã xong hiện rỗng); quay về bước 1 thì xoá cả 3 thanh */
      if (elapsed.current >= 4500) {
        elapsed.current = 0
        if (fill) fill.style.transform = "scaleX(1)"
        if (index === STORIES.length - 1) for (const f of fills.current) if (f) f.style.transform = "scaleX(0)"
        setIndex(value => (value + 1) % STORIES.length)
        return
      }
      if (fill) fill.style.transform = `scaleX(${elapsed.current / 4500})`
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [paused, holding, hidden, reduced, pinned, manuallySelected, index])
  return <section className={styles.guide} data-story-step={index + 1} aria-label="Các bước xác thực" onPointerDown={event => { if ((event.target as HTMLElement).closest('button')) return; down.current = {time: event.timeStamp, x: event.clientX}; event.currentTarget.setPointerCapture(event.pointerId); setHolding(true) }} onPointerUp={event => { setHolding(false); if ((event.target as HTMLElement).closest('button')) return; const dx = event.clientX - down.current.x; if (Math.abs(dx) > 35) select(index + (dx < 0 ? 1 : -1)); else if (event.timeStamp - down.current.time < 250) select(index + (event.clientX - event.currentTarget.getBoundingClientRect().left < event.currentTarget.clientWidth / 3 ? -1 : 1)) }} onPointerCancel={() => setHolding(false)} onLostPointerCapture={() => setHolding(false)}>
    <div className={styles.storyControls}><div className={styles.storyTracks} data-fidelity="progress">{STORIES.map((story, i) => <TextButton key={story.image} size="20" aria-label={`Xem bước ${i + 1}`} aria-current={index === i ? "step" : undefined} onClick={() => select(i)} className={styles.storyTrack}><span className={styles.storyRail}><span ref={node => { fills.current[i] = node }} className={styles.storyFill} style={{ transform: `scaleX(${i < index || (i === index && (reduced || pinned || started)) ? 1 : 0})` }} /></span></TextButton>)}</div></div>
    <div key={index} className={styles.storyContent}>{/* user 04/12 "bỏ bước 1,2,3,4": không nhãn Bước */}{/* dls-allow: raw-heading-header — story slide title, not the screen title (screen Header is nav-only on this step) */}{/* dls-allow: hand-made-large-title — story slide title inside the full-bleed guide carousel (nav-only Header above; one slide per eKYC step) */}{<><h2 className="vp-type-title-l mt-[var(--vp-space-stack-md)]" data-fidelity="step-title">{STORIES[index].title}</h2>{/* user 02/12 "gen các hình khác detail hơn như figma có tay và animation chi tiết hơn": hình tay cầm điện thoại (glass-champagne) + chuyển động: tay nhấp nhô, sóng NFC lan ra. Khung vuông cố định để card không nhảy. 02/12 user "có cái line gì xanh xanh": bỏ vạch quét. */}<div className={styles.storyGraphic} data-scene={HAND[index]}>{/* Huy 10/12 "wow hơn, 3D animation": cảnh 3D từ vật thể kính Codex (story-scene.tsx) thay hình tay cầm điện thoại */}<StoryScene kind={HAND[index]} paused={paused || holding} /></div></>}</div>
  </section>
}

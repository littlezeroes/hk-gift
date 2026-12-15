"use client"

import { useEffect, useRef, useState } from "react"
import { PauseIcon, PlayIcon } from "@hugeicons/core-free-icons"
import { WalletIconButton as IconButton } from "@vsp/design-system/components/base/icon-button/wallet-icon-button"
import styles from "./nfc-guide.module.css"
import guideStyles from "./flow.module.css"

const ROOT = "/driver-care/activation/"
const INSTRUCTIONS = [
  "Tháo vỏ bọc thẻ & làm sạch bề mặt chip",
  "Áp sát chip vào mặt lưng điện thoại",
  "Nhấn Bắt đầu quét",
  "Di chuyển nhẹ thẻ để tìm đúng vị trí đọc NFC",
  "Giữ yên thẻ đến khi hoàn tất quá trình quét",
]

/** Full NFC tutorial video, rendered from the independently articulated Rive source. */
export function NfcGuide({ paused: externallyPaused = false }: { paused?: boolean } = {}) {
  const video = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [motion, setMotion] = useState<"unknown" | "reduce" | "allow">("unknown")
  const blocked = paused || externallyPaused || hidden || motion !== "allow"
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotion = () => setMotion(media.matches ? "reduce" : "allow")
    const visibility = () => setHidden(document.hidden)
    updateMotion(); visibility()
    media.addEventListener("change", updateMotion); document.addEventListener("visibilitychange", visibility)
    return () => { media.removeEventListener("change", updateMotion); document.removeEventListener("visibilitychange", visibility) }
  }, [])
  useEffect(() => {
    const element = video.current
    if (!element) return
    if (blocked) element.pause()
    else void element.play().catch(error => { if (error.name !== "AbortError") setPaused(true) })
  }, [blocked])
  /* Huy 10/12 "background hướng dẫn quét NFC phải đồng bộ với hướng dẫn phía trước": dùng chung nền card hướng dẫn (flow.module.css .guide — nền sáng + lớp ngọc trai xoay + vệt sáng lướt). */
  return <figure className={`${guideStyles.guide} ${styles.guide}`} data-align-exempt="video hướng dẫn NFC: hướng dẫn dạng chữ là figcaption sr-only" data-nfc-guide data-running={!blocked && playing} data-reduced={motion === "reduce"}>
    <video ref={video} className={styles.movie} src={ROOT + "nfc-original-champagne-v9.mp4"} poster={ROOT + (motion === "reduce" ? "nfc-original-champagne-poster-v9.png" : "nfc-original-champagne-start-v9.png")} width={1024} height={848} muted playsInline loop preload="metadata" aria-label="Video hướng dẫn quét NFC" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    <figcaption className="sr-only"><ol>{INSTRUCTIONS.map(text => <li key={text}>{text}</li>)}</ol></figcaption>
    {motion === "allow" && <IconButton shape="circle" iconSize={16} className={styles.playback} icon={paused ? PlayIcon : PauseIcon} label={paused ? "Phát hướng dẫn NFC" : "Tạm dừng hướng dẫn NFC"} onClick={() => setPaused(value => !value)} />}
    {motion === "reduce" && <ol className={styles.staticSteps}>{INSTRUCTIONS.filter((_, index) => [0, 1, 4].includes(index)).map(text => <li key={text}>{text}</li>)}</ol>}
  </figure>
}

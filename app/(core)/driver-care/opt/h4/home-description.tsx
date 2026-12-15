"use client"

import * as React from "react"
import styles from "./home.module.css"

const MESSAGES = ["Nền tảng chăm sóc trải nghiệm tài xế", "Mỗi nỗ lực đều xứng đáng"]

export function HomeDescription() {
  const [index, setIndex] = React.useState(0)
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    let timer: ReturnType<typeof setInterval> | undefined
    const update = () => {
      clearInterval(timer)
      setIndex(0)
      if (!media.matches) timer = setInterval(() => setIndex(i => (i + 1) % MESSAGES.length), 4000)
    }
    update(); media.addEventListener("change", update)
    return () => { clearInterval(timer); media.removeEventListener("change", update) }
  }, [])
  return <div data-rotating-copy className={`${styles.rotatingCopy} mx-[var(--vp-space-item-gap)] w-[calc(100%-136px)] typo-body-xs text-foreground-secondary`}>
    <p key={index} className="pl-[var(--vp-space-card-padding-compact)]">{MESSAGES[index]}</p>
  </div>
}

"use client"


import { driverAsset } from "@core-app/driver-care/optimized-assets"
import * as React from "react"
import { Button } from "@vsp/design-system/components/base/button/button"
import { rankVisual } from "../../../rank-config"

export function JourneyBadge({ tier, rank, active, poster, size = 128 }: { tier: number; rank: string; active: boolean; poster: string; size?: 48 | 128 }) {
  const sizeClass = size === 48 ? "size-[48px]" : "size-[128px]"
  const video = React.useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = React.useState(false)
  const videoSource = rankVisual(tier).video
  const slug = videoSource?.split("/").pop()?.replace(".webm", "")
  const play = React.useCallback(() => {
    const element = video.current
    if (!element || (!element.paused && !element.ended)) return
    element.currentTime = 0
    element.playbackRate = 1
    void element.play().catch(() => setPlaying(false))
  }, [])

  React.useEffect(() => {
    const element = video.current
    setPlaying(false)
    if (active && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) play()
    return () => { element?.pause() }
  }, [active, slug, play])

  const visual = <span className={`relative block shrink-0 ${sizeClass}`}>
    <img decoding="async" src={driverAsset(poster)} alt="" width={size} height={size} draggable={false} className="absolute inset-0 size-full object-contain" hidden={playing} />
    {active && slug && <video ref={video} data-journey-video={slug} muted playsInline preload="none"
      className={`absolute inset-0 size-full object-contain ${playing ? "visible" : "invisible"}`}
      onPlaying={() => setPlaying(true)} onEnded={() => setPlaying(false)} onError={() => setPlaying(false)}
      src={driverAsset(videoSource ?? undefined)} />}
  </span>

  return active && slug ? <Button variant="secondary" size="32" aria-label={`Xoay huy hiệu hạng ${rank}`} onClick={play}
    className={`${sizeClass} shrink-0 p-0 [&>span:first-child]:hidden [&>span:last-child]:transition-transform [&>span:last-child]:duration-150 active:[&>span:last-child]:scale-[0.97] motion-reduce:[&>span:last-child]:transition-none`}>{visual}</Button> : visual
}

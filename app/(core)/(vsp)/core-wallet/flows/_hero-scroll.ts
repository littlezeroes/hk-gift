"use client"
/* Phone hero (v1 Chi tiết voucher, user 04/12 screen recording): the DLS header floats over a banner at the top of the content.
   - solid: once the content's title anchor ([data-phone-title-anchor]) has passed under the header — or, without one, once the
     hero has — the header turns solid and shows the page title; scrolled back, it is see-through again.
   - pull: pulling down at the top (touch drag, or trackpad / wheel up) stretches the hero from its bottom edge, the content
     follows at half the finger distance, and both spring back on release (transition in flows.module.css, [data-releasing]). */
import * as React from "react"

/** Content moves half the pull distance, like iOS rubber-banding. */
const RESIST = 0.5
/** Longest stretch, in px. */
const MAX_PULL = 160
/** A wheel / trackpad pull ends when no wheel event arrives for this long. */
const WHEEL_RELEASE_MS = 140
/** Matches --vp-duration-320 (the release transition) plus a frame. */
const RELEASE_MS = 340

type Ref = React.RefObject<HTMLDivElement | null>

export function useHeroScroll(enabled: boolean, frame: Ref, scroll: Ref, content: Ref, hero: Ref) {
  const [solid, setSolid] = React.useState(false)
  React.useEffect(() => {
    const fr = frame.current, sc = scroll.current, ct = content.current, hr = hero.current
    if (!enabled || !fr || !sc || !ct || !hr) return
    let alive = true
    let pull = 0
    let startY: number | null = null
    let wheelTimer: ReturnType<typeof setTimeout> | null = null
    let releaseTimer: ReturnType<typeof setTimeout> | null = null

    const apply = (next: number, release: boolean) => {
      pull = next
      const height = hr.offsetHeight || 1
      for (const el of [ct, hr]) { if (release) el.setAttribute("data-releasing", ""); else el.removeAttribute("data-releasing") }
      ct.style.transform = next ? `translateY(${next}px)` : ""
      hr.style.transform = next ? `scale(${(height + next) / height})` : ""
      if (releaseTimer) clearTimeout(releaseTimer)
      if (release) releaseTimer = setTimeout(() => { if (alive) { ct.removeAttribute("data-releasing"); hr.removeAttribute("data-releasing") } }, RELEASE_MS)
    }
    const update = () => {
      if (!alive) return
      const header = fr.querySelector<HTMLElement>("[data-wallet-header]")
      const anchor = fr.querySelector<HTMLElement>("[data-phone-title-anchor]")
      const line = header ? header.getBoundingClientRect().bottom : fr.getBoundingClientRect().top
      setSolid((anchor ?? hr).getBoundingClientRect().bottom <= line)
    }
    const onTouchStart = (e: TouchEvent) => { startY = sc.scrollTop <= 0 ? e.touches[0].clientY : null }
    const onTouchMove = (e: TouchEvent) => {
      if (startY === null) return
      const dy = e.touches[0].clientY - startY
      if (dy <= 0 || sc.scrollTop > 0) { if (pull) apply(0, false); return }
      e.preventDefault() // pulling down at the top: the hero stretches instead of the page scrolling
      apply(Math.min(MAX_PULL, dy * RESIST), false)
    }
    const onTouchEnd = () => { startY = null; if (pull) apply(0, true) }
    const onWheel = (e: WheelEvent) => {
      if (sc.scrollTop > 0 || e.deltaY >= 0) { if (pull) apply(0, true); return }
      apply(Math.min(MAX_PULL, pull - e.deltaY * RESIST), false)
      if (wheelTimer) clearTimeout(wheelTimer)
      wheelTimer = setTimeout(() => { if (alive && pull) apply(0, true) }, WHEEL_RELEASE_MS)
    }

    update()
    sc.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    sc.addEventListener("touchstart", onTouchStart, { passive: true })
    sc.addEventListener("touchmove", onTouchMove, { passive: false })
    sc.addEventListener("touchend", onTouchEnd)
    sc.addEventListener("touchcancel", onTouchEnd)
    sc.addEventListener("wheel", onWheel, { passive: true })
    return () => {
      alive = false
      if (wheelTimer) clearTimeout(wheelTimer)
      if (releaseTimer) clearTimeout(releaseTimer)
      sc.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      sc.removeEventListener("touchstart", onTouchStart)
      sc.removeEventListener("touchmove", onTouchMove)
      sc.removeEventListener("touchend", onTouchEnd)
      sc.removeEventListener("touchcancel", onTouchEnd)
      sc.removeEventListener("wheel", onWheel)
      ct.style.transform = ""; hr.style.transform = ""
    }
  }, [enabled, frame, scroll, content, hero])
  return enabled && solid
}

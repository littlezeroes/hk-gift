"use client"

/* Status bar ink that follows the background (whole (core) source).
 * Samples what is painted right under the status bar row (skipping the status bar itself), decides light / dark ink,
 * writes html[data-status-ink] (CSS in globals.css recolours every status bar: header, device, history, chrome…)
 * and tells an embedding host ("vsp:status-ink") so a status bar drawn outside the iframe switches too. */
import * as React from "react"

const SKIP = "[data-status-bar],[data-status-ink-skip]"
const parse = (value: string) => { const m = value.match(/rgba?\(([^)]+)\)/); if (!m) return null; const [r, g, b, a = "1"] = m[1].split(/[ ,/]+/).filter(Boolean); return { r: +r, g: +g, b: +b, a: +a } }
const lum = ({ r, g, b }: { r: number; g: number; b: number }) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255

function inkAt(x: number, y: number): "light" | "dark" {
  for (const el of document.elementsFromPoint(x, y)) {
    if (!(el instanceof HTMLElement) && !(el instanceof SVGElement)) continue
    if (el.closest(SKIP)) continue
    const tag = el.tagName.toLowerCase()
    if (tag === "img" || tag === "video" || tag === "canvas") return "light" // camera / photos / shaders behind the bar are dark
    const style = getComputedStyle(el)
    const bg = parse(style.backgroundColor)
    if (bg && bg.a > 0.5) return lum(bg) < 0.5 ? "light" : "dark"
    if (style.backgroundImage && style.backgroundImage !== "none" && !bg?.a) {
      const stop = parse(style.backgroundImage) // first colour stop of a gradient
      if (stop && stop.a > 0.5) return lum(stop) < 0.5 ? "light" : "dark"
    }
  }
  return "dark"
}

export function StatusInk() {
  React.useEffect(() => {
    let last = "", raf = 0
    const target = (() => { try { return document.referrer ? new URL(document.referrer).origin : location.origin } catch { return location.origin } })()
    /* Coalesce: a pending frame is kept (screens that restyle every frame must not starve the check). */
    const check = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const ink = inkAt(Math.min(40, innerWidth / 2), 22)
        /* Other hooks may rewrite <html> attributes (theme / brand sync): re-apply when the attribute went missing. */
        if (document.documentElement.dataset.statusInk !== ink) document.documentElement.dataset.statusInk = ink
        if (ink === last) return
        last = ink
        if (window.parent !== window) window.parent.postMessage({ type: "vsp:status-ink", light: ink === "light" }, target)
      })
    }
    check()
    const observer = new MutationObserver(check)
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style", "data-pane", "data-phase", "hidden"] })
    const timer = setInterval(check, 600) // animations / view transitions that do not mutate the DOM
    addEventListener("resize", check)
    return () => { observer.disconnect(); clearInterval(timer); removeEventListener("resize", check); cancelAnimationFrame(raf) }
  }, [])
  return null
}

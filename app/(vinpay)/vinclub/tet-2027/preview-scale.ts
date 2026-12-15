"use client"
import { useSyncExternalStore } from "react"
function subscribe(listener: () => void) {
  window.addEventListener("resize", listener)
  return () => window.removeEventListener("resize", listener)
}
const snapshot = () => Math.max(.1, Math.min(1, (window.innerWidth - 32) / 390, (window.innerHeight - (window.innerWidth < 900 ? 128 : 48)) / 844))
const serverSnapshot = () => 1
/** Scale the preview as a whole; the game layout always remains 390 × 844. */
export function usePreviewScale(readable=false) { return useSyncExternalStore(subscribe,()=>readable&&window.innerWidth<900?Math.max(.1,Math.min(1,(window.innerWidth-24)/390)):snapshot(), serverSnapshot) }

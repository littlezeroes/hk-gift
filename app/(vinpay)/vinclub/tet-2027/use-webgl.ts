"use client"
import { useSyncExternalStore } from "react"
let supported: boolean | undefined
const subscribe = () => () => {}
const serverSnapshot = () => null
function snapshot() {
  if (supported === undefined) {
    try {
      const context = document.createElement("canvas").getContext("webgl2")
      supported = !!context
      context?.getExtension("WEBGL_lose_context")?.loseContext()
    } catch { supported = false }
  }
  return supported
}
/** Stable external capability snapshot; SSR renders the same loading state. */
export function useWebGL() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot)
}

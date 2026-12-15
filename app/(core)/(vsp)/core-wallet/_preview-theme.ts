"use client"
import { isFlowPreview } from "@registry/lib/flow-preview"

import { useEffect, useSyncExternalStore } from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"

export type PreviewTheme = "light" | "dark"
const STORAGE_KEY = "vsp-wallet-theme"
const EVENT = "vsp-wallet-theme-change"
function storedTheme(): PreviewTheme {
  try { return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light" } catch { return "light" }
}
function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange)
  window.addEventListener("storage", onChange)
  return () => { window.removeEventListener(EVENT, onChange); window.removeEventListener("storage", onChange) }
}
const serverTheme = (): PreviewTheme => "light"

/** URL wins over the saved preview preference; Home receives the same URL mode. */
export function useWalletPreviewTheme() {
  const requested = useSearchParams().get("theme")
  const stored = useSyncExternalStore(subscribe, storedTheme, serverTheme)
  const theme = requested === "dark" || requested === "light" ? requested : stored
  useEffect(() => {
    if (isFlowPreview()) return
    const root = document.documentElement
    const previousDark = root.classList.contains("dark")
    root.dataset.walletPreview = "true"
    root.classList.toggle("dark", theme === "dark")
    return () => {
      delete root.dataset.walletPreview
      root.classList.toggle("dark", previousDark)
    }
  }, [theme])
  const selectTheme = (value: string) => {
    if (value !== "light" && value !== "dark") return
    try { localStorage.setItem(STORAGE_KEY, value) } catch {}
    window.dispatchEvent(new Event(EVENT))
  }
  return [theme, selectTheme] as const
}

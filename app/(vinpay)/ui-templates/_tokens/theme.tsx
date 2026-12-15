"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@vsp/design-system/components/composite/select/select"

export type TemplateMode = "native" | "light" | "dark"
const storageKey = "ui-template-product-mode-v1"
const validMode = (value: string | null): value is TemplateMode => value === "native" || value === "light" || value === "dark"
const Context = createContext<{ mode: TemplateMode; setMode: (mode: TemplateMode) => void }>({ mode: "native", setMode: () => {} })

/** Local theme only: never overwrite the host app's brand, fonts, or html.dark. */
export function TemplateTokenProvider({ children }: { children: ReactNode }) {
  const [mode, updateMode] = useState<TemplateMode>("native")
  useEffect(() => {
    function sync() {
      let value = new URLSearchParams(window.location.search).get("mode")
      try { value ??= localStorage.getItem(storageKey) } catch { /* Storage is optional. */ }
      updateMode(validMode(value) ? value : "native")
    }
    sync()
    window.addEventListener("popstate", sync)
    return () => window.removeEventListener("popstate", sync)
  }, [])
  function setMode(next: TemplateMode) {
    updateMode(next)
    try { localStorage.setItem(storageKey, next) } catch { /* Theme still works without storage. */ }
    const url = new URL(window.location.href)
    url.searchParams.set("mode", next)
    window.history.replaceState(null, "", url)
  }
  return <Context.Provider value={{ mode, setMode }}><div className="uit-token-scope" data-ui-system={mode === "native" ? "product" : "vsp"} data-ui-mode={mode}>{children}</div></Context.Provider>
}
export const useTemplateTheme = () => useContext(Context)

export function TemplateThemeControl() {
  const { mode, setMode } = useTemplateTheme()
  return <Select value={mode} onValueChange={value => setMode(value as TemplateMode)}>
    <SelectTrigger className="tb-category tb-theme-select" aria-label="Chế độ giao diện"><SelectValue /></SelectTrigger>
    <SelectContent>
      <SelectItem value="native">Original UI</SelectItem><SelectItem value="light">Light mode</SelectItem><SelectItem value="dark">Dark mode</SelectItem>
    </SelectContent>
  </Select>
}

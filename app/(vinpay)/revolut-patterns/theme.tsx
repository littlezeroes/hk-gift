"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";

type Mode = "light" | "dark"
const ThemeContext = React.createContext<{ theme: Mode; toggle: () => void }>({ theme: "light", toggle: () => {} })
const storageKey = "revolut-patterns-mode"

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<Mode>("light")
  React.useEffect(() => {
    const query = new URLSearchParams(window.location.search).get("mode")
    let saved: string | null = null
    try { saved = localStorage.getItem(storageKey) } catch { /* Storage may be disabled. */ }
    const mode = query ?? saved
    if (mode === "dark" || mode === "light") setTheme(mode)
  }, [])
  const toggle = () => {
    const next = theme === "light" ? "dark" : "light"
    setTheme(next)
    try { localStorage.setItem(storageKey, next) } catch { /* Keep the control usable. */ }
    const url = new URL(window.location.href)
    url.searchParams.set("mode", next)
    window.history.replaceState(null, "", url)
  }
  return <ThemeContext.Provider value={{ theme, toggle }}>{children}</ThemeContext.Provider>
}

export const usePatternTheme = () => React.useContext(ThemeContext)

export function ThemeControl() {
  const { theme, toggle } = usePatternTheme()
  return <Button variant="secondary" size="40" className="bw-mode" onClick={toggle}
    aria-label="Chế độ tối" aria-pressed={theme === "dark"}
    leftIcon={theme === "light" ? <Moon size={16} /> : <Sun size={16} />}>
    {theme === "light" ? "Dark mode" : "Light mode"}
  </Button>
}

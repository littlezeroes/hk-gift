"use client"
import { isFlowPreview } from "@registry/lib/flow-preview"

/* Nhúng trong tab Tiện ích (VinPay sumeria): host mở /insurance?embedded=1&hostCanvas=sumeria&brand=vsp&theme=…
   - Giữ tham số nhúng khi chuyển giữa các trang bảo hiểm.
   - "Về trang chủ"/X gửi { type: "vsp:home" } cho host để đóng iframe (cùng giao thức Tài khoản, Sinh lời).
   - Theo theme host truyền vào; ẩn status bar giả vì host đã có. */

import { useCallback, useEffect, useMemo } from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"

const KEY = "vsp-insurance-host"
const CARRY = ["embedded", "hostCanvas", "brand", "theme", "hostStatus"] as const

function readStored(): Record<string, string> {
  try { return JSON.parse(sessionStorage.getItem(KEY) || "{}") } catch { return {} }
}

export function useInsuranceHost() {
  const router = useRouter()
  const params = useSearchParams()

  const carry = useMemo(() => {
    const fromUrl = Object.fromEntries(CARRY.flatMap(k => (params.has(k) ? [[k, params.get(k)!]] : [])))
    return Object.keys(fromUrl).length ? fromUrl : (typeof window === "undefined" ? {} : readStored())
  }, [params]) as Record<string, string>

  useEffect(() => { if (isFlowPreview()) return; if (Object.keys(carry).length) try { sessionStorage.setItem(KEY, JSON.stringify(carry)) } catch { /* noop */ } }, [carry])

  const embedded = carry.embedded === "1"
  /* host có status bar riêng thì ẩn bản giả; hostStatus=1 = host nhờ trang tự vẽ */
  const statusBar = !embedded || carry.hostStatus === "1"
  const theme = carry.theme === "dark" || carry.theme === "light" ? carry.theme : null

  useEffect(() => {
    if (!theme || isFlowPreview()) return
    const root = document.documentElement
    const before = root.classList.contains("dark")
    root.classList.toggle("dark", theme === "dark")
    return () => { root.classList.toggle("dark", before) }
  }, [theme])

  const withHost = useCallback((path: string) => {
    if (!Object.keys(carry).length) return path
    const url = new URL(path, "http://x")
    for (const [k, v] of Object.entries(carry)) if (!url.searchParams.has(k)) url.searchParams.set(k, v)
    return `${url.pathname}?${url.searchParams}`
  }, [carry])

  const go = useCallback((path: string) => router.push(withHost(path)), [router, withHost])

  /** Về Home của host (đóng iframe) khi đang nhúng; ngoài host thì về fallback. */
  const home = useCallback((fallback = "/insurance") => {
    if (embedded && window.parent !== window) {
      let origin = window.location.origin
      try { if (document.referrer) origin = new URL(document.referrer).origin } catch { /* noop */ }
      window.parent.postMessage({ type: "vsp:home" }, origin)
      return
    }
    router.push(withHost(fallback))
  }, [embedded, router, withHost])

  return { embedded, statusBar, go, home, withHost }
}

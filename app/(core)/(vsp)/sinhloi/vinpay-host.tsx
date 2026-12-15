"use client"
import { useEffect, useRef, type ReactNode } from "react"
import { usePathname, useRouter, useSearchParams } from "@registry/lib/preview-navigation"

/** Keep the embedded wallet context while the existing Earn routes navigate. */
export function VinPayEarnHost({ children }: { children: ReactNode }) {
  const params = useSearchParams(), pathname = usePathname(), router = useRouter()
  const context = useRef<Record<string, string> | null>(null)
  if (context.current === null && params.get("from") === "vinpay") {
    context.current = Object.fromEntries(["from", "embedded", "hostCanvas", "brand", "theme", "hostStatus"].flatMap(key => params.has(key) ? [[key, params.get(key)!]] : []))
  }
  useEffect(() => {
    if (!context.current || window.parent === window) return
    const next = new URLSearchParams(params.toString())
    let changed = false
    for (const [key, value] of Object.entries(context.current)) if (!next.has(key)) { next.set(key, value); changed = true }
    if (changed) router.replace(`${pathname}?${next}`, { scroll: false })
  }, [params, pathname, router])
  /* hostStatus=1: khung host (Home VinClub/GSM) đã vẽ status bar phía trên → ẩn chữ giờ/icon của Header, giữ chỗ, để không thành hai 9:41 chồng nhau. */
  return <div data-vinpay-earn={params.get("from") === "vinpay" || undefined}>{params.get("hostStatus") === "1" && <style>{`.vp-header-status-bar>*,[data-status-bar]>*{visibility:hidden!important}`}</style>}{children}</div>
}

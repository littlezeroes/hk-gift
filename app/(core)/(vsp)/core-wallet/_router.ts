"use client"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"
import { useMemo } from "react"

/** Preserve the wallet preview context through the reused activation state routes. */
export function useWalletRouter() {
  const router = useRouter()
  const search = useSearchParams().toString()
  return useMemo(() => {
    const params = new URLSearchParams(search)
    const resolve = (href: string) => {
      if (!href.startsWith("/") || href.startsWith("//")) return href
      const url = new URL(href, window.location.origin)
      if (!url.pathname.startsWith("/driver-care/")) return href
      for (const name of ["brand", "theme", "embedded", "wallet"]) {
        const value = params.get(name)
        if (value !== null) url.searchParams.set(name, value)
      }
      if (params.get("wallet") === "1" && url.pathname === "/driver-care/opt/h4") {
        url.pathname = "/driver-home"
        url.searchParams.set("bar", "0")
      }
      return `${url.pathname}${url.search}${url.hash}`
    }
    return { ...router,
      push: (href: string, options?: Parameters<typeof router.push>[1]) => router.push(resolve(href), options),
      replace: (href: string, options?: Parameters<typeof router.replace>[1]) => router.replace(resolve(href), options),
    }
  }, [router, search])
}

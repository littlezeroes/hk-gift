"use client"

import { useRouter } from "next/navigation"
import { useCallback } from "react"

export const FLOW_BASE = "/cash-loan/external"

/** Giữ query (brand, embedded, theme…) khi chuyển màn để trạng thái nhúng không mất giữa flow. */
const carry = () => (typeof window === "undefined" ? "" : window.location.search)

/** Điều hướng giữa các màn trong flow: go("offering-main"), back(), index(). */
export function useFlow() {
  const router = useRouter()
  const go = useCallback((id: string) => router.push(`${FLOW_BASE}/${id}${carry()}`), [router])
  const back = useCallback(() => router.back(), [router])
  const index = useCallback(() => router.push(`${FLOW_BASE}${carry()}`), [router])
  return { go, back, index }
}

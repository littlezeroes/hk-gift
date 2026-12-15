"use client"

import { useEffect, useRef } from "react"
import { useInsuranceHost } from "../_host"
import { PhoneShell } from "../_ui"

/* Route cũ của luồng TNDS (review / payment / inspection / success) đã gộp vào /insurance/register. */
export function LegacyRedirect() {
  const host = useInsuranceHost()
  const done = useRef(false)
  useEffect(() => {
    if (done.current) return
    done.current = true
    const product = new URLSearchParams(window.location.search).get("product") === "o_to" ? "o_to" : "xe_may"
    host.go(`/insurance/register?product=${product}`)
  }, [host])
  return <PhoneShell><div className="flex-1" aria-busy /></PhoneShell>
}

"use client"

import { useCallback, useEffect, useState } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { Button } from "@vsp/design-system/components/base/button/button"

/*
 * Brand switching — Figma VSP-DLS "Global Themes" modes
 *   vsp → VSP Light / VSP Dark (default, no attribute)
 *   gsm → GreenSM (<html data-brand="gsm">)
 *
 * Source of truth, in order:
 *   1. URL param `?brand=gsm|vsp`  (wireframe iframes pass this)
 *   2. localStorage "vsp-brand"
 *
 * Tokens live in app/globals.css under `[data-brand="gsm"]`.
 * To scope a brand to one subtree instead, put data-brand="gsm" on any wrapper.
 */

export type Brand = "vsp" | "gsm"

const STORAGE_KEY = "vsp-brand"
const EVENT = "vsp-brand-change"

function readStored(): Brand | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === "gsm" || v === "vsp" ? v : null
  } catch {
    return null
  }
}

function readUrl(): Brand | null {
  const v = new URLSearchParams(window.location.search).get("brand")
  return v === "gsm" || v === "vsp" ? v : null
}

function resolveBrand(): Brand {
  const isDriverCare = /^\/driver-care(?:\/|$)/.test(window.location.pathname)
  return readUrl() ?? (isDriverCare ? "gsm" : readStored() ?? "vsp")
}

function apply(brand: Brand) {
  const el = document.documentElement
  if (brand === "gsm") el.dataset.brand = "gsm"
  else delete el.dataset.brand
}

export function setBrand(brand: Brand) {
  try {
    localStorage.setItem(STORAGE_KEY, brand)
  } catch {}
  apply(brand)
  window.dispatchEvent(new CustomEvent(EVENT, { detail: brand }))
}

/** Mount once in the root layout. Syncs <html data-brand> from URL / storage. */
export function BrandSync() {
  const pathname = usePathname()
  const search = useSearchParams().toString()
  useEffect(() => {
    const sync = () => {
      const brand = resolveBrand()
      apply(brand)
      window.dispatchEvent(new CustomEvent(EVENT, { detail: brand }))
    }
    sync()
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) sync()
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [pathname, search])
  return null
}

/** Current brand + setter, for toggles (states browser, DS docs). */
export function useBrand(): [Brand, (b: Brand) => void] {
  const [brand, setState] = useState<Brand>("vsp")

  useEffect(() => {
    setState(resolveBrand())
    const onChange = (e: Event) => setState((e as CustomEvent<Brand>).detail)
    window.addEventListener(EVENT, onChange)
    return () => window.removeEventListener(EVENT, onChange)
  }, [])

  const update = useCallback((b: Brand) => setBrand(b), [])
  return [brand, update]
}

/** Two-pill VSP / GSM switch. Monochrome, token-only. */
export function BrandToggle({ className }: { className?: string }) {
  const [brand, update] = useBrand()
  return (
    <div className={`inline-flex bg-secondary p-[var(--vp-space-detail-gap)] ${className ?? ""}`} style={{ borderRadius: "var(--vp-radius-chip)" }} role="radiogroup" aria-label="Brand">
      {(["vsp", "gsm"] as const).map((b) => (
        <Button
          key={b}
          type="button"
          role="radio"
          aria-checked={brand === b}
          onClick={() => update(b)}
          presentation="club"
          variant={brand === b ? "primary" : "surface"}
          size="32"
        >
          {b.toUpperCase()}
        </Button>
      ))}
    </div>
  )
}

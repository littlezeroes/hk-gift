"use client"

import { Button } from "@vsp/design-system/components/base/button/button"
import { useCallback, useEffect, useSyncExternalStore } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { parseBrand, type Brand } from "@core/lib/brands"
export type { Brand } from "@core/lib/brands"

/*
 * Brand switching — Figma VSP-DLS "Global Themes" modes
 *   vsp → VSP Light / VSP Dark (default, no attribute)
 *   gsm → GreenSM (<html data-brand="gsm">)
 *
 * Source of truth, in order:
 *   1. URL param `?brand=<id>` from lib/brands.ts  (wireframe iframes pass this)
 *   2. localStorage "vsp-brand"
 *
 * DLS tokens live in app/globals.css; additional presets in app/brand-themes.css.
 * Global presets activate on <html>; GreenSM also supports scoped wrappers.
 */


const STORAGE_KEY = "vsp-brand"
const EVENT = "vsp-brand-change"

function readStored(): Brand | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return parseBrand(v)
  } catch {
    return null
  }
}

function readUrl(): Brand | null {
  const v = new URLSearchParams(window.location.search).get("brand")
  return parseBrand(v)
}

function resolveBrand(): Brand {
  const isDriverCare = /^\/driver-care(?:\/|$)/.test(window.location.pathname)
  return readUrl() ?? (isDriverCare ? "gsm" : readStored() ?? "vsp")
}

function apply(brand: Brand) {
  const el = document.documentElement
  if (brand === "vsp") delete el.dataset.brand
  else el.dataset.brand = brand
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
      const root = document.documentElement
      const legacyHomePreview = window.location.pathname === "/home-options" &&
        ["revolut", "cashapp"].includes(new URLSearchParams(window.location.search).get("concept") ?? "")
      const walletApp = /^\/(core-wallet|driver-home|driver-care)(?:\/|$)/.test(window.location.pathname) || legacyHomePreview
      if (walletApp) root.dataset.radiusProfile = "revolut"
      else delete root.dataset.radiusProfile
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

function subscribeBrand(onChange: () => void) {
  window.addEventListener(EVENT, onChange)
  return () => window.removeEventListener(EVENT, onChange)
}

function getBrandSnapshot(): Brand {
  return parseBrand(document.documentElement.dataset.brand) ?? "vsp"
}

function getServerBrandSnapshot(): Brand {
  return "vsp"
}

/** Current applied theme + setter; consistent with the DOM during hydration. */
const noBrandSubscription = () => () => {}
export function useBrand(reactive = true): [Brand, (b: Brand) => void] {
  const brand = useSyncExternalStore(reactive ? subscribeBrand : noBrandSubscription, getBrandSnapshot, getServerBrandSnapshot)
  const update = useCallback((b: Brand) => setBrand(b), [])
  return [brand, update]
}

/** Two-pill VSP / GSM switch. Monochrome, token-only. */
export function BrandToggle({ className }: { className?: string }) {
  const [brand, update] = useBrand()
  return (
    <div className={`inline-flex rounded-full bg-secondary p-[var(--vp-space-detail-gap)] ${className ?? ""}`} role="radiogroup" aria-label="Brand">
      {(["vsp", "gsm"] as const).map((b) => (
        <Button
          key={b}
          type="button"
          role="radio"
          aria-checked={brand === b}
          onClick={() => update(b)}
          size="32"
          variant={brand === b ? "primary" : "secondary"}
        >
          {b.toUpperCase()}
        </Button>
      ))}
    </div>
  )
}

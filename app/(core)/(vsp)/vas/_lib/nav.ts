"use client"
import { isFlowPreview } from "@registry/lib/flow-preview"

/**
 * VAS navigation + URL state.
 *
 * Two modes, decided by the URL alone:
 *   preset  (no `live=1`)  a catalog URL. The screen renders exactly what `state` / `sheet` / … describe,
 *                          from fixtures. Nothing stored can change it.
 *   live    (`live=1`)     reached by tapping. Lists and the transaction come from the session store.
 * Every link built here adds `live=1` and keeps the host params (`embedded`, `hostCanvas`, `brand`, `theme`),
 * so screens never write those by hand.
 *
 * API
 *   HOST_PARAMS                         params copied onto every link
 *   vasHref(path, params?, current?)    pure link builder. `path` may already contain a query. Param value
 *                                       null / undefined / "" removes it. `current` = the current search string.
 *   useVasParams()                      → { raw, get(name), has(name), state, sheet, live, embedded,
 *                                           oneOf(name, allowed, fallback), flag(name) }
 *   useVasRouter()                      → { href(path, params?), push(path, params?), replace(path, params?),
 *                                           back(fallback?), home(), set(patch, { history? }) }
 *       set(patch)   changes query params of the current screen without a navigation request (sheet / dialog /
 *                    state of the same screen). Default replaces the history entry; `{ history: "push" }` adds one
 *                    so the device back button closes the overlay.
 *       back()       history back; opened directly (no history) → `fallback` (default /vas/home); ?entry=add-bill → host sheet.
 *       home()       /vas/home. On Home itself use `exit()`.
 *       exit()       leaves VAS: embedded → postMessage { type: "vsp:home" } to the host, else history back.
 *   markInteracted() · useInteracted()  once the user changes anything on a catalog URL (set() or a store action)
 *                                       the screen switches from the fixed preset to the session store.
 *   useUrlState(name)                   → [value | null, setValue(next | null, { history? })] for one param.
 */

import { useCallback, useMemo, useSyncExternalStore } from "react"
import { useRouter, useSearchParams } from "@registry/lib/preview-navigation"

/* `release` (?release=31-1): the release build being previewed rides along so every next screen shows the same build. */
export const HOST_PARAMS = ["embedded", "hostCanvas", "brand", "theme", "release"] as const
export const VAS_HOME = "/vas/home"

/** Screens pushed by VAS since the page loaded (module state survives client navigations). */
const DEPTH_KEY = "vas:navigation-depth"
let depth = (() => {
  if (typeof window === "undefined") return 0
  try { return window.location.pathname === VAS_HOME ? 0 : Number(sessionStorage.getItem(DEPTH_KEY) || 0) } catch { return 0 }
})()
function persistDepth() { try { sessionStorage.setItem(DEPTH_KEY, String(depth)) } catch { /* History still works in this session. */ } }

/* "Interacted" = the user changed something on a catalog URL (opened a sheet, checked a bill…). From then on the
   screen shows the session store instead of the fixed preset. Module state: a full page load starts clean. */
let interacted = false
const interactionListeners = new Set<() => void>()
export function markInteracted() { if (interacted) return; interacted = true; interactionListeners.forEach(listener => listener()) }
function subscribeInteraction(listener: () => void) { interactionListeners.add(listener); return () => { interactionListeners.delete(listener) } }
/** true after the first tap that changed URL state or stored data on this page load. */
export function useInteracted(): boolean {
  const value = useSyncExternalStore(subscribeInteraction, () => interacted, () => false)
  return isFlowPreview() ? false : value
}

export type ParamValue = string | number | boolean | null | undefined
export type ParamPatch = Record<string, ParamValue>

function applyPatch(target: URLSearchParams, patch?: ParamPatch) {
  if (!patch) return
  for (const [name, value] of Object.entries(patch)) {
    if (value === null || value === undefined || value === "" || value === false) target.delete(name)
    else target.set(name, value === true ? "1" : String(value))
  }
}

/** Build an in-app link: path (+ its own query) + params + host params of `current` + `live=1`. */
export function vasHref(path: string, params?: ParamPatch, current?: URLSearchParams | string | null): string {
  const [pathname, own = ""] = path.split("?")
  const query = new URLSearchParams(own)
  applyPatch(query, params)
  const from = typeof current === "string" ? new URLSearchParams(current) : current
  if (from) for (const name of HOST_PARAMS) { const value = from.get(name); if (value !== null && !query.has(name)) query.set(name, value) }
  if (!query.has("live") && params?.live !== null && params?.live !== false) query.set("live", "1")
  const text = query.toString()
  return text ? `${pathname}?${text}` : pathname
}

export interface VasParams {
  raw: URLSearchParams
  get: (name: string) => string | null
  has: (name: string) => boolean
  /** `?state=` */
  state: string | null
  /** `?sheet=` */
  sheet: string | null
  /** true once the user is navigating by tapping (`live=1`); false on a catalog URL. */
  live: boolean
  embedded: boolean
  /** Value of `name` if it is one of `allowed`, else `fallback`. */
  oneOf: <T extends string>(name: string, allowed: readonly T[], fallback: T) => T
  /** `?name=1` (or any value other than "0" / "false"). */
  flag: (name: string) => boolean
}

export function useVasParams(): VasParams {
  const search = useSearchParams()
  const text = search.toString()
  return useMemo(() => {
    const raw = new URLSearchParams(text)
    const get = (name: string) => raw.get(name)
    const flag = (name: string) => { const value = raw.get(name); return value !== null && value !== "0" && value !== "false" }
    return {
      raw, get, has: (name: string) => raw.has(name),
      state: raw.get("state"), sheet: raw.get("sheet"), live: flag("live"), embedded: raw.get("embedded") === "1",
      oneOf: <T extends string>(name: string, allowed: readonly T[], fallback: T) => {
        const value = raw.get(name)
        return allowed.includes(value as T) ? (value as T) : fallback
      },
      flag,
    }
  }, [text])
}

export interface VasRouter {
  href: (path: string, params?: ParamPatch) => string
  push: (path: string, params?: ParamPatch) => void
  replace: (path: string, params?: ParamPatch) => void
  back: (fallback?: string) => void
  home: () => void
  exit: () => void
  set: (patch: ParamPatch, options?: { history?: "replace" | "push" }) => void
}

export function useVasRouter(): VasRouter {
  const router = useRouter()
  const text = useSearchParams().toString()
  return useMemo<VasRouter>(() => {
    const href = (path: string, params?: ParamPatch) => vasHref(path, params, text)
    if (isFlowPreview()) return { href, push() {}, replace() {}, back() {}, home() {}, exit() {}, set() {} }
    const embedded = new URLSearchParams(text).get("embedded") === "1"
    /* Client navigation everywhere (a full page load inside the Design Engine iframe flashed black/white for ~1.5s).
       Embedded only: if the iframe has not left the old path 6s later (the RSC hang seen once; dev compiles can take 2–4s), load the page instead. */
    const guard = (next: string, hard: (url: string) => void) => {
      if (!embedded) return
      const from = window.location.pathname, to = next.split("?")[0]
      if (from === to) return
      window.setTimeout(() => { if (window.location.pathname === from) hard(next) }, 6000)
    }
    const push = (path: string, params?: ParamPatch) => { depth += 1; persistDepth(); const next = href(path, params); router.push(next); guard(next, url => window.location.assign(url)) }
    const replace = (path: string, params?: ParamPatch) => { const next = href(path, params); router.replace(next); guard(next, url => window.location.replace(url)) }
    const back = (fallback: string = VAS_HOME) => {
      /* history.length also counts the host page when VAS runs in an iframe, so only go back over steps VAS pushed itself. */
      if (depth > 0) { depth -= 1; persistDepth(); router.back() }
      /* ?entry=add-bill: first step opened from the host's "Chọn dịch vụ" sheet (Tiện ích › Thêm hóa đơn) — Back returns to that
         sheet on the host, not VAS Home (coordinator 08/12, PO TI-active 9413fab1). */
      else if (embedded && window.parent !== window && new URLSearchParams(text).get("entry") === "add-bill") {
        let origin = window.location.origin
        try { if (document.referrer) origin = new URL(document.referrer).origin } catch { /* keep own origin */ }
        window.parent.postMessage({ type: "vsp:home", back: "add-bill" }, origin)
      }
      else replace(fallback)
    }
    const exit = () => {
      const embedded = new URLSearchParams(text).get("embedded") === "1"
      if (embedded && window.parent !== window) {
        let origin = window.location.origin
        try { if (document.referrer) origin = new URL(document.referrer).origin } catch { /* keep own origin */ }
        window.parent.postMessage({ type: "vsp:home" }, origin)
        return
      }
      if (depth > 0) { depth -= 1; router.back() }
    }
    const set: VasRouter["set"] = (patch, options) => {
      markInteracted()
      const query = new URLSearchParams(window.location.search)
      applyPatch(query, patch)
      const next = `${window.location.pathname}${query.toString() ? `?${query}` : ""}`
      /* Next syncs useSearchParams with the History API, so no request is made for a state of the same screen. */
      if (options?.history === "push") window.history.pushState(null, "", next)
      else window.history.replaceState(null, "", next)
    }
    return { href, push, replace, back, home: () => push(VAS_HOME), exit, set }
  }, [router, text])
}

/** One query param as state: `const [sheet, setSheet] = useUrlState("sheet")`. */
export function useUrlState(name: string): [string | null, (next: string | null, options?: { history?: "replace" | "push" }) => void] {
  const value = useSearchParams().get(name)
  const { set } = useVasRouter()
  const update = useCallback((next: string | null, options?: { history?: "replace" | "push" }) => set({ [name]: next }, options), [name, set])
  return [value, update]
}

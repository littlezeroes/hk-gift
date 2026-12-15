"use client"

import { createContext, useContext } from "react"
import { useSearchParams as useNextSearchParams, usePathname as useNextPathname, useParams as useNextParams, useRouter as useNextRouter } from "next/navigation"
export * from "next/navigation"

/** Public app hooks remain native outside the read-only canvas. Each preview
 * supplies its own route explicitly: Next's route-level Suspense may otherwise
 * seed a lazily imported page from the renderer's URL on its first render. */
export const PreviewRouteContext = createContext<{
  search: URLSearchParams; pathname: string; params: Record<string,string>
} | null>(null)
const readOnlyRouter = { back() {}, forward() {}, refresh() {}, push() {}, replace() {}, prefetch: async () => {} }
export function useSearchParams() {
  const fixture=useContext(PreviewRouteContext), native=useNextSearchParams()
  return fixture ? fixture.search as ReturnType<typeof useNextSearchParams> : native
}
export function usePathname() {
  const fixture=useContext(PreviewRouteContext), native=useNextPathname()
  return fixture ? fixture.pathname : native
}
export function useParams<T extends Record<string,string|string[]> = Record<string,string|string[]>>() {
  const fixture=useContext(PreviewRouteContext), native=useNextParams<T>()
  return fixture ? fixture.params as T : native
}
export function useRouter() {
  const fixture=useContext(PreviewRouteContext), native=useNextRouter()
  return fixture ? readOnlyRouter : native
}

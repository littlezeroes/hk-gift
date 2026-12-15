"use client"

/**
 * Toast of a VAS screen = DLS ToastBar floating over the body, 22 inset, at the bottom: 16 above the CTA area, or
 * 45 above the home indicator when the screen has no CTA (Figma [VSP] Toast 40018622:28206 / 28219 / 28760).
 * Completed actions use type "success" (repo rule R11; Figma draws the dark default bar), failures "error".
 * VasScreen renders the layer; screens only say what to show.
 *
 * API
 *   showVasToast(toast, durationMs = 3000)   show on the CURRENT screen, hides by itself. Call from handlers.
 *       toast: { type?: "success" | "error" | "default"; title: string; body?: string }
 *   hideVasToast()
 *   vasStore.flash(toast)  (in _lib/store)   show on the NEXT screen (e.g. delete → back to the list).
 *   <VasScreen toast={{ type, title }} />    a toast that STAYS: catalog states such as ?state=deleted.
 *   <VasToast toast position? onClose? />    the positioned ToastBar itself (VasScreen uses it; rarely needed).
 *   Copy from Figma: "Đã xóa hóa đơn" · "Đã xóa số điện thoại" · "Đã cập nhật tên gợi nhớ" (success),
 *   "Lưu thất bại, vui lòng thử lại sau" (error).
 */

import * as React from "react"
import { ToastBar } from "@vsp/design-system/components/composite/toast-bar/toast-bar"
import { cn } from "@core/lib/utils"

export interface VasToastData { type?: "success" | "error" | "default"; title: string; body?: string }

type Listener = (toast: VasToastData | null, duration: number) => void
const listeners = new Set<Listener>()

export function showVasToast(toast: VasToastData, durationMs = 3000) {
  listeners.forEach(listener => listener(toast, durationMs))
}

export function hideVasToast() {
  listeners.forEach(listener => listener(null, 0))
}

/** Used by VasScreen: the transient toast currently requested through showVasToast(). */
export function useTransientToast(): VasToastData | null {
  const [toast, setToast] = React.useState<VasToastData | null>(null)
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const listener: Listener = (next, duration) => {
      if (timer) clearTimeout(timer)
      setToast(next)
      if (next && duration > 0) timer = setTimeout(() => setToast(null), duration)
    }
    listeners.add(listener)
    return () => { listeners.delete(listener); if (timer) clearTimeout(timer) }
  }, [])
  return toast
}

export function VasToast({ toast, position = "bottom", onClose, className }: { toast: VasToastData | null | undefined; position?: "top" | "bottom"; onClose?: () => void; className?: string }) {
  if (!toast) return null
  return (
    <div data-vas-toast className={cn("pointer-events-none absolute inset-x-0 z-[5] px-[var(--vp-space-screen-inset)]", position === "top" ? "top-[var(--vp-space-stack-sm)]" : "bottom-[var(--vp-space-stack-lg)]", className)}>
      <ToastBar type={toast.type ?? "success"} title={toast.title} body={toast.body} onClose={onClose} className="pointer-events-auto" />
    </div>
  )
}

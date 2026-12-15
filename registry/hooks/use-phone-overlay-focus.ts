"use client"
import { isFlowPreview } from "@registry/lib/flow-preview"

import * as React from "react"

/** Focus containment and restoration for phone-scoped DLS overlays. */
export function usePhoneOverlayFocus(frame: React.RefObject<HTMLDivElement | null>, hasOverlay: boolean) {
  React.useEffect(() => {
    if (isFlowPreview()) return
    const el = frame.current
    if (!el) return
    const previous = document.activeElement as HTMLElement | null
    const timer = window.setTimeout(() => {
      const dialog = el.querySelector<HTMLElement>('[role="dialog"]')
      /* Move focus into the overlay via its container, not the first button: focusing the sheet's close X (or the
         dialog CTA) programmatically paints the browser focus ring around it — the "border ngoài cái X" bug. */
      /* A field that autofocused inside the overlay (note sheet with the keyboard up — Figma: field focused) keeps focus. */
      if (dialog && dialog.contains(document.activeElement) && document.activeElement !== dialog) return
      const autofocus = dialog?.querySelector<HTMLElement>("input[autofocus]:not(:disabled),textarea[autofocus]:not(:disabled)")
      if (autofocus) { autofocus.focus({ preventScroll: true }); return }
      if (dialog) { if (!dialog.hasAttribute("tabindex")) dialog.tabIndex = -1; dialog.style.outline = "none"; dialog.focus({ preventScroll: true }) }
    }, 30)
    const trap = (e: KeyboardEvent) => {
      const dialog = el.querySelector<HTMLElement>('[role="dialog"]')
      if (!dialog || e.key !== "Tab") return
      const nodes = [...dialog.querySelectorAll<HTMLElement>('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter(n => n.offsetParent !== null)
      if (!nodes.length) return
      if (e.shiftKey && document.activeElement === nodes[0]) { e.preventDefault(); nodes.at(-1)?.focus() }
      else if (!e.shiftKey && document.activeElement === nodes.at(-1)) { e.preventDefault(); nodes[0].focus() }
    }
    el.addEventListener("keydown", trap)
    return () => { clearTimeout(timer); el.removeEventListener("keydown", trap); if (hasOverlay && previous?.isConnected) previous.focus({ preventScroll: true }) }
  }, [frame, hasOverlay])
}

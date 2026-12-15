"use client"

/**
 * Bottom sheet of VAS = DLS BottomSheet (hug content, slot inset 22) with the DLS X close and Esc to close.
 * Pass it to <VasScreen overlay={…}> so the screen underneath becomes inert and the status bar stays readable.
 *
 * API
 *   <VasSheet title? onClose className?>{children}</VasSheet>
 *     title     centred Title/M; omit for a header with only the X (confirmation sheet)
 *     onClose   X, scrim tap, swipe down, Esc
 *   Children start right under the 56px header; add your own top padding (Figma slots use 0 or 16).
 */

import * as React from "react"
import { WalletBottomSheet as BottomSheet } from "@vsp/design-system/components/composite/bottom-sheet/wallet-bottom-sheet"

export function VasSheet({ title, onClose, className, children }: { title?: string; onClose: () => void; className?: string; children: React.ReactNode }) {
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [onClose])
  return <BottomSheet open onClose={onClose} title={title ?? ""} onBack={onClose} closeIcon="x" className={className}>{children}</BottomSheet>
}

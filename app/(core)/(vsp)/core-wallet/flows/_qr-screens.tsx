"use client"

/* Shared QR graphics for Core Wallet (QR code + Code 39 barcode). The old white-page scanner / receive / payment-code
 * screens were removed: every scanner state renders QrScanScreen (_qr-pay), codes render _qr-codes. */
import * as React from "react"
export { QRGraphic } from "../../../../../packages/design-system/components/composite/qr-graphic/qr-graphic"

const CODE39: Record<string, string> = { "0": "nnnwwnwnn", "1": "wnnwnnnnw", "2": "nnwwnnnnw", "3": "wnwwnnnnn", "4": "nnnwwnnnw", "5": "wnnwwnnnn", "6": "nnwwwnnnn", "7": "nnnwnnwnw", "8": "wnnwnnwnn", "9": "nnwwnnwnn", "*": "nwnnwnwnn" }
export function Barcode({ value, stretch = false }: { value: string; stretch?: boolean }) {
  let x = 0
  const bars: React.ReactNode[] = []
  for (const [ci, c] of [...`*${value}*`].entries()) {
    for (const [i, part] of [...CODE39[c]].entries()) { const width = part === "w" ? 3 : 1; if (i % 2 === 0) bars.push(<rect key={`${ci}-${i}`} x={x} width={width} height={70} />); x += width }
    x += 1
  }
  return <svg viewBox={`-10 -4 ${x + 20} 80`} preserveAspectRatio={stretch ? "none" : undefined} role="img" aria-label="Mã vạch thanh toán" className="w-full text-foreground" fill="currentColor">{bars}</svg>
}

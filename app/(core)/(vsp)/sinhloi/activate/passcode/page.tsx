"use client"

/*
 * VinPay Earn · Passcode (fallback khi FIDO/Face ID thất bại)
 * Figma k8O71GbRiiWsL0xG0f1qSh 40027140:64817 "Passcode Screen" over 40027140:64783 [Screen] Hợp đồng.
 * iOS system passcode — 6 dots (25, gap 10) · keypad 311 wide, keys 89, gap 22. Nhập đủ 6 số → kết quả.
 */

import * as React from "react"
import { useRouter } from "@registry/lib/preview-navigation"
import { cn } from "@core/lib/utils"
import { ContractScreen } from "../hop-dong/_contract"

const KEYS: [string, string?][] = [
  ["1"], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"],
]
const SF = "font-[-apple-system,'SF_Pro_Display',system-ui,sans-serif]"

export default function PasscodePage() {
  const router = useRouter()
  const [code, setCode] = React.useState("")

  const press = (d: string) => {
    if (code.length >= 6) return
    const next = code + d
    setCode(next)
    if (next.length === 6) setTimeout(() => router.push("/sinhloi/result-activate?state=success"), 250)
  }

  return (
    <div data-device-passcode className="relative h-[100dvh] overflow-hidden">
      <ContractScreen initialAtEnd />
      {/* user 2026-11-27 "Bug, cái này là của iOS, ko cần theo DS": màn hệ thống iOS — phủ kín (Figma 40027140:64817 nền #353D3D), không lộ UI app phía sau. */}
      <div className="absolute inset-0 z-50 bg-[#353D3D]">
        <div className={cn("absolute inset-0 flex h-full w-full flex-col items-center justify-between pb-[var(--vp-space-section-break-spacious)] pt-[calc(2_*_var(--vp-space-section-display-gap)_+_var(--vp-space-stack-md))] text-inverse-foreground", SF)}>
          <div className="flex flex-col items-center gap-[var(--vp-space-item-content-gap)]">
            <p className="w-[208px] text-center text-[20px] leading-[24px]">Enter Passcode</p>
            <div className="flex gap-[var(--vp-space-item-gap-compact)]" aria-label={`Đã nhập ${code.length}/6`}>
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} className="flex size-[25px] items-center justify-center">
                  <span className={cn("size-[15px] rounded-full border-[1.5px] border-inverse-foreground", i < code.length && "bg-inverse-foreground")} />
                </span>
              ))}
            </div>
          </div>
          <div className="grid w-[311px] grid-cols-3 gap-[var(--vp-space-stack-xl)]">
            {KEYS.map(([n, l]) => <Key key={n} n={n} l={l} onPress={press} />)}
            <Key n="0" onPress={press} className="col-start-2" />
          </div>
        </div>
      </div>
    </div>
  )
}

function Key({ n, l, onPress, className }: { n: string; l?: string; onPress: (d: string) => void; className?: string }) {
  /* Phím iOS (system UI, không theo DS): tròn 89, trắng 30% trên nền xám (Figma ≈ #72797A), số trắng 42 SF. */
  return (
    <button
      type="button"
      aria-label={n}
      onClick={() => onPress(n)}
      className={cn("flex size-[89px] flex-col items-center justify-center gap-[2px] rounded-full bg-white/25 text-white active:bg-white/45", SF, className)}
    >
      <span className="text-[38px] font-semibold leading-[40px]">{n}</span>
      {l && <span className="text-[11px] font-bold leading-[12px] tracking-[2px]">{l}</span>}
    </button>
  )
}

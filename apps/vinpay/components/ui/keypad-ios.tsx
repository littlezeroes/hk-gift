"use client"

import { Delete } from "lucide-react"
import "@vsp-dls/tokens.css";
import { PaymentButton as Button } from "@vsp/design-system/components/base/button/surface-button";

const letters: Record<string, string> = {
  "2": "ABC", "3": "DEF", "4": "GHI", "5": "JKL",
  "6": "MNO", "7": "PQRS", "8": "TUV", "9": "WXYZ",
}

/** Shared iOS keypad, extracted from the GreenSM onboarding preview. */
export function KeypadIOS({ onPress, onDel }: { onPress: (digit: string) => void; onDel: () => void }) {
  return <div className="grid grid-cols-3 gap-[var(--vp-space-inline-sm)] bg-secondary pt-[var(--vp-space-stack-md)] pb-[var(--vp-space-stack-sm)]">
    {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "delete"].map((key, index) => key ?
      <Button
        key={key}
        variant="secondary"
        aria-label={key === "delete" ? "Xóa số" : key}
        onMouseDown={event => event.preventDefault()}
        onClick={() => key === "delete" ? onDel() : onPress(key)}
        className={`h-[46px] rounded-8 p-0 font-normal text-foreground [&>span:first-child]:hidden active:opacity-60 ${key === "delete" ? "bg-transparent" : "bg-background shadow-sm"}`}
      >
        {key === "delete" ? <Delete size={24} /> : <span className="flex flex-col items-center justify-center">
          <span className="text-[22px] leading-[24px] font-normal">{key}</span>
          <span aria-hidden="true" className="h-[10px] text-[8px] leading-[10px] tracking-[2px] text-foreground-secondary">{letters[key] ?? ""}</span>
        </span>}
      </Button> : <span key={index} aria-hidden="true" />)}
  </div>
}

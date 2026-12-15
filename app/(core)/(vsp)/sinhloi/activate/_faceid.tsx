"use client"
import { BiometricPrompt } from "@vsp/design-system/components/composite/screen/biometric-surface";

/* iOS Face ID — bezel 150 · radius 42 · top 6 · symbol 67 at top 49 (system UI, not themed) */
export function FaceIdOverlay({ onFail }: { onFail: () => void }) {
  return (
    <div className="absolute inset-0 z-50">
      <BiometricPrompt
        type="button"
        aria-label="Face ID — chạm để nhập mật mã"
        onClick={onFail}
        className="absolute left-1/2 top-[6px] flex size-[150px] -translate-x-1/2 items-start justify-center bg-foreground pt-[calc(var(--vp-space-section-break)_+_var(--vp-space-stack-xs))] shadow-[var(--vp-elevation-biometric-prompt)]"
      >
        <img src="/sinhloi/activate/faceid.svg" alt="" width={67} height={67} className="h-[67.22px] w-[67.25px] animate-pulse" />
      </BiometricPrompt>
    </div>
  )
}


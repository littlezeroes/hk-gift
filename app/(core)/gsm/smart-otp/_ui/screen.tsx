/* GSM kit · Screen — cột màn 390x844 (nền surface-primary), con xếp dọc từ trên xuống.
   import { GsmScreen } from "../_ui/screen"
   <GsmScreen>{header}{content}<GsmFixedBottom …/></GsmScreen>
   Props: children, background?: "primary" | "sub-primary" (token --vp-color-background-surface-*). */
import type { ReactNode } from "react"

export function GsmScreen({ children, background = "primary" }: { children: ReactNode; background?: "primary" | "sub-primary" }) {
  return (
    <div
      data-gsm-screen-col=""
      style={{
        position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column",
        background: `var(--vp-color-background-surface-${background})`,
      }}
    >
      {children}
    </div>
  )
}

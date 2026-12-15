"use client"
/* GSM · Smart OTP — clone theo Figma VSP x GSM (k8O71GbRiiWsL0xG0f1qSh, trang "Smart OTP").
   URL: /gsm/smart-otp?screen=<id>&brand=gsm   ·   kiểm pixel: node scripts/gsm/harness.mjs */
import * as React from "react"
import { useSearchParams } from "next/navigation"
import { SCREENS } from "./screens"
import "./_ui/gsm.css"

function Inner() {
  const id = useSearchParams().get("screen") || "a-entry"
  const Screen = SCREENS[id]
  return (
    <div className="gsm-root" data-gsm-screen={id}>
      {Screen ? <Screen /> : <div style={{ padding: 24 }}>Không có màn “{id}”</div>}
    </div>
  )
}

export default function Page() {
  return <React.Suspense fallback={null}><Inner /></React.Suspense>
}

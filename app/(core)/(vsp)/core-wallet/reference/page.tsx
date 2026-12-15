"use client"
import * as React from "react"
import { useSearchParams } from "@registry/lib/preview-navigation"
import { CoreWalletScreen } from "../_screen"
import { useWalletPreviewTheme } from "../_preview-theme"
export default function ReferencePage() {
  useWalletPreviewTheme()
  const params = useSearchParams()
  const [raw, setRaw] = React.useState("888888")
  return <CoreWalletScreen appearance="home" branch={params.get("branch") === "qr" ? "qr" : "entry"} raw={raw} onRaw={setRaw} referenceExample />
}

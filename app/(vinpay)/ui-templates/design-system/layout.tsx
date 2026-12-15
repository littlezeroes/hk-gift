import type { ReactNode } from "react"
import { DLSTemplateProvider } from "../_dls/theme"
import "../_dls/vsp-tokens.css"

export default function DesignSystemLayout({children}:{children:ReactNode}) {
  return <DLSTemplateProvider>{children}</DLSTemplateProvider>
}

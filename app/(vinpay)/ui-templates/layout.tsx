import type { ReactNode } from "react"
import { TemplateTokenProvider } from "./_tokens/theme"
import "./_tokens/foundations.css"
import "./_tokens/product-themes.css"
import "./_tokens/quality.css"
import "./_tokens/system.css"

export default function UITemplateLayout({ children }: { children: ReactNode }) {
  return <TemplateTokenProvider>{children}</TemplateTokenProvider>
}

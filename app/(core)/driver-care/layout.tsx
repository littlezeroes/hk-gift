
import { color as dlsColors } from "../../../packages/tokens/generated/color"
import { Suspense } from "react"
import type { Metadata, Viewport } from "next"
import { DriverCareFrame } from "./preview-frame"
import Script from "next/script"

/* Mở như app thật trên điện thoại: thêm vào màn hình chính → toàn màn hình, không thanh Safari */
export const metadata: Metadata = {
  title: "Driver Care",
  manifest: "/driver-care.webmanifest",
  appleWebApp: { capable: true, title: "Driver Care", statusBarStyle: "black-translucent" },
  icons: { apple: "/brand/vinpay-2026/vinpay-app-icon-180.png" },
  other: { "apple-mobile-web-app-capable": "yes" },
}
export const viewport: Viewport = { width: "device-width", initialScale: 1, maximumScale: 1, userScalable: false, viewportFit: "cover", themeColor: dlsColors["vp-light"]["color-background-contextual-white"] }

export default function DriverCareLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={
      <div className="w-full max-w-[390px] min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-foreground border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <Script src="/research-tracker.js" strategy="afterInteractive" />
      <DriverCareFrame>{children}</DriverCareFrame>
    </Suspense>
  )
}

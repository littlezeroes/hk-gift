import { Suspense } from "react"
import { Google_Sans_Flex } from "next/font/google"
import { VinPayEarnHost } from "./vinpay-host"
import s from "./layout.module.css"

/* Figma VinPay Earn (VSP x GSM) dùng "Google Sans Flex" cho brand GreenSM — nạp cho toàn flow sinhloi để khớp metric chữ (VSP vẫn dùng Inter). */
const flex = Google_Sans_Flex({ subsets: ["latin", "vietnamese"], weight: "variable", axes: ["opsz"], display: "swap", adjustFontFallback: false, variable: "--font-gs-flex" })
const GSM = "[[data-brand=gsm]_&]:[--font-title-family:var(--font-gs-flex)] [[data-brand=gsm]_&]:[--font-body-family:var(--font-gs-flex)] [[data-brand=gsm]_&]:[--font-caption-family:var(--font-gs-flex)] [[data-brand=gsm]_&]:[font-family:var(--font-gs-flex)]"

export default function SinhloiLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={
      /* Huy 15/12 "flow click smooth": khung chờ trong suốt (nhúng trong ví: ví vẫn hiện, không chớp trắng), vòng quay chỉ hiện nếu chờ lâu hơn ~0,4s */
      <div className="w-full max-w-[390px] min-h-screen text-foreground flex items-center justify-center">
        <div className={s.lateSpinner}><div className="w-6 h-6 border-2 border-foreground border-t-transparent rounded-full animate-spin" /></div>
      </div>
    }>
      <div className={`${s.flow} ${flex.variable} ${GSM}`}><VinPayEarnHost>{children}</VinPayEarnHost></div>
    </Suspense>
  )
}

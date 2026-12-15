import { Suspense } from "react"
import Study from "./redesign"
import { ThemeProvider } from "@vinpay-app/revolut-patterns/theme"
import "@vinpay-app/ui-templates/_tokens/foundations.css"
import "@vinpay-app/ui-templates/_tokens/quality.css"
import "@vinpay-app/ui-templates/_tokens/system.css"
import "@vinpay-app/ui-templates/revolut/native/tokens.css"
import "@vinpay-app/ui-templates/revolut/native/rev.css"

export const metadata = { title: "VinClub · Revolut theme", description: "IA VinClub dựng bằng theme và component Revolut có sẵn trong source. Wallet dùng màn hiện có." }
export default function Page() { return <Suspense><ThemeProvider><Study /></ThemeProvider></Suspense> }

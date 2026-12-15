import type { Metadata } from "next"
import Library from "./library"
import "./library.css"

export const metadata: Metadata = { title: "VinClub · VinPay · Visual library", description: "Icons and animated illustrations for VinClub, VinPay and wallet activation." }
export default function Page() { return <Library /> }

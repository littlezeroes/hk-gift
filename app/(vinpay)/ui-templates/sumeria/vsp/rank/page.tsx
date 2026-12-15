import type { Metadata } from "next"
import { Barlow_Condensed, Be_Vietnam_Pro } from "next/font/google"
import RankPage from "./client"
import "./rank.css"

export const metadata: Metadata = {
  title: "VinPay · Hạng VinClub",
  description: "Tier & badges screen and the rank-up moment for VinPay inside VinClub.",
}

/* Condensed italic display face for the rank-up title, close to the reference lettering; Vietnamese subset included. */
const condensed = Barlow_Condensed({ subsets: ["latin", "vietnamese"], weight: ["500", "700", "800"], style: ["normal", "italic"], variable: "--font-cond" })

/* Award screens: the reference uses Poppins, which has no Vietnamese; Be Vietnam Pro is the same geometric family with full diacritics. */
const geometric = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "600", "700"], variable: "--font-geo" })

export default function Page() {
  return <div className={`${condensed.variable} ${geometric.variable}`}><RankPage /></div>
}

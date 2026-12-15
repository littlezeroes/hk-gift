import type { Metadata } from "next"
import MotionReel from "../reel-player"
import s from "../study.module.css"

export const metadata: Metadata = {
 title: "VinClub · Gusto — Motion reel",
 description: "16-second VinClub Gusto motion exploration. Offline video master available at 1920×1080, 60fps.",
}

export default function GustoReelPage() {
 return <main className={`${s.study} ${s.standalone}`}><MotionReel /></main>
}

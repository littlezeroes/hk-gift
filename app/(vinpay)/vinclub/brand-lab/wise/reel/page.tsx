import type { Metadata } from "next"
import { WiseReel } from "../concept"
import s from "../wise.module.css"
export const metadata: Metadata = { title: "VinClub · Wise — Motion reel" }
export default function Page() { return <div className={`${s.study} ${s.standalone}`}><WiseReel /></div> }

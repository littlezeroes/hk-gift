import type { Metadata } from "next"
import { AnthropicReel } from "../concept"
import s from "../anthropic.module.css"
export const metadata: Metadata = { title: "VinClub · Anthropic — Motion reel" }
export default function Page() { return <div className={`${s.study} ${s.standalone}`}><AnthropicReel /></div> }

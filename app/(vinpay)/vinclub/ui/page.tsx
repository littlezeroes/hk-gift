import type { Metadata } from "next"
import "./ui.css"
import Gallery from "./client"

export const metadata: Metadata = {
  title: "VinClub UI · các kiểu layout",
  description: "Các dạng bố cục khác nhau của VinClub theo IA v1.1. Dữ liệu demo, không phải giao dịch thật.",
}

export default function Page() { return <Gallery /> }

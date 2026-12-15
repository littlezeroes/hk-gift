import type { Metadata } from "next"
import QrScan from "./scan"
import "./scan.css"

export const metadata: Metadata = { title: "Quét QR", description: "VinPay · Quét QR từ mọi tài khoản ngân hàng" }
export default function Page() { return <QrScan /> }

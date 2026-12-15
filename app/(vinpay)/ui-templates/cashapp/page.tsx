import "./quality.css"
import type { Metadata } from "next"
import CashAppPatterns from "./client"
export const metadata: Metadata = { title: "Cash App · UI templates by flow", description: "Editable React UI templates from one Cash App iOS snapshot, grouped by flow and deduplicated by layout." }
export default function Page() { return <CashAppPatterns/> }

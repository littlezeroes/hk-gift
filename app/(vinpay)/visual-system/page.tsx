import type { Metadata } from "next"
import VisualSystem from "./system"
import "./system.css"

export const metadata: Metadata = { title: "VinClub · Visual system", description: "Inventory of every VinClub visual with shared colour + material prompt kits." }
export default function Page() { return <VisualSystem /> }

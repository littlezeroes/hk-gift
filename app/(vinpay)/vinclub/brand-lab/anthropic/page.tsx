import type { Metadata } from "next"
import AnthropicConcept from "./concept"
export const metadata: Metadata = { title: "VinClub · Anthropic", description: "VinClub — human connections, interpreted through Anthropic × Geist's editorial and line-art language." }
export default function Page() { return <AnthropicConcept /> }

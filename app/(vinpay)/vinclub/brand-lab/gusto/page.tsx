import type { Metadata } from "next"
import GustoBrandConcept from "./concept"

export const metadata: Metadata = {
  title: "VinClub · Gusto",
  description: "VinClub brand exploration inspired by Gusto × Smith & Diction: brand board, applications, interactive UI and motion reel.",
}

export default function GustoConceptPage() {
  return <GustoBrandConcept />
}

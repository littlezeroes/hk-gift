import { notFound } from "next/navigation"
import { STEPS, type Step } from "../_model"
import { AdvanceStep } from "../_screens"

export default async function Page({ params }: { params: Promise<{ step: string }> }) {
  const { step } = await params
  if (!STEPS.includes(step as Step)) notFound()
  return <AdvanceStep step={step as Step} />
}

"use client"
import { useParams } from "@registry/lib/preview-navigation"
import { ActivationFlow } from "../flow"
export default function ActivationStep() {
  const { step } = useParams<{ step: string }>()
  return <ActivationFlow key={step} step={step} />
}

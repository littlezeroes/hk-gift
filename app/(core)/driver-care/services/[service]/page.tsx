import { EarnOnboarding } from "@core-app/(vsp)/sinhloi/intro/earn-onboarding"
import { notFound } from "next/navigation"
import { ServiceOnboarding } from "../onboarding"
import { SERVICE_INTROS, type ServiceKey } from "../content"

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params
  if (!Object.prototype.hasOwnProperty.call(SERVICE_INTROS, service)) notFound()
  if (service === "saving") return <EarnOnboarding product="home" />
  return <ServiceOnboarding service={service as ServiceKey} />
}

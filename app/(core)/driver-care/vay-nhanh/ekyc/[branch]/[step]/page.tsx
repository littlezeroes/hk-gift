import { notFound } from "next/navigation"
import { EkycScreen } from "../../_screens"
import { BRANCHES, FLOWS, isBranch, type Step } from "../../_flow"

/* Các màn tiếp theo trong nhánh: /ekyc/<branch>/<step> (màn đầu nằm ở /ekyc/<branch>) */
export const dynamicParams = false
export function generateStaticParams() {
  return BRANCHES.flatMap(branch => FLOWS[branch].slice(1).map(step => ({ branch, step })))
}
export default async function Page({ params }: { params: Promise<{ branch: string; step: string }> }) {
  const { branch, step } = await params
  if (!isBranch(branch) || !FLOWS[branch].slice(1).includes(step as Step)) notFound()
  return <EkycScreen branch={branch} step={step as Step} />
}

import { notFound } from "next/navigation"
import { EkycScreen } from "../_screens"
import { BRANCHES, FLOWS, isBranch } from "../_flow"

/* Màn đầu của từng nhánh eKYC: /ekyc/full · /ekyc/ocr · /ekyc/nfc */
export const dynamicParams = false
export function generateStaticParams() {
  return BRANCHES.map(branch => ({ branch }))
}
export default async function Page({ params }: { params: Promise<{ branch: string }> }) {
  const { branch } = await params
  if (!isBranch(branch)) notFound()
  return <EkycScreen branch={branch} step={FLOWS[branch][0]} />
}

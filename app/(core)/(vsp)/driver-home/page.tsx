"use client"

/* /driver-home — Home ví Driver (scope 30/11), bản để duyệt trước khi đem về Figma.
 *
 * Query: ?v=a|b|c|d (phương án màu/phân cấp) · ?bal=0|5m · ?earn=off|on · ?loan=off|on
 *        ?otp=off|on · ?bar=0 (ẩn thanh đổi trạng thái)
 * So sánh cạnh Driver Care Home: /driver-home/options
 */

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { useWalletPreviewTheme } from "../core-wallet/_preview-theme"
import { DriverHome, StateBar, type HomeState, type Rank, type Variant } from "./_screen"
import { ConceptHome } from "./_concepts"
import { findHomeConcept, HOME_MOTION_CONCEPTS, HOME_HEADER_CONCEPTS } from "./_concept-catalog"
import { MotionHome } from "./_motion-home"
import { KbankHome } from "./_kbank-home"
import { UglycashHome } from "./_uglycash-home"
import { SlotsHome } from "./_slots-home"
import { SumeriaHome } from "./_sumeria-home"
import { FinancialHeaderHome } from "./_financial-header"

function Inner() {
  useWalletPreviewTheme()
  const q = useSearchParams()
  const state: HomeState = {
    funded: q.get("bal") !== "0",
    earn: q.get("earn") === "on" ? "on" : "off",
    loan: q.get("loan") === "on" ? "on" : "off",
    otp: q.get("otp") === "on" ? "on" : "off",
    rank: (["0", "1", "2", "3", "4"].indexOf(q.get("rank") ?? "") >= 0 ? Number(q.get("rank")) : 3) as Rank,
  }
  const v = q.get("v")
  const concept = findHomeConcept(q.get("concept"))
  const motion = HOME_MOTION_CONCEPTS.find(item => item.id === q.get("concept"))
  const header = HOME_HEADER_CONCEPTS.find(item => item.id === q.get("concept"))
  const variant: Variant = ["b", "c", "d", "e", "f", "g"].indexOf(v ?? "") >= 0 ? (v as Variant) : "a"
  return (
    <>
      {q.get("bar") !== "0" && <StateBar state={state} />}
      {q.get("concept") === "sumeria" ? <SumeriaHome state={state} /> : q.get("concept") === "slots" ? <SlotsHome state={state} /> : concept?.id === "uglycash" ? <UglycashHome state={state} /> : concept?.id === "revolut-center" ? <DriverHome state={state} variant={variant} centeredBalance /> : concept?.id === "kbank" ? <KbankHome state={state} /> : header || concept?.id === "cashapp" ? <FinancialHeaderHome state={state} direction={header?.id ?? "header-cashapp"} /> : motion ? <MotionHome state={state} direction={motion.id} /> : concept ? <ConceptHome state={state} concept={concept.id} /> : <DriverHome state={state} variant={variant} />}
    </>
  )
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  )
}

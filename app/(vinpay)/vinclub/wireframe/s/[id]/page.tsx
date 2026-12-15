"use client"

import { use } from "react"
import { useSearchParams } from "next/navigation"
import { WireScreenView } from "../../_wire"
import { byId } from "../../spec"

export default function WireframeScreenPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const search = useSearchParams()
  const screen = byId(id.toUpperCase())
  if (!screen) return <main className="p-[var(--vp-space-card-padding)] typo-body-m">Chưa có wireframe cho {id.toUpperCase()}.</main>
  const states = Object.keys(screen.states)
  const state = search.get("state") ?? states[0]
  return <>
    {/* Ghi chú IA — nằm ngoài khung máy, không phải copy trên màn */}
    <div className="border-b border-dashed border-border bg-secondary px-[var(--vp-space-card-padding)] py-[var(--vp-space-stack-sm)]">
      <p className="typo-caption-m text-foreground-secondary"><span className="font-semibold">Mục đích (IA):</span> {screen.purpose}</p>
    </div>
    <WireScreenView screen={screen} state={state} />
  </>
}

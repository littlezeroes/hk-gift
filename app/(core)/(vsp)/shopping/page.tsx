"use client"

import { Suspense, useState } from "react"
import dynamic from "next/dynamic"
import { useSearchParams } from "next/navigation"
import { Shopping } from "@registry/features/shopping/app"

const GoldHome = dynamic(() => import("@vinclub-app/vinclub-home/visual-10/gold-home").then(module => module.GoldHome), { ssr: false })

function ShoppingEntry() {
  const query = useSearchParams()
  // Choose the shell once: in-tab navigation must retain the same Shopping instance.
  const [hosted] = useState(() => query.get("embedded") !== "1" && (!query.get("screen") || query.get("screen") === "hub") && (!query.get("state") || query.get("state") === "default"))
  if (!hosted) return <Shopping />
  return <GoldHome redShader classicBalance skipSplash initialTab="Mua sắm" shoppingContent={onFlowChange => <Shopping hosted onFlowChange={onFlowChange} />} />
}

export default function ShoppingPage() {
  return <Suspense fallback={null}><ShoppingEntry /></Suspense>
}

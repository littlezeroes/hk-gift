"use client"

import { use } from "react"
import Link from "next/link"
import { PhoneFrame } from "../_kit/phone-frame"
import { findScreen } from "../_kit/registry"
import { FLOW_BASE } from "../_kit/nav"

export default function CashLoanExternalScreen({ params }: { params: Promise<{ screen: string }> }) {
  const { screen } = use(params)
  const def = findScreen(screen)
  if (!def) {
    return (
      <PhoneFrame>
        <div className="flex h-full flex-col items-center justify-center gap-[var(--vp-space-stack-md)] px-[var(--vp-space-screen-inset)] text-center">
          <p className="typo-title-s">Chưa có màn “{screen}”</p>
          <Link href={FLOW_BASE} className="typo-body-s text-foreground-brand">Về mục lục</Link>
        </div>
      </PhoneFrame>
    )
  }
  const { Component } = def
  return (
    <PhoneFrame>
      <Component />
    </PhoneFrame>
  )
}

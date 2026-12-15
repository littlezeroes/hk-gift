"use client"
import type * as React from "react"
import css from "./wallet-layout.module.css"
import { useWalletPreviewTheme } from "@core-app/(vsp)/core-wallet/_preview-theme"
export default function WalletActivationStatesLayout({ children }: { children: React.ReactNode }) {
  useWalletPreviewTheme()
  return <div className={css.scope}>{children}</div>
}

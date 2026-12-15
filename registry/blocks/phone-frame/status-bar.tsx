"use client"

import { Header } from "@vsp/design-system/components/composite/header/header"

/** DLS status geometry shared with the other Core Wallet screens. */
export function HistoryStatusBar({ inverse = false }: { inverse?: boolean }) {
  return <Header hostTypography showNavigationBar={false} background={false} textTheme={inverse ? "white" : "default"} />
}
